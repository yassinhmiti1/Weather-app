const api_key= "8aafee818547d531d1f5a13d2d601a9a";
const dialogmessage = document.getElementById("dialog-message");
const message = document.getElementById("message");
const icon = document.getElementById("weather-icon");

async function checkWeather(city) {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;
  try{
    const reponse = await fetch(apiUrl);

    if(!reponse.ok){
      throw new Error("No city by that name was found!!!");
    }

    const data = await reponse.json();
    console.log(data);

    document.querySelector("#city-name").innerHTML = await data.name;
    document.querySelector("#temperature").innerHTML = await `${Math.round(data.main.temp)}°C`;
    if (data.weather[0].main === "Clouds"){
      icon.src = "icons/Untitled134_20260717010932.png";
    }
  }
  catch (error){
    dialogmessage.showModal();
    message.innerHTML = error.message;
  }
}

const btnsearch = document.getElementById("search-btn");
btnsearch.addEventListener("click", () => {
  var city = document.getElementById("city").value;
  checkWeather(city);
})