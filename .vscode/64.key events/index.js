//event Listener = Listen for specific events to create interactive web pages
//                  events: keydown,keyup,keypress
//                  document.addEventlistener(event,callback);

document.addEventListener("keydown",event=>{
    console.log(`key down ${event.key}`);
});
document.addEventListener("keyup",event=>{
    console.log(`key up ${event.key}`);
});
