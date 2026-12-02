import { displayPlants } from "./DisplayCardsDom.js";
import { plants } from "../script.js";
const modal = document.querySelector("#modal")
const forme = document.querySelector("#plant-form")
const btnadd = document.querySelector("#modal-submit")
let editingPlantId = null
function afficherMessage(texte, success) {
    const notification = document.querySelector("#notification");
    const message = document.querySelector("#message");

    message.textContent = texte;

    if (success) {
        notification.classList.remove("bg-red-100", "border-red-500");
        notification.classList.add("bg-green-100", "border-green-500");

        message.classList.remove("text-red-700");
        message.classList.add("text-green-700");
    }
    else {
        notification.classList.remove("bg-green-100", "border-green-500");
        notification.classList.add("bg-red-100", "border-red-500");

        message.classList.remove("text-green-700");
        message.classList.add("text-red-700");
    }
    notification.classList.remove("hidden");
    setTimeout(() => {
        notification.classList.add("hidden");
    }, 2000);
}

function valide_input(name, scientificName) {
    let valid = true;

    if (name === "" || scientificName === "") {
        afficherMessage("Les noms sont obligatoire !", false);
        valid = false;
    }
    else if (!/^[a-zA-ZÀ-ÿ' -]{2,30}$/.test(name) && !/^[a-zA-ZÀ-ÿ' -]{2,30}$/.test(scientificName)) {
        afficherMessage("Les nom doivent etre vrai nom!", false);
        valid = false;
    }
    return valid;
}
function generatePlantId() {
    const lastPlant = plants[plants.length - 1];
    const lastNumber = lastPlant ? Number(lastPlant.id.split("-")[1]) : 0;
    const nextNumber = lastNumber + 1;
    return `plt-${String(nextNumber).padStart(3, "0")}`;
}

const deleteModal = document.getElementById("delete-modal");

function openDeleteModal() {
    deleteModal.classList.remove("hidden");
    deleteModal.classList.add("flex");
}

function closeDeleteModal() {
    deleteModal.classList.add("hidden");
    deleteModal.classList.remove("flex");
}

document.getElementById("cancel-delete").addEventListener("click", closeDeleteModal);

export function AddPlants(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const scientificName = document.getElementById("scientificName").value.trim();

    if (!valide_input(name, scientificName)) return;

    const index = plants.findIndex(p => p.id === editingPlantId);

    const plantData = {
        id: editingPlantId ?? generatePlantId(),
        name: name,
        scientificName: scientificName,
        category: document.getElementById("category").value,
        exposition: document.getElementById("exposure").value,
        watering: document.getElementById("watering").value,
        quantity: Number(document.getElementById("Que").value),
        price: Number(document.getElementById("price").value),
        image: document.getElementById("plant-image").value.trim()
    };
    btnadd.textContent = "Ajouter"
    if (editingPlantId !== null && index !== -1) {
        plantData.image = plantData.image || plants[index].image;
        plants[index] = plantData;

        afficherMessage("Modification Success !!", true);
    } else {
        plantData.image = plantData.image || "https://imgs.search.brave.com/P_QLzMS9UyjY7QdobTy4m9oGXg2B54tal3nywr9yRl4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9hbGxh/Ym91dHBsYW50aWVz/LmNvbS9jZG4vc2hv/cC9maWxlcy9nb2xk/ZW4tcG90aG9zLWRl/ZXAtZ3JlZW4tYWxs/LWFib3V0LXBsYW50/aWVzLnBuZz92PTE3/NzE4OTk1Nzkmd2lk/dGg9MTUwMA";
        plants.push(plantData);

        afficherMessage("Plante ajoutée avec succès !!", true);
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
        closeDeleteModal()
        afficherMessage("The plants has deleted" , true)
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
    document.getElementById("plant-image").value = plant.image || "";

    document.getElementById("modal-title").textContent = "Modifier une plante";
    btnadd.textContent = "Modifier"

    modal.classList.remove("hidden");
    modal.classList.add("flex");
}
