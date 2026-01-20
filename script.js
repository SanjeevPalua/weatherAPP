const API_KEY = "701dcac0c052366f522f9d37a2edceca";
const colorBtn = document.getElementById('colorChange');
const body = document.body;
const weatherApp  = document.getElementById('weatherApp');
const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const weatherResult = document.getElementById('weatherResult');
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

//Change background color on button click
colorBtn.addEventListener('click', () => {
    if (body.style.backgroundColor === 'grey') {
        body.style.backgroundColor = 'white';
    }else {
        body.style.backgroundColor = 'grey';
    }
});



//input field enter key event
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        getWeatherBtn.click();

    }
});

//Fetch weather data from API
async function fetchWeather(city) {
    try {
        const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        if (!response.ok) {
            throw new Error('City not found');
        }else {
            const data = await response.json();
            displayWeather(data);
        }
    } catch (error) {
        console.error('Error fetching weather data:', error);
    }
}

//Display weather data
function displayWeather(data) {
    const { name } = data;
    const { temp, humidity } = data.main;
    const {feels_like} = data.main;
    const { description } = data.weather[0];
    const {temp_min} = data.main;
    const {temp_max} = data.main;
    const {coordinates} = data;
    const {windSpeed} = data.wind;
    weatherResult.innerHTML = `
        <h2>Weather in ${name}</h2>
        <p>Temperature: ${temp} °C</p>
        <p>Feels Like: ${feels_like} °C</p>
        <p>Humidity: ${humidity}%</p>
        <p>Description: ${description}</p>
        <p>Min Temperature: ${temp_min} °C</p>
        <p>Max Temperature: ${temp_max} °C</p>
        <p>Coordinates: [${data.coord.lat}, ${data.coord.lon}]</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
    `;
    console.log(data);
}


//SearchBtn

getWeatherBtn.addEventListener('click', () => {
    const city = cityInput.value;
    if (city) {
        fetchWeather(city);
    } else {
        alert('Please enter a city name');
    }
});







