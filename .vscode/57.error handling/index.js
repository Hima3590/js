//Error = An object that is created to represent a problem that occurs
//          occur often with user input or establishing a connection

//try{} = encloses code that might potentially cause an error
//  catch{} = catch and handle any thrown errors from try{}
// finally{}=(optional) always executes .used mostly for clean up
//      ex.close files,close connections,release resources

// try{
//     console.log(x);
//     //NETWORK ERROR
//     //PROMISE REJECTION
//     //SECURITY ERRORS
// }
// catch(error){
//     console.error(error);
// }
// finally{
//     //close files
//     // close connections
//     // release resources
//     console.log("this always executes");
// }

// console.log("Hello");

// console.log("you have reached the end");
try{
const dividend= Number(window.prompt("enter a divident:"));
const divisor=Number(window.prompt("enter a divisor:"));

if(divisor==0){
    throw new Error("you cant divide by zero");
}
if(isNaN(dividend)||isNaN(divisor)){
    throw new Error("values must be a number");
}
const result=dividend/divisor;
console.log(result);
}
catch(error){
    console.error(error);
}
console.log("end");