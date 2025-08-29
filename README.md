# 🌌 Cosmic Observatory - Astronomical Calendar & ISS Tracker

A beautiful, modern Flask web application that provides astronomical calculations and real-time ISS tracking from Kodaikanal, India. Features a stunning space-themed UI with smooth animations and comprehensive celestial event data.

## ✨ Features

### 🌠 Astronomical Calendar
- **Celestial Object Tracking**: Sun, Moon, and all major planets
- **Rise/Set Times**: Precise calculations for when objects appear and disappear
- **Directional Data**: Azimuth and elevation information
- **Visibility Status**: Real-time visibility indicators
- **Lunar Phases**: Detailed moon phase information with illumination percentage

### 🛰️ ISS Tracker
- **Live Tracking**: Real-time International Space Station location
- **Interactive Map**: Embedded ISS tracking interface
- **Status Monitoring**: Live status indicators

### 🎨 Modern UI/UX
- **Space Theme**: Beautiful cosmic design with animated backgrounds
- **Smooth Animations**: CSS animations and JavaScript interactions
- **Responsive Design**: Works perfectly on all devices
- **Interactive Elements**: Hover effects, loading states, and notifications
- **Accessibility**: Keyboard shortcuts and focus management

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip (Python package installer)

### Installation

1. **Clone or download the project**
   ```bash
   cd "imd viewer meuseum"
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

## 📁 Project Structure

```
imd viewer meuseum/
├── app.py                 # Main Flask application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── css/
    │   └── styles.css    # Main stylesheet with animations
    └── js/
        └── app.js        # JavaScript functionality
```

## 🎯 How to Use

### 1. Select a Date
- Use the date picker to select any date
- The app will automatically set today's date as default

### 2. View Sky Events
- Click "Show Sky Events" to calculate celestial positions
- View comprehensive data including rise/set times and directions
- Check visibility status for each celestial object

### 3. Track ISS
- The ISS tracker shows real-time location
- Monitor live status indicators
- Interactive map integration

### 4. Keyboard Shortcuts
- `Ctrl + Enter`: Fetch sky events for selected date

## 🌍 Location Information

- **Location**: Kodaikanal, Tamil Nadu, India
- **Latitude**: 10.2306°N
- **Longitude**: 77.4686°E
- **Elevation**: 2,343 meters (7,687 feet)
- **Timezone**: Asia/Kolkata (IST)

## 🔧 Technical Details

### Backend
- **Framework**: Flask 2.3.3
- **Astronomical Calculations**: PyEphem library
- **Timezone Handling**: pytz library
- **API Endpoints**: RESTful JSON APIs

### Frontend
- **HTML5**: Semantic markup with modern standards
- **CSS3**: Advanced animations, gradients, and responsive design
- **JavaScript**: ES6+ with modern browser APIs
- **Fonts**: Inter and Space Grotesk for optimal readability

### Animations & Effects
- **Background**: Animated stars, twinkling, and clouds
- **UI Elements**: Smooth transitions, hover effects, and loading states
- **Interactive**: Mouse trail effects and parallax scrolling
- **Responsive**: Adaptive animations for different screen sizes

## 🎨 Design Features

### Visual Elements
- **Color Scheme**: Deep space blues with accent colors
- **Typography**: Modern, readable fonts with proper hierarchy
- **Icons**: Emoji and Unicode symbols for celestial objects
- **Layout**: Card-based design with proper spacing

### Animations
- **Entrance Effects**: Staggered card animations
- **Loading States**: Custom loading animations
- **Hover Effects**: Interactive element feedback
- **Background**: Continuous space animations

## 📱 Responsive Design

The application is fully responsive and works on:
- **Desktop**: Full feature set with optimal layout
- **Tablet**: Adapted layout for medium screens
- **Mobile**: Touch-friendly interface with mobile-optimized design

## 🔍 API Endpoints

- `GET /` - Main application page
- `GET /api/sky-events?selected_date=YYYY-MM-DD` - Celestial event data
- `GET /api/current-time` - Current IST time
- `GET /api/location-info` - Location details
- `GET /health` - Health check endpoint

## 🛠️ Customization

### Changing Location
To use a different location, modify the constants in `app.py`:
```python
LAT, LON, ELEV = YOUR_LAT, YOUR_LON, YOUR_ELEVATION
IST = pytz.timezone("YOUR_TIMEZONE")
```

### Styling
- Modify `static/css/styles.css` for visual changes
- Update color variables in CSS for theme customization
- Adjust animation timings and effects

### Functionality
- Extend `static/js/app.js` for additional features
- Add new API endpoints in `app.py`
- Modify the HTML template in `templates/index.html`

## 🚀 Deployment

### Local Development
```bash
python app.py
```

### Production Deployment
For production deployment, consider:
- Using a production WSGI server (Gunicorn, uWSGI)
- Setting up environment variables
- Configuring proper logging
- Using a reverse proxy (Nginx)

## 📊 Performance Features

- **Lazy Loading**: Images and iframes load on demand
- **Efficient Animations**: CSS transforms and opacity for smooth performance
- **Optimized API**: Minimal data transfer with JSON responses
- **Caching**: Browser-level caching for static assets

## 🔒 Security Features

- **Input Validation**: Date format validation
- **Error Handling**: Graceful error handling and user feedback
- **XSS Protection**: Flask's built-in security features
- **CSRF Protection**: Form validation and security

## 🌟 Future Enhancements

Potential features for future versions:
- **Weather Integration**: Cloud cover and visibility conditions
- **User Accounts**: Save favorite dates and locations
- **Export Features**: PDF reports and data export
- **Mobile App**: Native mobile application
- **Social Features**: Share astronomical events
- **Advanced Calculations**: More celestial objects and events

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **PyEphem**: For accurate astronomical calculations
- **Flask**: For the web framework
- **Google Fonts**: For beautiful typography
- **N2YO**: For ISS tracking data

## 📞 Support

If you encounter any issues or have questions:
1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure the correct Python version is being used
4. Check that all files are in the correct directory structure

---

**Happy stargazing! 🌌✨**
