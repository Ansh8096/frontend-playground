// You are creating a Promise
// Inside it:
// After 2 seconds (setTimeout)
// You create data
// Then call resolve(data)

function getUserData(){
      return new Promise((resolve,reject) => {
        setTimeout(()=>{
            const data = { name : "Ansh" , age: 21};
            resolve(data);
        },2000);
    });
}

// When we want to do chaining on methods like this...
// Then we should return promise else async-await is fine...
console.log("Start fetching the user ");
getUserData().then(data =>{
    console.log("User data is fetched successfully: ", data);
})
.catch(ex =>{
    console.log("Error occurred while fetching user data: ",ex);
})
