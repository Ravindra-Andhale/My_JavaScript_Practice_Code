// let student = {
//     name: "Ravi",
//     age: 22,
//     marks: 85
// };

// console.log(student.name);
// console.log(student.age);
// console.log(student.marks);


// let mobile = {
//     brand: "Samsung",
//     price: 20000
// };

// mobile.color = "Black";
// mobile.price = 25000;

// console.log(mobile);


// let student = {
//     name: "Ravi",
//     age: 22
// };

// let json = JSON.stringify(student);

// console.log(json);
// console.log(typeof json);


// let json = '{"name":"Ravi","age":22}';

// let student = JSON.parse(json);

// console.log(student.name);
// console.log(student.age);
// console.log(typeof student);


// let employee = {
//     id: 101,
//     name: "Amit",
//     salary: 30000
// };

// let json = JSON.stringify(employee);
// let result = JSON.parse(json);

// console.log(json);
// console.log(result);
// console.log(typeof json);
// console.log(typeof result);

// let book = {
//     title: "Java Basics",
//     price: 500
// };

// let copy = { ...book };

// copy.title = "Advanced Java";

// console.log(book.title);
// console.log(copy.title);

// let product = {
//     name: "Laptop",
//     price: 50000
// };

// let copy = Object.assign({}, product);

// copy.price = 45000;

// console.log(product.price);
// console.log(copy.price);

// let obj1 = { name: "Ravi" };
// let obj2 = { name: "Ravi" };

// console.log(obj1 == obj2);
// console.log(obj1 === obj2);


// let original = {
//     name: "Ravi",
//     age: 22
// };

// let json = JSON.stringify(original);
// let parsed = JSON.parse(json);

// console.log(original === parsed);
// console.log(original.name === parsed.name);



let students = [
    { name: "Ravi", marks: 80 },
    { name: "Amit", marks: 90 },
    { name: "Neha", marks: 85 }
];

let copy = [...students];

copy[0].name = "Rahul";

console.log(students[0].name);
console.log(copy[0].name);