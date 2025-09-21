//NodeList = static collection of HTML elements by (id,class,element)
//              can be created by using querySelectorAll()
//              similar to an array ,but no(map,filter,reduce)
//              NodeList wont update to automatically reflect changes

let buttons=document.querySelectorAll(".myButtons");

console.log(buttons);
//add html/css properties

buttons.forEach(button=>{
    button.style.backgroundColor="green";
    button.textContent+="😍";
});
//click event listener
buttons.forEach(button=>{
    button.addEventListener("click",event=>{
        event.target.style.backgroundColor="tomato";
    });
});
//mouseover+mouseout event listener

buttons.forEach(button=>{
    button.addEventListener("mouseover",event=>{
        event.target.style.backgroundColor="hsl(205,100%,50%)";
    });
});
buttons.forEach(button=>{
    button.addEventListener("mouseout",event=>{
        event.target.style.backgroundColor="hsl(205,100%,60%)";
    });
});

//add an element

const newButton=document.createElement("button");//step 1
newButton.textContent="Button 5";//step 2
newButton.classList="myButtons";
//step 3
document.body.appendChild(newButton);

console.log(buttons);

buttons = document.querySelectorAll(".myButtons");

console.log(buttons);

//remove an element

buttons.forEach(button=>{
        button.addEventListener("click",event=>{
            event.target.remove();
            buttons=document.querySelectorAll(".myButtons");
            console.log(buttons);

        });
});