//if statement

// let age=25;

// if(age>=18){
//     console.log("you are old enough to entwr this site");
// }
// else{
//     console.log("you must be 18+ to enter this site");
// }

// let time=14;
// if(time<12){
//     console.log("good morning");
// }
// else{
//     console.log("good afternoon");
// }

// let isStudent=false;
// if(isStudent){
//     console.log("you are a student");
// }
// else{
//     console.log("you are not a student");
// }


// let age=25;
// let hasLicense=false;

// if(age>=16){
//     console.log("you are old enough to drive");
//     if(hasLicense){
//         console.log("you have your license");
//     }
//     else{
//         console.log("you do not have a license yet");
//     }
// }
// else{
//     console.log("you must be 16+ to have a license");
// }



const myText=document.getElementById("myText");
const mySubmit=document.getElementById("mySubmit");
const resultElement=document.getElementById("resultElement");
let age;

mySubmit.onclick=function(){
    age=myText.value;
    age=Number(age);
    if(age>=100){
   
    resultElement.textContent=`you are too old to enter this site`;
}
else if(age==0){
    
    resultElement.textContent=`you cant enter..you were just born`;
}
else if(age>=18){
   
    resultElement.textContent=`you are old enough to enter this site`;
}
else if(age<0){
    
    resultElement.textContent=`your age cant be below zero`;
}

else{
    
    resultElement.textContent=`you must be 18+ to enter this site`;
}
}


