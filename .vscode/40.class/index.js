//class =(ES6 feature) provides a more structured and cleaner way to
//      work with objects to trasitional constructor functions
//     ex.static keyword,encapsulation,inheritance

class Products{
    constructor(name,price){
        this.name=name;
        this.price=price;
    }
    displayProduct(){
        console.log(`product : ${this.name}`);
        console.log(`price : ${this.price.toFixed(2)}`);
    }//inside class no need to use function keyword

    calculatetotal(salestax){
        return this.price+(this.price*salestax);
}

}
const salestax=0.5;



const product1=new Products("shirt",19.99);
const product2=new Products("pants",3.33);
const product3=new Products("underwear",100);

product1.displayProduct();
product2.displayProduct();
product3.displayProduct();

const total=product2.calculatetotal(salestax);
console.log(`total price ${total.toFixed(2)}`);




