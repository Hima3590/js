//........example1..........

//STEP1: CREATE THE ELEMENT

// const newH1=document.createElement("h1");

// //STEP2:ADD ATTRIBUTES/PROPERTIES

// newH1.textContent="i like pizza";
// newH1.id="myH1";
// newH1.style.color="tomato";
// newH1.style.textAlign="center";

// //STEP3:APPEND ELEMENT TO DOM

// //document.body.append(newH1);
// //document.body.prepend(newH1);
// //document.getElementById("box1").append(newH1);

// const box2=document.getElementById("box2");
// document.body.insertBefore(newH1,box2);

// const boxes=document.querySelectorAll(".box");//if no id is there
// document.body.insertBefore(newH1,boxes[0]);

// //REMOVE HTML ELEMENT

// document.body.removeChild(newH1);
// document.getElementById("box1").removeChild(newH1);


const newListItem=document.createElement("li");
newListItem.id="coconut";
newListItem.style.fontWeight="bold";
newListItem.style.backgroundColor="pink";

newListItem.textContent="coconut";

//document.getElementById("fruits").prepend(newListItem);
//document.getElementById("fruits").insertBefore(newListItem,document.getElementById("orange"));

const listItems=document.querySelectorAll("#fruits li");
document.getElementById("fruits").insertBefore(newListItem,listItems[2]);

document.getElementById("fruits").removeChild(newListItem);
