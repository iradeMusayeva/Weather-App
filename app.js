const apiKey = "f9333d20a7e185c23badac0cd5a1a38c";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

function isNightTime() {
    const hour = new Date().getHours();
    return hour >= 20 || hour < 6;
}

function updateTheme() {
    const card = document.querySelector(".card");
    if (isNightTime()) {
        card.classList.add("night-mode");
    } else {
        card.classList.remove("night-mode");
    }
}
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});
searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});
async function checkWeather(city) {
    const response = await fetch(`${apiUrl}${city}&appid=${apiKey}`);
    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {
        document.querySelector(".error").style.display = "none";
        let data = await response.json();
        console.log(data);

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        const utcTime = new Date().getTime() + (new Date().getTimezoneOffset() * 60000);
        const localTime = new Date(utcTime + data.timezone * 1000);
        const localHour = localTime.getHours();
        const isNight = localHour >= 20 || localHour < 6;

        const weatherMain = data.weather[0].main;
        if (weatherMain === "Clouds") {
            weatherIcon.src = isNight ? "image/cloud-moon.png" : "image/clouds.png";
        } else if (weatherMain === "Clear") {
            weatherIcon.src = isNight ? "image/moon.png" : "image/clear.png";
        } else if (weatherMain === "Rain") {
            weatherIcon.src = "image/rain.png";
        } else if (weatherMain === "Drizzle") {
            weatherIcon.src = isNight ? "image/drizzle-moon.png" : "image/drizzle.png";
        } else if (weatherMain === "Mist") {
            weatherIcon.src = "image/mist.png";
        } else if (weatherMain === "Snow") {
            weatherIcon.src = isNight ? "image/moon-snow.png" : "image/snow.png";
        }

        document.querySelector(".weather").style.display = "block";
    }


}
checkWeather();


updateTheme();

setInterval(updateTheme, 60000);