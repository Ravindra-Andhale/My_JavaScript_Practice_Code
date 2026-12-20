

// let arr=[10, 20,30, 40]

// arr.push(100) // it add the element at the ending of array  
// arr.push(50)
// arr.push(70)

// arr.pop()// remove last element form the ending of array 
// arr.shift() // remove first element from an array
// arr.unshift(80)// it add the element at the starting 
// console.log(arr);



// let arr1=[10,20,30,40,[50,60,[70,65,70]]]
//  console.log("length",arr.length);
  
// console.log(arr1);

// console.log(arr1[4][2][1]);


// Example on forach

// Q1) Print Every Element

// let arr=[10,2,30,70,5,57,70,45,40,35];

// arr.forEach( function(val,i){
//     console.log(arr[i])
    
// });

// // console.log("_______________");

// // arr.forEach(function(val,i){
// //     console.log(val*2)
    
// // })

// console.log("_______________");



// arr.forEach( function(val,i){
//     if(arr[i]%2==0){
//         console.log(arr[i]);
        
//     }
// })

// console.log("_______________");

// arr.forEach( function(val,i){
//     if(arr[i]%2!=0){
//         console.log(arr[i]);
        
//     }
// })

// console.log("______________");

// arr.forEach( function(val,i){
//         console.log(arr[i]+5);       
    
// })

// console.log("______________");

// let count=0;

// arr.forEach( function(val,i){
//     if(arr[i]>50){
//         count++;
//     }
// })
//     console.log(count);
// console.log("______________");

//     let totalSum=0;

// arr.forEach( function(val,i){
//     totalSum+=arr[i]
// })
//     console.log(totalSum);
//     console.log("______________");
    

//     //Examples  on map() method/ Function

//         let res=arr.map( function(num){
//         return num*2
//     })

//     console.log(res);
//     console.log("______________");


//     let res1=arr.map( function(num){
//     return num-5
//     })

//     console.log(res1);
//     console.log("______________");


//     let res3=arr.map( function(num){
//     return num*num
//     })

//     console.log(res3);
//     console.log("______________");


//     let res4=arr.map( function(num){
//     return num/2
//     })

//     console.log(res4);
//     console.log("______________");


//     let arr1=[ -12,23,45,-5,7,-3,-9];
//      let res5=arr1.map( function(num){
//     return num-1
//     })

//     console.log(res5);
//     console.log("______________");


//      let res6=arr.map( function(num,i){
//        // arr[i]" index "+i
//     return arr[i]
    
//     })

//     console.log(res6);
//     console.log("______________");



//     // Example on Filter
    
// let res7=arr.filter(function(num){
//      return num%2==0
// })

// console.log(res7);
//   console.log("______________");

// let res8=arr.filter(function(num){
//      return num%2!=0
// })

// console.log(res8);
//   console.log("______________");

// let res9=arr.filter(function(num){
//      return num<30
// })

// console.log(res9);
//   console.log("______________");

// let res10=arr.filter(function(num){
//      return num>50
// })

// console.log(res10);
//   console.log("______________");

// ;

// let res11=arr.filter(function(num){
//      return num>50 && num<30
// })

// console.log(res11);

//   console.log("______________");

// let res12=arr.filter(function(num){
//      return num%5==0
// })

// console.log(res12);
//   console.log("______________");



// console.log("Reduce Method");




//  let arr = [10, 20, 30, 40];
// let val=0;
// console.log(arr.reduce( ( acc, val, i,arr)=>{
//     return acc+=val
// }));



// console.log(arr.reduce( ( acc, val, i,arr)=>{
//     return acc*=val
// }));

// console.log(arr.reduce( ( acc, val, i,arr)=>{
//     if(val%2==0) {
//             return acc+=val

//     } 
    
// }));
// let arr2 = [10, 15,35, 20, 25, 30];

// console.log(arr2.reduce( ( acc, val, i,arr)=>{
//     if(val%2!=0) {
//             return acc+=val

//     } 
//     return acc

// }));




// console.log(arr2.reduce(( acc, val, i,arr)=>{
//     if(acc>arr[i]) {
           
//         return acc
//     } 
//     return arr[i]

// }));

// console.log(arr2.reduce(( acc, val, i,arr)=>{
//     if(acc<arr[i]) {
           
//         return acc
//     } 
//     return arr[i]

// }));

// let Avg=arr2.reduce(( acc, val, i,arr)=>{
//     acc+=val
//     return acc
// });

