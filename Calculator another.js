const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
    if (b === 0) return "Cannot divide by zero";
    return a / b;
};


let num1 = 10;
let num2 = 5;
let op = "+";   

let result;

if (op === "+") result = add(num1, num2);
else if (op === "-") result = subtract(num1, num2);
else if (op === "*") result = multiply(num1, num2);
else if (op === "/") result = divide(num1, num2);
else result = "Invalid operation";

console.log("Result:", result);