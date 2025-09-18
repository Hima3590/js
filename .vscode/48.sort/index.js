//sort() = method used to sort elements of an array in place.
//          sorts elements as strings in lexicographic order,not alphabetical
//          lexicographic =(alphabet+numbers+symbols) as strings

// let fruits=["apple","orange","banana","coconut","pineapple"];

// fruits.sort();
// console.log(fruits);

// let numbers=[1,10,2,9,3,8,4,7,5,6];

// numbers.sort((a,b)=>a-b);//for numbers...for reverse order b-a
// console.log(numbers);

const people=[{name:"sponegebob",age:30,gpa:3.0},
    {name:"Patrick",age:37,gpa:1.5},
    {name:"squidward",age:51,gpa:2.5},
{name:"sandy",age:27,gpa:4.0}];

//people.sort((a,b)=>b.age-a.age);

people.sort((a,b)=>a.name.localeCompare(b.name));//for reverse compare...b.name.localeCompare(a.name)

console.log(people);