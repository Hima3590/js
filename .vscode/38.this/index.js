//this = reference to the object where this is used
//   (the object on the immediate context)
// person.name=this.name

const person1={
    name:"spongebob",
    favfood:"hamburger",
    sayHello:function(){console.log(`hii i am ${this.name}`)},
    eat:function(){console.log(`${this.name} is eating ${this.favfood}`)},

}

const person2={
    name:"patrick",
    favfood:"pizza",
    sayHello:function(){console.log(`hii i am ${person2.name}`)},
    eat:function(){console.log(`${person2.name} is eating ${this.favfood}`)},

}


person1.eat();
person1.sayHello();

person2.eat();
person2.sayHello();
