//json = (javascript object notation ) data-interchange format
//          used for exchanging data between a server and a web application
//          jason files {key:value} or [value1,value2,value3]

//          json.stringify()=converts a js object to a json string.
//          json.parse() = converts a jason string to a js object

// const jsonnames=`["Spongebob","Patrick","Squidward","Sandy"]`;
// const jsonperson=`{
//     "name":"Spongebob",
//     "age":30,
//     "isEmployed":true,
//     "hobbies":["Jellyfishing","karate","cooking"]
// }`;

// const jsonpeople=`[{
//     "name":"Spongebob",
//     "age":30,
//     "isEmployed":true
// },
// {
//     "name":"Patrick",
//     "age":34,
//     "isEmployed":false
// },
// {
//     "name":"Squidward",
//     "age":50,
//     "isEmployed":true
// },
// {
//     "name":"Sandy",
//     "age":27,
//     "isEmployed":false
// }]`;

// // const jsonString=JSON.stringify(people);

// // console.log(jsonString);

// const parsedData=JSON.parse(jsonpeople);
// console.log(parsedData);


fetch("people.json")
.then(response=>response.json())
.then(values=>values.forEach(value => console.log(value.name)))
.catch(error=>console.error(error));
