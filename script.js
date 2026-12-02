import { kps } from "./js/KPIs.js";
import { displayPlants } from "./js/DisplayCardsDom.js";
import { AddPlants } from "./js/PlantsServices.js";
import { FilterSearchTri } from "./js/FiltrerSearchTri.js";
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