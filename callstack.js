// function f1(){
//     f2()
//     console.log("function called f1");
    

// }

// function f2(){

//     console.log(" Fuction CAll f2");
    
// }

// f1()


console.log("Start");

setTimeout(()=>{
    console.log("Timer function 1")
},2000)

setTimeout(() => {
    console.log("timer function 2");
}, 0);

let p = new Promise((res,rej)=>{
    res("Hello ")
})

p.then((res)=>{
    console.log(res);  
})

function demo(){
    console.log("function is executed");
}

demo()

console.log("end");



// # CallStack

// It is Data Structure in JS it will maintain and track the execution of the function 
// It follows Last In First Out principle(LIFO) .
// CallStack prefers first synchronous code to execute. 
// when ever the Asynchronous code comes in JS file It will not directly  got the callstack, first it will go to the browser API.
// call stack is present in side JS engine 

// browser API maintai the asynchronous task like api cal timer function ,promisses ,file reading etc 
// This asynchronous operation in browser API are seperated into two Ques this are 
//     1) Micro Queue
//     - In micro Ques the asyncronous opration like promisses APl call are stores from the browser api
//     2) Macro Queue
//     in macro Queue asynchronous timer function filereading are stores form the browser API

//     NOte among two Quese the priority of micro Queue is high

//     Queue folllow first in first out(FIFO)

//     What is event loop?
//     -It is a mechanism in js which is use to check the call stack is empty or not if it is empty 
//     - It will bring the task form the Queues first it will prefers micro Queue then after macro 

