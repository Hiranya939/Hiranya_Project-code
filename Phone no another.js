let phone = "9395216002";   

let pattern = /^[6-9][0-9]{9}$/;

if (pattern.test(phone)) {
    console.log("Valid Phone Number");
} else {
    console.log("Invalid Phone Number");
}