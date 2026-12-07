export async function getData(data) {
    try {
        const storedPlants = localStorage.getItem("plants");
        if(storedPlants !== null){
            return JSON.parse(storedPlants);   
        } 
        
        const dataplants = await fetch(data)
        if(!dataplants.ok){throw new Error();}
        const plants = await dataplants.json();
        return plants.plants;
        
    }
    catch(error){
        console.error(error.message)
    }
    
}

export function savedata(plants){
    localStorage.setItem('plants',JSON.stringify(plants));
}
