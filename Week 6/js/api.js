const API_KEY = "0e1f4110ea28e8171f7ef99d36d43aa6";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Fetch weather data from API
export async function fetchWeatherData(city) {
  try {
    const response = await fetch(
      `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    return {
      city: data.name,
      temperature: data.main.temp,
      condition: data.weather[0].description
    };
  } catch (error) {
    throw error;
  }
}
