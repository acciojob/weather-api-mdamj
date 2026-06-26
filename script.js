//your JS code here. If required.
const button = document.getElementById("weatherBtn");
const weatherData = document.getElementById("weatherData");

button.addEventListener("click", getWeather);

async function getWeather() {
    try {
        const response = await fetch("https://openweathermap.org/api");

        const data = await response.json();

        weatherData.textContent =`Current weather in London: ${data.description}`;
    } catch (error) {
        weatherData.textContent = "Unable to fetch weather data.";
        console.log(error);
    }
}
    