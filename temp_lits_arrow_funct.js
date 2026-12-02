// 1. TODO: Create a multiline string using template literals
const welcomeMessage = `Welcome to Module 1: Front-End Web Development!
Today we are practicing modern ES6+ JavaScript features:
- Template literals for clean string formatting
- Arrow functions for concise syntax`;

console.log("--- 1. Multiline String ---");
console.log(welcomeMessage);


// 2. TODO: Create a function that uses template literals for HTML generation
function createUserCard(name, role, location) {
  return `
    <div class="user-card">
      <h2>${name}</h2>
      <p><strong>Role:</strong> ${role}</p>
      <p><strong>Location:</strong> ${location}</p>
    </div>
  `;
}

console.log("\n--- 2. HTML Generation ---");
console.log(createUserCard("Alex", "Front-End Developer", "Cape Town"));


// 3. TODO: Convert regular functions to arrow functions
// Regular function:
// function calculateArea(width, height) {
// return width * height;
// }

// Converted to an arrow function (with implicit return):
const calculateArea = (width, height) => width * height;

// Regular function with no parameters:
// function sayHello() {
// return "Hello, World!";
// }

// Converted to an arrow function:
const sayHello = () => "Hello, World!";

console.log("\n--- 3. Arrow Functions ---");
console.log("Area (5 x 10):", calculateArea(5, 10));
console.log(sayHello());


// 4. TODO: Use arrow functions with array methods
const numbers =;

// Using .map() to double each number
const doubled = numbers.map(num => num * 2);

// Using .filter() to get only even numbers
const evens = numbers.filter(num => num % 2 === 0);

// Using .reduce() to calculate the sum of all numbers
const totalSum = numbers.reduce((acc, current) => acc + current, 0);

console.log("\n--- 4. Arrow Functions with Array Methods ---");
console.log("Original:", numbers);
console.log("Doubled (.map):", doubled);
console.log("Evens (.filter):", evens);
console.log("Sum (.reduce):", totalSum);
