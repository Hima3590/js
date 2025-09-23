// fetch =  function used for making HTTP  requests to fetch resources.
//          (JSON style data,images,files)
//          simplifies asynchronous data fetching in javascript and 
//          used for interacting with API's to retrieve and send
//data asynchronously over the web
// fetch(url,{options})

// fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
// .then(response=>{
//     if(!response.ok){
//         throw new Error("could not fetch resourse");
//     }
//     return response.json();
// })
// .then(data=>console.log(data.name))
// .catch(error=>console.error(error));

//async/await
fetchData();
async function fetchData() {
    try{
        const pokemonName=document.getElementById("pokemonName").value.toLowerCase();
        const response=await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if(!response.ok){
            throw new Error("could not fetch resource");
        }
        const data= await response.json();
        console.log(data);
        const pokemonSprite=data.sprites.front_default;
        const imgElement=document.getElementById("pokemonSprite");

        imgElement.src=pokemonSprite;
        imgElement.style.display="block";


    }
    catch(error){
        console.error(error);
    }
    
}