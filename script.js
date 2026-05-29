const apiKey = "34390a82bbc76cda61a28cc3daaed3aa";

async function getWeather(){

const city = document.getElementById("city").value;

const result = document.getElementById("weatherResult");
const forecast = document.getElementById("forecast");

result.innerHTML = "Carregando...";
forecast.innerHTML = "";

try{

// Clima atual
const currentResponse = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`
);

const currentData = await currentResponse.json();

result.innerHTML = `

<h2>📍 ${currentData.name}</h2>

<p>🌡 Temperatura: ${Math.round(currentData.main.temp)}°C</p>

<p>💨 Vento: ${currentData.wind.speed} km/h</p>

<p>☁ ${currentData.weather[0].description}</p>

`;


// Próximos dias
const forecastResponse = await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=pt_br`
);

const forecastData = await forecastResponse.json();

const diasSemana = [
"Domingo",
"Segunda",
"Terça",
"Quarta",
"Quinta",
"Sexta",
"Sábado"
];

let diasMostrados=[];

forecastData.list.forEach(item=>{

const data = new Date(item.dt_txt);

const dia = data.getDate();

if(!diasMostrados.includes(dia)){

diasMostrados.push(dia);

forecast.innerHTML += `

<div class="card-dia">

<h3>${diasSemana[data.getDay()]}</h3>

<p>🌡 ${Math.round(item.main.temp)}°C</p>

<p>${item.weather[0].description}</p>

</div>

`;

}

});

}catch(error){

result.innerHTML="Erro ao buscar cidade";

}

}