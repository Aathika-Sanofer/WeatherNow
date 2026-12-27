
// 1. Sample Current Weather Data
const sampleWeather = {
    city: "Chennai",
    country: "India",
    temperature: 30,
    condition: "Sunny",
    humidity: 65,
    windSpeed: 12
};

// 2. Get Weather Emoji
function getWeatherEmoji(condition) {
    const weatherEmojis = {
        "Sunny": "☀️",
        "Cloudy": "☁️",
        "Rainy": "🌧️",
        "Partly Cloudy": "🌤️",
        "Snowy": "❄️",
        "Thunderstorm": "⛈️",
        "Foggy": "🌫️"
    };

    return weatherEmojis[condition] || "☁️";
}

// 3. Store Weather Data
let currentUnit = "C";
let currentWeather = sampleWeather;
let currentForecast = [];

// 4. Saved Cities
let savedCities = JSON.parse(
    localStorage.getItem("savedCities") || "[]"
);

// 5. Convert Celsius to Fahrenheit
function toFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

// 6. Format Temperature
function formatTemperature(celsius) {
    if (currentUnit === "F") {
        return toFahrenheit(celsius).toFixed(1) + "°F";
    }

    return Number(celsius).toFixed(1) + "°C";
}

// 7. Save Last Searched City
function saveLastCity(city) {
    localStorage.setItem("lastSearchedCity", city);
}

// 8. Render Current Weather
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

    updateSaveButton();
}

// 9. Render Seven Days Forecast
function renderForecast(data) {
    const forecastContainer =
        document.getElementById("forecastContainer");

    forecastContainer.innerHTML = "";

    data.forEach(function(day) {
        const card = document.createElement("div");

        card.className = "forecast-card";

        card.innerHTML = `
            <h3>${day.day}</h3>
            <p class="icon">${getWeatherEmoji(day.condition)}</p>
            <p>${formatTemperature(day.max)} / ${formatTemperature(day.min)}</p>
        `;

        forecastContainer.appendChild(card);
    });
}

// 10. Temperature Toggle
document.getElementById("tempToggle").addEventListener("click", function() {
    currentUnit = currentUnit === "C" ? "F" : "C";

    this.textContent =
        currentUnit === "C" ? "Switch to °F" : "Switch to °C";

    renderCurrent(currentWeather);
    renderForecast(currentForecast);
});

// 11. Get Coordinates
async function getCoordinates(city) {
    const url =
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to fetch city details");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found!");
    }

    return {
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude,
        country: data.results[0].country || "",
        name: data.results[0].name
    };
}

