import { afficherPlantes, toutFunction } from "./ui.js";
import { savedata } from "./data.js";

export function deletPlants(plants) {
    const plantlist = document.getElementById('plantList');
    if (plantlist === null) {
        return;
    }
    plantlist.addEventListener('click', (event) => {
        const button = event.target.closest(".delete-btn");
        if (button === null) {
            return;
        }
        const id = button.dataset.id;
        const index = plants.findIndex(plant => plant.id === id);
        if (index === -1) return;
        if (!confirm("Voulez-vous supprimer cette plante ?")) return;
        plants.splice(index, 1);
        savedata(plants);
        afficherPlantes(plants);
        toutFunction(plants);

    })

}

export function editPlants(plants) {
    const plantlist = document.getElementById('plantList');
    if (plantlist === null) {
        return;
    }
    plantlist.addEventListener('click', (event) => {
        const button = event.target.closest(".edit-btn");
        if (button === null) {
            return;
        }
        const id = button.dataset.id;
        const selectedPlant = plants.find(plant => plant.id === id);
        if (!selectedPlant) return;

        const form = document.getElementById("plantForm");
        form.dataset.editingId = id;

        const namePlant = document.getElementById("plantName");
        namePlant.value = selectedPlant.name;
        const categoryPlant = document.getElementById("category");
        categoryPlant.value = selectedPlant.category;
        const expositionPlant = document.getElementById("exposure");
        expositionPlant.value = selectedPlant.exposition;
        const quantityPlant = document.getElementById("quantity");
        quantityPlant.value = selectedPlant.quantity;
        const pricePlant = document.getElementById("price");
        pricePlant.value = selectedPlant.price;
        const imagePlant = document.getElementById("image");
        imagePlant.value = selectedPlant.image;



    })

}
