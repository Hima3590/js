// array = a variable like structure that can hold more than 1 value

let fruits=["apple","orange","banana"];
fruits[3]="coconut";
fruits.push("cherry");//add at last
fruits.pop();//remove last element
fruits.unshift("mango");//at at beginning
fruits.shift();//remove first element

let numOfFruits=fruits.length;
console.log(numOfFruits);//length of an array

let index=fruits.indexOf("apple");//find the index of an element
console.log(index);//if that element is not there it returns -1

console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
console.log(fruits[3]);




for(let i=fruits.length-1;i>=0;i--){
    console.log(fruits[i]);
}

for(let fruit of fruits){
    console.log(fruit);
}

fruits.sort().reverse();


for(let fruit of fruits){
    console.log(fruit);
}