// 12. Get Weather Data
async function getWeather(latitude, longitude) {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=7`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to fetch weather data");
    }

    return await response.json();
}

// 13. Convert Weather Code
function getWeatherCondition(code) {
    code = Number(code);

    if (code === 0) return "Sunny";

    if (code === 1 || code === 2) {
        return "Partly Cloudy";
    }

    if (code === 3) return "Cloudy";

    if ([45, 48].includes(code)) {
        return "Foggy";
    }

    if ([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
        return "Rainy";
    }

    if ([71, 73, 75, 77, 85, 86].includes(code)) {
        return "Snowy";
    }

    if ([95, 96, 99].includes(code)) {
        return "Thunderstorm";
    }

    return "Cloudy";
}

// 14. Load Weather for Any City
async function loadWeather(city) {
    const coordinates = await getCoordinates(city);

    const data = await getWeather(
        coordinates.latitude,
        coordinates.longitude
    );

    const current = data.current;
    const daily = data.daily;

    currentWeather = {
        city: coordinates.name,
        country: coordinates.country,
        temperature: current.temperature_2m,
        condition: getWeatherCondition(current.weather_code),
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m
    };

    currentForecast = daily.time.map(function(date, index) {
        return {
            day: new Date(date).toLocaleDateString("en-US", {
                weekday: "long",
                timeZone: "UTC"
            }),
            condition: getWeatherCondition(daily.weather_code[index]),
            max: daily.temperature_2m_max[index],
            min: daily.temperature_2m_min[index]
        };
    });

    renderCurrent(currentWeather);
    renderForecast(currentForecast);

    saveLastCity(coordinates.name);
}

// 15. Update Save City Button
function updateSaveButton() {
    const saveButton = document.getElementById("saveCityBtn");

    const alreadySaved = savedCities.some(function(city) {
        return city.toLowerCase() === currentWeather.city.toLowerCase();
    });

    saveButton.textContent = alreadySaved
        ? "❤️ Saved"
        : "❤️ Save City";

    saveButton.disabled = alreadySaved;
}

// 16. Save Current City
document.getElementById("saveCityBtn").addEventListener("click", function() {
    const city = currentWeather.city;

    const alreadySaved = savedCities.some(function(savedCity) {
        return savedCity.toLowerCase() === city.toLowerCase();
    });

    if (alreadySaved) {
        return;
    }

    savedCities.push(city);

    localStorage.setItem(
        "savedCities",
        JSON.stringify(savedCities)
    );

    renderSavedCities();
    updateSaveButton();
});

// 17. Render Saved Cities
function renderSavedCities() {
    const container =
        document.getElementById("savedCitiesContainer");

    container.innerHTML = "";

    if (savedCities.length === 0) {
        container.textContent = "No saved cities yet.";
        return;
    }

    savedCities.forEach(function(city) {
        const chip = document.createElement("div");

        chip.className = "saved-city-chip";

        const cityButton = document.createElement("button");

        cityButton.type = "button";
        cityButton.textContent = city;
        cityButton.setAttribute(
            "aria-label",
            "Load weather for " + city
        );

        cityButton.addEventListener("click", async function() {
            await loadSavedCity(city);
        });

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.textContent = "×";
        removeButton.className = "remove-city-btn";

        removeButton.setAttribute(
            "aria-label",
            "Remove " + city + " from saved cities"
        );

        removeButton.addEventListener("click", function() {
            removeSavedCity(city);
        });

        chip.appendChild(cityButton);
        chip.appendChild(removeButton);

        container.appendChild(chip);
    });
}

// 18. Load Saved City
async function loadSavedCity(city) {
    const errorBox = document.getElementById("searchError");

    errorBox.textContent = "Loading weather...";

    try {
        await loadWeather(city);
        errorBox.textContent = "";
    } catch (error) {
        errorBox.textContent = "Unable to load saved city weather.";
        console.log(error);
    }
}

// 19. Remove Saved City
function removeSavedCity(city) {
    savedCities = savedCities.filter(function(savedCity) {
        return savedCity.toLowerCase() !== city.toLowerCase();
    });

    localStorage.setItem(
        "savedCities",
        JSON.stringify(savedCities)
    );

    renderSavedCities();
    updateSaveButton();
}

// 20. City Search
document.querySelector(".search-form").addEventListener("submit", async function(event) {
    event.preventDefault();

    const input = document.getElementById("city");
    const errorBox = document.getElementById("searchError");

    const city = input.value.trim();

    if (city === "") {
        errorBox.textContent = "Please enter a city name.";
        return;
    }

    errorBox.textContent = "Loading weather...";

    try {
        await loadWeather(city);

        errorBox.textContent = "";
        input.value = "";

    } catch (error) {
        errorBox.textContent =
            error.message === "City not found!"
                ? "City not found. Please try another city."
                : "Unable to load weather. Please try again.";

        console.log(error);
    }
});

// 21. Initialize Dashboard
renderSavedCities();

const lastCity =
    localStorage.getItem("lastSearchedCity") || "Chennai";

loadWeather(lastCity).catch(function(error) {
    document.getElementById("searchError").textContent =
        "Unable to load weather. Please check your internet connection.";

    console.log("Weather loading error:", error);
});