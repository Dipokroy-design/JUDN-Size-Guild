// Main Application Logic for Thrift Shirt Size Guide Tool

class ThriftSizeGuide {
    constructor() {
        this.form = null;
        this.resultCard = null;
        this.sizeResult = null;
        this.measurementComparison = null;
        this.downloadButton = null;
        this.currentMeasurements = {};
        this.currentUnits = {};
        this.init();
    }

    init() {
        this.setupElements();
        this.setupEventListeners();
        this.loadSavedMeasurements();
        this.setupFormFocusEvents();
    }

    setupElements() {
        this.form = document.getElementById('sizeForm');
        this.resultCard = document.getElementById('resultCard');
        this.sizeResult = document.getElementById('sizeResult');
        this.measurementComparison = document.getElementById('measurementComparison');
        this.downloadButton = document.getElementById('downloadGuide');
    }

    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission();
        });

        // Download button
        this.downloadButton.addEventListener('click', () => {
            this.downloadSizeGuide();
        });

        // Unit change events
        ['chest', 'length', 'sleeve'].forEach(field => {
            const unitSelect = document.getElementById(`${field}Unit`);
            unitSelect.addEventListener('change', () => {
                this.handleUnitChange(field);
            });
        });

        // Form field changes for auto-save
        ['chest', 'length', 'sleeve'].forEach(field => {
            const input = document.getElementById(field);
            input.addEventListener('input', () => {
                this.saveMeasurements();
            });
        });
    }

    setupFormFocusEvents() {
        // Highlight diagram when form fields are focused
        ['chest', 'length', 'sleeve'].forEach(field => {
            const input = document.getElementById(field);
            input.addEventListener('focus', () => {
                if (window.shirtDiagram) {
                    window.shirtDiagram.highlightFormField(field);
                }
            });

            input.addEventListener('blur', () => {
                if (window.shirtDiagram) {
                    window.shirtDiagram.clearAllHighlights();
                }
            });
        });
    }

    handleFormSubmission() {
        const formData = new FormData(this.form);
        const measurements = {};
        const units = {};

        // Collect measurements and units
        ['chest', 'length', 'sleeve'].forEach(field => {
            const value = parseFloat(formData.get(field));
            const unit = document.getElementById(`${field}Unit`).value;
            
            if (isNaN(value) || value <= 0) {
                this.showError(`Please enter a valid ${field} measurement`);
                return;
            }
            
            measurements[field] = value;
            units[field] = unit;
        });

        if (Object.keys(measurements).length === 3) {
            this.currentMeasurements = measurements;
            this.currentUnits = units;
            this.calculateSize(measurements, units);
        }
    }

    handleUnitChange(field) {
        const input = document.getElementById(field);
        const currentValue = parseFloat(input.value);
        const currentUnit = this.currentUnits[field] || 'inches';
        const newUnit = document.getElementById(`${field}Unit`).value;

        if (!isNaN(currentValue) && currentValue > 0) {
            let convertedValue;
            
            if (currentUnit === 'inches' && newUnit === 'cm') {
                convertedValue = UNIT_CONVERSIONS.inches.toCm(currentValue);
            } else if (currentUnit === 'cm' && newUnit === 'inches') {
                convertedValue = UNIT_CONVERSIONS.cm.toInches(currentValue);
            } else {
                convertedValue = currentValue;
            }

            input.value = convertedValue.toFixed(1);
            this.currentUnits[field] = newUnit;
            this.saveMeasurements();
        }
    }

    calculateSize(measurements, units) {
        // Convert all measurements to inches for comparison
        const measurementsInInches = {};
        Object.keys(measurements).forEach(field => {
            if (units[field] === 'cm') {
                measurementsInInches[field] = UNIT_CONVERSIONS.cm.toInches(measurements[field]);
            } else {
                measurementsInInches[field] = measurements[field];
            }
        });

        // Find the closest size match
        let bestMatch = null;
        let smallestDifference = Infinity;

        SIZE_CHART.forEach(sizeData => {
            const difference = Math.abs(sizeData.chest - measurementsInInches.chest) +
                             Math.abs(sizeData.length - measurementsInInches.length) +
                             Math.abs(sizeData.sleeve - measurementsInInches.sleeve);

            if (difference < smallestDifference) {
                smallestDifference = difference;
                bestMatch = sizeData;
            }
        });

        if (bestMatch) {
            this.displayResult(bestMatch, measurements, units, measurementsInInches);
        }
    }

    displayResult(bestMatch, measurements, units, measurementsInInches) {
        // Show result card
        this.resultCard.classList.remove('hidden');
        this.resultCard.classList.add('show');

        // Display size recommendation
        this.sizeResult.innerHTML = `
            <div class="size-badge ${SIZE_CATEGORIES[bestMatch.size] || 'medium'}">
                ${bestMatch.size}
            </div>
            <p class="text-text-muted mt-2">${bestMatch.description}</p>
        `;

        // Display measurement comparison
        this.measurementComparison.innerHTML = `
            <h4 class="font-medium text-primary mb-3">Measurement Comparison</h4>
            ${this.createMeasurementRows(bestMatch, measurements, units, measurementsInInches)}
        `;

        // Scroll to result
        this.resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    createMeasurementRows(bestMatch, measurements, units, measurementsInInches) {
        const fields = [
            { key: 'chest', label: 'Chest Width' },
            { key: 'length', label: 'Shirt Length' },
            { key: 'sleeve', label: 'Sleeve Length' }
        ];

        return fields.map(field => {
            const yourValue = measurements[field.key];
            const yourUnit = units[field.key];
            const standardValue = bestMatch[field.key];
            const standardUnit = 'inches';
            
            const yourValueInches = measurementsInInches[field.key];
            const difference = Math.abs(yourValueInches - standardValue);
            const isClose = difference <= 1; // Within 1 inch is considered close

            return `
                <div class="measurement-row ${isClose ? 'your-value' : 'standard-value'}">
                    <div class="flex-1">
                        <span class="font-medium text-primary">${field.label}</span>
                        <div class="text-sm text-text-muted">
                            Your measurement: ${yourValue} ${yourUnit}
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="font-medium">${standardValue}"</div>
                        <div class="text-sm text-text-muted">Standard</div>
                    </div>
                </div>
            `;
        }).join('');
    }

    downloadSizeGuide() {
        // Create a printable version of the size guide
        const printWindow = window.open('', '_blank');
        const currentDate = new Date().toLocaleDateString();
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Thrift Size Guide - ${currentDate}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .size-recommendation { 
                        background: #f8f9fa; 
                        padding: 20px; 
                        border-radius: 10px; 
                        margin-bottom: 20px;
                        text-align: center;
                    }
                    .size-badge { 
                        display: inline-block;
                        padding: 15px 30px;
                        background: #D2B48C;
                        color: #1f2937;
                        border-radius: 50px;
                        font-size: 24px;
                        font-weight: bold;
                        margin-bottom: 10px;
                    }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
                    th { background: #f8f9fa; }
                    .measurements { margin-top: 20px; }
                    .measurement-item { margin: 10px 0; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Thrift Size Guide</h1>
                    <p>Generated on ${currentDate}</p>
                </div>
                
                <div class="size-recommendation">
                    <div class="size-badge">${this.sizeResult.querySelector('.size-badge')?.textContent || 'N/A'}</div>
                    <p><strong>Your Size Recommendation</strong></p>
                </div>
                
                <div class="measurements">
                    <h3>Your Measurements</h3>
                    ${Object.keys(this.currentMeasurements).map(field => `
                        <div class="measurement-item">
                            <strong>${field.charAt(0).toUpperCase() + field.slice(1)}:</strong> 
                            ${this.currentMeasurements[field]} ${this.currentUnits[field]}
                        </div>
                    `).join('')}
                </div>
                
                <h3>Standard Size Chart</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Size</th>
                            <th>Chest (")</th>
                            <th>Length (")</th>
                            <th>Sleeve (")</th>
                            <th>Fit</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${SIZE_CHART.map(size => `
                            <tr>
                                <td><strong>${size.size}</strong></td>
                                <td>${size.chest}</td>
                                <td>${size.length}</td>
                                <td>${size.sleeve}</td>
                                <td>${size.fit}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                <div style="margin-top: 30px; text-align: center; color: #666;">
                    <p>Generated by Thrift Size Guide Tool</p>
                    <p>Find your perfect fit with precision measurements</p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.focus();
        
        // Auto-print after a short delay
        setTimeout(() => {
            printWindow.print();
        }, 500);
    }

    saveMeasurements() {
        const measurements = {};
        const units = {};
        
        ['chest', 'length', 'sleeve'].forEach(field => {
            const value = document.getElementById(field).value;
            const unit = document.getElementById(`${field}Unit`).value;
            
            if (value) {
                measurements[field] = parseFloat(value);
                units[field] = unit;
            }
        });
        
        if (Object.keys(measurements).length > 0) {
            localStorage.setItem('thriftSizeGuide_measurements', JSON.stringify(measurements));
            localStorage.setItem('thriftSizeGuide_units', JSON.stringify(units));
        }
    }

    loadSavedMeasurements() {
        try {
            const savedMeasurements = localStorage.getItem('thriftSizeGuide_measurements');
            const savedUnits = localStorage.getItem('thriftSizeGuide_units');
            
            if (savedMeasurements && savedUnits) {
                const measurements = JSON.parse(savedMeasurements);
                const units = JSON.parse(savedUnits);
                
                Object.keys(measurements).forEach(field => {
                    const input = document.getElementById(field);
                    const unitSelect = document.getElementById(`${field}Unit`);
                    
                    if (input && unitSelect) {
                        input.value = measurements[field];
                        unitSelect.value = units[field];
                    }
                });
                
                this.currentMeasurements = measurements;
                this.currentUnits = units;
            }
        } catch (error) {
            console.warn('Could not load saved measurements:', error);
        }
    }

    showError(message) {
        // Remove existing error messages
        const existingError = document.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Create and show error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `
            <i data-lucide="alert-circle" class="w-4 h-4 inline mr-2"></i>
            ${message}
        `;
        
        this.form.appendChild(errorDiv);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.remove();
            }
        }, 5000);
        
        // Re-initialize Lucide icons
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    showSuccess(message) {
        // Remove existing success messages
        const existingSuccess = document.querySelector('.success-message');
        if (existingSuccess) {
            existingSuccess.remove();
        }
        
        // Create and show success message
        const successDiv = document.createElement('div');
        successDiv.className = 'success-message';
        successDiv.innerHTML = `
            <i data-lucide="check-circle" class="w-4 h-4 inline mr-2"></i>
            ${message}
        `;
        
        this.form.appendChild(successDiv);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.remove();
            }
        }, 5000);
        
        // Re-initialize Lucide icons
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.thriftSizeGuide = new ThriftSizeGuide();
    
    // Add some helpful tips
    console.log('🎯 Thrift Size Guide Tool loaded successfully!');
    console.log('💡 Tip: Hover over the shirt diagram to see measurement guidelines');
    console.log('💡 Tip: Your measurements are automatically saved for convenience');
});
