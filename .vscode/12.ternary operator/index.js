//ternary operator = a shortcut to if{} and else{} statements helps to 
//assign a variable based on a condition 
//condition? code if true: code if false;

// let age=21;
// let message=age>=18?"your're an adult" : "you're a minor";
// console.log(message);

// let time=16;
// let greeting=time<12? "good morning": "good afternoon";
// console.log(greeting);

// let isStudent=true;
// let message=isStudent?"you are a student":"you are not a student";
// console.log(message);

let purchaseAmount=99;
let discount=purchaseAmount>=100? 10 :0 ;
console.log(`your total is $${purchaseAmount-purchaseAmount*(discount/100)}`);

