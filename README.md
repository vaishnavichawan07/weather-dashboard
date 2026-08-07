# 🌤️ Weather Dashboard

A responsive weather dashboard that provides real-time weather information and a 5-day forecast for any city using the OpenWeather API. The application features a clean, modern interface with dynamic weather icons, detailed weather metrics, and responsive layouts for desktop and mobile devices.

---

## 🌐 Live Demo

🔗 **Live Website:** https://vaishnavichawan07.github.io/weather-dashboard/

---

## ✨ Features

- 🔍 Search weather information by city name
- 🌍 Display current weather conditions in real time
- 📅 View a 5-day weather forecast
- 🌡️ Show temperature and "feels like" temperature
- 💧 Display humidity, pressure, wind speed, and visibility
- 🌅 Display sunrise time
- ☁️ Dynamic weather icons based on API data
- 🎨 Dynamic background updates based on weather conditions
- ⏳ Loading indicator while fetching weather data
- ❌ User-friendly error handling for invalid city names or network failures
- 📱 Fully responsive design for desktop, tablet, and mobile devices

## 📸 Screenshots

### 🏠 Home Page

![Home Page](assets/home.png)

### 🌤️ Current Weather

![Current Weather](assets/weather.png)

### 📅 5-Day Forecast

![Forecast](assets/forecast.png)

## 🛠️ Tech Stack

- **HTML5** — Semantic page structure
- **CSS3** — Flexbox, Grid, Media Queries, Animations
- **JavaScript (ES6+)** — DOM Manipulation, Async/Await
- **Fetch API** — HTTP requests
- **OpenWeather API** — Real-time weather and forecast data
- **Git & GitHub**
- **GitHub Pages** (Deployment)



## 📁 Project Structure

```text
weather-dashboard/
├── assets/
│   ├── home.png
│   └── forecast.png
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ Installation & Setup

No installation or build tools are required.

1. Clone the repository

```bash
git clone https://github.com/your-username/weather-dashboard.git
cd weather-dashboard
```

2. Open `index.html` directly in your browser, or use Live Server in VS Code.

---

## 🚀 Usage

1. Enter the name of a city.
2. Click the search button.
3. View the current weather information.
4. Scroll to view the 5-day forecast.
5. Search another city at any time.

---

## ⚙️ How It Works

- Accepts a city name from the user.
- Sends a request to the OpenWeather API using the Fetch API.
- Processes the JSON response asynchronously using `async/await`.
- Dynamically updates weather information in the DOM.
- Displays weather icons, current conditions, and forecast data.
- Handles invalid searches and network errors gracefully.

---

## 🔮 Future Enhancements

- 📍 Detect user's current location using Geolocation API
- ⭐ Save favorite cities using Local Storage
- 🌙 Dark Mode
- 🌡️ Temperature unit conversion (°C / °F)
- 🗺️ Interactive weather map
- 🌧️ Air quality and UV index
- ⏰ Hourly weather forecast

---

## 👤 Author

**Vaishnavi Chawan**

- GitHub: [@vaishnavichawan07](https://github.com/vaishnavichawan07)

---

