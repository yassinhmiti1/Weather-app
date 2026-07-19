const api_key= "8aafee818547d531d1f5a13d2d601a9a";
const dialogmessage = document.getElementById("message-dialog");
const message = document.getElementById("message");
const icon = document.getElementById("weather-icon");
var villes = loadList();
const ul = document.getElementById("saved-city-list");
const loadingdia = document.getElementById("loading");
const page = document.getElementById("page");
const saveCityBtn = document.getElementById("saveCity-btn");

window.addEventListener('DOMContentLoaded', () => {
  const savedCity = localStorage.getItem("defaultCity");
  if (!savedCity){
    document.getElementById('default-city-dialog').showModal();
    page.style.display = "none";
  }
  else{
    checkWeather(savedCity);
  }
});

saveCityBtn.addEventListener("click", ()=>{
  const selectedCity = document.getElementById("citybydefault").value.trim();
  if (selectedCity !== ""){
    localStorage.setItem("defaultCity", selectedCity);
    document.getElementById('default-city-dialog').close();
    checkWeather(selectedCity);
    page.style.display = "grid";
  }
  else{
    dialogmessage.showModal();
    message.innerHTML = "Please write your city name";
  }
})

function formatTime(time) {
  const date = new Date(time * 1000);
  return date.toLocaleTimeString('fr-FR', {
    hour : '2-digit',
    minute : '2-digit',
    hour12: false
  })
}

async function checkWeather(city) {
  loadingdia.showModal();
  page.style.display= "none";
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;
  try{
    const reponse = await fetch(apiUrl);

    if(!reponse.ok){
      throw new Error("No city by that name was found!!!");
    }

    const data = await reponse.json();
    console.log(data);

    document.querySelector("#city-name").innerHTML = data.name;
    document.querySelector("#city-name").style.background= "transparent";

    document.querySelector("#description").innerHTML = data.weather[0].description;
    document.querySelector("#description").style.background= "transparent";
    
    document.querySelector("#temperature").innerHTML = `${Math.round(data.main.temp)}°`;
document.querySelector("#temperature").style.background= "transparent";

document.querySelector("#humidity").innerHTML = data.main.humidity + "%";

document.querySelector("#wind").innerHTML = Math.round(data.wind.speed * 3.6) + "km/h";

document.querySelector("#sunrise-time").innerHTML= formatTime(data.sys.sunrise);
document.querySelector("#sunset-time").innerHTML= formatTime(data.sys.sunset);

    const weather= data.weather[0].main;

    switch (weather){
      case "Clear":
        icon.src="icons/Untitled134_20260717114013.png";
        break;
      case "Clouds":
        icon.src= "icons/Untitled134_20260717010932.png";
        break;
      case "Drizzle":
      case "Rain":
        icon.src= "icons/Untitled134_20260717152857.png";
        break;
      case "Thunderstorm":
        icon.src = "icons/Untitled134_20260717153005.png";
        break;
      case "Snow":
        icon.src = "icons/Untitled134_20260717153052.png";
        break;
      default:
        icon.src ="icons/Untitled134_20260717153234.png";
        break;
    }
    loadingdia.close();
    page.style.display= "grid";
  }
  catch (error){
    dialogmessage.showModal();
    message.innerHTML = error.message;
  }
}

function RenderSavedList(){
  ul.innerHTML = "";
  villes.forEach(ville => {
    ul.innerHTML += `<li><input type="text" name="city" value="${ville}" readonly></li>`
  });
  
}

function saveList(){
  localStorage.setItem("cities", JSON.stringify(villes));
}
function loadList(){
  var savedList = localStorage.getItem("cities");
  return savedList ? JSON.parse(savedList) : [];
}

document.getElementById("save-btn").addEventListener("click", () => {
  var ville = document.getElementById('city-name').innerHTML;
  if (ville && !villes.includes(ville)){
    villes.push(ville);
    RenderSavedList();
    saveList();
  }
})

const btnsearch = document.getElementById("search-btn");
btnsearch.addEventListener("click", () => {
  var city = document.getElementById("city").value;
  checkWeather(city);
})

ul.addEventListener('click', (e) => {
    if (e.target.tagName === 'INPUT'){
      const cityName = e.target.value;
      checkWeather(cityName);
      document.getElementById("list-city").close();
    }
})

document.getElementById("btn-list").addEventListener("click", () => {
  document.getElementById("list-city").showModal();
})

document.getElementById("cancel-btn").addEventListener("click", ()=>{
  dialogmessage.close();
});

RenderSavedList();