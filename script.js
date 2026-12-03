import { kps } from "./js/KPIs.js";
import { displayPlants } from "./js/DisplayCardsDom.js";
import { AddPlants } from "./js/PlantsServices.js";
import { FilterSearchTri } from "./js/FiltrerSearchTri.js";
import { loadmetio } from "./js/Meteoapi.js";
const btnadd = document.querySelector("#btnadd")
const modal = document.querySelector("#modal")
const close_btn = document.querySelector("#close-btn")
const modal_cancel = document.querySelector("#modal-cancel")
const forme = document.querySelector("#plant-form")
const searchInput = document.getElementById("searchplants");
const categorySelect = document.getElementById("plants");
const sortSelect = document.getElementById("sort");


async function GetDataJson() {
    const response = await fetch("plants.json")

    return await response.json()
}
const response = await GetDataJson()
export const plants = response.plants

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


const city_name = document.querySelector("#city-name")
const temperature = document.querySelector("#temperature")
const condition = document.querySelector("#condition")
const wind = document.querySelector("#wind")
const precipitation = document.querySelector("#precipitation")
const city = document.querySelector("#city")

export function displayweatherDom(ville, data) {
    city_name.textContent = `${ville}`

    temperature.textContent = `${data.current.temperature_2m}°C`

    condition.textContent = "Conditions météo actuelles"

    wind.textContent = `${data.current.wind_speed_10m} km/h`

    precipitation.textContent = `${data.current.precipitation} mm`
}

async function updateWeather() {
    const ville = city.value
    const data = await loadmetio(ville)
    if (!data) return
    displayweatherDom(ville, data)
}

updateWeather()
city.addEventListener("change", updateWeather)