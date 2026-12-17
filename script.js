const cityInput = document.getElementById("cityinput");
const searchBtn = document.getElementById("searchbtn");
const suggestions = document.getElementById("suggestions");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const weatherResult = document.getElementById("weatherResult");

const cityName = document.getElementById("cityName");
const icon = document.getElementById("icon");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const cities = [
  "Chennai", "Trichy", "Madurai", "Coimbatore", "Bangalore",
  "Mumbai", "Delhi", "London", "New York"
];

function getWeatherInfo(code) {
  if (code === 0) return { text: "Sunny / Clear", icon: "☀️" };
  if (code <= 3) return { text: "Cloudy", icon: "⛅" };
  if (code === 45 || code === 48) return { text: "Foggy", icon: "🌫️" };
  if (code >= 51 && code <= 57) return { text: "Drizzle", icon: "🌦️" };
  if (code >= 61 && code <= 67) return { text: "Rainy", icon: "🌧️" };
  if (code >= 71 && code <= 77) return { text: "Snow", icon: "❄️" };
  if (code >= 80 && code <= 82) return { text: "Rain Showers", icon: "🌧️" };
  if (code >= 95) return { text: "Thunderstorm", icon: "⛈️" };
  return { text: "Unknown", icon: "🌡️" };
}

async function getWeather(city) {
  error.classList.add("hidden");
  weatherResult.classList.add("hidden");
  suggestions.classList.add("hidden");
  loading.classList.remove("hidden");

  try {
    const geoResponse = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );

    if (!geoResponse.ok) {
      throw new Error("Could not search the city. Try again.");
    }

    const geoData = await geoResponse.json();

    if (!geoData.results) {
      throw new Error("City not found. Please check the name.");
    }

    const firstResult = geoData.results[0];

    const latitude = firstResult.latitude;
    const longitude = firstResult.longitude;
    const name = firstResult.name;
    const country = firstResult.country;

    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`
    );

    if (!weatherResponse.ok) {
      throw new Error("Could not get weather data. Try again.");
    }

    const weatherData = await weatherResponse.json();

    const current = weatherData.current;
    const info = getWeatherInfo(current.weather_code);

    cityName.textContent = `${name}, ${country}`;
    icon.textContent = info.icon;
    temperature.textContent = `${current.temperature_2m}°C`;
    condition.textContent = info.text;
    humidity.textContent = `💧 Humidity: ${current.relative_humidity_2m}%`;
    wind.textContent = `💨 Wind: ${current.wind_speed_10m} km/h`;

    weatherResult.classList.remove("hidden");

  } catch (err) {
    error.textContent = err.message;
    error.classList.remove("hidden");

  } finally {
    loading.classList.add("hidden");
  }
}

function showSuggestions(text) {
  suggestions.innerHTML = "";

  const typed = text.toLowerCase();

  let count = 0;

  for (let i = 0; i < cities.length; i++) {
    const city = cities[i];

    if (city.toLowerCase().startsWith(typed)) {
      const li = document.createElement("li");
      li.textContent = city;

      li.addEventListener("click", function () {
        cityInput.value = city;
        suggestions.classList.add("hidden");
        getWeather(city);
      });

      suggestions.appendChild(li);
      count = count + 1;
    }
  }

  if (count > 0) {
    suggestions.classList.remove("hidden");
  } else {
    suggestions.classList.add("hidden");
  }
}

cityInput.addEventListener("input", function () {
  showSuggestions(cityInput.value);
});

cityInput.addEventListener("focus", function () {
  showSuggestions(cityInput.value);
});

searchBtn.addEventListener("click", function () {
  const city = cityInput.value.trim();

  if (city === "") {
    error.textContent = "Please enter a city name.";
    error.classList.remove("hidden");
    weatherResult.classList.add("hidden");
    return;
  }

  getWeather(city);
});

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});