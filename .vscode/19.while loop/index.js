// while loop = repeat some code while some condition is true

// let username="";
// while(username===""|| username===null){
//     username=window.prompt("enter your name:")
// }
// console.log(`Hello ${username}`);

let loggedin=false;
let username;
let password;

// while(!loggedin){
//     username=window.prompt("enter your usernamer:");
//     password=window.prompt("enter your password");

//     if(username=== "myUsername" && password==="myPassword"){
//         loggedin=true;
//         console.log("you are logged in");
//     }
//     else{
//         console.log("invalid credentials..please try again..");
//     }
// }


do{
    username=window.prompt("enter your usernamer:");
    password=window.prompt("enter your password");

    if(username=== "myUsername" && password==="myPassword"){
        loggedin=true;
        console.log("you are logged in");
    }
    else{
        console.log("invalid credentials..please try again..");
    }
}while(!loggedin)