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

export function triData(plants) {
    const triplant = document.getElementById("filterCategory")
    if (triplant === null) return;

    triplant.addEventListener("change", () => {
        const choix = triplant.value.trim();
        const result = plants.filter(plant => plant.category === choix || "" === choix)
        afficherPlantes(result)
    });

}
export function sortPlants(plants) {
    const sort = document.getElementById("sortPlants");
    if (sort === null) return;

    sort.addEventListener("change", () => {
        const choit = sort.value.trim();
        const result = [...plants];
        switch (choit) {
            case "name-asc":
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;

            case "name-desc":
                result.sort((a, b) => b.name.localeCompare(a.name));
                break;

            case "price-asc":
                result.sort((a, b) => a.price - b.price);
                break;

            case "price-desc":
                result.sort((a, b) => b.price - a.price);
                break;

            case "quantity-asc":
                result.sort((a, b) => a.quantity - b.quantity);
                break;

            case "quantity-desc":
                result.sort((a, b) => b.quantity - a.quantity);
                break;

            default:
                break;
        }
         afficherPlantes(result);

    })
}