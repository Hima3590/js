//callback = a function that is passed as an argument
//           to another function

//              used to handle asynchronous operations:
//              1.reading a file
//              2.network requests
//              3.Interacting with databases

//              "hey,when your done ,call this next"

// hello();
// goodbye();
// function hello(){
//     console.log("Hello!!");
// }
// function goodbye(){
//     console.log("goodbye!");
// }

// hello(wait);

// function hello(callback){
//     console.log("Hello!!");
//     callback();
// }
// function wait(){
//     console.log("wait");
// }
// function leave(){
//     console.log("leave!");
// }
// function goodbye(){
//     console.log("goodbye!");
// }

sum(displayPage,1,2);

function sum(callback,x,y){
        let result=x+y;
        callback(result);
}
function displayConsole(result){
        console.log(result);
}

function displayPage(result){
        document.getElementById("myH1").textContent=result;
}