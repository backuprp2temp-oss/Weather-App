// ==========================================
// CONFIGURATION
// ==========================================
const API_KEY = "7a0ab23f3b80d532d17024d06659384e"; // Replace with your actual OpenWeatherMap API key
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// ==========================================
// DOM ELEMENTS
// ==========================================
const searchInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const statusContainer = document.getElementById("status-container");
const loadingSpinner = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const weatherContent = document.getElementById("weather-content");

// Weather Data Elements
const cityNameEl = document.getElementById("city-name");
const currentDateEl = document.getElementById("current-date");
const temperatureEl = document.getElementById("temperature");
const weatherIconEl = document.getElementById("weather-icon");
const weatherDescEl = document.getElementById("weather-description");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");
const cloudinessEl = document.getElementById("cloudiness");
const pressureEl = document.getElementById("pressure");

// ==========================================
// EVENT LISTENERS
// ==========================================
searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        handleSearch();
    }
});

// Initialize with user's location on startup, fallback to a default city
document.addEventListener("DOMContentLoaded", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                fetchWeatherByLocation(latitude, longitude);
            },
            (error) => {
                console.warn("Geolocation failed or denied. Falling back to London.", error);
                fetchWeather("London");
            }
        );
    } else {
        fetchWeather("London");
    }
});

// ==========================================
// MAIN FUNCTIONS
// ==========================================

function handleSearch() {
    const city = searchInput.value.trim();
    if (city !== "") {
        fetchWeather(city);
        searchInput.value = ""; // Clear input
        searchInput.blur();     // Remove focus to hide keyboard on mobile
    }
}

async function fetchWeather(city) {
    if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
        showError("Please set your OpenWeather API key in script.js");
        return;
    }

    showLoading();

    try {
        const response = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found. Please try again.");
            } else if (response.status === 401) {
                throw new Error("Invalid API key. Please check your OpenWeather API key.");
            }
            throw new Error("Failed to fetch weather data.");
        }

        const data = await response.json();
        updateUI(data);
    } catch (error) {
        showError(error.message);
    }
}

async function fetchWeatherByLocation(lat, lon) {
    if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
        showError("Please set your OpenWeather API key in script.js");
        return;
    }

    showLoading();

    try {
        const response = await fetch(`${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

        if (!response.ok) {
            if (response.status === 401) {
                throw new Error("Invalid API key. Please check your OpenWeather API key.");
            }
            throw new Error("Failed to fetch weather data for your location.");
        }

        const data = await response.json();
        updateUI(data);
    } catch (error) {
        showError(error.message);
    }
}

function updateUI(data) {
    // Hide status container, show weather content
    statusContainer.classList.add("hidden");
    weatherContent.classList.remove("hidden");

    // Format current date
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateEl.textContent = now.toLocaleDateString(undefined, options);

    // Update main info
    cityNameEl.textContent = `${data.name}, ${data.sys.country}`;
    temperatureEl.textContent = Math.round(data.main.temp);
    weatherDescEl.textContent = data.weather[0].description;

    // Update icon
    const iconCode = data.weather[0].icon;
    weatherIconEl.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
    weatherIconEl.classList.remove("hidden");

    // Update details
    humidityEl.textContent = `${data.main.humidity}%`;
    windSpeedEl.textContent = `${Math.round(data.wind.speed * 3.6)} km/h`; // Convert m/s to km/h
    cloudinessEl.textContent = `${data.clouds.all}%`;
    pressureEl.textContent = `${data.main.pressure} hPa`;

    // Optionally update background blobs based on weather condition
    updateBackgroundTheme(data.weather[0].main);
}

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function showLoading() {
    weatherContent.classList.add("hidden");
    statusContainer.classList.remove("hidden");
    errorMessage.classList.add("hidden");
    loadingSpinner.classList.remove("hidden");
}

function showError(message) {
    weatherContent.classList.add("hidden");
    statusContainer.classList.remove("hidden");
    loadingSpinner.classList.add("hidden");
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
}

function updateBackgroundTheme(weatherMain) {
    const root = document.documentElement;
    // Default theme (Clear/Clouds)
    let primary = "#6366f1";
    let secondary = "#a855f7";

    switch (weatherMain.toLowerCase()) {
        case 'clear':
            primary = "#f59e0b"; // Amber
            secondary = "#f97316"; // Orange
            break;
        case 'rain':
        case 'drizzle':
            primary = "#3b82f6"; // Blue
            secondary = "#0f172a"; // Slate
            break;
        case 'thunderstorm':
            primary = "#64748b"; // Slate
            secondary = "#4c1d95"; // Deep Purple
            break;
        case 'snow':
            primary = "#e0f2fe"; // Light blue
            secondary = "#ffffff"; // White
            break;
    }

    root.style.setProperty('--primary-accent', primary);
    root.style.setProperty('--secondary-accent', secondary);
}
