const apiKey = "https://api.openweathermap.org/data/2.5/weather?q=Madanapalle,IN&units=metric&appid=PASTE_YOUR_API_KEY_HERE
"; // Replace this with your own API key

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherDiv = document.getElementById("weatherResult");

// Run search on button click
searchBtn.addEventListener("click", () => fetchWeather());

// Run search when user presses Enter
cityInput.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        fetchWeather();
    }
});

async function fetchWeather() {
    const city = cityInput.value.trim();
    if (!city) {
        weatherDiv.innerHTML = "Please enter a city name.";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            weatherDiv.innerHTML = "City not found. Try again.";
            return;
        }

        // Build icon URL using the OpenWeather API response
        const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherDiv.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <img src="${iconUrl}" alt="Weather icon">
            <p>🌡️ Temp: ${data.main.temp}°C</p>
            <p>🌥️ ${data.weather[0].description}</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>💨 Wind: ${data.wind.speed} m/s</p>
        `;
    } catch (error) {
        weatherDiv.innerHTML = "Error fetching weather data.";
    }
}
