const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const description = document.getElementById('description');

// Function to fetch weather data from Open-Meteo (Free API, no key needed)
async function getWeather(city) {
  try {
    // Step 1: Get latitude and longitude for the city name
    const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      alert('City not found!');
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Step 2: Fetch current weather using coordinates
    const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
    const weatherData = await weatherResponse.json();

    // Step 3: Update HTML elements with real data
    const temp = weatherData.current_weather.temperature;
    
    cityName.textContent = `${name}, ${country}`;
    temperature.textContent = `${temp} °C`;
    description.textContent = `Wind Speed: ${weatherData.current_weather.windspeed} km/h`;

  } catch (error) {
    alert('Failed to fetch weather data. Check your internet connection.');
  }
}

// Event listener for button click
searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city !== '') {
    getWeather(city);
  } else {
    alert('Please enter a city name');
  }
});