const CITY_KEY = "lastCity";

// Save city to Local Storage
export function saveCity(city) {
  localStorage.setItem(CITY_KEY, city);
}

// Get city from Local Storage
export function getCity() {
  return localStorage.getItem(CITY_KEY);
}
