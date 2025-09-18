//static = keyword that defines properties or methods that belong
// to a class itself rather than the objects created
//   from that class (class owns anything static,not the objects)



// class MathUtil{
//     static PI=3.14159;

//     static getDiameter(radius){
//         return radius*2;
//     }
//     static getCircumference(radius){
//         return 2*this.PI*radius;
//     }
//     static getArea(radius){
//         return this.PI*radius*radius;
//     }
// }

// //const MathUtil1=new MathUtil  no need to type this

// console.log(MathUtil.PI);
// console.log(MathUtil.getDiameter(10));
// console.log(MathUtil.getCircumference(10));
// console.log(MathUtil.getArea(10));


class User{
    static userCount=0;

    constructor(username){
        this.username=username;
        User.userCount++;
    }

    static getUserCount(){
        console.log(`there are ${User.userCount} users online`);
    }
    sayHello(){
        console.log(`Hello,my username is ${this.username}`);
    }
}

const user1=new User("spangeBob");
console.log(user1.username);
console.log(User.userCount);
user1.sayHello();


const user2=new User("patrick");
console.log(user2.username);
console.log(User.userCount);
user2.sayHello();

User.getUserCount();
