import { kps } from "./js/KPIs.js";
import { displayPlants } from "./js/DisplayCardsDom.js";
import { AddPlants } from "./js/PlantsServices.js";
const btnadd = document.querySelector("#btnadd")
const modal = document.querySelector("#modal")
const close_btn = document.querySelector("#close-btn")
const modal_cancel = document.querySelector("#modal-cancel")
const forme = document.querySelector("#plant-form")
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
displayPlants(plants)
kps()