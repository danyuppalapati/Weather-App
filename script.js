const API_KEY="YOUR_API_KEY";

async function getWeather(){

const city=document.getElementById("city").value;

const loading=document.getElementById("loading");

const weather=document.getElementById("weather");

loading.innerHTML="Loading...";

weather.innerHTML="";

try{

const response=await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data=await response.json();

loading.innerHTML="";

weather.innerHTML=`

<h2>${data.name}</h2>

<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

<h3>${data.main.temp} °C</h3>

<p>${data.weather[0].main}</p>

<p>Humidity: ${data.main.humidity}%</p>

<p>Wind: ${data.wind.speed} m/s</p>

`;

}

catch(error){

loading.innerHTML="";

weather.innerHTML=`<p style="color:red">${error.message}</p>`;

}

}