
// let a=10;
// console.log(a);

// let student={ 
//     name: "ravi",
//     age :22,
//     city: "pune",
//     add : (a, b)=>{
//         return a+b;
//     }
// }
 //student.marks=100;
//console.log(student);

// console.log(student);




 let car={
    brand: "BMW",
    price: 12345,
    color: " White"
}

console.log(Object.freeze(car));

console.log(Object.isFrozen(car));
console.log(Object.isSealed(car));



// console.log(car);


// let ={
//     brand: "BMW",
//     price: 12345,
//     color: " White"
// }

// console.log(car);



// Date Objets 


let date = new Date();


console.log(date.getDate());
console.log(date.getDay());
console.log(date.getMonth());
console.log(date.getYear());
console.log(date.getFullYear());
console.log(date.getMilliseconds());
console.log(date.getMinutes());
console.log(date.getHours());

console.log(date.now);

// js  Morning class


// Task 1  Class 1: Object Creation and Property Access


let student = {
    name: "Rahul",
    age: 22,
    course: "Full Stack Development",
    fees: 45000,
    isPlaced: false
};

// 1. Print values using dot notation
console.log("Using Dot Notation:");

console.log(student.name);
console.log(student.age);
console.log(student.course);
console.log(student.fees);
console.log(student.isPlaced);


// 2. Print values using bracket notation
console.log("Using Bracket Notation:");

console.log(student["name"]);
console.log(student["age"]);
console.log(student["course"]);
console.log(student["fees"]);
console.log(student["isPlaced"]);


// 3. Change age
student.age = 23;


// 4. Change course
student.course = "Java Full Stack";


// 5. Add city property
student.city = "Pune";


// 6. Add skills array
student.skills = ["Java", "JavaScript", "SQL"];


// 7. Delete fees property
delete student.fees;


// 8. Check whether isPlaced property exists
console.log("isPlaced exists:", "isPlaced" in student);


// Final object
console.log(student);





//Task 2 

console.log("TASK 2");


let employee = {
    empId: 101,
    name: "Amit",
    department: "Development",
    salary: 45000,
    experience: 3,
    city: "Pune"
};


// 1. Extract all property names
let keys = Object.keys(employee);

console.log("Property Names:", keys);


// 2. Extract all property values
let values = Object.values(employee);

console.log("Property Values:", values);


// 3. Count total properties
console.log("Total Properties:", keys.length);


// 4. Print all property names
console.log("All Property Names:");

keys.forEach(key => {
    console.log(key);
});


// 5. Print all property values
console.log("All Property Values:");

values.forEach(value => {
    console.log(value);
});


// 6. Check whether salary property exists
console.log("Salary Exists:", "salary" in employee);


// 7. Check whether bonus property exists
console.log("Bonus Exists:", "bonus" in employee);



// Task 3  Product Information Display

console.log(" TASK 3");


let product = {
    productName: "Laptop",
    brand: "Dell",
    price: 65000,
    quantity: 5,
    category: "Electronics"
};


// 1. Extract all key-value pairs
let entries = Object.entries(product);

console.log("Key-Value Pairs:", entries);


// 2. Print every key and its corresponding value
entries.forEach(([key, value]) => {
    console.log(key, ":-", value);
});


// 3. Print only keys
entries.forEach(([key, value]) => {
    console.log(key);
});


// 4. Print only values
entries.forEach(([key, value]) => {
    console.log(value);
});


// 5. Calculate number of properties
console.log("Total :", entries.length);


// 6. Check whether any property has value 65000
let result = entries.some(([key, value]) => value === 65000);

console.log("65000 Exists:", result);