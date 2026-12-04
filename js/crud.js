import { afficherPlantes, toutFunction } from "./ui.js";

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
        afficherPlantes(plants);
        toutFunction(plants);
        
    })

}