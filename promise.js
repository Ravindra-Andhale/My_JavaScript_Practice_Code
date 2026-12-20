// let x= new Promise(()=>{})
// console.log(x);

// setTimeout(()=>{

//     resove(user)
// },3000)// let x = new Promise((resolve,reject)=>{
//     // resolve("Task Completed")
//     // reject("Error")
//     resolve([10,20,30])
// })
// console.log(x);
// x.then((a)=>{
//     console.log(a);  
// })


// let userTask = new Promise((resolve,reject)=>{
//     // let user = {
//     //     name : "Ram",
//     //     id : 1
//     // }
//     // resolve(user)
//     reject("user not found")
// })
// console.log(userTask);

// userTask.then((a)=>{
//     console.log(a);
//     console.log(a.name);
//     console.log(a.id);
// })

// userTask.then((x)=>{
//     console.log(x);
// }).catch((a)=>{
//     console.log(a); 
// }).finally(()=>{
//     console.log("Task Completed");
// })



// ##############################################################################

// Task:

// let prodTask = new Promise((resolve,reject)=>{
//     let product = {
//         name : "Laptop",
//         id : 1
//     }
//     resolve(product)
// })
// console.log(prodTask);

// prodTask.then((x)=>{
//     console.log(x);
// }).catch((a)=>{
//     console.log(a); 
// }).finally(()=>{
//     console.log("Task Completed");
// })

// ###########
    // Static Methods of promises : all(), allSettled(), race(), any()

// let userTask = new Promise((resolve,reject)=>{
//     let user = {
//         name : "Ram",
//         id : 1
//     }
//     resolve(user)
//     // reject("user not found")
// }) 
// let prodTask = new Promise((resolve,reject)=>{
//     let product = {
//         name : "Laptop",
//         price : 75000
//     }
//     // resolve(product)
//     reject("Order not placed")
// })

// let orderTask = new Promise((resolve,reject)=>{
//     resolve("Laptop order successfully")
// })
// Promise.all([userTask,prodTask,orderTask]).then((response)=>{
//     console.log(response);
// }).catch((res)=>{
//     console.log(res); 
// }).finally(()=>{
//     console.log("Task Completed");
// })



// #########
// allSetteled([]) is used when all promised are completed either it might be fail or success

// Promise.allSettled([userTask,ProductTask,orderTask]).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })


// Promise.race([userTask,ProductTask,orderTask]).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })





// Promise

//promise is an object which contain three state 
//The initial state of promise id pendind
// It is ude to avide call back hell and it is use to perform asynchronous operation
// Asynchronus operation loke API calling, time function ,file reading etc.

// let userTask = new Promise((resolve,reject)=>{
//     let user = {
//         name : "Ram",
//         id : 1
//     }
//     resolve(user)
//      reject("user not found")
// }) 

// To handle the promisses we ness to use then  ,catch, finally blocks

//then:- use to execute resolve state
//catch:- use to execute reject stste 
// finally:- use to tell that promise is compleated  


// ## static methods in promise 

// promise.all():
//it will take array of promises as a parametr
// promise.all( ) will be resolved if all the promises are resolved (successful) the reeturn type is array

// promise.allSettled()
//it will take array of promises as a parametr
// promise.allSettled() is resolved if all the promises are compleated either success or rejected 
// return type is array 

//Promise.race();;
//it will take array of promises as a parametr
// prommise.race() resolve the firast compleated promise in the array either success of fail
// the return type is response of promise

//promise.any()
//it will take array of promises as a parametr
//promise.any resolves the first successful compleated promise
// the return type is resprose of compleated promise

//write one example











// let y= new Promise((resolve,rejesct)=>{
//     resolve(10)
// })
// console.log(y)

// y.then((resolve)=>{
//     console.log(resolve);
    
// })


// let x=fetch("https://dummyjson.com/users");
// console.log(x);
// x.then((a)=>{
//     console.log(a);
//     return a.json();
// }).then((data)=>{

//     console.log(data); // all entries 
    
