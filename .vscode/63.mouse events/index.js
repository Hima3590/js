//eventListener = Listen for specific events to create interactive web pages
//                  events: click,mouseover,mouseout
//                  .addEventListener(event,callback,anonymouse,arrow);

const myBox=document.getElementById("myBox");
const myButton=document.getElementById("myButton");


myButton.addEventListener("click",(event)=>{
    myBox.style.backgroundColor="tomato";
    myBox.textContent="ouch!😐";
});

myButton.addEventListener("mouseover",event=>{
     myBox.style.backgroundColor="yellow";
    myBox.textContent="dont do it !😬";
});
myButton.addEventListener("mouseout",event=>{
     myBox.style.backgroundColor="lightgreen";
    myBox.textContent="click me😘";
});//instead of event.target=put myBox