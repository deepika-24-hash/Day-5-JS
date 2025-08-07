//Array of Objects
const users = [
  { name: "Asha", age: 21 },
  { name: "Bala", age: 22 }
];

console.log(users[0].name);

// Rest Parameters
function sum(a, b, c) {
console.log(a + b + c);
}
sum(10, 20, 5);

//Spread Operator
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2];

console.log(combined);