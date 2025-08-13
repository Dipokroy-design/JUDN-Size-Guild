# JUDN Shirt Size Guide Tool

A fully functional, interactive web application that helps users find their perfect shirt size by inputting their measurements. Built with vanilla JavaScript, Tailwind CSS, and SVG graphics - no backend dependencies required.

## 🎯 Features

- **Interactive Measurement Form**: Input chest width, shirt length, and sleeve length
- **Smart Size Calculation**: Algorithm finds the closest matching size based on your measurements
- **Visual Shirt Diagram**: Interactive SVG diagram showing measurement points with hover effects
- **Unit Conversion**: Support for both inches and centimeters with automatic conversion
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Local Storage**: Automatically saves your measurements for convenience
- **PDF Download**: Generate and print a personalized size guide
- **Standard Size Chart**: Complete reference chart for all common sizes (XS to 4XL)

## 🚀 Live Demo

The tool is designed to run entirely on GitHub Pages without any backend dependencies. Simply open `index.html` in any modern web browser.

## 🛠️ Technology Stack

- **Frontend**: Vanilla JavaScript (ES6+)
- **Styling**: Tailwind CSS (via CDN)
- **Icons**: Lucide Icons (via CDN)
- **Graphics**: SVG for the interactive shirt diagram
- **Storage**: LocalStorage for measurement persistence
- **No Dependencies**: Pure client-side application

## 📁 Project Structure

```
judn-size-tool/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # Custom CSS styles and animations
├── js/
│   ├── data.js        # Size chart data and constants
│   ├── diagram.js     # Interactive SVG shirt diagram
│   └── app.js         # Main application logic
└── README.md          # Project documentation
```

## 🎨 Design Features

- **Color Scheme**: Professional color palette with tan accent colors
- **Typography**: Clean, readable fonts with proper hierarchy
- **Animations**: Smooth transitions and hover effects
- **Responsive Layout**: Two-column desktop layout, stacked mobile layout
- **Interactive Elements**: Form focus highlights, diagram interactions, tooltips

## 📱 Responsive Design

- **Desktop**: Two-column layout with form on left, diagram on right
- **Tablet**: Responsive grid that adapts to screen size
- **Mobile**: Stacked layout with optimized touch interactions
- **SVG Scaling**: Diagram automatically scales for all screen sizes

## 🔧 Setup Instructions

1. **Clone or Download** the repository
2. **Open** `index.html` in any modern web browser
3. **No build process** or server setup required
4. **Ready to use** immediately!

### For Development

1. Clone the repository:

   ```bash
   git clone https://github.com/Dipokroy-design/judn-size-tool.git
   cd judn-size-tool
   ```

2. Open in your preferred code editor

3. Use a local server for development (optional):

   ```bash
   # Using Python
   python -m http.server 8000

   # Using Node.js
   npx serve .

   # Using PHP
   php -S localhost:8000
   ```

## 📊 How It Works

### 1. Measurement Input

- Users enter their chest width, shirt length, and sleeve length
- Support for both inches and centimeters
- Real-time unit conversion

### 2. Size Calculation

- Algorithm compares user measurements to standard size chart
- Finds the closest match using weighted difference calculation
- Considers all three measurements for accurate sizing

### 3. Results Display

- Shows recommended size with visual badge
- Displays measurement comparison
- Highlights close matches vs. standard sizes

### 4. Interactive Diagram

- SVG shirt diagram with measurement markers
- Hover effects show measurement guidelines
- Form focus highlights corresponding diagram areas

## 🎯 Size Chart

The tool includes a comprehensive size chart covering:

| Size | Chest (") | Length (") | Sleeve (") | Fit Type  |
| ---- | --------- | ---------- | ---------- | --------- |
| XS   | 34        | 26         | 23         | Slim      |
| S    | 36        | 27         | 24         | Slim      |
| M    | 38        | 28         | 25         | Regular   |
| L    | 40        | 29         | 26         | Regular   |
| XL   | 42        | 30         | 27         | Relaxed   |
| XXL  | 44        | 31         | 28         | Relaxed   |
| 3XL  | 46        | 32         | 29         | Oversized |
| 4XL  | 48        | 33         | 30         | Oversized |

## 🎨 Customization

### Colors

The design uses a consistent color palette defined in the Tailwind config:

- **Primary**: Dark gray (#1f2937)
- **Accent**: Tan (#D2B48C)
- **Success**: Green (#2ECC71)
- **Warning**: Yellow (#F1C40F)
- **Danger**: Red (#E74C3C)

### Styling

- Modify `css/style.css` for custom animations and effects
- Update Tailwind config in `index.html` for color changes
- Adjust SVG paths in `js/diagram.js` for diagram modifications

## 🔮 Future Enhancements

- [ ] Multiple shirt styles (polo, button-down, etc.)
- [ ] Image upload for comparison
- [ ] Multi-language support
- [ ] Advanced fitting algorithms
- [ ] Social sharing features
- [ ] Measurement history tracking

## 🧪 Testing

### Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

### Device Testing

- ✅ Desktop (1920x1080, 1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667, 414x896)

### Functionality Testing

- ✅ Form validation
- ✅ Size calculation accuracy
- ✅ Unit conversion
- ✅ Local storage persistence
- ✅ Responsive layout
- ✅ Interactive diagram

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines

1. Follow the existing code style
2. Add comments for complex logic
3. Test across different devices and browsers
4. Ensure responsive design works correctly

## 📞 Support

If you have any questions or need help:

- Open an issue on GitHub
- Check the console for helpful tips
- Review the browser's developer tools for debugging

## 🙏 Acknowledgments

- Built with [Tailwind CSS](https://tailwindcss.com/) for styling
- Icons provided by [Lucide](https://lucide.dev/)
- SVG graphics created with custom paths
- Inspired by the need for accurate fashion sizing

---

**Happy Fashion Shopping! 🛍️**

Find your perfect fit with precision measurements and expert recommendations.
