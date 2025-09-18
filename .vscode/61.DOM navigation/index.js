// DOM navigation = The process of navigating through the structure
//                  of an HTML documnet using javascript.

//.firstelementchild
//.lastElementChild
//.nextElementSibling
//.previouselementSibling
//.parentElement
//.children
//........firstElementChild.......

// const element=document.getElementById("fruits");
// const firstChild=element.firstElementChild;
// firstChild.style.backgroundColor="yellow";



// const ulElements=document.querySelectorAll("ul");

// ulElements.forEach(ulElements=>{
//     const firstChild=ulElements.firstElementChild;
//     firstChild.style.backgroundColor="yellow";
// });



//..............lastElementChild........

// const element=document.getElementById("fruits");
// const lastChild=element.lastElementChild;
// lastChild.style.backgroundColor="yellow";

// const ulElements=document.querySelectorAll("ul");
// ulElements.forEach(ulElement=>{
//     const lastChild=ulElement.lastElementChild;
//     lastChild.style.backgroundColor="yellow";
// })

//............nextElementSibling.........

// const element=document.getElementById("fruits");
// const nextSibling=element.nextElementSibling;
// nextSibling.style.backgroundColor="yellow";

//.........previousElementSibling........

// const element=document.getElementById("orange");
// const prevSibling=element.previousElementSibling;
// prevSibling.style.backgroundColor="yellow";

//.......parentElement.......

// const element=document.getElementById("apple");
// const parent=element.parentElement;
// parent.style.backgroundColor="yellow";

//.....children.......

const element=document.getElementById("fruits");
const children=element.children;
console.log(children);

// Array.from(children).forEach(child=>{
//     child.style.backgroundColor="yellow";
// })

children[0].style.backgroundColor="yellow";