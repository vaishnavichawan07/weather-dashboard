// ==========================
// OpenWeather API
// ==========================

const apiKey = "211b39d1da9903d63dd1d54e21e2de81";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
const FORECAST_URL = "https://api.openweathermap.org/data/2.5/forecast";

// ==========================
// HTML Elements
// ==========================

const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");

const temperature = document.getElementById("temperature");
const cityName = document.getElementById("cityName");
const description = document.getElementById("description");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const sunrise = document.getElementById("sunrise");

const day = document.getElementById("day");
const todayDate = document.getElementById("todayDate");
const weatherIcon = document.querySelector(".weather-icon");

const forecastContainer = document.getElementById("forecastContainer");
const loader = document.getElementById("loader");
const errorMessage = document.getElementById("errorMessage");

// ==========================
// Current Date
// ==========================

const now = new Date();

day.textContent = now.toLocaleDateString("en-US", {
    weekday: "long"
});

todayDate.textContent = now.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric"
});

// ==========================
// Current Weather
// ==========================

async function getWeather(city) {

    try {

        const url =
            `${BASE_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

        loader.classList.remove("hidden");
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            loader.classList.add("hidden");
            errorMessage.classList.remove("hidden");

            setTimeout(() => {
                errorMessage.classList.add("hidden");
            }, 3000);
            return;
        }

        // Temperature
        temperature.textContent =
            `${Math.round(data.main.temp)}°C`;

        // City
        cityName.textContent =
            `${data.name}, ${data.sys.country}`;

        // Description
        description.textContent =
            data.weather[0].description;

        // Details
        feelsLike.textContent =
            `${Math.round(data.main.feels_like)}°C`;

        humidity.textContent =
            `${data.main.humidity}%`;

        wind.textContent =
            `${data.wind.speed} km/h`;

        pressure.textContent =
            `${data.main.pressure} hPa`;

        visibility.textContent =
            `${data.visibility / 1000} km`;

        // Sunrise
        const sunriseTime =
            new Date(data.sys.sunrise * 1000);

        sunrise.textContent =
            sunriseTime.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

        // Weather Icon
        const icon = data.weather[0].icon;

        weatherIcon.innerHTML = `
            <img
                src="https://openweathermap.org/img/wn/${icon}@4x.png"
                alt="Weather Icon">
        `;
        // Change Background
        changeBackground(data.weather[0].main);
        // Load Forecast
        getForecast(city);
        loader.classList.add("hidden");
    }

    catch (error) {

        loader.classList.add("hidden");

        console.error(error);

        errorMessage.textContent = "Something went wrong!";
        errorMessage.classList.remove("hidden");

        setTimeout(() => {
            errorMessage.classList.add("hidden");
        }, 3000);
    }

}

// ==========================
// Forecast API
// ==========================

async function getForecast(city) {

    try {

        const url =
            `${FORECAST_URL}?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;

        const response = await fetch(url);

        const data = await response.json();

        if (!response.ok) {

            return;

        }

        displayForecast(data.list);

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================
// Display Forecast
// ==========================

function displayForecast(list) {

    forecastContainer.innerHTML = "";

    const dailyForecast = {};

    list.forEach(item => {

        const date = item.dt_txt.split(" ")[0];

        if (
            !dailyForecast[date] &&
            item.dt_txt.includes("12:00:00")
        ) {

            dailyForecast[date] = item;

        }

    });

    Object.values(dailyForecast)
        .slice(0, 5)
        .forEach(day => {

            const dayName =
                new Date(day.dt_txt)
                    .toLocaleDateString("en-US", {
                        weekday: "short"
                    });

            const icon = day.weather[0].icon;

            const temp =
                Math.round(day.main.temp);

            forecastContainer.innerHTML += `

            <div class="forecast-card">

                <h3>${dayName}</h3>

                <img
    class="forecast-icon"
    src="https://openweathermap.org/img/wn/${icon}@2x.png"
    alt="Forecast Icon">

                <h2>${temp}°C</h2>

                <p>${day.weather[0].main}</p>

            </div>

            `;

        });

}
function changeBackground(weather) {

    document.body.className = "";

    switch (weather.toLowerCase()) {

        case "clear":
            document.body.classList.add("clear");
            break;

        case "clouds":
            document.body.classList.add("clouds");
            break;

        case "rain":
            document.body.classList.add("rain");
            break;

        case "drizzle":
            document.body.classList.add("drizzle");
            break;

        case "thunderstorm":
            document.body.classList.add("thunderstorm");
            break;

        case "snow":
            document.body.classList.add("snow");
            break;

        case "mist":
        case "fog":
        case "haze":
            document.body.classList.add("mist");
            break;

        default:
            document.body.classList.add("clear");
    }

}

// ==========================
// Search Button
// ==========================

searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city !== "") {

        getWeather(city);

    }

});

// ==========================
// Enter Key
// ==========================

cityInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        getWeather(cityInput.value.trim());

    }

});

// ==========================
// Default City
// ==========================
function getCurrentLocation() {

    if (!navigator.geolocation) {
        getWeather("Belagavi");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {

        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const url =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

        try {

            const response = await fetch(url);
            const data = await response.json();

            getWeather(data.name);

        } catch {

            getWeather("Belagavi");

        }

    }, () => {

        getWeather("Belagavi");

    });

}
getCurrentLocation();