// function declaration = define a reusable block of code that performs a specific task
// function expression=a way tp define functions as values or variables

const hello=function(){
    console.log("hello");
}
hello();

setTimeout(hello,3000);

setTimeout(function(){
    console.log("hello");
},4000);


const numbers=[1,2,3,4,5,6];
const squares=numbers.map(function (element){
    return Math.pow(element,2);
}
);
console.log(squares);


const cubes=numbers.map(function (element){
    return Math.pow(element,3);
});
console.log(cubes);

const evenNums=numbers.filter(function (element){
    return element%2===0;
})
console.log(evenNums);

const total=numbers.reduce(function (accumulator,element){
    return accumulator+element;
})
console.log(total);