const loading = document.querySelector("#Loding")
export async function loadmetio(ville) {
    try {
        loading.classList.remove("hidden")
        const response1 = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}&count=1&language=fr&countryCode=MA`

        )
        if (!response1.ok) throw new Error("err status is ,", response1.status)
        if (response1.status === 404) {

        }
        const firstrequeste = await response1.json();
        const firstdata = {
            latitude: firstrequeste.results[0].latitude,
            longitude: firstrequeste.results[0].longitude
        }
        
        const response2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${firstdata.latitude}&longitude=${firstdata.longitude}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max&forecast_days=1&timezone=auto`)
        const secondrequest = await  response2.json()
        console.log(secondrequest);
        return secondrequest;
    } catch (e) {
        console.log(e)
    }
    finally {
        loading.classList.add("hidden")
    }
}

loadmetio("safi")