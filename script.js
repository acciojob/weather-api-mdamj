//your JS code here. If required.
const button= document.getElementById("weatherBtn");
const weatherData=document.getElementById("weatherData")
button.addEventListener("click",fetchWeather);
async function fetchWeather(){
const response= await fetch("https://openweathermap.org/api");
const data=await response.json();
weatherData.textContent='Current weather in London: ${data[0].description}';
}
    