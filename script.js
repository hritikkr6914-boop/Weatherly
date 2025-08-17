const weatherAPI = {
  key: "01d4a5a04828bd1577d6d044a7ce8784", // <-- Replace with your API key
  baseUrl: "https://api.openweathermap.org/data/2.5/weather"
};

const txtInput = document.getElementById('input-box');
const btnWeather = document.getElementById('btn-weather');
const hCity = document.getElementById('city');
const pDate = document.getElementById('date');
const hTemp = document.getElementById('temp');
const pMinMax = document.getElementById('min-max');
const pWeather = document.getElementById('weather');
const pHumidity = document.getElementById('humidity');
const pWind = document.getElementById('wind');
const pPressure = document.getElementById('pressure');
const divWeatherBody = document.getElementById('weather-body');
const divErrorMsg = document.getElementById('error-message');

txtInput.addEventListener('keypress', async function (e) {
  if (e.key === 'Enter') {
    await getWeatherReport(e.target.value);
  }
});

btnWeather.addEventListener('click', async function () {
  await getWeatherReport(txtInput.value);
});

async function getWeatherReport(city) {
  try {
    const response = await fetch(`${weatherAPI.baseUrl}?q=${city}&appid=${weatherAPI.key}&units=metric`);
    if (!response.ok) throw new Error('City not found');
    const data = await response.json();
    showWeatherReport(data);
    divWeatherBody.classList.remove('d-none');
    divErrorMsg.classList.add('d-none');
  } catch (err) {
    divWeatherBody.classList.add('d-none');
    divErrorMsg.classList.remove('d-none');
    clearWeatherDisplay();
  }
}

function showWeatherReport(weather) {
  hCity.innerText = `${weather.name}, ${weather.sys.country}`;
  pDate.innerText = formatDate(new Date());
  hTemp.innerHTML = `${Math.round(weather.main.temp)}&deg;C`;
  pMinMax.innerHTML = `${Math.floor(weather.main.temp_min)}&deg;C (min) / ${Math.ceil(weather.main.temp_max)}&deg;C (max)`;
  pWeather.innerText = weather.weather[0].main;
  pHumidity.innerText = `${weather.main.humidity}%`;
  pWind.innerText = `${weather.wind.speed} km/h`;
  pPressure.innerText = `${weather.main.pressure} hPa`;
  updateBackground(weather.weather[0].main);
}

function formatDate(date) {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function updateBackground(weatherType) {
  const backgrounds = {
    Clear: 'images/clear.jpg',
    Clouds: 'images/clouds.jpg',
    Haze: 'images/clouds.jpg',
    Rain: 'images/rain.avif',
    Snow: 'images/snow.jpg',
    Sunny: 'images/sunny.jpg',
    Thunderstorm: 'images/thunder.jpg'
  };
  document.body.style.backgroundImage = `url('${backgrounds[weatherType] || 'images/clear.jpg'}')`;
}

function clearWeatherDisplay() {
  hCity.innerText = '';
  pDate.innerText = '';
  hTemp.innerText = '';
  pMinMax.innerText = '';
  pWeather.innerText = '';
  pHumidity.innerText = '';
  pWind.innerText = '';
  pPressure.innerText = '';
}