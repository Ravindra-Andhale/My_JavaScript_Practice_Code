
// // Task 1
// let calculateTotal = (...args) => {

//     // Calculate total using reduce()
//     let total = args.reduce((sum, num) => sum + num, 0);

//     //average
//     let average = args.length > 0 ? total / args.length : 0;

//     console.log("Total:", total);
//     console.log("Average:", average);
// };

// // with 3 arguments
// calculateTotal(10, 20, 30);

// //  with 5 arguments
// calculateTotal(10, 20, 30, 40, 50);

// //  with 10 arguments
// calculateTotal(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);


// let analyzeNumbers = (...args) => {

//     // Find maximum number
//     let max = args.reduce((a, b) => a > b ? a : b);

//     // Find minimum number
//     let min = args.reduce((a, b) => a < b ? a : b);

//     // Calculate difference
//     let diff = max - min;

//     // Return all three results
//     console.log( [max, min,diff])
  
// };

// // Test cases
// analyzeNumbers(10, 20, 5, 40, 15);
// analyzeNumbers(100, 50, 200, 25)
// analyzeNumbers(8, 3, 12, 6, 1, 20)



// // task 3

// console.log("TASK 3");


// let studentResult = (...marks) => {

//     // Calculate total marks
//     let total = marks.reduce((sum, mark) => sum + mark, 0);

//     // Calculate average marks
//     let average = marks.length > 0 ? total / marks.length : 0;

//     // Count passed subjects
//     let passed = marks.filter(mark => mark >= 40).length;

//     // Count failed subjects
//     let failed = marks.filter(mark => mark < 40).length;

//     // Check whether all subjects are passed
//     let allPassed = marks.every(mark => mark >= 40);

//     // Check whether any subject has marks greater than 90
//     let highestMarks = marks.some(mark => mark > 90);

//     // Print results
//     console.log("Total Marks:"+ total);
//     console.log("Average Marks:"+ average);
//     console.log("Passed Subjects:"+ passed);
//     console.log("Failed Subjects:"+ failed);
//     console.log("All Subjects Passed:"+ allPassed);
//     console.log("Any Subject Above 90:"+ highestMarks);
// };

// // Test cases
// studentResult(78, 45, 89, 32, 95, 67);



// // Task 4: Shopping Bill Calculator

// console.log("Task 4");

// let shoppingBill = (...prices) => {

//     // Calculate total amount
//     let total = prices.reduce((sum, price) => sum + price, 0);

//     // Calculate 18% GST
//     let gst = total * 18 / 100;

//     // Calculate final amount
//     let finalAmount = total + gst;

//     // Check whether any product costs more than 5000
//     let expensive = prices.some(price => price > 5000);

//     console.log("Total Amount:" + total);
//     console.log("GST (18%): " + gst);
//     console.log("Final Amount:" + finalAmount);
//     console.log("Any Product Above 5000:", expensive);

//     return [total, gst, finalAmount];
// };

// shoppingBill(450, 1200, 3500, 800, 6500);




// //Task 5: Employee Salary Analysis

// console.log("Task 5");

// let salaryAnalysis = (...salaries) => {

//     // Total salary expenditure
//     let total = salaries.reduce((sum, salary) => sum + salary, 0);

//     // Average salary
//     let average = salaries.length > 0 ? total / salaries.length : 0;

//     // Highest salary
//     let highest = salaries.length > 0
//         ? salaries.reduce((a, b) => a > b ? a : b)
//         : 0;

//     // Lowest salary
//     let lowest = salaries.length > 0
//         ? salaries.reduce((a, b) => a < b ? a : b)
//         : 0;

//     // Count employees earning above 30000
//     let count = salaries.filter(salary => salary > 30000).length;

//     // Create new array
//     let above30K = salaries.filter(salary => salary > 30000);

//     console.log("Total Salary:", total);
//     console.log("Average Salary:", average);
//     console.log("Highest Salary:", highest);
//     console.log("Lowest Salary:", lowest);
//     console.log("Employees Above 30000:", count);
//     console.log("Salary Above 30000:", above30K);
// };


// salaryAnalysis(25000, 35000, 45000, 20000, 60000);




// // Task 6: Function with Normal and Rest Parameters

// console.log("Task 6");

// let calculateDiscount = (name, discount, ...prices) => {

//     // Calculate original bill
//     let originalBill = prices.reduce((sum, price) => sum + price, 0);

//     // Calculate discount amount
//     let discountAmount = originalBill * discount / 100;

//     // Calculate final bill
//     let finalBill = originalBill - discountAmount;

//     console.log("Customer Name:", name);
//     console.log("Original Bill: " + originalBill);
//     console.log("Discount Amount: " + discountAmount);
//     console.log("Final Bill: " + finalBill);
// };

// calculateDiscount("Rahul", 10, 1500, 2500, 3000);


// //  Task 7: Rest Parameter with Array Processing

// console.log("Task 7");

// let processNumbers = (...numbers) => {

//     // Separate even numbers
//     let even = numbers.filter(num => num % 2 === 0);

//     // Separate odd numbers
//     let odd = numbers.filter(num => num % 2 !== 0);

//     // Sum of even numbers
//     let evenSum = even.reduce((sum, num) => sum + num, 0);

//     // Sum of odd numbers
//     let oddSum = odd.reduce((sum, num) => sum + num, 0);

//     // Square of every number
//     let square = numbers.map(num => num * num);

//     // Check whether all numbers are positive
//     let positive = numbers.every(num => num > 0);

//     console.log("Even Numbers:", even);
//     console.log("Odd Numbers:", odd);
//     console.log("Even Sum:", evenSum);
//     console.log("Odd Sum:", oddSum);
//     console.log("Squares:", square);
//     console.log("All Numbers Positive:", positive);
// };

