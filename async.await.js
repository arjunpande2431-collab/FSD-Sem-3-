function getUser(){
return  new Promise((resolve, reject) => {//const promish1=wo hm new promise ki value usme store kr rahe
    let user = true;
    if(!user){
       
           reject(new Error("user not fetched"));
    } else {
        resolve({
            username:"Jiya",
            role:"Monitor",
        });
    }
        
    }

);
}
async function fetchUser(){
const response= await getUser()
console.log(response);

}
fetchUser()
console.log("hello")

// //console.log(promise1)
// const promise2 =new Promise((resolve,reject) =>{
//     let success = true;
//     if(success){
//         resolve({
//           order:"order1",
           
//         });
//     } else {
//         reject(new Error("order not fetched"));
//     }

// })