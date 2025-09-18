// nested objects =objects inside of other objects.
//                  allows you to represent more complex data structures
//                  child objects is enclosed by a parent object

//                  person{Address{},ContactInfo{}}
//                  Shoppingcart{keyboard{},Mouse{},Monitor{}}

// const person={
//     fullName:"spongebob squarepants",
//     age:30,
//     isStudents:true,
//     hobbies:["karate","jellyfishing","cooking"],
//     address:{
//         street:"124 conch street",
//         city:"Bikini Bottom",
//         country:"Int.Water"
        
//     }
// }
// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isStudents);
// console.log(person.hobbies[0]);
// console.log(person.address.street);


// for(const property in person.address){
//     console.log(person.address[property]);
// }


class Person{
    constructor(name,age,...address){
        this.name=name;
        this.age=age;
        this.address= new Address(...address);
    }
}
class Address{
    constructor(street,city,country){
        this.street=street;
        this.city=city;
        this.country=country;

    }
}

const person1= new Person("spongebob",30,"124 conch st.","Bikini bottom","int wateres");

const person2=new Person("Patrick",37,"124 conch st.","Bikini bottom","int wateres");

const person3=new Person("squidward",45,"126 conch st.","Bikini bottom","int wateres");

console.log(person1.name);
console.log(person1.age);
console.log(person1.address.city);

console.log(person3.name);
console.log(person3.age);
console.log(person3.address.city);
