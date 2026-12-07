import { getData, savedata  } from "./data.js";
import { afficherPlantes } from "./ui.js";
import { toutFunction } from "./ui.js";
import { applyFilters } from "./filter.js";
import { deletPlants } from "./crud.js";
import { editPlants } from "./crud.js";
import { fetchGeocoding } from "../api.js";
import { meteo } from "../api.js";
import { initMeteo } from "./weather.js";
const data = "./data/plants.json";
const plants = await getData(data);
const plantList = document.getElementById('plantList')
if (plantList !== null) {
    afficherPlantes(plants);
}
toutFunction(plants);
applyFilters(plants);
deletPlants(plants);
editPlants(plants);
initMeteo();
const coordinates = await fetchGeocoding("Safi");
await meteo("Safi");
const weather = await meteo("Safi");


const form = document.getElementById('plantForm');

if (form !== null) {



    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const namePlant = document.querySelector('#plantName')
        const iputcategory = document.querySelector('#category')
        const Expositiion = document.querySelector('#exposure')
        const quantety = document.querySelector('#quantity')
        const PlantPrix = document.querySelector('#price')
        const inputimage = document.querySelector('#image')

        const name = namePlant.value.trim();
        const category = iputcategory.value.trim();
        const exposition = Expositiion.value.trim();
        const quantity = quantety.value.trim();
        const prix = PlantPrix.value.trim();
        const image = inputimage.value.trim();
        console.log(name, category, exposition, quantity, prix, image);

        
        if (!name || !category || !exposition || !quantity || !prix) {
            alert("Veuillez remplir tous les champs obligatoires");
            return;
        }
        if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(name)) { alert("Nom invalide"); return; }
        if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(category)) { alert("Catégorie invalide"); return; }
        if (!/^[A-Za-zÀ-ÿ' -]{2,50}$/.test(exposition)) { alert("Exposition invalide"); return; }
        if (!/^(0|[1-9]\d{0,3})$/.test(quantity)) { alert("Quantité invalide"); return; }
        if (!/^\d{1,6}(\.\d{1,2})?$/.test(prix)) { alert("Prix invalide"); return; }
        if (!/^$|^https?:\/\/\S+$/i.test(image)) { alert("URL image invalide"); return; }

        const editingId = form.dataset.editingId;
         if(editingId === undefined){
            plants.push({
            id: "plt-" + Date.now(),
            name,
            category,
            exposition,
            quantity: Number(quantity),
            price: Number(prix),
            image: image || "./img/dd.jpeg"
        })
        
        
         }
         else{
            const selectedPlant = plants.find(plant => plant.id === editingId)
            if (!selectedPlant) return;
            selectedPlant.name = name;
            selectedPlant.category = category;
            selectedPlant.exposition = exposition;
            selectedPlant.quantity = Number(quantity);
            selectedPlant.price = Number(prix);
            selectedPlant.image = image || "./img/dd.jpeg";

         }
        delete form.dataset.editingId;

        savedata(plants);
        afficherPlantes(plants);
        toutFunction(plants); 
        form.reset();

         
    })
    
}



