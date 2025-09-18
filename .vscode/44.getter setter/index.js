// getter =  special method that makes a property readable
// setter =  special method that makes a property writable

//validate and modify a value when reading/writing a property

// class Rectangle{
//     constructor(width,height){
//         this.width=width;
//         this.height=height;
//     }

//     set width(newWidth){
//         if(newWidth>0){
//             this._width=newWidth;//private property
//         }
//         else{
//             console.error("width must be a positive number");
//         }

//     }

//     set height(newHeight){
//         if(newHeight>0){
//             this._height=newHeight;//private property
//         }
//         else{
//             console.error("height must be a positive number");
//         }

//     }

//     get width(){
//         return `${this._width.toFixed(1)} cm`;
//     }
//     get height(){
//         return `${this._height.toFixed(1)} cm`;
//     }
//     get area(){
//         return `${(this._width* this._height).toFixed(1)} cm^2`;
//     }
// }

// const rectangle = new Rectangle(3,4);

// rectangle.width=-1000;
// rectangle.height="pix";
// console.log(rectangle.width);
// console.log(rectangle.height);
// console.log(rectangle.area);


class Person{
    constructor(firstname,lastName,age){
        this.firstname=firstname;
        this.lastName=lastName;
        this.age=age;
    }

    set firstname(newFirstname){
        if(typeof newFirstname==="string" && newFirstname.length>0){
            this._firstname=newFirstname;
        }
        else{
            console.error("first name must be a non-empty string");
        }
    }
    set lastName(newLastname){
        if(typeof newLastname==="string" && newLastname.length>0){
            this._lastName=newLastname;
        }
        else{
            console.error("last name must be a non-empty string");
        }
    }
    set age(newAge){
        if(typeof newAge==="number" && newAge>=0){
            this._age=newAge;
        }
        else{
            console.error("age must be a non negative number");
        }
    }

    get firstname(){
        return this._firstname;
    }
    get lastName(){
        return this._lastName;
    }
    get fullName(){
        return this._firstname+" "+this._lastName;
    }
    get age(){
        return this._age;
    }

}
//const person=new Person(420,69,"pizza");

const person=new Person("spongebob","squarepants",30);

console.log(person.firstname);
console.log(person.lastName);
console.log(person.fullName);
console.log(person.age);