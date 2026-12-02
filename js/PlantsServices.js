import { displayPlants } from "./DisplayCardsDom.js";
import { plants } from "../script.js";
const modal = document.querySelector("#modal")

const forme = document.querySelector("#plant-form")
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

export function AddPlants(event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim()
    const scientificName = document.getElementById("scientificName").value.trim()
    const que = document.getElementById("Que")
    
    const valid = valide_input(name, scientificName)
    const newplant = {
        id: generatePlantId(),
        name: name,
        scientificName: scientificName,
        category: document.getElementById("category").value,
        exposition: document.getElementById("exposure").value,
        watering: document.getElementById("watering").value,
        quantity: Number(que.value),
        price: Number(document.getElementById("price").value),
        image: document.querySelector("#plant-image").value.trim() || "https://imgs.search.brave.com/xTOAGQuisWXixm8ncUx3-9BeThdeg74cFZtRmO1nIkg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/dGhlc2lsbC5jb20v/Y2RuL3Nob3AvZmls/ZXMvMS1CdXJndW5k/eVJ1YmJlclRyZWVf/RmljdXNFbGFzdGlj/YV9UaGVTaWxsLnBu/Zz92PTE3Njk3MjY0/MzEmd2lkdGg9Mzg0/MA"
    };
    console.log(newplant)
    if (valid) {
        plants.push(newplant);
        displayPlants(plants);
        forme.reset()   
        modal.classList.add("hidden");
        modal.classList.remove("flex");
        console.log(plants.length);
    }
}

export function deletePlant(id, plants) {
    const index = plants.findIndex((plant) => plant.id === id);
    if (index === -1) return;

    const confirmation = confirm("Voulez-vous supprimer cette plante ?");

    if (confirmation) {
        console.log(plants.length)
        plants.splice(index, 1);
        console.log(plants.length)
        displayPlants(plants);
    }
}

export function editPlant(id, plants) {
    const plant = plants.find((plant) => plant.id === id);

    document.getElementById("name").value = plant.name;
    document.getElementById("scientificName").value = plant.scientificName;
    document.getElementById("category").value = plant.category;
    document.getElementById("exposure").value = plant.exposition;
    document.getElementById("watering").value = plant.watering;
    document.getElementById("Que").value = plant.quantity;
    document.getElementById("price").value = plant.price;
    document.getElementById("plant-image").value = plant.image || "";

    document.getElementById("modal-title").textContent = "Modifier une plante";

    modal.classList.remove("hidden");

    const form = document.getElementById("plant-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!valid) return;

        plant = {
            id: plant.id,
            name: document.getElementById("name").value.trim(),
            scientificName: document.getElementById("scientificName").value.trim(),
            category: document.getElementById("category").value,
            exposition: document.getElementById("exposure").value,
            watering: document.getElementById("watering").value,
            quantity: Number(document.getElementById("Que").value),
            price: Number(document.getElementById("price").value),
            image: document.getElementById("plant-image").value.trim() || plant.image
        };

        afficherMessage("Modification Success !!", true);

        modal.classList.add("hidden");

        displayPlants(plants);
    })
}