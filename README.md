# Weather App

A modern, responsive weather application built with HTML, CSS, and JavaScript that provides real-time weather information using the OpenWeather API.

## 🌟 Features

- **Real-time Weather Data**: Fetches current weather information including temperature, humidity, pressure, and wind speed
- **Dynamic Backgrounds**: Background images change automatically based on weather conditions (cloudy, rainy, clear, snowy, etc.)
- **Weather Icons**: Dynamic Font Awesome icons that update according to current weather status
- **Hourly Forecast**: Displays temperature forecast for the next 24 hours in a horizontal scrollable view
- **Detailed Information**: Shows precipitation, humidity, wind speed, and UV index
- **City Search**: Search weather for any city worldwide with instant results
- **Google Integration**: Click the share icon to search the city on Google
- **Input Validation**: Prevents empty searches and provides alerts for invalid city names
- **Modern UI/UX**: Clean, card-based design with gradient backgrounds and smooth animations
- **Mobile Responsive**: Fully optimized for all device sizes

## 🚀 Live Demo

**GitHub Pages**: [https://Pavan17gowda.github.io/weather-app/](https://Pavan17gowda.github.io/weather-app/)

## 🛠️ Technologies Used

- HTML5
- CSS3 (with Flexbox, animations, and gradient effects)
- JavaScript (ES6+)
- OpenWeather API (Current Weather & Forecast)
- Font Awesome Icons
- SweetAlert for notifications
- Google Fonts (Poppins)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/Pavan17gowda/weather-app.git
```

2. Navigate to the project directory:
```bash
cd weather-app
```

3. Open `index.html` in your web browser or use a local server

## 🔑 API Setup

This app uses the OpenWeather API. To use your own API key:

1. Sign up at [OpenWeather](https://openweathermap.org/api)
2. Get your free API key
3. Update the API key in `script.js`:
```javascript
const weatherApi = {
    key: 'YOUR_API_KEY_HERE',
    baseUrl: 'https://api.openweathermap.org/data/2.5/weather',
    forecastUrl: 'https://api.openweathermap.org/data/2.5/forecast'
}
```

## 💡 Usage

1. Enter a city name in the search box
2. Click the "Search" button or press Enter
3. View the weather information displayed in a beautiful card layout
4. Scroll horizontally to see the hourly forecast
5. Click the share icon next to the city name to search it on Google

## 🎨 Design Features

- Orange/red gradient card design for weather display
- Glass-morphism effect on the search container
- Smooth fade-in animations
- Hover effects on buttons
- Responsive layout that adapts to all screen sizes
- Dynamic weather-based background images

## 📱 Screenshots

The app displays:
- City name and country code
- Current weather description and time
- Large temperature display with weather icon
- Precipitation, humidity, wind speed, and UV index
- Horizontal hourly forecast with temperatures and times

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/Pavan17gowda/weather-app/issues).

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Pavan Gowda**

- GitHub: [@Pavan17gowda](https://github.com/Pavan17gowda)
- Repository: [weather-app](https://github.com/Pavan17gowda/weather-app)

## ⭐ Show your support

Give a ⭐️ if you like this project!

## 🙏 Acknowledgments

- Weather data provided by [OpenWeather API](https://openweathermap.org/)
- Icons from [Font Awesome](https://fontawesome.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)
