// arrow functions = a concise way to write function expressions good for simple functions that you use only once
//(parameters)=> some code

// function hello(){
//     console.log("Hello");
// }
// hello();


// const hello= function(){
//     console.log("hello");
// }

// const hello1=(name,age)=>{console.log(`hello ${name}`)
//                 console.log(`you are ${age} years old`)};

// hello1("Bro",23);

setTimeout( ()=>console.log("hello"),3000);

const numbers=[1,2,3,4,5,6];

const squares=numbers.map((element)=>Math.pow(element,2));
console.log(squares);

const cubes=numbers.map((element)=>Math.pow(element,3));
console.log(cubes);

const evenNums=numbers.filter((element)=>element%2===0);
console.log(evenNums);

const oddNums=numbers.filter((element)=>element%2!==0);
console.log(oddNums);

const total=numbers.reduce((accumulator,element)=>accumulator+element);
console.log(total);