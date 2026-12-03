import { afficherPlantes } from "./ui.js";

export function searchPlants(plants) {
    const searchPlant = document.getElementById("searchPlant");

    if (searchPlant === null) return;

    searchPlant.addEventListener("input", () => {
        console.log(searchPlant.value);
        const search = searchPlant.value.trim();
        const regex = new RegExp(search, "i");
        const result = plants.filter(plant => regex.test(plant.name) || regex.test(plant.scientificName ?? ""))
        afficherPlantes(result);
    });
}


