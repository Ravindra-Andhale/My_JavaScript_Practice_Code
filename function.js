

console.log("ravi")

// 1. printHello
function printHello() {
    console.log("Hello Java");
}
//printHello()

// 2. printName
function printName() {
    console.log("Ravindra");
}
//printName()

// 3. printEvenNumbers
function printEvenNumbers() {
    for (let i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }
    }
}
//printEvenNumbers()

// 4. printOddNumbers
function printOddNumbers() {
    for (let i = 1; i <= 20; i++) {
        if (i % 2 !== 0) {
            console.log(i);
        }
    }
}
//printOddNumbers()

// 5. printTable()
function printTable() {
    for (let i = 1; i <= 10; i++) {
        console.log(5 * i);
    }
}
//printTable()

// 6. printNaturalNumbers
function printNaturalNumbers() {
    for (let i = 1; i <= 10; i++) {
        console.log(i);
    }
}
//printNaturalNumbers()

// 7. printSum
function printSum() {
    let sum = 0;

    for (let i = 1; i <= 10; i++) {
        sum = sum + i;
    }

    console.log(sum);
}
//printSum()

// 8. printSquare
function printSquare() {
    for (let i = 1; i <= 10; i++) {
        console.log(i * i);
    }
}
// printSquare()





// 9. printSquare
function printSquare(n) {
    console.log(n * n);
}
//printSquare(5)

// 10. printTable
function printTable(n) {
    for (let i = 1; i <= 10; i++) {
        console.log(n * i);
    }
}
//printTable(5)

// 11. checkEvenOdd
function checkEvenOdd(n) {
    if (n % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}
//checkEvenOdd(int n)

// 12. checkPositiveNegative
function checkPositiveNegative(n) {
    if (n > 0) {
        console.log("Positive");
    } else if (n < 0) {
        console.log("Negative");
    } else {
        console.log("Zero");
    }
}
//checkPositiveNegative(10)

// 13. printNumbers
function printNumbers(n) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}
//printNumbers(5)

// 14. printSum
function printSum(n) {
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum = sum + i;
    }

    console.log(sum);
}
//printSum(4)

// 15. printFactors
function printFactors(n) {
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            console.log(i);
        }
    }
}
//printFactors(6)

// 16. checkPrime(int n)
function checkPrime(n) {
    let count = 0;

    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            count++;
        }
    }

    if (count === 2) {
        console.log("Prime");
    } else {
        console.log("Not Prime");
    }
}

// 17. square(int n)
function square(n) {
    return n * n;
}

// 18. add(int a, int b)
function add(a, b) {
    return a + b;
}

// 19. maximum(int a, int b)
function maximum(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}

// 20. isEven(int n)
function isEven(n) {
    if (n % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

// 21. factorial(int n)
function factorial(n) {
    let fact = 1;

    for (let i = 1; i <= n; i++) {
        fact = fact * i;
    }

    return fact;
}

// 22. sumOfDigits(int n)
function sumOfDigits(n) {
    let sum = 0;

    while (n > 0) {
        let digit = n % 10;
        sum = sum + digit;
        n = Math.floor(n / 10);
    }

    return sum;
}

// 23. reverse(int n)
function reverse(n) {
    let rev = 0;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }

    return rev;
}

// 24. countDigits(int n)
function countDigits(n) {
    let count = 0;

    while (n > 0) {
        count++;
        n = Math.floor(n / 10);
    }

    return count;
}

// 25. isPalindrome(int n)
function isPalindrome(n) {
    let original = n;
    let rev = 0;

    while (n > 0) {
        let digit = n % 10;
        rev = rev * 10 + digit;
        n = Math.floor(n / 10);
    }

    return original === rev;
}



// 26. printEvenNumbers1
let printEvenNumbers1=()=>{
    for (let i = 1; i <= 20; i++) {
        if (i % 2 == 0) {
            console.log(i);
        }
    }
}
//printEvenNumbers1();


// 27 print table
let a=(n)=>{
   
    for (let i = 1; i <= 10; i++) {
        console.log(n * i);
    }
}
//a(6)


// let runOnFunction=(arr, printer)=>{
//     for(let i=0;i<arr.length;i++){
//         printer( arr[i])
//     }
// }
// runOnFunction([10,20,30,40,50], arg=>{
//     console.log(arg);
// })

// let greenUser=(name,cb)=>{
//     cb(name)
// }
// let func=(name)=>{
//     console.log(` Hello ${name}`)
// }
// greenUser("Ravi", func)

let repeatTwice=(cb,n)=>{
    for(let i=0;i<n;i++){
        cb();
    }
}

//repeatTwice( ()=>{ console.log("colled")},30M)