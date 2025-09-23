//Promise = an object that manages asynchronous operations.
//          wrap a promise object around {asynchronous code}
//          "I promise to return a value"
//              PENDING->RESOLVED OR REJECTED
//          new promise((resolve,reject)=>{asynchronous code})

//DO THESE CHORES IN ORDER

//1.WALK THE DOG
//2.CLEAN THE KITCHEN
//3.TAKE OUT THE TRASH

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

            const kitchenCleaned=true;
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

walkDog().then(value=>{console.log(value); return cleanKitchen()})
.then(value=>{console.log(value);return takeOutTrash()})
.then(value=>{console.log(value);console.log("you finished all the chores")})
.catch(error=>console.error(error));