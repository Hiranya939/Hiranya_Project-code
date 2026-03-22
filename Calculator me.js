// Arrow functions for calculator operations
const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};

// taking input
const prompt = require("prompt-sync")({sigint: true});

let num1 = parseFloat(prompt("Enter first number: "));
let num2 = parseFloat(prompt("Enter second number: "));
let operator = prompt("Enter operator (+, -, *, /): ");

let result;

if (operator === "+") {
    result = add(num1, num2);
} 
else if (operator === "-") {
    result = subtract(num1, num2);
} 
else if (operator === "*") {
    result = multiply(num1, num2);
} 
else if (operator === "/") {
    result = divide(num1, num2);
} 
else {
    result = "Invalid operator";
}

console.log("Result:", result);