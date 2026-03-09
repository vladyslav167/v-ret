async function loadWeather(){

const url="https://api.open-meteo.com/v1/forecast?latitude=59.91&longitude=10.75&hourly=temperature_2m&daily=temperature_2m_max,temperature_2m_min&current_weather=true";

const response=await fetch(url);

const data=await response.json();



document.getElementById("temp").textContent =
data.current_weather.temperature + "°C";

document.getElementById("weather").textContent =
"Vind " + data.current_weather.windspeed + " m/s";

document.getElementById("wind").textContent =
"🌬 Vind " + data.current_weather.windspeed + " m/s";



const hoursBlock=document.getElementById("hours");
hoursBlock.innerHTML="";

for(let i=0;i<24;i++){

const hour=data.hourly.time[i].split("T")[1].slice(0,5);
const temp=data.hourly.temperature_2m[i];

hoursBlock.innerHTML+=`
<div class="hour">
${hour}
<br>
${temp}°C
</div>
`;

}


const daysBlock=document.getElementById("days");
daysBlock.innerHTML="";

for(let i=0;i<3;i++){

const max=data.daily.temperature_2m_max[i];
const min=data.daily.temperature_2m_min[i];

daysBlock.innerHTML+=`
<div class="day">
Dag ${i+1}
<br>
${min}° / ${max}°
</div>
`;

}

}

loadWeather();