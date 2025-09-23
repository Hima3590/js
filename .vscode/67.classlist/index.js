//classList = Element property in javascript used to interact
//              with an element's list of classes(css classes)
//              allows you to make reusable classes for many elements
//              across your webpage.

// add()
//remove()
//toggle(Remove if present,add if not)
//replace(oldClass,newClass)
//contains()
// const myH1=document.getElementById("myH1");
// const myBtn = document.getElementById("myBtn");

// myBtn.classList.add("enabled");
// console.log("After add:", myBtn.className);
// myBtn.classList.remove("enabled");
// console.log("After remove:", myBtn.className);
//myBtn.classList.add("hover");


// myBtn.addEventListener("mouseover",event=>{
//     event.target.classList.add("hover");
// });
// myBtn.addEventListener("mouseout",event=>{
//     event.target.classList.remove("hover");
// });

// myBtn.addEventListener("mouseover",event=>{
//     event.target.classList.toggle("hover");
// });
// myBtn.addEventListener("mouseout",event=>{
//     event.target.classList.toggle("hover");
// });

// myBtn.classList.add("enabled");
// myBtn.addEventListener("click",event=>{
//     if(event.target.classList.contains("disabled")){
//         event.target.textContent+="🤣";

//     }
//     else{
//             event.target.classList.replace("enabled","disabled");

//     }
// });
// myH1.classList.add("enabled");


// myH1.addEventListener("click",event=>{
//     if(event.target.classList.contains("disabled")){
//         event.target.textContent+="🤣";

//     }
//     else{
//             event.target.classList.replace("enabled","disabled");

//     }
// });





let btns=document.querySelectorAll(".myBtns");
btns.forEach(btn=>{
    btn.classList.add("enabled");
});
btns.forEach(btn=>{
    btn.addEventListener("mouseover",event=>{
        event.target.classList.toggle("hover");
    });
});

btns.forEach(btn=>{
    btn.addEventListener("mouseout",event=>{
        event.target.classList.toggle("hover");
    });
});

btns.forEach(btn=>{
    btn.addEventListener("click",event=>{
         if(event.target.classList.contains("disabled")){
            event.target.textContent+="💕";
        }
        else{
        event.target.classList.replace("enabled","disabled");
        }
    });
});