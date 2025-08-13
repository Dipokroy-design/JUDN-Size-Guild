// Interactive Shirt Diagram for Thrift Shirt Size Guide Tool

class ShirtDiagram {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.svg = null;
    this.measurements = {
      chest: null,
      length: null,
      sleeve: null,
    };
    this.currentHighlight = null;
    this.init();
  }

  init() {
    this.createSVG();
    this.addMeasurementMarkers();
    this.addHoverEffects();
    this.renderSizeChart();
  }

  createSVG() {
    const svgNS = "http://www.w3.org/2000/svg";
    this.svg = document.createElementNS(svgNS, "svg");
    this.svg.setAttribute("viewBox", "0 0 300 400");
    this.svg.setAttribute("width", "100%");
    this.svg.setAttribute("height", "auto");
    this.svg.style.maxWidth = "300px";
    this.svg.style.margin = "0 auto";
    this.svg.style.display = "block";

    // Create shirt outline
    this.createShirtOutline();

    this.container.appendChild(this.svg);
  }

  createShirtOutline() {
    const svgNS = "http://www.w3.org/2000/svg";

    // Shirt body
    const body = document.createElementNS(svgNS, "path");
    body.setAttribute(
      "d",
      "M 50 80 L 50 320 L 250 320 L 250 80 L 200 80 L 180 60 L 120 60 L 100 80 Z"
    );
    body.setAttribute("fill", "#f8f9fa");
    body.setAttribute("stroke", "#1f2937");
    body.setAttribute("stroke-width", "2");
    body.setAttribute("class", "shirt-body");

    // Collar
    const collar = document.createElementNS(svgNS, "path");
    collar.setAttribute("d", "M 120 60 L 180 60 L 175 75 L 125 75 Z");
    collar.setAttribute("fill", "#D2B48C");
    collar.setAttribute("stroke", "#1f2937");
    collar.setAttribute("stroke-width", "1");

    // Left sleeve
    const leftSleeve = document.createElementNS(svgNS, "path");
    leftSleeve.setAttribute("d", "M 50 80 L 30 120 L 50 160 L 70 120 Z");
    leftSleeve.setAttribute("fill", "#f8f9fa");
    leftSleeve.setAttribute("stroke", "#1f2937");
    leftSleeve.setAttribute("stroke-width", "2");

    // Right sleeve
    const rightSleeve = document.createElementNS(svgNS, "path");
    rightSleeve.setAttribute("d", "M 250 80 L 270 120 L 250 160 L 230 120 Z");
    rightSleeve.setAttribute("fill", "#f8f9fa");
    rightSleeve.setAttribute("stroke", "#1f2937");
    rightSleeve.setAttribute("stroke-width", "2");

    // Buttons
    for (let i = 0; i < 5; i++) {
      const button = document.createElementNS(svgNS, "circle");
      button.setAttribute("cx", "150");
      button.setAttribute("cy", 120 + i * 35);
      button.setAttribute("r", "3");
      button.setAttribute("fill", "#1f2937");
    }

    this.svg.appendChild(body);
    this.svg.appendChild(collar);
    this.svg.appendChild(leftSleeve);
    this.svg.appendChild(rightSleeve);
    this.svg.appendChild(button);
  }

  addMeasurementMarkers() {
    const svgNS = "http://www.w3.org/2000/svg";

    // Chest measurement line
    this.measurements.chest = this.createMeasurementLine(
      "chest",
      "M 50 140 L 250 140",
      "Chest Width",
      "Measure around the fullest part of your chest"
    );

    // Length measurement line
    this.measurements.length = this.createMeasurementLine(
      "length",
      "M 150 80 L 150 320",
      "Shirt Length",
      "From shoulder to desired length"
    );

    // Sleeve measurement line
    this.measurements.sleeve = this.createMeasurementLine(
      "sleeve",
      "M 50 80 L 30 120",
      "Sleeve Length",
      "From shoulder to cuff"
    );
  }

  createMeasurementLine(id, pathData, title, description) {
    const svgNS = "http://www.w3.org/2000/svg";

    // Create group for measurement
    const group = document.createElementNS(svgNS, "g");
    group.setAttribute("class", `measurement-group measurement-${id}`);

    // Measurement line
    const line = document.createElementNS(svgNS, "path");
    line.setAttribute("d", pathData);
    line.setAttribute("stroke", "#D2B48C");
    line.setAttribute("stroke-width", "3");
    line.setAttribute("stroke-dasharray", "5,5");
    line.setAttribute("opacity", "0.7");
    line.setAttribute("class", "measurement-line");

    // Measurement label
    const label = document.createElementNS(svgNS, "text");
    label.setAttribute("x", "155");
    label.setAttribute(
      "y",
      id === "chest" ? "135" : id === "length" ? "200" : "100"
    );
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("fill", "#1f2937");
    label.setAttribute("font-size", "12");
    label.setAttribute("font-weight", "bold");
    label.textContent = title;

    // Add tooltip
    const tooltip = this.createTooltip(title, description);

    group.appendChild(line);
    group.appendChild(label);
    group.appendChild(tooltip);

    this.svg.appendChild(group);
    return group;
  }

  createTooltip(title, description) {
    const svgNS = "http://www.w3.org/2000/svg";

    const tooltip = document.createElementNS(svgNS, "g");
    tooltip.setAttribute("class", "tooltip-group");

    // Tooltip background
    const tooltipBg = document.createElementNS(svgNS, "rect");
    tooltipBg.setAttribute("x", "160");
    tooltipBg.setAttribute("y", "-40");
    tooltipBg.setAttribute("width", "120");
    tooltipBg.setAttribute("height", "60");
    tooltipBg.setAttribute("rx", "5");
    tooltipBg.setAttribute("fill", "#1f2937");
    tooltipBg.setAttribute("opacity", "0");
    tooltipBg.setAttribute("class", "tooltip-bg");

    // Tooltip text
    const tooltipText = document.createElementNS(svgNS, "text");
    tooltipText.setAttribute("x", "220");
    tooltipText.setAttribute("y", "-25");
    tooltipText.setAttribute("text-anchor", "middle");
    tooltipText.setAttribute("fill", "white");
    tooltipText.setAttribute("font-size", "10");
    tooltipText.setAttribute("opacity", "0");
    tooltipText.setAttribute("class", "tooltip-text");
    tooltipText.textContent = title;

    const tooltipDesc = document.createElementNS(svgNS, "text");
    tooltipDesc.setAttribute("x", "220");
    tooltipDesc.setAttribute("y", "-10");
    tooltipDesc.setAttribute("text-anchor", "middle");
    tooltipDesc.setAttribute("fill", "white");
    tooltipDesc.setAttribute("font-size", "8");
    tooltipDesc.setAttribute("opacity", "0");
    tooltipDesc.setAttribute("class", "tooltip-desc");
    tooltipDesc.textContent = description;

    tooltip.appendChild(tooltipBg);
    tooltip.appendChild(tooltipText);
    tooltip.appendChild(tooltipDesc);

    return tooltip;
  }

  addHoverEffects() {
    // Add hover effects for measurement lines
    Object.keys(this.measurements).forEach((measurementType) => {
      const measurement = this.measurements[measurementType];
      const line = measurement.querySelector(".measurement-line");
      const tooltip = measurement.querySelector(".tooltip-group");

      measurement.addEventListener("mouseenter", () => {
        this.highlightMeasurement(measurementType);
        this.showTooltip(tooltip);
      });

      measurement.addEventListener("mouseleave", () => {
        this.removeHighlight();
        this.hideTooltip(tooltip);
      });
    });
  }

  highlightMeasurement(measurementType) {
    this.removeHighlight();

    const measurement = this.measurements[measurementType];
    const line = measurement.querySelector(".measurement-line");

    line.setAttribute("stroke", "#2ECC71");
    line.setAttribute("stroke-width", "4");
    line.setAttribute("opacity", "1");
    line.classList.add("measurement-highlight");

    this.currentHighlight = measurementType;

    // Highlight corresponding form field
    const formField = document.getElementById(measurementType);
    if (formField) {
      formField.focus();
      formField.style.borderColor = "#2ECC71";
      formField.style.boxShadow = "0 0 0 3px rgba(46, 204, 113, 0.1)";
    }
  }

  removeHighlight() {
    if (this.currentHighlight) {
      const measurement = this.measurements[this.currentHighlight];
      const line = measurement.querySelector(".measurement-line");

      line.setAttribute("stroke", "#D2B48C");
      line.setAttribute("stroke-width", "3");
      line.setAttribute("opacity", "0.7");
      line.classList.remove("measurement-highlight");

      // Remove form field highlight
      const formField = document.getElementById(this.currentHighlight);
      if (formField) {
        formField.style.borderColor = "";
        formField.style.boxShadow = "";
      }

      this.currentHighlight = null;
    }
  }

  showTooltip(tooltip) {
    const bg = tooltip.querySelector(".tooltip-bg");
    const text = tooltip.querySelector(".tooltip-text");
    const desc = tooltip.querySelector(".tooltip-desc");

    bg.setAttribute("opacity", "0.9");
    text.setAttribute("opacity", "1");
    desc.setAttribute("opacity", "1");
  }

  hideTooltip(tooltip) {
    const bg = tooltip.querySelector(".tooltip-bg");
    const text = tooltip.querySelector(".tooltip-text");
    const desc = tooltip.querySelector(".tooltip-desc");

    bg.setAttribute("opacity", "0");
    text.setAttribute("opacity", "0");
    desc.setAttribute("opacity", "0");
  }

  renderSizeChart() {
    const sizeChartContainer = document.getElementById("sizeChart");
    if (!sizeChartContainer) return;

    const table = document.createElement("table");
    table.className = "w-full text-sm";

    // Table header
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const headers = ["Size", 'Chest (")', 'Length (")', 'Sleeve (")', "Fit"];

    headers.forEach((headerText) => {
      const th = document.createElement("th");
      th.className =
        "px-3 py-2 text-left font-medium text-primary border-b border-border";
      th.textContent = headerText;
      headerRow.appendChild(th);
    });

    thead.appendChild(headerRow);
    table.appendChild(thead);

    // Table body
    const tbody = document.createElement("tbody");
    SIZE_CHART.forEach((sizeData) => {
      const row = document.createElement("tr");
      row.className = "hover:bg-gray-50 transition-colors";

      const cells = [
        sizeData.size,
        sizeData.chest,
        sizeData.length,
        sizeData.sleeve,
        sizeData.fit,
      ];

      cells.forEach((cellText, index) => {
        const td = document.createElement("td");
        td.className = "px-3 py-2 border-b border-border";
        if (index === 0) {
          td.className += " font-medium text-primary";
        }
        td.textContent = cellText;
        row.appendChild(td);
      });

      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    sizeChartContainer.appendChild(table);
  }

  // Method to highlight specific measurements when form is focused
  highlightFormField(fieldName) {
    if (this.measurements[fieldName]) {
      this.highlightMeasurement(fieldName);
    }
  }

  // Method to remove all highlights
  clearAllHighlights() {
    this.removeHighlight();
  }
}

// Initialize diagram when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  window.shirtDiagram = new ShirtDiagram("shirtDiagram");
});
