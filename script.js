// 1. Sample Current Weather Data
const sampleWeather = {
    city: "Chennai",
    country: "India",
    temperature: 30,
    condition: "Sunny",
    humidity: 65,
    windSpeed: 12
};

// 2. Seven Days Forecast Data
const forecastData = [
    { day: "Monday", condition: "Sunny", max: 32, min: 26 },
    { day: "Tuesday", condition: "Partly Cloudy", max: 31, min: 25 },
    { day: "Wednesday", condition: "Cloudy", max: 29, min: 24 },
    { day: "Thursday", condition: "Rainy", max: 28, min: 23 },
    { day: "Friday", condition: "Partly Cloudy", max: 30, min: 25 },
    { day: "Saturday", condition: "Sunny", max: 33, min: 27 },
    { day: "Sunday", condition: "Partly Cloudy", max: 31, min: 26 }
];

// Weather Data for Different Cities
const cityWeatherData = {
    chennai: {
        city: "Chennai",
        country: "India",
        temperature: 30,
        condition: "Sunny",
        humidity: 65,
        windSpeed: 12
    },

    madurai: {
        city: "Madurai",
        country: "India",
        temperature: 34,
        condition: "Sunny",
        humidity: 55,
        windSpeed: 10
    },

    coimbatore: {
        city: "Coimbatore",
        country: "India",
        temperature: 27,
        condition: "Cloudy",
        humidity: 70,
        windSpeed: 8
    },

    bengaluru: {
        city: "Bengaluru",
        country: "India",
        temperature: 25,
        condition: "Rainy",
        humidity: 80,
        windSpeed: 15
    },

    trichy: {
        city: "Trichy",
        country: "India",
        temperature: 32,
        condition: "Sunny",
        humidity: 60,
        windSpeed: 11
    }
};

// 3. Get Weather Emoji
function getWeatherEmoji(condition) {

    const weatherEmojis = {
        "Sunny": "☀️",
        "Cloudy": "☁️",
        "Rainy": "🌧️",
        "Partly Cloudy": "🌤️"
    };

    return weatherEmojis[condition] || "🌡️";
}

// 4. Store Temperature Unit
let currentUnit = "C";

// 5. Convert Celsius to Fahrenheit
function toFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

// 6. Format Temperature
function formatTemperature(celsius) {

    if (currentUnit === "F") {
        return toFahrenheit(celsius).toFixed(1) + "°F";
    }

    return celsius + "°C";
}

// 7. Render Current Weather
function renderCurrent(data) {

    document.getElementById("cityName").textContent =
        data.city + ", " + data.country;

    document.getElementById("weatherIcon").textContent =
        getWeatherEmoji(data.condition);

    document.getElementById("currentTemp").textContent =
        formatTemperature(data.temperature);

    document.getElementById("condition").textContent =
        data.condition;

    document.getElementById("windSpeed").textContent =
        data.windSpeed;

    document.getElementById("humidity").textContent =
        data.humidity;
}

// 8. Render Seven Days Forecast
function renderForecast(data) {

    const forecastContainer =
        document.getElementById("forecastContainer");

    forecastContainer.innerHTML = "";

    data.forEach(function(day) {

        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${day.day}</h3>
            <p>${getWeatherEmoji(day.condition)}</p>
            <p>${formatTemperature(day.max)} / ${formatTemperature(day.min)}</p>
        `;

        forecastContainer.appendChild(card);

    });
}

// 9. Temperature Toggle Button
document.getElementById("tempToggle").addEventListener("click", function() {

    if (currentUnit === "C") {
        currentUnit = "F";
        this.textContent = "Switch to °C";
    } else {
        currentUnit = "C";
        this.textContent = "Switch to °F";
    }

    renderCurrent(currentWeather);
    renderForecast(forecastData);

});



// 11. Initialize Weather Dashboard
renderCurrent(currentWeather);
renderForecast(forecastData);