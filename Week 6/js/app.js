import { fetchWeatherData } from "./api.js";
import { saveCity, getCity } from "./storage.js";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const loadingText = document.getElementById("loading");
const errorText = document.getElementById("error");

// Display weather data on UI
function displayWeather(data) {
  weatherResult.style.display = "block";
  weatherResult.innerHTML = `
    <h2>${data.city}</h2>
    <p>Temperature: ${data.temperature} °C</p>
    <p>Condition: ${data.condition}</p>
  `;
}

// Fetch and show weather
async function getWeather(city) {
  loadingText.innerText = "Fetching weather...";
  errorText.innerText = "";
  weatherResult.style.display = "none";

  try {
    const data = await fetchWeatherData(city);
    displayWeather(data);
    saveCity(city);
  } catch (error) {
    errorText.innerText = error.message || "Something went wrong";
  } finally {
    loadingText.innerText = "";
  }
}

// Button click event
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city === "") {
    errorText.innerText = "Please enter a city name";
    return;
  }
  getWeather(city);
});

// Load last searched city on page load
document.addEventListener("DOMContentLoaded", () => {
  const savedCity = getCity();
  if (savedCity) {
    cityInput.value = savedCity;
    getWeather(savedCity);
  }
});
