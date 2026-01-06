const apiKey = "8d9802996620b3d94c17d1e27e8354dc";

// const apiKey = "573a03523913209b3bd6bbfbcdb7d8a5";

const weatherDataEle = document.querySelector(".weather-data");
const imgIcon = document.querySelector(".icon");
const cityName = document.querySelector("#city-name");
const formEle = document.querySelector("form");

formEle.addEventListener("submit", (e) => {
  e.preventDefault();
  const CityValue = cityName.value.trim().toLowerCase();
  if (!CityValue) {
    alert("Please enter a city name.");
    return;
  }
  getWeatherData(CityValue);
});

async function getWeatherData(CityValue) {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${CityValue}&appid=${apiKey}&units=metric`
    );

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    const details = [
      `Feels Like: ${Math.round(data.main.feels_like)}°C`,
      `Humidity: ${data.main.humidity}%`,
      `Wind Speed: ${data.wind.speed} m/s`,
    ];

    weatherDataEle.querySelector(".temp").textContent = `${temperature}°C`;
    weatherDataEle.querySelector(".desc").textContent = `${description}`;
    imgIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">`;
    weatherDataEle.querySelector(".details").innerHTML = details
      .map((detail) => `<div>${detail}</div>`)
      .join("");
  } catch (exp) {
    weatherDataEle.querySelector(".temp").textContent = "";
    weatherDataEle.querySelector(".desc").textContent = "Error: " + exp.message;
    imgIcon.innerHTML = "";
    weatherDataEle.querySelector(".details").innerHTML = "";
  }
}
