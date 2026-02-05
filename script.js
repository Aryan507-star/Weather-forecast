const weatherApi = {
    key: '5174a4c980abc22f0dc589db984742cf',
    baseUrl: 'https://api.openweathermap.org/data/2.5/weather'
}

let searchInputBox = document.getElementById('input-box');
let buttonPress = document.getElementById('btn');

searchInputBox.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        getWeatherReport(searchInputBox.value);
    }
});

buttonPress.addEventListener('click', () => {
    getWeatherReport(searchInputBox.value);
});

function getWeatherReport(city) {
    if (!city) {
        swal("Empty Input", "Please enter a city name", "error");
        return;
    }

    fetch(`${weatherApi.baseUrl}?q=${city}&appid=${weatherApi.key}&units=metric`)
        .then(res => res.json())
        .then(weather => showWeatherReport(weather))
        .catch(err => swal("Error", "Could not fetch data", "error"));
}

function showWeatherReport(weather) {
    if (weather.cod === "404") {
        swal("City not found", "Please enter a valid city", "warning");
        reset();
        return;
    }

    let weatherBody = document.getElementById('weather-body');
    weatherBody.style.display = 'block';
    let todayDate = new Date();

    weatherBody.innerHTML = `
        <div class="location-details">${weather.name}, ${weather.sys.country}</div>
        <div class="date">${dateManage(todayDate)}</div>
        <div class="weather-status">
            <div class="temp">${Math.round(weather.main.temp)}°C</div>
            <div class="weather">${weather.weather[0].main} <i class="${getIconClass(weather.weather[0].main)}"></i></div>
            <div class="min-max">${Math.floor(weather.main.temp_min)}°C (min) / ${Math.ceil(weather.main.temp_max)}°C (max)</div>
            <div class="updated">Updated at ${getTime(todayDate)}</div>
        </div>
        <div class="day-details">
            Feels like ${weather.main.feels_like}°C | Humidity ${weather.main.humidity}% | Pressure ${weather.main.pressure} mb | Wind ${weather.wind.speed} KMPH
        </div>
    `;

    changeBg(weather.weather[0].main);
    reset();
}

function getTime(date) {
    let h = addZero(date.getHours());
    let m = addZero(date.getMinutes());
    return `${h}:${m}`;
}

function dateManage(date) {
    const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

    return `${date.getDate()} ${months[date.getMonth()]} (${days[date.getDay()]}), ${date.getFullYear()}`;
}

function changeBg(status){
    let body = document.body;
    switch(status){
        case 'Clouds': body.style.backgroundImage = 'url(./images/clouds.jpeg)'; break;
        case 'Rain': body.style.backgroundImage = 'url(./images/rain.jpeg)'; break;
        case 'Clear': body.style.backgroundImage = 'url(./images/clear.jpeg)'; break;
        case 'Snow': body.style.backgroundImage = 'url(./images/snow.jpeg)'; break;
        case 'Thunderstorm': body.style.backgroundImage = 'url(./images/thunder.jpeg)'; break;
        case 'Drizzle': body.style.backgroundImage = 'url(./images/drizzle.jpeg)'; break;
        case 'Mist': case 'Haze': case 'Fog': body.style.backgroundImage = 'url(./images/mist.jpeg)'; break;
        default: body.style.backgroundImage = 'url(./images/bg.jpg)';
    }
}

function getIconClass(status){
    switch(status){
        case 'Rain': return 'fas fa-cloud-showers-heavy';
        case 'Clouds': return 'fas fa-cloud';
        case 'Clear': return 'fas fa-sun';
        case 'Snow': return 'fas fa-snowman';
        case 'Thunderstorm': return 'fas fa-bolt';
        case 'Drizzle': return 'fas fa-cloud-rain';
        case 'Mist': case 'Haze': case 'Fog': return 'fas fa-smog';
        default: return 'fas fa-cloud';
    }
}

function reset(){
    document.getElementById('input-box').value = "";
}

function addZero(i){
    return i<10 ? "0"+i : i;
}
