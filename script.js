const apiKey = "47a86132271760f76c62c00d4ad50be8"; // replace with your OpenWeatherMap key
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#cityInput");
const searchBtn = document.querySelector("#searchBtn");

const cityName = document.querySelector("#cityName");
const temp = document.querySelector("#temp");
const desc = document.querySelector("#desc");
const humidity = document.querySelector("#humidity");
const weatherIcon = document.querySelector("#weatherIcon");

// Fetch weather data function
async function getWeather(city) {
  const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);

  if (response.status === 404) {
    cityName.textContent = "City not found ";
    temp.textContent = "";
    desc.textContent = "";
    humidity.textContent = "";
     weatherIcon.src = "";
  } else {
    const data = await response.json();
    console.log(data);

    cityName.textContent = data.name;
    temp.textContent = ` ${data.main.temp}°C`;
    desc.textContent = `Condition: ${data.weather[0].description}`;
    humidity.textContent = ` Humidity: ${data.main.humidity}%`;
  }
}

// Button click event
searchBtn.addEventListener("click", () => {
  getWeather(searchBox.value);
});

// Press Enter to search
searchBox.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    getWeather(searchBox.value);
  }
});