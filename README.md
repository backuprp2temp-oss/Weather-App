# 🌤️ Aero Weather - Modern Glassmorphism Weather App

A sleek, modern weather application built with vanilla HTML, CSS, and JavaScript. Aero Weather features a stunning glassmorphism UI with dynamic animated backgrounds that adapt to current weather conditions, providing real-time weather updates for any location worldwide.

![Weather App Preview](https://img.shields.io/badge/UI-Glassmorphism-6366f1?style=for-the-badge&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20JS-f7df1e?style=for-the-badge&logo=javascript)
![API](https://img.shields.io/badge/API-OpenWeatherMap-0ea5e9?style=for-the-badge&logo=openweather)

---

## ✨ Features

- **🔍 Smart Search**: Search for weather in any city worldwide with instant results
- **📍 Geolocation Support**: Automatically detects and displays weather for your current location
- **🎨 Dynamic Theming**: Background colors and accents automatically adjust based on weather conditions (clear, rain, snow, thunderstorm, etc.)
- **🌡️ Comprehensive Weather Data**:
  - Current temperature (Celsius)
  - Weather condition with animated icons
  - Humidity percentage
  - Wind speed (km/h)
  - Cloudiness percentage
  - Atmospheric pressure (hPa)
- **📱 Fully Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **💎 Glassmorphism UI**: Modern frosted glass aesthetic with backdrop blur effects
- **🎭 Animated Background Blobs**: Floating, morphing gradient blobs for a premium visual experience
- **⚡ Fast & Lightweight**: Zero dependencies, pure vanilla JavaScript for optimal performance
- **🔔 Error Handling**: Clear error messages for invalid cities, API issues, and location access denials
- **📅 Date Display**: Shows current date with formatted output

---

## 🚀 Live Demo

[View Live Demo](https://your-username.github.io/Weather-App) *(Update with your deployment URL)*

---

## 📸 Screenshots

**Clear Weather Theme:**
- Warm amber and orange gradient blobs
- Clean glassmorphic interface

**Rainy Weather Theme:**
- Cool blue and slate color scheme
- Atmospheric dark mood

**Snow Weather Theme:**
- Light blue and white palette
- Bright, clean aesthetic

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Styling, animations, glassmorphism effects, CSS variables |
| **JavaScript (ES6+)** | API integration, DOM manipulation, async/await, geolocation |
| **OpenWeatherMap API** | Real-time weather data |
| **Boxicons** | Modern, clean icon set |
| **Google Fonts (Outfit)** | Typography |

---

## 📦 Project Structure

```
Weather-App/
├── index.html          # Main HTML structure
├── style.css           # All styling, animations, and responsive design
├── script.js           # JavaScript logic and API calls
└── README.md           # Project documentation
```

---

## ⚙️ Setup & Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- An **OpenWeatherMap API key** (free to get)
- Any code editor (VS Code, Sublime, etc.) - *optional*
- Local server for development (Live Server extension recommended)

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/Weather-App.git
   cd Weather-App
   ```

2. **Get your OpenWeatherMap API Key**
   - Visit [OpenWeatherMap](https://openweathermap.org/)
   - Create a free account
   - Navigate to **My API Keys**
   - Generate or copy your API key

3. **Configure the API Key**
   - Open `script.js`
   - Find line 2: `const API_KEY = "your_api_key_here";`
   - Replace with your actual API key:
     ```javascript
     const API_KEY = "your_actual_api_key_here";
     ```

4. **Run the Application**
   
   **Option A: Using VS Code Live Server (Recommended)**
   - Install the "Live Server" extension in VS Code
   - Right-click on `index.html` and select "Open with Live Server"
   
   **Option B: Direct File Opening**
   - Simply double-click `index.html` to open in your browser
   
   **Option C: Python HTTP Server**
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`

---

## 🎨 Dynamic Weather Themes

The app automatically adjusts its color palette based on weather conditions:

| Weather Condition | Primary Color | Secondary Color |
|-------------------|---------------|-----------------|
| ☀️ Clear | Amber (#f59e0b) | Orange (#f97316) |
| 🌧️ Rain / Drizzle | Blue (#3b82f6) | Slate (#0f172a) |
| ⛈️ Thunderstorm | Slate (#64748b) | Deep Purple (#4c1d95) |
| ❄️ Snow | Light Blue (#e0f2fe) | White (#ffffff) |
| ☁️ Clouds (Default) | Indigo (#6366f1) | Purple (#a855f7) |

---

## 💻 API Endpoints Used

### Current Weather Data
```
GET https://api.openweathermap.org/data/2.5/weather
```

**Query Parameters:**
- `q` - City name (e.g., `London`)
- `lat` - Latitude coordinate
- `lon` - Longitude coordinate
- `appid` - Your API key
- `units=metric` - Temperature in Celsius

**Example Request:**
```
https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric
```

---

## 🎯 How to Use

1. **On First Load**: The app will request location access to show weather for your current area
   - Click **Allow** for location-based weather
   - Click **Block** to fall back to London (default city)

2. **Search for a City**:
   - Type a city name in the search bar
   - Press **Enter** or click the **Search** button
   - View the updated weather information

3. **Understanding the UI**:
   - **Top**: City name and current date
   - **Center**: Large temperature display with weather icon
   - **Below**: Weather description (e.g., "light rain", "clear sky")
   - **Bottom Grid**: Four detail cards showing humidity, wind speed, cloudiness, and pressure

---

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 88+ | ✅ Fully Supported |
| Firefox | 85+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 88+ | ✅ Fully Supported |
| Opera | 74+ | ✅ Fully Supported |

---

## 🔧 Customization

### Change Default City
In `script.js`, modify the fallback city in the geolocation error handler:
```javascript
fetchWeather("YourCity"); // Replace "London" with your preferred default
```

### Add More Weather Details
Extend the `updateUI()` function in `script.js` to display additional data from the API response:
```javascript
// Example: Add visibility
document.getElementById("visibility").textContent = `${data.visibility / 1000} km`;
```

### Modify Color Themes
Edit the `updateBackgroundTheme()` function in `script.js` to customize colors for each weather condition.

### CSS Variables
All major styles are controlled via CSS variables in `:root` (line 1-10 in `style.css`):
```css
:root {
    --bg-dark: #0a0a0f;
    --primary-accent: #6366f1;
    --secondary-accent: #a855f7;
    --border-radius: 24px;
    /* ... and more */
}
```

---

## 📱 Responsive Design

The app is fully responsive with breakpoints optimized for:
- **Desktop**: Full layout with 2-column detail grid
- **Tablet**: Adjusted spacing and font sizes
- **Mobile (< 400px)**: Single-column detail grid, reduced font sizes

---

## 🔐 Security Notes

⚠️ **Important**: The API key is exposed in client-side JavaScript, which is not recommended for production applications.

**Best Practices:**
- Use environment variables in production
- Implement a backend proxy to hide the API key
- Restrict your API key to specific HTTP referrers in OpenWeatherMap dashboard
- Never commit your real API key to public repositories

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the Project**
2. **Create your Feature Branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your Changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the Branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

### Ideas for Contributions
- Add 5-day weather forecast
- Implement temperature unit toggle (°C/°F)
- Add saved/favorite locations feature
- Implement dark/light mode toggle
- Add air quality index
- Create PWA (Progressive Web App) support
- Add weather animations (rain drops, snowflakes)

---

## 🐛 Known Issues & Limitations

- API key is exposed in client-side code (see Security Notes)
- Requires internet connection for weather data
- Geolocation may not work on all devices/browsers
- Weather icons are sourced from OpenWeatherMap (limited selection)

---

## 📜 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2026 Aero Weather

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Acknowledgments

- **OpenWeatherMap** - For providing free weather API
- **Boxicons** - For beautiful, modern icons
- **Google Fonts** - For the Outfit font family
- **Weather Icons** - Provided by OpenWeatherMap

---

## 📧 Contact & Support

- **Repository**: [GitHub](https://github.com/backuprp2temp-oss/Weather-App)
- **Issues**: [Report a Bug](https://github.com/backuprp2temp-oss/Weather-App/issues)
- **Feature Requests**: [Submit an Issue](https://github.com/backuprp2temp-oss/Weather-App/issues)

---

<div align="center">
  <p>Made with ❤️ and ☕</p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>
