const plantList = document.getElementById('plantList')


export function afficherPlantes(plants) {
    let content = "";
    let stat = document.getElementById('emptyState')

    for (let plant of plants) {

        content += `
    <article class="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

        <img 
            src="${plant.image}" 
            alt="${plant.name}"
            class="w-full h-48 object-cover"
        >

        <div class="p-5">

            <span class="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                ${plant.category}
            </span>

            <h3 class="text-xl font-bold text-gray-800 mt-3">
                ${plant.name}
            </h3>

            <p class="text-sm italic text-gray-500 mt-1">
                ${plant.scientificName ?? "Non renseigné"}
            </p>

            <p class="text-sm text-gray-600 mt-2">
                Exposition : ${plant.exposition}
            </p>

            <p class="text-sm text-gray-600 mt-1">
                Arrosage : ${plant.watering ?? "Non renseigné"}
            </p>

            <div class="flex justify-between items-center mt-5 border-t pt-4">

                <strong class="text-lg text-green-700">
                    ${plant.price} DH
                </strong>

                <span class="text-sm text-gray-600">
                    Stock : ${plant.quantity}
                </span>
                

            </div>

            ${plant.quantity <= 5 ? `
                <span class="inline-block mt-3 bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
                    Stock critique
                </span>
            ` : ""}

            <div class="flex gap-3 mt-5">

                <button 
                    type="button"
                    class="edit-btn flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
                    data-id="${plant.id}"
                >
                    Modifier
                </button>

                <button 
                    type="button"
                    class="delete-btn flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition"
                    data-id="${plant.id}"
                >
                    Supprimer
                </button>

            </div>

        </div>
    </article>
`

    }
    if (plants.length === 0) {
        stat.textContent = "Aucune plante trouvée.";
        stat.classList.remove("hidden");
    }
    else {
        stat.classList.add("hidden");
    }


    plantList.innerHTML = content;
}
export function toutFunction(plants) {
    totalPrix(plants);
    totalquntity(plants);
    totalreferance(plants)
}


function totalPrix(plants) {
    const value = document.querySelector("#totalValue")
    if (value === null) return;

    let total = 0;
    let temp = plants.filter(e => e.quantity > 0)
    let temp2 = temp.map(e => e.price * e.quantity)
    for (let i = 0; i < temp2.length; i++) {
        total += temp2[i];
    }


    value.textContent = `${total} DH`;
}

function totalquntity(plants) {
    const totalquantite = document.getElementById('totalQuantity')
    if (totalquantite === null) return;

    let totale = 0;
    for (let plant of plants) {
        totale += plant.quantity


    }

    totalquantite.textContent = `${totale}`


}

function totalreferance(plants) {
    const references = document.getElementById('totalReferences')
    if (references === null) return;

    const total = plants.reduce((acc, curr) => {
        if (!acc.includes(curr.category)) {
            acc.push(curr.category)

        }
        return acc;
    }, []);
    references.textContent = total.length
}