//     console.log(data.total); // total 208
//     data.users.map((val,i,arr)=>{
//         console.log(`${val.firstName} ${val.lastName} is ${val.gender} from ${val.address.city}`);
//         console.log(val.role);
//     }) 

//     let femalUser= data.users.filter((ele)=>{
//         return ele.gender=== "female"
//     })

//     console.log(femalUser);

//     femalUser.map((ele)=>{
//         console.log(ele.firstName);       

//     })

//     let femaleAadmin=data.users.filter((ele)=>{
//         return ele.role==="admin"
//     })
//     femaleAadmin.map((ele)=>{
//         console.log(ele.name);
//     })    
// })





console.log(" Start");

async function apiCalling() {
    console.log(" Entering in function");
    
    try{
let products= await fetch("https://dummyjson.com/products")
console.log("Api called");
console.log(products);

let data=await products.json()
console.log("data fetching is compleated");

console.log(data);
    }catch{
        console.log("Api failed");
    }
    finally{
        console.log("Promise is compleated");
        
    }

// products.then((res) => {
//     console.log( "Converting the data");
    

// return res.json()



// }).then((data) => {

// console.log("Data fetching compleated");


// console.log(data.products);



// }).catch((err) => {

// console.log(err);
// })


console.log("function execution is completed");
}

apiCalling()


// async function demo(){
//     return "hello world";
// }
// let x= demo()

// console.log();


// sysntax fro async ==
// async()=>{}






    // task recipes  using async ans await


//     console.log(" Start");

// async function apiCalling() {
//     console.log(" Entering in function");
    
//     try{
// let recipes= await fetch("https://dummyjson.com/recipes")
// console.log("Api called");
// console.log(recipes);

// let data=await recipes.json()
// console.log("data fetching is compleated");

// console.log(data);
//     }catch{
//         console.log("Api failed");
//     }
//     finally{
//         console.log("Promise is compleated");
        
//     }
// console.log("function execution is completed");
// }

// apiCalling()





//  setTimeut and clearTimeout 



// let x= setTimeout(()=>{
//     console.log("TAs Executed");
// },4000)

// clearTimeout(x)

let x=0;
let y=setInterval(() => {
    x++;
    console.log("I love You",x) ;

    if( x>5)
        clearInterval(y);
}, 1000);







//fetch()
// fetch is built in method in JS use to call the apis
// fetch returns the promise
// To handle the fect wee need to use the .then(), catch() and finally blocks


//eg

// let x= fetch("");
// console.log(x);
// x.then((a)=>{
//     console.log(a);
//     returna.json()    
// }).then((sata)=>{
//     console.log(data.users);
    
// })


// .json agin it will return a promise
// to handle that promise we need to use again one more then block this entire process is known as promise chaining
// 


// async and await

// this teo keywors are introdice in ES 6 
async is keyword which is use to the function and it make the assynchronous behaviour inside the function and it returns te promise
await keyword is use inside the async function and use to stop the execution of the line until its resolve and return the response 


let apiCalling=async ()=> {
    console.log(" Entering in function");
    
    try{
let products= await fetch("https://dummyjson.com/products")
console.log("Api called");
console.log(products);

let data=await products.json()
console.log("data fetching is compleated");

console.log(data);
    }catch{
        console.log("Api failed");
    }
    finally{
        console.log("Promise is compleated");
        
    }
    console.log("function execution is completed");
}

apiCalling()

// note :- await keyword can not be use without asynckeyword
// to hande async and await we need to use try, catch, finallly blocks 


setTimeout

// it is a hireorder function which accepts to parameter call back function and  time
// it is use to stop the execution for a specific period of time 
// to stop the set tione out we need to use teh clearTimeOut

// example

// let x= setTimeout(()=>{
//     console.log("TAs Executed");
// },4000)

// clearTimeout(x)



//setInterval 
// it is a hireorder function which accepts two parameter call back function and  time
//it is use to execite task again and agnin at specif time interval
//to stop the setINterval we need to use base condition and clearIneterva method