import { charger, Injectstorage, refresh } from "./js/refreshstockage.js";
import { kps } from "./js/KPIs.js";
import { displayPlants } from "./js/DisplayCardsDom.js";
import { AddPlants } from "./js/PlantsServices.js";
import { plants } from "./js/refreshstockage.js"
import { FilterSearchTri } from "./js/FiltrerSearchTri.js";
import { loadmetio } from "./js/Meteoapi.js";
import { generateWeatherAdvice } from "./js/Adviceweather.js";
const btnsearch = document.querySelector(".btnsearch")
const btnadd = document.querySelector("#btnadd")
const modal = document.querySelector("#modal")
const close_btn = document.querySelector("#close-btn")
const modal_cancel = document.querySelector("#modal-cancel")
const forme = document.querySelector("#plant-form")
const searchInput = document.getElementById("searchplants");
const categorySelect = document.getElementById("plant");
const sortSelect = document.getElementById("sort");
const searchville = document.querySelector("#searchville")
const error = document.querySelector("#error")
const errorContainer = document.querySelector("#handle-error")
const loading = document.querySelector("#Loding")
const city_name = document.querySelector("#city-name")
const temperature = document.querySelector("#temperature")
const condition = document.querySelector("#condition")
const wind = document.querySelector("#wind")
const precipitation = document.querySelector("#precipitation")
const city = document.querySelector("#city")
const advice = document.querySelector("#weather-advice")

async function GetDataJson() {
    const response = await fetch("plants.json")

    const response1 = await response.json()
    refresh(response1.plants)
}

function validnameville(ville) {
    const villeRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
    if (!villeRegex.test(ville)) {
        error.textContent = "Invalide ville !!"
        error.classList.remove("hidden")
        return false
    }
    return true
}

GetDataJson()

btnadd.addEventListener("click", () => {
    modal.classList.remove("hidden")
})
forme.addEventListener("submit", AddPlants);
close_btn.addEventListener("click", () => { modal.classList.add("hidden") })
modal_cancel.addEventListener("click", () => { modal.classList.add("hidden") })

function updatePlants() {
    const result = FilterSearchTri(
        plants,
        searchInput.value.trim(),
        categorySelect.value,
        sortSelect.value
    );

    displayPlants(result);
}

searchInput.addEventListener("input", updatePlants);

categorySelect.addEventListener("change", updatePlants);

sortSelect.addEventListener("change", updatePlants);
displayPlants(plants)
kps()


export function displayweatherDom(ville, data) {
    city_name.textContent = `📍 ${ville}`
    temperature.textContent = `${data.temperature}°C`
    condition.textContent = "Conditions météo actuelles"
    wind.textContent = `${data.wind} km/h`
    precipitation.textContent = `${data.precipitation} mm`
    advice.textContent = generateWeatherAdvice(data)
}

async function updateWeather(ville) {
    errorContainer.classList.add("hidden")
    let data = charger(ville)

    const cach_duration = 30 * 60 * 1000 

    console.log(Date.now() - data.timestamp >= cach_duration)
    if (data.length === 0 || Date.now() - data.timestamp >= cach_duration) {
        const response = await loadmetio(ville)
        if (!response) return
        data = {
            city: ville,
            temperature: response.current.temperature_2m,
            wind: response.current.wind_speed_10m,
            precipitation: response.current.precipitation,
            rainProbability: response.daily.precipitation_probability_max[0],
            timestamp: Date.now()
        }
        console.log(data)
        Injectstorage(ville, data)
    }
    if (!data) return
    displayweatherDom(ville, data)
}

updateWeather()
city.addEventListener("change", (e) => {
    updateWeather(city.value)
})

btnsearch.addEventListener("click", () => {
    error.classList.add("hidden")
    if (validnameville(searchville.value)) {
        updateWeather(searchville.value)
        city.value = ""
    }
})
