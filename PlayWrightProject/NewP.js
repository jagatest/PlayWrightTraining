"use strict";
let age = 99;
age = 102;
console.log(age);
let userName = "Jagadesh";
userName = "Jagadesh Balasubramani"; // This line will cause an error because userName is a constant and cannot be reassigned.
console.log(userName);
let a = 400;
let b = 600.5;
let c = 500;
if ((a > b) && (a > c)) {
    console.log("a is greater than b and c");
}
else if ((b > a) && (b > c)) {
    console.log("b is greater than a and c");
}
else {
    console.log("c is greater than a and b");
}
function addNum(a1, a2, a3) {
    if (a3 == undefined) {
        console.log(a + b);
    }
    else {
        console.log(a1 + a2 + a3);
    }
}
addNum(500, 600);
