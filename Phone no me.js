// taking input from terminal
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// function to check phone number
function checkPhone(num) {
    let pattern = /^[6-9][0-9]{9}$/;

    if (pattern.test(num)) {
        console.log("Valid phone number");
    } else {
        console.log("Invalid phone number");
    }
}s

rl.question("Enter your phone number: ", function(phone) {
    checkPhone(phone);
    rl.close();
});