import EventEmitter from"node:events";
const emitter = new EventEmitter()
//event registration
emitter.on("orderPlaced",(orderName,orderPrice)=>{//()ye call back function hai
console.log(`Order ${orderName} and price: ${orderPrice}Placed Successfully`)
})
//for notification
emitter.on("orderPlaced",()=>{
    console.log("Notification sent to the user");
})
emitter.on("orderPlaced",()=>{
    console.log("Email send");
})
emitter.on("orderPlaced",()=>{
    console.log("Inventory updated");
})
emitter.emit("orderPlaced","iphone 18",158000)