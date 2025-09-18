//how to create user input

//1.easy way=window prompt
//2.professional way=html textbox


// let username;
// username=window.prompt("whats your username?");
// console.log(username);
let username;
document.getElementById("mySubmit").onclick=function(){
    username=document.getElementById("myText").value;
    //console.log(username);
    document.getElementById("myh1").textContent=`Hello ${username}`;
}
