import EventEmitter from"node:events";
const emitter = new EventEmitter()//yha EventEmitter ka object create ho rha hai
//event registration// emitter ke through hm custom events ko trigger karange
emitter.on("signup",()=>{//()ye call back function hai
console.log("you signup")
})
emitter.on("signup",()=>{
console.log("add to the DATABASE")
})
//for notification
emitter.on("signup",()=>{
    console.log("notification of signup");
})
emitter.on("signup",()=>{
    console.log("Email send");
})
//EVENT DRIVEN PROGRAMMING
emitter.emit("signup")//.emit event trigger karega
//.on() ek method hai.
//Iska use event listener register karne ke liye hota hai.
//"signup" event ka naam hai.
//() => {} ek Arrow Function hai.
//Ye arrow function yahan Callback Function bhi hai.


//new EventEmitter()--Constructor
//.on()	-----Built-in method
//.emit()----Built-in method
//() => {}----	Arrow function
//() => {} inside .on()	----Callback function