// console.log(Avg/arr2.length)


// let count=0;
// console.log(arr2.reduce(( acc, val, i,arr)=>{
//     if(val>20){
//         count++
//     }
//     return count;
    

// }));



// let count1=0
// console.log(arr2.reduce(( acc, val, i,arr)=>{
//     if(val %2==0){
//         count1++
//     }
    
//     return count1;

// }));



// let count2=0
// console.log(arr2.reduce(( acc, val, i,arr)=>{
//     if(val %2!=0){
//         count2++
//     }
    
//     return count2;

// }));


// console.log(arr2.reduce(( acc, val, i,arr)=>{
//     if(val %2!=0){
//         count2++
//     }
    
//     return count2;

// }));


// const nums = [-5, 10, -3, 20, -8, 15];
// const result = nums.reduce((sum, num) => num < 0 ? sum + num : sum, 0);
// console.log(result);


// const nums = [-5, 10, -3, 20, -8, 15];
// const result = nums.reduce((count, num) => num > 0 ? count + 1 : count, 0);
// console.log(result);


// const nums = [-5, 10, -3, 20, -8, 15];
// const result = nums.reduce((count, num) => num < 0 ? count + 1 : count, 0);
// console.log(result);


// const nums = [12, 45, 7, 89, 23, 56];
// const result = nums.reduce((largest, num) => num > largest ? num : largest, nums[0]);
// console.log(result);




// const nums = [12, 45, 7, 89, 23, 56];
// const result = nums.reduce((smallest, num) => num < smallest ? num : smallest, nums[0]);
// console.log(result);


// const nums = [100, 200, 50, 150];
// const total = nums.reduce((sum, num) => sum + num, 0);
// const discount = total * 0.10;
// const result = total - discount;
// console.log(result);



// let evenNumbers = arr.filter(function(num) {
//     return num % 2 === 0;
// });







// FIND()


// // 1. Find the first even number

// let arr1 = [11, 15, 23, 28, 32, 40];

// let result1 = arr1.find(num => num % 2 === 0);

// console.log("1. First even number:", result1);





// // 2. Find the first number greater than 50

// let arr2 = [20, 35, 45, 65, 80, 90];

// let result2 = arr2.find(num => num > 50);

// console.log("2. First number greater than 50:", result2);





// // 3. Find the first number less than 10

// let arr3 = [25, 18, 12, 7, 4, 30];

// let result3 = arr3.find(num => num < 10);

// console.log("3. First number less than 10:", result3);





// // 4. Find the first number divisible by 5

// let arr4 = [12, 17, 23, 35, 40, 55];

// let result4 = arr4.find(num => num % 5 === 0);

// console.log("4. First number divisible by 5:", result4);





// // 5. Find the first number between 20 and 40

// let arr5 = [10, 15, 45, 25, 30, 50];

// let result5 = arr5.find(num => num >= 20 && num <= 40);

// console.log("5. First number between 20 and 40:", result5);




// // SOME()



// // 6. Check whether there is at least one even number

// let arr6 = [11, 15, 23, 27, 31];

// let result6 = arr6.some(num => num % 2 === 0);

// console.log("6. Is there an even number?", result6);





// // 7. Check whether there is at least one number greater than 100

// let arr7 = [20, 45, 60, 80, 95, 110];

// let result7 = arr7.some(num => num > 100);

// console.log("7. Is there a number greater than 100?", result7);




// // 8. Check whether there is at least one number divisible by 10

// let arr8 = [11, 23, 35, 47, 51];

// let result8 = arr8.some(num => num % 10 === 0);

// console.log("8. Is there a number divisible by 10?", result8);





// // 9. Check whether there is at least one negative number

// let arr9 = [10, 20, -5, 30, 40];

// let result9 = arr9.some(num => num < 0);

// console.log("9. Is there a negative number?", result9);





// // 10. Check whether there is at least one number between 50 and 100

// let arr10 = [10, 25, 35, 45, 105, 120];

// let result10 = arr10.some(num => num >= 50 && num <= 100);

// console.log("10. Is there a number between 50 and 100?", result10);




// // EVERY()



// // 11. Check whether all numbers are positive

// let arr11 = [10, 20, 30, 40, 50];

// let result11 = arr11.every(num => num > 0);

// console.log("11. Are all numbers positive?", result11);





// // 12. Check whether all numbers are even

// let arr12 = [10, 20, 30, 41, 50];

// let result12 = arr12.every(num => num % 2 === 0);

// console.log("12. Are all numbers even?", result12);





