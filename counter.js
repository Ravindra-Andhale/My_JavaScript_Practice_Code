let x=document.getElementById("countValue")

let y=document.getElementById("addbtn")
let z=document.getElementById("subbtn")
let w=document.getElementById("resebtn")


subbtn.style.display="none"

let count=0;
let add=()=>{
 count++
 countValue.innerText=count;
if( count>0){
        subbtn.style.display="block"
        resebtn.style.display="block"
    }

}

let sub=()=>{
    
    count--
    countValue.innerText=count;

    if( count===0){
        subbtn.stylet.display="none"
        resebtn.style.display="none"
    }
}

let reset=()=>{
    count=0;
    
    countValue.innerText=count;
    if( count===0){
    subbtn.stylet.display="none"
        resebtn.style.display="none"
}
}