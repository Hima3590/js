//element selector = methods used to target and manipulate html elements
//                      they allow you to select one or multiple html elements
//                      from the DOM(document objct model)

//1.document.getElementById()       //ELEMENT OR NULL
//2.document.getElementsClassName() //HTML COLLECTION
//3.document.getElementByTagName()  //HTML COLLECTION
//4.document.querySelector()        //ELEMENT OR NULL
//5.document.querySelectorAll()     //NODELIST

// const myHeading=document.getElementById("my-heading");
// myHeading.style.backgroundColor="yellow";
// myHeading.style.textAlign="center";

// console.log(myHeading);



//const fruits=document.getElementsByClassName("fruits");
//console.log(fruits);

// for(let fruit of fruits){
// fruit.style.backgroundColor="yellow";
// }

//fruits.forEach();//throws error

// Array.from(fruits).forEach(fruit=>{//type cast to array first
//     fruit.style.backgroundColor="yellow";
// });

//const h4Elements = document.getElementsByTagName("h4");
//const lielements=document.getElementsByTagName("li");



// h4Elements[1].style.backgroundColor="yellow";


// for(let h4Element of h4Elements){
//     h4Element.style.backgroundColor="yellow";
// }
// console.log(h4Elements);



// for(let lielement of lielements){
//     lielement.style.backgroundColor="pink";
// }

// Array.from(h4Elements).forEach(h4Element=>{
//     h4Element.style.backgroundColor="yellow";
// });

// Array.from(lielements).forEach(lielement=>{
//     lielement.style.backgroundColor="pink";
// });



const element=document.querySelector("li");//class or tagnAME
element.style.backgroundColor="yellow";


const foods=document.querySelectorAll("li");

foods[0].style.backgroundColor="yellow";
console.log(foods);

foods.forEach(food=>
{food.style.backgroundColor="yellow";}
);

