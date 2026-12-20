// 10 Higher-Order Function Examples

// Example 1
function calculate(a, b, operation) {
    return operation(a, b);
}
function add(x, y) {
    return x + y;
}
console.log(calculate(10, 20, add));

// Example 2
function calculateMultiply(a, b, operation) {
    return operation(a, b);
}
function multiply(x, y) {
    return x * y;
}
console.log(calculateMultiply(5, 4, multiply));

// Example 3
function calculateSubtract(a, b, operation) {
    return operation(a, b);
}
console.log(calculateSubtract(10, 5, (x, y) => x - y));

// Example 4
function execute(callback) {
    callback();
}
execute(function() {
    console.log("Hello");
});

// Example 5
function executeArrow(callback) {
    callback();
}
executeArrow(() => {
    console.log("JavaScript");
});

// Example 6
let numbers1 = [1, 2, 3, 4];
let result1 = numbers1.map(function(n) {
    return n * 2;
});
console.log(result1);

// Example 7
let numbers2 = [1, 2, 3, 4];
let result2 = numbers2.map(n => n * 2);
console.log(result2);

// Example 8
let numbers3 = [1, 2, 3, 4, 5, 6];
let result3 = numbers3.filter(function(n) {
    return n % 2 === 0;
});
console.log(result3);

// Example 9
function outer() {
    return function() {
        console.log("Hello");
    };
}
let result4 = outer();
result4();

// Example 10
function multiplyBy(x) {
    return function(y) {
        return x * y;
    };
}
let double = multiplyBy(2);
console.log(double(5));
