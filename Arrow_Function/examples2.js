// 10 Arrow Function Examples

// Example 1
let greet = () => {
    console.log("Hello");
};
greet();

// Example 2
let add = (a, b) => {
    return a + b;
};
console.log(add(10, 20));

// Example 3
let square = n => {
    return n * n;
};
console.log(square(5));

// Example 4
let cube = n => n * n * n;
console.log(cube(3));

// Example 5
let multiply = (a, b) => a * b;
console.log(multiply(5, 4));

// Example 6
let isEven = n => n % 2 === 0;
console.log(isEven(10));

// Example 7
let welcome = name => console.log("Welcome " + name);
welcome("Ravi");

// Example 8
let maximum = (a, b) => {
    if(a > b)
        return a;
    else
        return b;
};
console.log(maximum(10, 20));

// Example 9
let subtract = (a, b) => a - b;
console.log(subtract(20, 5));

// Example 10
let printNumbers = () => {
    for(let i = 1; i <= 5; i++) {
        console.log(i);
    }
};
printNumbers();