// // 13. Check whether all numbers are greater than 10

// let arr13 = [15, 20, 35, 40, 50];

// let result13 = arr13.every(num => num > 10);

// console.log("13. Are all numbers greater than 10?", result13);





// // 14. Check whether all numbers are divisible by 5

// let arr14 = [10, 25, 35, 42, 50];

// let result14 = arr14.every(num => num % 5 === 0);

// console.log("14. Are all numbers divisible by 5?", result14);





// // 15. Check whether all numbers are between 1 and 100

// let arr15 = [10, 25, 50, 75, 100];

// let result15 = arr15.every(num => num >= 1 && num <= 100);

// console.log("15. Are all numbers between 1 and 100?", result15);



// // SORT()



// // 16. Sort numbers in ascending order

// let arr16 = [50, 10, 40, 20, 30];

// arr16.sort((a, b) => a - b);

// console.log("16. Ascending order:", arr16);





// // 17. Sort numbers in descending order

// let arr17 = [15, 50, 5, 30, 40];

// arr17.sort((a, b) => b - a);

// console.log("17. Descending order:", arr17);





// // 18. Sort negative and positive numbers

// let arr18 = [10, -5, 20, -15, 0, 8];

// arr18.sort((a, b) => a - b);

// console.log("18. Sorted negative and positive numbers:", arr18);

 


// // // 19. Find the smallest number using sort()

// // let arr19 = [45, 12, 78, 23, 9, 56];

// // arr19.sort((a, b) => a - b);

// // console.log("19. Smallest number:", arr19[0]);



// // // 20. Find the largest number using sort()

// // let arr20 = [25, 80, 15, 60, 95, 40];

// // arr20.sort((a, b) => b - a);

// // console.log("20. Largest number:", arr20[0]);




// let arr=[10,20,30,40,50,8,27,23,30,10,20]

// console.log(arr.slice(2,3));// we can pass -ve value also
// console.log(arr.splice(0,0,100)); // we can pass -ve value also
// console.log(arr.lastIndexOf(10));
// console.log(arr.indexOf(10));
// console.log(arr.includes(10));
// console.log(arr.includes(10));
// //console.log(arr.inc(10));


// console.log("_________________");

// console.log(arr.slice(2,-1));
// console.log(arr);

// console.log(arr.splice(0,5)); 
// console.log(arr.lastIndexOf(20));
// console.log(arr.indexOf(20));
// console.log(arr.includes(80));
// console.log(arr.includes(10));


// console.log(arr);







// ALL 21 Mehtds







// 1. Add elements to an array


// let arr = [10, 20, 30];
// arr.push(40, 50);
// console.log(arr);


// 2. Remove the last element

// let arr = [5, 10, 15, 20];
// arr.pop();
// console.log(arr);


// 3. Remove the first element

// let arr = [100, 200, 300, 400];
// arr.shift();
// console.log(arr);


// 4. Add elements at the beginning
// let arr = [30, 40, 50];
// arr.unshift(10, 20);
// console.log(arr);


// 5. Access elements using at()

// let arr = [11, 22, 33, 44, 55];
// console.log(arr.at(0));  // 11 (first)
// console.log(arr.at(-1)); // 55 (last)
// console.log(arr.at(-2)); // 44 (second-last)




// 6. Combine two arrays

// let a = [1, 2, 3];
// let b = [4, 5, 6];
// let result = a.concat(b);
// console.log(result); // [1, 2, 3, 4, 5, 6]
// console.log(a);      // [1, 2, 3] (unchanged)
// console.log(b);      // [4, 5, 6] (unchanged)


// 7. Check whether elements exist

// let arr = [10, 20, 30, 40];
// console.log(arr.includes(30));  // true
// console.log(arr.includes(100)); // false


// 8. Find first and last index

// let arr = [5, 10, 15, 20, 10];
// console.log(arr.indexOf(10));     // 1
// console.log(arr.lastIndexOf(10)); // 4


// 9. Extract part of an array

// let arr = [10, 20, 30, 40, 50, 60];
// let result = arr.slice(1, 4);
// console.log(result); // [20, 30, 40]
// console.log(arr);    // original array unchanged


// 10. Reverse an array

// let arr = [1, 2, 3, 4, 5];
// arr.reverse();
// console.log(arr); // [5, 4, 3, 2, 1]


// 11. Square every number

// let arr = [2, 3, 4, 5, 6];
// let result = arr.map(num => num * num);
// console.log(result); // [4, 9, 16, 25, 36]


