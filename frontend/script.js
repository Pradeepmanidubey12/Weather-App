// Keep this URL pointed at your deployed Render backend before publishing.
const API_BASE_URL = "https://skycast-weather-api-u536.onrender.com";

const searchForm = document.querySelector(".search");
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherSection = document.querySelector(".weather");
const errorMessage = document.querySelector(".error");
const loadingMessage = document.querySelector(".loading");

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
    weatherSection.style.display = "none";
}

async function checkWeather(city) {
    const trimmedCity = city.trim();

    if (!trimmedCity) {
        showError("Please enter a city name.");
        searchBox.focus();
        return;
    }

    errorMessage.style.display = "none";
    loadingMessage.style.display = "block";
    weatherSection.style.display = "none";
    searchBtn.disabled = true;

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/weather?city=${encodeURIComponent(trimmedCity)}`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to find weather for this city.");
        }

        document.querySelector(".city").textContent = data.name;
        document.querySelector(".temp").textContent =
            `${Math.round(data.main.temp)}°C`;
        document.querySelector(".humidity").textContent =
            `${data.main.humidity}%`;
        document.querySelector(".wind").textContent =
            `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

        const weatherCondition = data.weather?.[0]?.main;
        const weatherDescription = data.weather?.[0]?.description || weatherCondition || "Current conditions";

        const weatherImages = {
            Clouds: "images/clouds.png",
            Clear: "images/clear.png",
            Rain: "images/rain.png",
            Drizzle: "images/drizzle.png",
            Snow: "images/snow.png",
            Mist: "images/mist.png",
            Haze: "images/mist.png",
            Fog: "images/mist.png"
        };

        weatherIcon.src = weatherImages[weatherCondition] || "images/clouds.png";
        weatherIcon.alt = weatherDescription;
        document.querySelector(".description").textContent = weatherDescription;

        weatherSection.style.display = "block";
        errorMessage.style.display = "none";
    } catch (error) {
        showError(error.message || "Something went wrong. Please try again.");
        console.error("Weather request failed:", error);
    } finally {
        loadingMessage.style.display = "none";
        searchBtn.disabled = false;
    }
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    checkWeather(searchBox.value);
});
