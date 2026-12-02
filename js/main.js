import { getData } from "./data.js";
import { afficherPlantes } from "./ui.js";
const data = "./data/plants.json";
const plants = await getData(data);
const plantList = document.getElementById('plantList')

if(plantList !== null){
    afficherPlantes(plants);}

console.log(plantList);
console.log(plants);