// 12. Filter even numbers

// let arr = [11, 12, 13, 14, 15, 16, 17, 18];
// let result = arr.filter(num => num % 2 === 0);
// console.log(result); // [12, 14, 16, 18]

// 13. Print each element multiplied by 2

// let arr = [100, 200, 300, 400];
// arr.forEach(num => console.log(num * 2));


// 14. Find the first number greater than 50

// let arr = [10, 25, 45, 60, 80, 100];
// let result = arr.find(num => num > 50);
// console.log(result); // 60


// 15. Check whether any number is negative

// let arr = [10, 20, -5, 40, 50];
// console.log(arr.some(num => num < 0)); // true


// 16. Check whether all numbers are positive

// let arr = [10, 20, 30, 40, 50];
// console.log(arr.every(num => num > 0)); // true


// 17. Sort numbers in ascending order

// let arr = [50, 10, 100, 25, 5, 75];
// arr.sort((a, b) => a - b);
// console.log(arr); // [5, 10, 25, 50, 75, 100]


// 18. Sort numbers in descending order

// let arr = [12, 5, 100, 35, 8, 50];
// arr.sort((a, b) => b - a);
// console.log(arr); // [100, 50, 35, 12, 8, 5]


// 19. Double only odd numbers

// let arr = [1, 2, 3, 4, 5, 6, 7];
// let result = arr
//   .filter(num => num % 2 !== 0)
//   .map(num => num * 2);
// console.log(result); // [2, 6, 10, 14]


// 20. Sum numbers greater than 20

// let arr = [5, 15, 25, 35, 45, 10];
// let result = arr
//   .filter(num => num > 20)
//   .reduce((sum, num) => sum + num, 0);
// console.log(result); // 105


// 21. Calculate the sum

// let arr = [10, 20, 30, 40, 50];
// let result = arr.reduce((sum, num) => sum + num, 0);
// console.log(result); // 150


// 22. Find the largest number using reduce()

// let arr = [25, 90, 12, 150, 45, 70];
// let result = arr.reduce((largest, num) => {
//   if (num > largest) {
//     return num;
//   }
//   return largest;
// }, arr[0]);
// console.log(result); // 150


// 23. Count even numbers using reduce()

// let arr = [2, 5, 8, 11, 14, 17, 20];
// let result = arr.reduce((count, num) => {
//   if (num % 2 === 0) {
//     return count + 1;
//   }
//   return count;
// }, 0);
// console.log(result); // 4


// 24. Flatten a nested array

// let arr = [1, [2, 3], [4, 5], 6];
// let result = arr.flat();
// console.log(result); // [1, 2, 3, 4, 5, 6]


// 25. Insert elements using splice()

// let arr = [10, 20, 50, 60];
// arr.splice(2, 0, 30, 40);
// console.log(arr); // [10, 20, 30, 40, 50, 60]



// 26. Remove and replace an element

// let arr = [10, 20, 30, 40, 50];
// arr.splice(2, 1, 35);
// console.log(arr); // [10, 20, 35, 40, 50]


// 27. Remove duplicate numbers

// let arr = [10, 20, 10, 30, 20, 40, 30];
// let result = arr.filter((num, index) => arr.indexOf(num) === index);
// console.log(result); // [10, 20, 30, 40]




// 28. Separate positive and negative numbers

// let arr = [10, -5, 20, -15, 0, 30, -2];
// let positive = arr.filter(num => num > 0);
// let negative = arr.filter(num => num < 0);
// console.log(positive); // [10, 20, 30]
// console.log(negative); // [-5, -15, -2]


// 29. Find the second-largest distinct number

// let arr = [10, 50, 30, 50, 40, 20];
// let unique = arr.filter((num, index) => arr.indexOf(num) === index);
// unique.sort((a, b) => b - a);
// let result = unique.at(1);
// console.log(result); // 40



// 30. Array processing challenge

let arr = [12, 7, 24, 9, 36, 15, 40, 18, 5];
let result = arr
  .filter(num => num > 10)
  .filter(num => num % 2 === 0)
  .map(num => num * 3)
  .sort((a, b) => a - b);

let sum = result.reduce((total, num) => total + num, 0);

console.log(result); // [36, 72, 108, 120]
console.log(sum);    // 336





















// let hof=(cb)=>{
// for(let i=0; i<arr.length;i++){
//     cb( arr[i],i)
// }
// }

// hof((a,b)=> {console.log(a,b)})