// processNumbers(1, 2, 3, 4, 5, 6, 7, 8);



// //Task 8: Rest Parameter with Destructuring
// console.log(" Task 8");

// let displayStudent = (name, age, ...subjects) => {

//     console.log("Student Name:", name);
//     console.log("Student Age:", age);

//     // Print all subjects
//     console.log("Subjects:");

//     subjects.forEach(subject => {
//         console.log(subject);
//     });

//     // Count subjects
//     console.log("Total Subjects:", subjects.length);

//     // Check JavaScript subject
//     let hasJavaScript = subjects.includes("JavaScript");

//     console.log("Has JavaScript:", hasJavaScript);
// };


// displayStudent("Amit", 22, "HTML", "CSS", "JavaScript", "React");



// // Task 9: Rest Parameter with String Processing

// console.log(" Task 9");

// let combineWords = (...words) => {

//     // Combine words into a sentence
//     let sentence = words.reduce((result, word) =>
//         result + " " + word
//     , "");

//     // Count total words
//     let count = words.length;

//     // Find longest word
//     let longest = words.reduce((a, b) =>
//         a.length > b.length ? a : b
//     );

//     // Find shortest word
//     let shortest = words.reduce((a, b) =>
//         a.length < b.length ? a : b
//     );

//     // Check whether any word has more than 8 characters
//     let hasLongWord = words.some(word => word.length > 8);

//     console.log("Sentence:", sentence.trim());
//     console.log("Total Words:", count);
//     console.log("Longest Word:", longest);
//     console.log("Shortest Word:", shortest);
//     console.log("Any Word Above 8 Characters:", hasLongWord);
// };

// combineWords("JavaScript", "React", "Node", "Express", "MongoDB");


// //Task 10: Rest Parameter with Objects
// console.log("Task 10");




// //Task 11: Copy an Array

// console.log("Task 11");

// let numbers = [10, 20, 30, 40, 50];

// // 1. Create a copy
// let copiedArray = [...numbers];

// // 2. Add 60 at the end
// copiedArray.push(60);

// // 3. Add 5 at the beginning
// copiedArray.unshift(5);

// // 4. Remove the last element
// copiedArray.pop();

// // 5. Print both arrays
// console.log("Original Array:", numbers);
// console.log("Copied Array:", copiedArray);




// //Task 12: Combine Multiple Arrays

// console.log("Task 12");


// let frontend = ["HTML", "CSS", "JavaScript"];

// let backend = ["Node", "Express"];

// let database = ["MongoDB", "MySQL"];

// // 1. Combine all arrays
// let technologies = [...frontend, ...backend, ...database];

// // 2. Add React at beginning
// technologies.unshift("React");

// // 3. Add Python at end
// technologies.push("Python");

// // 4. Print final array
// console.log("Technologies:", technologies);

// // 5. Count total technologies
// console.log("Total Technologies:", technologies.length);

// // 6. Check whether React exists
// console.log("React exists:", technologies.includes("React"));




// // Task 13: Add Elements Without Modifying Original Array


// console.log( "Task 14");

// let number = [15, 25, 35, 45, 55];

// // 1. Add 5 at beginning
// let arr1 = [5, ...numbers];

// // 2. Add 65 and 75 at end
// let arr2 = [...arr1, 65, 75];

// // 3. Insert 30 between 25 and 35
// let arr3 = [
//     ...numbers.slice(0, 2),
//     30,
//     ...numbers.slice(2)
// ];

// // 4. Create another array containing first three
// // elements and all remaining elements
// let arr4 = [
//     ...numbers.slice(0, 3),
//     ...numbers.slice(3)
// ];

// // 5. Print all arrays
// console.log("Original:", numbers);
// console.log("Array 1:", arr1);
// console.log("Array 2:", arr2);
// console.log("Array 3:", arr3);
// console.log("Array 4:", arr4);

// // 6. Verify original array
// console.log("Original unchanged:", number);



// let car={
//     name: "BMW",
//     colo:"Black",

//     details: function (){
//         console.log("Function called");   
//     },

//     detail(){
//         console.log(this.name); 
//     }
// };
// car.details();
// car.detail();

//constructor function

// function demo(name, color){
//     this.name=name;
//     this.color=color;
//     console.log(this);
    
// }

//  new emo("BMW","Black");






// let demo=()=>{
//     console.log(this);    
// }
// new demo();

// //  Due to excica Scoping
// let car={
//     name:"BMW",
//     color:"White",
//     detail: function(){
// //        console.log(this);
  
// let demo=()=>{
//     console.log(this);
//     demo();
    
// }
//     }
// }


let car1={
    name:"BMW",
    color:"WHite",

    // start(){
    //     console.log(`${ this.name} is starting `);
    // }
}
//car1.start();


let car2={
    name:"TAta",
    color:"WHite",

    // start(){
    //     console.log(`${ this.name} is starting `);
    // }
}
//car2.start();



let details={
     start(price, model){
        console.log(`${ this.name} is starting ${ price} and ${model}`);
    }

}

// details.start.call(car1, 1234567890,"M%");
// details.start.call(car2);

// details.start.apply(car1,[ 1234567890,"M%"]);
// details.start.apply(car2,[9087654321,"800"]);


let a=details.start.bind(car1,1234567890,"M%");
let b=details.start.bind(car2,9087654321,"800");
a()


let p1={
    name:"Laptop",
    price:6000
}
let p2={
    name: "Mouse",
    price:400
}
let p3={
    name: "Keybord",
    price: 1200
}


let calculate={

    totalPrice( quantity){
        // console.log(`${ this.name} is starting ${ price} and ${price*}`);
         let x=this.price*quantity;
         console.log(x+x*0.16);
         

    }
}

calculate.totalPrice.call(p1,4);
