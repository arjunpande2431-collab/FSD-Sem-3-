// console.log("Hello World!")
let age =19
if(age>=18){
    console.log("eligible")
}
  
else{
    console.log("not elegible")
}
   
graduate=true
branch="csc"
if(graduate===graduate){
    if(branch==="elce"){
        console.log("elegible")
    }
    else{
        console.log("not elegible")
    }
}
else{
    console.log("not elegible")
}
//for loop
for(let i=0;i<4;i++){
    let row =""
    for(let j=0;j<=i;j++){
       row+="*"
    }
    console.log(row);
}
function greet(){
    console.log("hello");
    
}
greet()
//arrow fiunctn
const isVote=(age)=>{
   
if(age>=18){
    console.log("eligible")
}
  
else{
    console.log("not elegible")
}
   
}
isVote(age=50)