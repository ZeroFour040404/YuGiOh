

async function getYugioh(){
    try{
        const name = document.getElementById("yugiohName").value;
        const output = document.getElementById("output");
        const response = await fetch(`https://db.ygoprodeck.com/api/v7/cardinfo.php?name=${encodeURIComponent(name)}`);

        if(!response.ok){
            output.textContent = "Card cannot be found!!";
            throw new Error (`Error: ${response.status}`)
        } else {
            const data = await response.json();
            const image = (data.data[0].card_images[0].image_url);
            output.textContent = await fetch(`${image}`);
        }

    } catch (error){
        console.error(error);
    }
    
}


