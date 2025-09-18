//function =  a section of reusable code.
//              declare code once,use it whenever you want
//              call the function to execute that code.

// function happyBirthday(username,age){
//     console.log("Happy birthday to you!");
//     console.log("Happy birthday to you!");
//     console.log(`Happy birthday dear ${username} you!`);
//     console.log("Happy birthday to you!");
//     console.log(`you are ${age} years old`);
// }
// happyBirthday("BroCode",25);
// happyBirthday("spongebob",30);

// function add(x,y){
//     let result=x+y;
//     return result;
// }
// let answer=add(2,3);
// console.log(answer);

// function subtract(x,y){
//     return x-y;
// }
// console.log(subtract(5,4));

function isEven(number){
    if(number%2===0){
        return true;
    }
    else{
        return false;
    }
}
console.log(isEven(10));

function isvalidemail(email){
    if(email.includes("@")){
        return true;
    }
    else{
        return false;
    }
}
console.log(isvalidemail("bro@gnn.com"));