// password pattern checking program

const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter password: ", function(p) {

    let hasUpper = /[A-Z]/.test(p);
    let hasLower = /[a-z]/.test(p);
    let hasNumber = /[0-9]/.test(p);
    let hasSpecial = /[!@#$%^&*]/.test(p);
    let hasSpace = /\s/.test(p);

    if (p.length <= 10 && hasUpper && hasLower && hasNumber && hasSpecial && !hasSpace) {
        console.log("Valid Password");
    } else {
        console.log("Invalid Password");
    }

    readline.close();
});