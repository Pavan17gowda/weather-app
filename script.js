//making object of weatherapi
const weatherApi = {
    key: '4eb3703790b356562054106543b748b2',
    baseUrl: 'https://api.openweathermap.org/data/2.5/weather',
    forecastUrl: 'https://api.openweathermap.org/data/2.5/forecast'
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    let searchInputBox = document.getElementById('input-box');
    let searchBtn = document.getElementById('search-btn');
    
    if (searchInputBox) {
        searchInputBox.addEventListener('keypress', (event) => {
            if (event.key === 'Enter') {
                if (searchInputBox.value.trim() !== '') {
                    getWeatherReport(searchInputBox.value);
                }
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            if (searchInputBox.value.trim() !== '') {
                getWeatherReport(searchInputBox.value);
            } else {
                swal("Empty Input", "Please enter a city name", "error");
            }
        });
    }
});

function getWeatherReport(city) {
    fetch(`${weatherApi.baseUrl}?q=${city}&appid=${weatherApi.key}&units=metric`)
        .then(weather => weather.json())
        .then(data => showWeatherReport(data))
        .catch(error => {
            console.error('Error:', error);
            swal("Error", "Failed to fetch weather data", "error");
        });
    
    fetch(`${weatherApi.forecastUrl}?q=${city}&appid=${weatherApi.key}&units=metric`)
        .then(forecast => forecast.json())
        .then(data => showForecast(data))
        .catch(error => console.error('Forecast Error:', error));
}

function showWeatherReport(weather) {
    if(weather.cod == 400 || weather.cod == '400'){ 
        swal("Empty Input", "Please enter any city", "error");
        reset();
        return;
    }
    if(weather.cod == 404 || weather.cod == '404'){
        swal("Bad Input", "City not found", "warning");
        reset();
        return;
    }
    if(weather.cod != 200 && weather.cod != '200') {
        swal("Error", "Failed to get weather data", "error");
        reset();
        return;
    }

    let todayDate = new Date();
    let weather_body = document.getElementById('weather-body');
    
    document.querySelector('.header').style.display = 'none';
    document.querySelector('.searchInputBox').style.display = 'none';
    
    weather_body.innerHTML = `
    <div class="weather-card-simple">
        <h2 class="city-title">${weather.name}, ${weather.sys.country} <i class="fas fa-share-alt" onclick="openCityInGoogle('${weather.name}')"></i></h2>
        <p class="weather-status">${weather.weather[0].description}, ${getTime(todayDate)}</p>
        
        <div class="temp-main">
            <i class="${getIconClass(weather.weather[0].main)}"></i> ${Math.round(weather.main.temp)} °C
        </div>
        
        <div class="weather-info">
            <p>Precipitation: 0%</p>
            <p>Humidity: ${weather.main.humidity}%</p>
            <p>Wind: ${Math.round(weather.wind.speed)} km/h</p>
            <p>UV index: 0</p>
        </div>
        
        <div class="hourly-simple" id="hourly-simple"></div>
    </div>
    `;
    
    weather_body.style.display = 'block';
    changeBg(weather.weather[0].main);
    reset();
}

function showForecast(forecast) {
    if (!forecast || forecast.cod !== '200') return;
    
    showHourlySimple(forecast);
}

function showHourlySimple(forecast) {
    const hourlyContainer = document.getElementById('hourly-simple');
    if (!hourlyContainer) return;
    
    let hourlyHTML = '';
    
    for (let i = 0; i < 8 && i < forecast.list.length; i++) {
        const item = forecast.list[i];
        const date = new Date(item.dt * 1000);
        const hour = date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
        const temp = Math.round(item.main.temp);
        
        hourlyHTML += `
            <div class="hour-item">
                <div class="hour-temp">${temp}</div>
                <div class="hour-time">${hour}</div>
            </div>
        `;
    }
    
    hourlyContainer.innerHTML = hourlyHTML;
}

function setupTabs() {
    const tabBtns = document.querySelectorAll('.tab-simple');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function getTime(todayDate) {
    let hour = addZero(todayDate.getHours());
    let minute = addZero(todayDate.getMinutes());
    return `${hour}:${minute}`;
}

function dateManage(dateArg) {
    let days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    let months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    let year = dateArg.getFullYear();
    let month = months[dateArg.getMonth()];
    let date = dateArg.getDate();
    let day = days[dateArg.getDay()];
    return `${date} ${month} (${day}), ${year}`;
}

function changeBg(status) {
    if (status === 'Clouds') {
        document.body.style.backgroundImage = 'url(img/clouds.jpg)';
    } else if (status === 'Rain') {
        document.body.style.backgroundImage = 'url(img/rainy.jpg)';
    } else if (status === 'Clear') {
        document.body.style.backgroundImage = 'url(img/clear.jpg)';
    } else if (status === 'Snow') {
        document.body.style.backgroundImage = 'url(img/snow.jpg)';
    } else if (status === 'Sunny') {
        document.body.style.backgroundImage = 'url(img/sunny.jpg)';
    } else if (status === 'Thunderstorm') {
        document.body.style.backgroundImage = 'url(img/thunderstrom.jpg)';
    } else if (status === 'Drizzle') {
        document.body.style.backgroundImage = 'url(img/drizzle.jpg)';
    } else if (status === 'Mist' || status === 'Haze' || status === 'Fog') {
        document.body.style.backgroundImage = 'url(img/mist.jpg)';
    } else {
        document.body.style.backgroundImage = 'url(img/bg.jpg)';
    }
}

function getIconClass(classarg) {
    if (classarg === 'Rain') {
        return 'fas fa-cloud-showers-heavy';
    } else if (classarg === 'Clouds') {
        return 'fas fa-cloud';
    } else if (classarg === 'Clear') {
        return 'fas fa-cloud-sun';
    } else if (classarg === 'Snow') {
        return 'fas fa-snowman';
    } else if (classarg === 'Sunny') {
        return 'fas fa-sun';
    } else if (classarg === 'Mist') {
        return 'fas fa-smog';
    } else if (classarg === 'Thunderstorm' || classarg === 'Drizzle') {
        return 'fas fa-thunderstorm';
    } else {
        return 'fas fa-cloud-sun';
    }
}

function reset() {
    let input = document.getElementById('input-box');
    input.value = "";
}

function addZero(i) {
    if (i < 10) {
        i = "0" + i;
    }
    return i;
}

function openCityInGoogle(cityName) {
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(cityName)}`;
    window.open(searchUrl, '_blank');
}
