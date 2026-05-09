async function wait3sec() {
    console.log("Waiting for 3 seconds..."); // 3. main thread
    await new Promise((resolve) => setTimeout(resolve,3000));
    console.log("done waiting.");
}

console.log("start waiting"); // 1. main thread
wait3sec(); // 2. main thread
console.log("This will run while waiting..."); // 4. main thread

// With the use of this JS becomes non blocking thread language...
// We also uses async and await together