//string methods = allow you to manipulate and work with text(strings)

// let userName="Hima Subramani   ";

// console.log(userName.charAt(0));

// console.log(userName.indexOf("S"));
// console.log(userName.lastIndexOf("i"));
// console.log(userName.length);
// console.log(userName.trim());
// console.log(userName.toUpperCase());
// console.log(userName.toLowerCase());
// console.log(userName.repeat(3));

// let result=userName.startsWith(" ");
// if(result){
//     console.log("your username can't begin with ' '");
// }
// else{
//     console.log(userName);
// }

// let result1=userName.endsWith(" ");
// if(result1){
//     console.log("your username ends  with ' '");
// }
// else{
//     console.log(userName);
// }

// let result2=userName.includes(" ");
// if(result2){
//     console.log("your username includes  ' '");
// }
// else{
//     console.log(userName);
// }

let phoneNumber="123-456-7890";

phoneNumber=phoneNumber.replaceAll("-","/");
phoneNumber=phoneNumber.padStart(15,"0");//padEnd


console.log(phoneNumber);