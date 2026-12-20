// console.log(Math)
// console.log(Math.E)
// console.log(Math.abs(-19))  // use to retun values in posetive if we are giving a negative value

// let x=5.67;
// console.log(Math.floor(x))// it is use to exact value skyiping decimal value
// console.log(Math.ceil(x))// it will retun the 
// let a=5.5
// console.log(Math.round(a))
// console.log(Math.trunc(x)) // remove the decimla values 
// console.log(Math.sign(-199))// retuen a sign with 1 like -1,1,0 only this three are the output for sign
// console.log(Math.max(10,50,29,346,356,447,47,98,36))// return maxmium numbaers among the given elements
// console.log(Math.sqrt(64))  // give the square of given number
// let x=Math.random()*9000+1000

// console.log(Math.random(x))  // give the square of given number

let x;
let generateOtp=()=>{
    let a=document.getElementById("otpnumber")
    console.log(a)
    console.log("function called");
     x=Math.random()*9000+1000
alert(`You OTP is ${ Math.trunc(x)}`)
 console.log(Math.trunc(x))
 a.value=Math.trunc(x)
    
}

let homePage=()=>{

    console.log("function called");
    console.log(x);
    if(x){
        console.log("yes");
        window.location.href="Home.html"
    }else{
        alert("please fill the otp")
        
    }
    
    

}


