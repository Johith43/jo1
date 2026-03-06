const apiKey = "YOUR_API_KEY";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherContainer = document.getElementById("weatherContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

searchBtn.addEventListener("click", getWeather);

async function getWeather(){

  const city = cityInput.value.trim();

  if(city === ""){
    error.textContent = "Please enter a city name";
    return;
  }

  error.textContent = "";
  weatherContainer.innerHTML = "";
  loading.style.display = "block";

  try{

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    if(!response.ok){
      throw new Error("City not found");
    }

    const data = await response.json();

    displayWeather(data);

  }catch(err){
    error.textContent = err.message;
  }

  loading.style.display = "none";
}

function displayWeather(data){

  const html = `
    <h2>${data.name}</h2>
    <p>Temperature: ${data.main.temp} °C</p>
    <p>Weather: ${data.weather[0].description}</p>
    <p>Humidity: ${data.main.humidity}%</p>
  `;

  weatherContainer.innerHTML = html;
}