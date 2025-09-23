// Async/await = async = makes a function return a Promise
//              await = makes an async function wait for a promise

//              allows you write asynchronous code in a synchronous manner
//                 async doesn't have resolve or reject parameters
//              everything after await is placed in an event queue

function walkDog(){
    
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const dogwalked= true;
            if(dogwalked){
                resolve("you walk the dog");
            }
            else{
                reject("you didnt walk the dog");
            }
        
    },1500);
    });
}
function cleanKitchen(){
    
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{

            const kitchenCleaned=false;
            if(kitchenCleaned){
                resolve("you clean the kitchen");
            }
            else{
                reject("you didnt clean the kitchen");
            }
        
    },2500);
    });
}
function takeOutTrash(){
   
    return new Promise((resolve,reject)=>{
         setTimeout(()=>{
            const trashTakenOut=false;
            if(trashTakenOut){
                resolve("you take out the trash");
            }
            else{
                reject("you did not take the trash out");
            }
        
    },500);
    });
}

async function doChores(){

    try{
        const walkDogResult = await walkDog();
    console.log(walkDogResult);

    const cleanKitchenResult=await cleanKitchen();
    console.log(cleanKitchenResult);

    const takeOutTrashResult= await takeOutTrash();
    console.log(takeOutTrashResult);

    console.log("you finished all the chores");
    }
    catch(error){
        console.error(error);
    }
}
doChores();