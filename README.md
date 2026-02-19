# week-6---weather-dashboard
# Weather Dashboard Application

This project is a simple Weather Dashboard built using JavaScript.  
It allows users to search for a city and view its current weather information.

## Features
- Fetches weather data from the OpenWeatherMap API
- Uses async/await for handling asynchronous API calls
- Displays temperature and weather condition of the searched city
- Handles loading and error states gracefully
- Stores the last searched city using Local Storage
- Responsive and clean user interface

## Technologies Used
- HTML
- CSS
- JavaScript
- REST API (OpenWeatherMap)

## Project Structure
index.html  
css/styles.css  
js/app.js  
js/api.js  
js/storage.js  

## How It Works
The user enters a city name in the input field and clicks the search button.  
The application sends a request to the OpenWeatherMap API and retrieves weather data in JSON format.  
The response is processed and displayed on the user interface.  
The last searched city is saved using Local Storage and is automatically loaded on page refresh.

## Error Handling
If an invalid city name is entered or the API response is unavailable,  
the application displays a user-friendly error message instead of crashing.

## Note
The OpenWeatherMap API key may take some time to activate due to provider-side delays.  
Error handling has been implemented to manage unavailable API responses.
