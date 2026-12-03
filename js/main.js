import { getData } from "./data.js";
import { afficherPlantes } from "./ui.js";
import { toutFunction  } from "./ui.js";
const data = "./data/plants.json";
const plants = await getData(data);
const plantList = document.getElementById('plantList')
if (plantList !== null) {
    afficherPlantes(plants);
}
toutFunction(plants)





    