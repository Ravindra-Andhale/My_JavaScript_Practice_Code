// 10 IIFE (Immediately Invoked Function Expression) Examples

// Example 1
(function() {
    console.log("Hello");
})();

// Example 2
(function() {
    console.log(10 + 20);
})();

// Example 3
(function(name) {
    console.log("Hello " + name);
})("Ravi");

// Example 4
(function(a, b) {
    console.log(a + b);
})(10, 20);

// Example 5
(function(n) {
    console.log(n * n);
})(5);

// Example 6
(function() {
    for(let i = 1; i <= 5; i++) {
        console.log(i);
    }
})();

// Example 7
(function(n) {
    if(n % 2 === 0)
        console.log("Even");
    else
        console.log("Odd");
})(10);

// Example 8
(function(a, b) {
    console.log(a * b);
})(5, 4);

// Example 9
(function() {
    let x = 100;
    console.log(x);
})();

// Example 10
(function(name, age) {
    console.log("Name: " + name);
    console.log("Age: " + age);
})("Ravi", 22);
