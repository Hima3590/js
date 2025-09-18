// inheritance = allows a new class to inherit properties and methods
//      from an existing class(parent->child)
//      helps with code reusability

class Animal{
    alive=true;
    eat(){
        console.log(`this ${this.name} is eating`);

    }
    sleep(){
        console.log(`this ${this.name} is sleeping`);
    }
}
class Rabit extends Animal{
    name="rabit";
    run(){
        console.log(`this ${this.name} is running`)
    }

}
class Fish extends Animal{
    name="fish";
    swim(){
        console.log(`this ${this.name} is swimming`);
    }
}
class Hawk extends Animal{
    name="hawk";
    fly(){
        console.log(`this ${this.name} is flying`);
    }
}

const rabit=new Rabit();
const fish=new Fish();
const hawk=new Hawk();

rabit.alive=false;

console.log(rabit.alive);

rabit.eat();
rabit.sleep();
rabit.run();

console.log(fish.alive);

fish.eat();
fish.sleep();
fish.swim();




