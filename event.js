// let clickbtn=()=>{
//     console.log("Butto click")   
// }

// let btn=document.getElementById("btn")
// btn.addEventListener("click",(e)=>{
//     console.log("Biutton clicked");
//     btn.style.backgroundClor="green"
//     console.log(e);
    
    
// })


// let box=document.getElementById("box")


// box.style.height="200px"
// box.style.width="200px"
// box.style.border="2px"
// box.style.background="red"
//     box.addEventListener("dblclick",(e)=>{
//         box.style.backgroundColor="green"
//         console.log(e);
//         console.log(e.target);
        
//     })


// keybord event 

//let usernmae=document.getElementById("userName")
// keydown keyup change input
  // usernmae.addEventListener("input",(e)=>{
      //  console.log(e);
       // console.log(e.target);
        // console.log(e.target.value);
        // console.log(e.target.value.length);


        
  //  })


    
// let username=document.getElementById("userName")
//     let btn=document.getElementById("btn");

//     btn.addEventListener("click",()=>{
//         e.preventDefault()
//        console.log(username.value);
         
//     })
     




//Dom

//Dom stands for document object module
// when ever html file runs on a browser the browser will create a tree like structure called dom
// //which is use to handled by JS by adding functionalities
// D- html file
// O- each tag in Html
// M- tree like structure 

//             HTML
//      Head                Body
// meta      title ||  p   div    section  



// // # selection method in dom

// //1) getElementById
// it is use to target the html tag based on a ID
// the return type is object 


// //2) getElementsByClass name
// this methos is use to traget the element base upon the class name
// the return type is an array called Html collection
// HTML collection is live collection it will update the element immediatly on a browser 


// //3) getElementBtuTagName
// this methos is use to traget the element base upon the tag name
// the return type is an array call Html collection



// //4) querySelection
// this methos is udse to tagret the element based on id class or tag
// return type object


// //5) querySelectionAll

// This methos is use to target the element based up on the id class or tag
// return type is array classed nodelist
// nodelist is not alive colection it is static collection
// where the data will be not update immediatly on a browser


//6)createElement
// this methos is use to create the html element in a javaScript
// return type is object
// After creating the element we need to iser into thr dom tree
// for thaat we have two methods

// A) appendCild()
// It will update only one child at a time in dom tree

// b) appent()
// Append is use to append multipe child once into the dom tree


// innertext nd innerHtml
// inner text is property  which i suse to get or set the text insidet the html elrmt 
// innerr html is property which is use to set or get the htnl elementor text content inside the htnm element 
// /


//Evwnt propagation 
// it is a prosess of travaling an event 


// let garandParent=document.getElementById("garandParent")
// let parent=document.getElementById("parent")
// let child=document.getElementById("child")


// garandParent.addEventListener("click",(e)=>{
//   e.stopPropagation();
//   console.log("Granfg parent element is trigger");
// })


// parent.addEventListener("click",(e)=>{
//    e.stopPropagation();
//   console.log("parent element is trigger");
// })

// child.addEventListener("click",(e)=>{
//    e.stopPropagation();
//   console.log("Child element is trigger");
// })




// let tiger=document.getElementById("tiger")

// tiger.addEventListener("click",(e)=>{
//   console.log(e.target.innerText);
  
// })

// let list=document.getElementById("list")

// list.addEventListener("click",(e)=>{
//   console.log(e.target.innerText);
  
// })


// Debouncing


// let search=document.getElementById("search");

//  let timer
// search.addEventListener("input",(e)=>{
//  clearTimeout(timer)
 
//   timer=setTimeout(() => {
     
//     console.log(e.target.value);
//     let products=fetch("https://dummyjson.com/users")
//   console.log(products);
//   },1000);
  
// })

// search.addEventListener("change",(e)=>{
//   console.log(e.target.value);
  // let products=fetch("https://dummyjson.com/users")
  // console.log(products);
  
// })

// search.addEventListener("key",(e)=>{
//   console.log(e.target.value);
// })






//# Events 

// It is an action perform by the user on a browse where js respons to it 
// types of events 
// mouse event 
// pointer Events nad 
// Keybord Events

// we ca provide events in two ways
// 1) inline Event:-
// where the event will be given in the html elemrnt like on clixk on mouse down etc..Event
 
// 2) addEventListner()
//  this method is use to add an event to the html element 
// we can pass three parameters in a AEL

// Sysntax

// addEventListener("click",()=>{}, ture)

// click=event name 
// callback funcion
// true= boolean   it is optional


// # inputEvents :-

// Insit is we mostly performs th Keybord Event 
// keydowm 
// keyup 
// input 
// change

// keydown
// it will triger the event we we press the key down

// keyup will be triger when we pree and realease the key

// change will be trigger after the complition of typing and we need to press enter key 

// input eill be triger immediatly when we press the key

// e.preventDefault()

// it is se to stop the default behaviour of the form, the default behaviour of form is refreshing the page after clicking the button inside the form

// eventPropagaton 

// It is process of hoe the event is travaling into the dom tree 
// It  has three phases 
// 1) capturing phase
//  when a user perform an action the event travels from grand parent to parent and parent to child 

//  to enable the capturing phase we should pass the third parameter true in the addEventListener()


// 2) target phase
// = - when user perform on an element the event how it is reaching to the targeted element

// 3) Bubbling phase 

// -  when Event is trigger the event strat from agret phase whicgh means the event target from child to parent and parent to grandparent 
// this is  default phase
// note:- to stop event proagation we need to use methos call  stopPropagation 


// # event delegation 
// It is atechnique of attaching an event to an parent element instead if multiple child elements 
// It reduses the addinf multiple levent maintain, the code redability


// #debouncing 
// It is technique of executing a function when use stop performing an action on a broeser




