import { meteo } from "../api.js";

export async function initMeteo(){
    
    const serchCity = document.getElementById('serchCity');
    const city = document.getElementById('city');
    const btn = document.getElementById('searchWeather');
    const ville = document.getElementById('weatherCity');
    const temp = document.getElementById('temperature');
    const wind = document.getElementById('windSpeed');
    const precipitation = document.getElementById('precipitation');
    const advice = document.getElementById('weatherAdvice');
    const err = document.getElementById('weatherError');
    if(!btn) return;
    const weather = await meteo("Safi");
    if (!weather) return;

    temp.textContent = `${weather.temperature_2m} °C`;
    wind.textContent = `${weather.wind_speed_10m} Km/h°`;
    precipitation.textContent = `${weather.precipitation} mm`;

    if(!weather) return;

    btn.addEventListener("click", async () => {
    const selectedCity = serchCity.value.trim() || city.value;
    const weather = await meteo(selectedCity);

    if (!weather) {
        err.textContent = "Impossible de récupérer la météo.";
        return;
    }

    err.textContent = "";
    ville.textContent = selectedCity;
    temp.textContent = `${weather.temperature_2m} °C`;
    wind.textContent = `${weather.wind_speed_10m} km/h`;
    precipitation.textContent = `${weather.precipitation} mm`;

    if(weather.precipitation === 0){
        advice.textContent = "Vérifiez l'humidité du sol et arrosez si nécessaire."
    }
    else if(weather.precipitation < 2){
        advice.textContent = "Réduisez l'arrosage selon l'humidité du sol."
    }
    else{advice.textContent = "Évitez l'arrosage extérieur et vérifiez le drainage."}

    
});
city.addEventListener("change", () => {
    serchCity.value = "";
    
});

}