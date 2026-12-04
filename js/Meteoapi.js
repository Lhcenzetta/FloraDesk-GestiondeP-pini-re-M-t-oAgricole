const loading = document.querySelector("#Loding")
const errorContainer = document.querySelector("#handle-error")
const errorMessage = document.querySelector("#error-message")

export async function loadmetio(ville) {
    try {
        errorContainer.classList.add("hidden")
        loading.classList.remove("hidden")

        const response1 = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&countryCode=MA`
        )

        if (!response1.ok) {
            throw new Error(`Geocoding error: ${response1.status}`)
        }
        const firstrequeste = await response1.json()
        if (!firstrequeste.results || firstrequeste.results.length === 0) {
            throw new Error("Ville introuvable. Veuillez choisir une autre ville.")
        }

        const firstdata = {
            latitude: firstrequeste.results[0].latitude,
            longitude: firstrequeste.results[0].longitude
        }

        const response2 = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${firstdata.latitude}&longitude=${firstdata.longitude}&current=temperature_2m,wind_speed_10m,precipitation&daily=precipitation_probability_max&forecast_days=1&timezone=auto`
        )

        if (!response2.ok) {
            throw new Error(`Weather API error: ${response2.status}`)
        }
        const secondrequest = await response2.json()
        return secondrequest

    } catch (e) {
        errorMessage.textContent = e.message
        errorContainer.classList.remove("hidden")
    } finally {
        loading.classList.add("hidden")
    }
}