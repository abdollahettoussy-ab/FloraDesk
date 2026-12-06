export async function fetchGeocoding(ville) {
    try{
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr`);
        if (!response.ok)
            throw new Error(`HTTP ERROR ${response.status}`)
        const data = await response.json()
        if (!data.results || data.results.length === 0)
            throw new Error("Ville introvable")
        return [data.results[0].latitude, data.results[0].longitude]
    }
    catch (error) {
    console.error(error);
}


}

export async function meteo(ville) {
    try {
        const coordinates = await fetchGeocoding(ville)
        const latitude = coordinates[0]
        const longitude = coordinates[1]

        const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,precipitation_probability`);
        if (!response.ok) throw new Error(`HTTP ERROR ${response.status}`);
        const data = await response.json();
        return data.current;


    }
    catch (error) {
    console.error(error);
}
}

// const serchCity = document.querySelector("#serchCity")
//  const value1 = serchCity.value.trim() 

//  console.log(serchCity)
// const searchWeather = document.querySelector("#searchWeather")
// searchWeather.addEventListener("input", ()=>{
//  const value1 = serchCity.value.trim() 

//  meteo(value1)
// })