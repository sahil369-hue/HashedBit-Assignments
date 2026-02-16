console.log("===== JS Practice 1 - Delta =====");


/* 1. let, const, var scope difference */
console.log("\n1) Scope Difference:");

function scopeTest() {
  var a = "I am var";
  let b = "I am let";
  const c = "I am const";

  console.log(a);
  console.log(b);
  console.log(c);
}

scopeTest();

/*
Difference:
var  -> function scoped
let  -> block scoped
const -> block scoped (cannot be reassigned)
*/


/* 2. Fruits array & return second fruit */
console.log("\n2) Second Fruit:");

let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

function getSecondFruit(arr) {
  return arr[1];
}

console.log(getSecondFruit(fruits));


/* 3. push & pop */
console.log("\n3) Push and Pop:");

function modifyArray(arr) {
  arr.push("Pineapple");
  arr.pop();
  return arr;
}

console.log(modifyArray(["A", "B", "C"]));


/* 4. Square numbers using map */
console.log("\n4) Square using map:");

function squareNumbers(arr) {
  return arr.map(num => num * num);
}

console.log(squareNumbers([1, 2, 3, 4]));


/* 5. Filter odd numbers */
console.log("\n5) Filter Odd Numbers:");

function getOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0);
}

console.log(getOddNumbers([1, 2, 3, 4, 5, 6]));


/* 6. Person greeting */
console.log("\n6) Greeting from Object:");

let person = {
  name: "Sahil",
  age: 22,
  occupation: "Software Developer Intern"
};

function greet(p) {
  console.log(`Hello, I am ${p.name}, ${p.age} years old , working as ${p.occupation}.`);
}

greet(person);


/* 7. Rectangle area */
console.log("\n7) Rectangle Area:");

function getArea(rect) {
  return rect.width * rect.height;
}

console.log(getArea({ width: 10, height: 5 }));


/* 8. Object keys */
console.log("\n8) Object Keys:");

function getKeys(obj) {
  return Object.keys(obj);
}

console.log(getKeys(person));


/* 9. Merge two objects */
console.log("\n9) Merge Objects:");

function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}

console.log(mergeObjects({ a: 1 }, { b: 2 }));


/* 10. Sum using reduce */
console.log("\n10) Sum using reduce:");

function sumArray(arr) {
  return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([10, 20, 30, 40]));
