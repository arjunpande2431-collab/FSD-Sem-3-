const promise1 = new Promise((resolve, reject) => {//const promish1=wo hm new promise ki value usme store kr rahe
    let success = false;
    if(success){
        resolve({
           username: "Jiya",
           
        });
    } else {
        reject(new Error("user not fetched"));
    }

});
//console.log(promise1)
const promise2 =new Promise((resolve,reject) =>{
    let success = true;
    if(success){
        resolve({
          order:"order1",
           
        });
    } else {
        reject(new Error("order not fetched"));
    }

})
//console.log(promise2)
// Promise.all([promise1,promise2])//sari promise class ek bar me execute kra sakte hai yha se
// .then((response)=>{
//     console.log("response",response)
// })
// .catch((error)=>{
//     console.log("error",error.name)
// })

// Promise.race([promise2,promise1])//race ka use krne se jo true hoga wo aa jayega(ye bs first parameter ko access krta hai)
// .then((response)=>{
//     console.log("response",response)
// })
// .catch((error)=>{
//     console.log("error",error)
// })

// Promise.allSettled([promise2,promise1])//allSettled dono promise ka output batayega
// .then((response)=>{
//     console.log("response",response)
// })
// .catch((error)=>{
//     console.log("error",error)
// })


// Promise.any([promise1,promise2])//any kisi bhi function jo true hogi usko print kra degi
// .then((response)=>{
//     console.log("response",response)
// })
// .catch((error)=>{
//     console.log("error",error.message)
// })

Promise.any([promise1,promise2])//any kisi bhi function jo true hogi usko print kra degi
.then((response)=>{
   return response
})
then((result)=>{
    console.log(result);
})
.catch((error)=>{
    console.log(error.name)
})