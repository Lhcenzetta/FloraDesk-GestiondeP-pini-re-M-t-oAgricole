const container = document.getElementById("plants-container");
import { editPlant, deletePlant } from "./PlantsServices.js";

export function displayPlants(plants) {
    container.textContent = "";

    plants.forEach((plant) => {
        const card = document.createElement("div");
        card.className = "cards bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 mt-3 hover:shadow-lg transition";

        const img = document.createElement("img");
        img.src = plant.image;
        img.alt = plant.name;
        img.className = "w-full h-48 object-cover";

        const content = document.createElement("div");
        content.className = "p-4";

        const header = document.createElement("div");
        header.className = "flex justify-between items-start gap-2 mb-2";

        const name = document.createElement("h2");
        name.textContent = plant.name;
        name.className = "text-xl font-bold text-green-800";

        const category = document.createElement("span");
        category.textContent = plant.category;
        category.className = "category bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full";

        const scientificName = document.createElement("p");
        scientificName.textContent = plant.scientificName;
        scientificName.className = "text-sm text-gray-500 italic mb-4";

        const info = document.createElement("div");
        info.className = "space-y-2 text-sm text-gray-700";

        const exposition = document.createElement("p");
        exposition.textContent = `Exposition : ${plant.exposition}`;

        const watering = document.createElement("p");
        watering.textContent = `Arrosage : ${plant.watering}`;

        const quantity = document.createElement("p");
        quantity.textContent = `Quantité : ${plant.quantity}`;

        if (plant.quantity < 5) {
            const badge = document.createElement("span");
            badge.textContent = "Stock critique";
            badge.className = "inline-block bg-red-100 text-red-700 text-xs font-semibold px-3 py-1 rounded-full";
            info.appendChild(badge);
        }

        const price = document.createElement("p");
        price.textContent = `Prix : ${plant.price} DH`;

        const buttons = document.createElement("div");
        buttons.className = "flex gap-2 mt-5";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Modifier";
        editBtn.className = "flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition";
        editBtn.addEventListener("click", () => editPlant(plant.id, plants));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Supprimer";
        deleteBtn.className = "flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition";
        deleteBtn.addEventListener("click", () => deletePlant(plant.id, plants));

        header.appendChild(name);
        header.appendChild(category);
        info.appendChild(exposition);
        info.appendChild(watering);
        info.appendChild(quantity);
        info.appendChild(price);
        buttons.appendChild(editBtn);
        buttons.appendChild(deleteBtn);
        content.appendChild(header);
        content.appendChild(scientificName);
        content.appendChild(info);
        content.appendChild(buttons);
        card.appendChild(img);
        card.appendChild(content);
        container.appendChild(card);
    });
}

