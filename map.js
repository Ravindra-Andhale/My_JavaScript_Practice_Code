// TASk 1

// 1. Create a new array containing the square of every number.
// 2. Create another array containing the cube of every number.
// 3. Print both arrays.
// 4. Verify that the original array remains unchanged.

// let numbers = [2, 4, 6, 8, 10];
// let squares=numbers.map((ele)=>{
//     return ele*ele;
// })


// console.log(squares);

// let cubes=numbers.map((ele)=>{
//     return ele*ele*ele;
// })

// console.log(cubes);
// console.log(numbers);


//-----------------------------------------------------------------------

//Task 2

// 1. Add 5 to every element.
// 2. Subtract 5 from every element.
// 3. Multiply every element by 3.
// 4. Divide every element by 2.


// let numbers = [10, 20, 30, 40, 50];
// let addFive=numbers.map((ele)=>{
// return ele+5
// })



// let subFive=numbers.map((ele)=>{
// return ele-5
// })

// let mulByThree=numbers.map((ele)=>{
// return ele*3;
// })


// let divByTwo=numbers.map((ele)=>{
// return ele/2;
// })


// console.log(numbers);

// console.log(addFive)
// console.log(subFive);
// console.log(mulByThree);
// console.log(divByTwo);



// Task 3: Modify Array Elements Using Conditions

// 1. Replace even numbers with 0.
// 2. Replace odd numbers with 1.
// 3. Double numbers greater than 40.
// 4. Leave numbers less than or equal to 40 unchanged.


// let numbers = [12, 25, 30, 45, 50, 65, 70];

// let replaceEven=numbers.map((ele)=>{

//     if(ele%2==0){
//         return 0;
//     }else{
//         return 1;
//     }
// })

// let double=numbers.map((ele)=>{
//     if(ele>40){
//         return ele*2;
//     }else{
//         return ele;
//     }
   
// })

// let leaveNumbers=numbers.map((ele)=>{
//     if(ele<=40){
//         return 0;
//     }else
//         return ele;

// })

// console.log(numbers);

// console.log(replaceEven);
// console.log(double);
// console.log(leaveNumbers);


//Task 4: Convert Temperatures

// 1. Convert every Celsius temperature into Fahrenheit.
// 2. Store the converted temperatures in a new array.
// 3. Print both arrays.

// let temperatures = [0, 10, 20, 30, 40, 100];

// let fahrenheit=temperatures.map ((ele)=>{
//     return (ele*9/5)+32;
// })
// console.log(temperatures);
// console.log(fahrenheit);


// Task 5: Calculate Total Price
// let prices = [100, 250, 500, 750, 1000];



// 1. Add 18% GST to every price.
// 2. Add a discount of ₹50 to every price.
// 3. Calculate the final price after applying both GST and discount.
// 4. Store the final prices in a new array.

// let finalPrice=prices.map(ele=>1.18*ele-50)
// console.log(finalPrice);



//Task 6: Extract Information from Strings
let names = ["amit", "rahul", "sneha", "priya", "karan"];


// Using map():
// 1. Convert every name into uppercase.
// 2. Convert every name into lowercase.
// 3. Create a new array containing the length of every name.
// 4. Add the prefix "Mr. " to every name.

let uppercase=names.map(ele=>ele.toUpperCase())
let lowerCase=names.map(ele=>ele.toLowerCase())
let length=names.map(ele=>ele.length)
let prefix=names.map(ele=>"Mr. " + ele)

console.log(uppercase);
console.log(lowerCase);
console.log(length);
console.log(prefix);

