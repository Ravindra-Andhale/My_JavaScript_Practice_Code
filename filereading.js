let reader=new FileReader()

let userfile= document.getElementById("userfile")
let paragraph=document.getElementById("paragraph")
// userfile.addEventListener("input",(e)=>{
    
//     // console.log(e.target.files[0]);
//     // console.log(e.target.files[0].size/1024);

// reader.readAsText(e.target.files[0])

// })


paragraph.addEventListener("input",(e)=>{
    
    // console.log(e.target.files[0]);
    // console.log(e.target.files[0].size/1024);


reader.readAsText(e.target.files[0])
reader.onload=function(res){
console.log(res.target.result);
}
})


// # file Handlaing in JS

// file reding is a js APi WHis is use to read the user uploades files.AP
// there are two most important methods 
//  1) read as text :- which isuse to only the text files 
//  2) read as data url :- w hich is ude to read the image files and pdf files.

//  To get data from the file reader we need to use the method calle unload which return the function




