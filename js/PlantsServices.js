import { displayPlants } from "./DisplayCardsDom.js";
import { kps } from "./kpis.js";
import { plants, refresh } from "./refreshstockage.js";
const modal = document.querySelector("#modal")
const forme = document.querySelector("#plant-form")
const btnadd = document.querySelector("#modal-submit")
const deleteModal = document.getElementById("delete-modal");
document.getElementById("cancel-delete").addEventListener("click", closeDeleteModal);

let editingPlantId = null

function afficherErreur(input, message) {
    const errorElement = document.querySelector(`#${input.id}-error`);

    errorElement.textContent = message;
    errorElement.classList.remove("hidden");

    input.classList.remove("border-gray-300", "border-green-500");
    input.classList.add("border-red-500");
}
function afficherSucces(input) {
    const errorElement = document.querySelector(`#${input.id}-error`);

    errorElement.textContent = "";
    errorElement.classList.add("hidden");

    input.classList.remove("border-red-500", "border-gray-300");
    input.classList.add("border-green-500");
}
function valide_input(name, scientificName, quantite, prixUnitaire, urlimage) {

    let valid = true;

    const nameRegex = /^[a-zA-ZÀ-ÿ' -]{2,30}$/;
    const quantityRegex = /^[0-9]\d*$/;
    const priceRegex = /^\d+$/;
    const imageRegex = /^https?:\/\/.+/i;

    const inputs = {
        name: document.querySelector("#name"),
        scientificName: document.querySelector("#scientificName"),
        quantite: document.querySelector("#Que"),
        prixUnitaire: document.querySelector("#price"),
        urlimage: document.querySelector("#urlimage")
    };

    if (name.trim() === "") {
        afficherErreur(inputs.name, "Le nom est obligatoire");
        valid = false;
    } else if (!nameRegex.test(name.trim())) {
        afficherErreur(inputs.name, "Le nom doit contenir entre 2 et 30 caractères");
        valid = false;
    } else afficherSucces(inputs.name);
    
    if (scientificName.trim() === "") {
        afficherErreur(inputs.scientificName, "Le nom scientifique est obligatoire");
        valid = false;
    } else if (!nameRegex.test(scientificName.trim())) {
        afficherErreur(inputs.scientificName, "Format du nom scientifique invalide");
        valid = false;
    } else afficherSucces(inputs.scientificName);
    if (!quantityRegex.test(quantite) || quantite === "") {
        afficherErreur(inputs.quantite, "La quantité doit être un entier positif OU champ empty");
        valid = false;
    } else afficherSucces(inputs.quantite);
    if (!priceRegex.test(prixUnitaire) || quantite === "") {
        afficherErreur(inputs.prixUnitaire, "Entrez un prix valide supérieur à OU champ empty");
        valid = false;
    }
    else  afficherSucces(inputs.prixUnitaire);
    if (urlimage.trim() !== "" && !imageRegex.test(urlimage.trim())){
        afficherErreur(inputs.urlimage, "URL image invalide");
        valid = false;
    }
    else afficherSucces(inputs.urlimage);
    return valid;
}
function generatePlantId() {
    const lastPlant = plants[plants.length - 1];
    const lastNumber = lastPlant ? Number(lastPlant.id.split("-")[1]) : 0;
    const nextNumber = lastNumber + 1;
    return `plt-${String(nextNumber).padStart(3, "0")}`;
}
function openDeleteModal() {
    deleteModal.classList.remove("hidden");
    deleteModal.classList.add("flex");
}
function closeDeleteModal() {
    deleteModal.classList.add("hidden");
    deleteModal.classList.remove("flex");
}
export function AddPlants(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const scientificName = document.getElementById("scientificName").value.trim();
    const quantite = document.getElementById("Que").value
    const price = document.getElementById("price").value
    const image = document.getElementById("urlimage").value.trim()

    if (!valide_input(name, scientificName, quantite, price, image)) return;

    const index = plants.findIndex(p => p.id === editingPlantId);

    const plantData = {
        id: editingPlantId ?? generatePlantId(),
        name: name,
        scientificName: scientificName,
        category: document.getElementById("category").value,
        exposition: document.getElementById("exposure").value,
        watering: document.getElementById("watering").value,
        quantity: quantite,
        price: price,
        image: image
    };
    btnadd.textContent = "Ajouter"
    if (editingPlantId !== null && index !== -1) {
        plantData.image = plantData.image || plants[index].image;
        plants[index] = plantData;
        refresh(plants)
        
    }
    else {
        plantData.image = plantData.image || "https://imgs.search.brave.com/P_QLzMS9UyjY7QdobTy4m9oGXg2B54tal3nywr9yRl4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hbGxh/Ym91dHBsYW50aWVz/LmNvbS9jZG4vc2hv/cC9maWxlcy9nb2xk/ZW4tcG90aG9zLWRl/ZXAtZ3JlZW4tYWxs/LWFib3V0LXBsYW50/aWVzLnBuZz92PTE3/NzE4OTk1Nzkmd2lk/dGg9MTUwMA";
        plants.push(plantData);
        refresh(plants)
    
    }

    editingPlantId = null;
    forme.reset();
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    displayPlants(plants);
}
export function deletePlant(id, plants) {
    const index = plants.findIndex((plant) => plant.id === id);
    if (index === -1) return;
    openDeleteModal()
    document.getElementById("confirm-delete").addEventListener("click", () => {
        plants.splice(index, 1);
        displayPlants(plants);
        refresh(plants)
        closeDeleteModal()
    })
}
export function editPlant(id, plants) {

    const plant = plants.find(p => p.id === id);

    if (!plant) return;
    editingPlantId = id;
    document.getElementById("name").value = plant.name;
    document.getElementById("scientificName").value = plant.scientificName;
    document.getElementById("category").value = plant.category;
    document.getElementById("exposure").value = plant.exposition;
    document.getElementById("watering").value = plant.watering;
    document.getElementById("Que").value = plant.quantity;
    document.getElementById("price").value = plant.price;
    document.getElementById("urlimage").value = plant.image || "";

    document.getElementById("modal-title").textContent = "Modifier une plante";
    btnadd.textContent = "Modifier"

    modal.classList.remove("hidden");
    modal.classList.add("flex");
}
