const weatherStatus = document.querySelector("#weather-status");
const weatherLocation = document.querySelector("#weather-location");
const weatherCurrent = document.querySelector("#weather-current");
const weatherDetails = document.querySelector("#weather-details");
const weatherForecast = document.querySelector("#weather-forecast");

const API_URL = "https://dashboard-weather.perdomojoaquin675.workers.dev/";

// Crear elementos de texto
function createText(tag, text, className = "") {
  const element = document.createElement(tag);

  element.textContent = text;
  element.className = className;

  return element;
}

// Crear iconos meteorológicos
function createWeatherIcon(condition) {
  const image = document.createElement("img");

  const iconUrl = new URL(condition.icon, "https://cdn.weatherapi.com");

  if (iconUrl.origin === "https://cdn.weatherapi.com") {
    image.src = iconUrl.href;
  }

  image.alt = condition.text;

  return image;
}

// Consultar el clima
async function getWeather(location, fallback = false) {
  try {
    weatherStatus.textContent = "Cargando clima...";

    const response = await fetch(
      `${API_URL}?q=${encodeURIComponent(location)}`
    );

    if (!response.ok) {
      throw new Error("Error al consultar el clima");
    }

    const data = await response.json();

    const current = data.current;
    const forecast = data.forecast.forecastday[0].hour;

    // Ciudad y país
    weatherLocation.textContent =
      `${data.location.name}, ${data.location.country}`;

    // Temperatura actual
    weatherCurrent.replaceChildren(
      createWeatherIcon(current.condition),
      createText("h2", `${Math.round(current.temp_c)}°C`),
      createText("p", current.condition.text)
    );

    // Información meteorológica
    weatherDetails.replaceChildren(
      createText("div", `Humedad: ${current.humidity}%`),
      createText("div", `Precipitaciones: ${current.precip_mm} mm`),
      createText("div", `Viento: ${current.wind_kph} km/h`)
    );

    // Previsión por horas
    weatherForecast.innerHTML = "";

    forecast.forEach(hour => {
      const card = document.createElement("div");

      card.classList.add("forecast-card");

      card.append(
        createText("p", hour.time.slice(11)),
        createWeatherIcon(hour.condition),
        createText("p", `${Math.round(hour.temp_c)}°C`)
      );

      weatherForecast.appendChild(card);
    });

    weatherStatus.textContent = fallback
      ? "Mostrando ubicación alternativa: Barcelona."
      : "";

  } catch (error) {
    console.error(error);

    weatherStatus.textContent =
      "Clima no disponible. Inténtalo más tarde.";
  }
}

// Obtener la ubicación del usuario
if (navigator.geolocation) {

  navigator.geolocation.getCurrentPosition(
    position => {
      const lat = position.coords.latitude.toFixed(2);
      const lon = position.coords.longitude.toFixed(2);

      getWeather(`${lat},${lon}`);
    },
    () => {
      getWeather("Barcelona", true);
    },
    {
      enableHighAccuracy: false,
      timeout: 5000,
      maximumAge: 300000
    }
  );

} else {
  getWeather("Barcelona", true);
}