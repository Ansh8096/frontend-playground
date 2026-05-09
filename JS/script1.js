console.log("Hello Ansh, This is example of JavaScript...")

// Console basics:
var a = 10;
console.log("Value of a: " + a);
console.warn("This is an demo example...")
console.error("This is an demo error...")

// We can also use alert() directly, becauz we are on wondows only...
window.alert("this is an demo alert...");

// We can also use prompt() directly, becauz we are on wondows only...
window.prompt("Enter your name: ");

// Variables in JS: 
let x = 122;
x = 111; 
console.log("value of let x: "+ x);

const y = 77;
// y = 78; --> this throws an error...
console.log("value of const y: "+ y);


// Reference and primitivce data types...

// primitive data types:
var x1 = 10;
var x2 = x1;
x1 = x1+10;
console.log("value of x1: " + x1);
console.log("value of x2: " + x2);

// reference data types:
var a1 = [1,2,3]; 
var a2 = a1;
var a3 = [...a1]; // using spread operator...
a1.pop() // it will remove el from both a1 and a2...
console.log("The array 1 is: " + a1);
console.log("The array 2 is: " + a2);
console.log("The array 3 is: " + a3);

// Conditionals ....
var val1 = 10;
if(val1>9){
    console.log("val1 greater then 9");
}
else{
    console.log("val1 is smaller then 9");
}

// loops:--
for(var i=1;i<=5;i++){
    console.log(i);
}

var nums = [10,20,30];
nums.forEach(data=>{
    console.log(data)
})

// FUNCTIONS IN ES5:

// 1. function statements (normal function)
function print(k){
    console.log("Hello : " + k);
}
var res = print("Ansh");
console.log(res);

// 2. function expression
var func = function(){
    console.log("This is expression function...");
}
func(); // In this the variable name is treated as the function name... 

// 3. anonymous function...
function noName(){
    console.log("This is anonymous function...");
}

// FUNCTIONS IN ES6:
// 1. basic fat arrow function
var func1 = () => {
    console.log("This is basic fat arrow function...");
}
func1();

// 2. fat arrow with parameter
var func2 = (a) => {
    console.log("This is fat arrow function with param: " + a);
}
func2(20);

// 3. fat arrow with impicit return
var func3 = () => "This is fat arrow function with impicit return...";
console.log(func3());


console.log(10 =="10"); // true (it dont check the type)...
console.log(10 === "10"); // false (it check type also)...
console.log(10 !== "11");
console.log(10**4); // 10^4