//  Array destructuring
const fruits = ["apple", "banana"];
const [fruit1, fruit2] = fruits;

console.log(fruit1); 
console.log(fruit2);

//Object destructuring
const person = { name: "Sara", age: 20 };
const { name, age } = person;

console.log(name);
console.log(age); 

//Dot and Bracket Notation
const student = { id: 101, grade: "A" };

console.log(student.id);        // Dot notation → 101
console.log(student["grade"]);

// Iterate Through Object
const user = { name: "John", age: 25, city: "Chennai" };

for (let key in user) {
  console.log(key + ": " + user[key]);
}