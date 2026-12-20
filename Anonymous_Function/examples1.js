// 10 Anonymous Function Examples

// Example 1

 console.log("Ravi");
let greet = function() {
    console.log("Hello");
};
greet();

// Example 2
let add = function(a, b) {
    console.log(a + b);
};
add(10, 20);

// Example 3
let square = function(n) {
    console.log(n * n);
};
square(5);

// Example 4
let checkEven = function(n) {
    console.log(n % 2 === 0);
};
checkEven(10);

// Example 5
let welcome = function(name) {
    console.log("Welcome " + name);
};
welcome("Ravi");

// Example 6
let multiply = function(a, b) {
    return a * b;
};
console.log(multiply(5, 4));

// Example 7
let cube = function(n) {
    return n * n * n;
};
console.log(cube(3));

// Example 8
let isPositive = function(n) {
    return n > 0;
};
console.log(isPositive(10));

// Example 9
let subtract = function(a, b) {
    return a - b;
};
console.log(subtract(20, 5));

// Example 10
let printNumbers = function() {
    for(let i = 1; i <= 5; i++) {
        console.log(i);
    }
};
printNumbers();
