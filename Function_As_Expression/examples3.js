// 10 Function Expression Examples

// Example 1
let greet = function() {
    console.log("Hello");
};
greet();

// Example 2
let add = function(a, b) {
    return a + b;
};
console.log(add(10, 20));

// Example 3
const square = function(n) {
    return n * n;
};
console.log(square(5));

// Example 4
let subtract = function(a, b) {
    return a - b;
};
console.log(subtract(20, 10));

// Example 5
let multiply = function(a, b) {
    return a * b;
};
console.log(multiply(5, 6));

// Example 6
let divide = function(a, b) {
    return a / b;
};
console.log(divide(20, 5));

// Example 7
let isEven = function(n) {
    return n % 2 === 0;
};
console.log(isEven(8));

// Example 8
let fullName = function(first, last) {
    return first + " " + last;
};
console.log(fullName("Ravi", "Andhale"));

// Example 9
let max = function(a, b) {
    return a > b ? a : b;
};
console.log(max(10, 20));

// Example 10
let factorial = function(n) {
    let fact = 1;
    for(let i = 1; i <= n; i++) {
        fact = fact * i;
    }
    return fact;
};
console.log(factorial(5));
