//DOM = document object model
//      object {} that represents the page you see in the web browser
//      and provides you with an api to interact with it.
//         web browser constructs the DOM when it loads an HTML document,
//          and structures all the elements in a tree-like representation.
//          javascript can access the DOM to dynamically
//          change the content,structure,and style of a web page.

// document.title="My website";
// document.body.style.backgroundColor="hsl(0,0%,15%)";
// console.dir(document);

const username="";

const welcomeMsg=document.getElementById("welcome_msg");

welcomeMsg.textContent+=username === ""?`Guest`:username;