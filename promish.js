//PROMISE ka use krte hai success ya failure ko handle krne ke liyea of asynchronous operation
const promise1 = new Promise((resolve, reject) => {
    let success = false;
    if(success){
        resolve({
           username: "Aadhya",
           location: "India",
              interest: ["coding", "reading", "traveling"]
        });
    } else {
        reject(new Error("user not fetched"));
    }
}); 
console.log(promise1)

promise1.then((error) => {//.then ka use sussess ya failure ke liyea hota hai,pr yha hamara promise reject hua hai//yha hm .catch function use kr sakte the
    console.log(error.message);
});