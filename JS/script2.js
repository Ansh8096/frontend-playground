// Arrays:
var arr = [1,2,3,"Ansh",[10,20], function(){"function in arr"} ];
console.log(arr[5]);

// Objects:
// Like this we can create objects in the JS
var obj1 = new Object();
var obj2 = {};
var obj3 = {
    "Name": "Ansh",
    "Branch":"B.tech",
    "RollNo":454
}
console.log(obj3.RollNo);

// 'this' keyword :
// 1. globally...
console.log(this); 
// 2. In function...
function print(){ 
    console.log(this);
}
print();

// 3. methods...
var obj4 = {
    "Name": function(){
        console.log(this);
    },
    "Branch":"B.tech",
    "RollNo":454
}
obj4.Name();
console.log("-----------------------------------------------");

// 4. Function inside method(ES5)...
// ES5 -> It means creating function normally.
var obj_1 = {
    parent : function(){
        function child(){
            console.log(this);
        }
        child();
    } 
}
obj_1.parent(); 

// 5. Function inside method(ES6)...
// ES6 -> It means creating function using fat arrow.
var obj_2 = {
    parent: function(){
        var child = () =>{
            console.log(this);
        }
        child();
    }
}
obj_2.parent();

// 6. Constructor - new blank object...
function print1(){
    console.log(this);
}
var obj5 = new print1(); // now 'this' of 'print1()' will point to obj5. 
console.log(obj5);

// 7. Event listiner... 
document.querySelector("button")
.addEventListener("click",function(){
    console.log(this);
})

// Call function:-- 
obj6 = {
    name: "Ansh"
}
function print2(){
    console.log(this);
    console.log(this.name);
}
print2.call(obj6);

// apply function:--
function print3(x,y,z){
    console.log(this,x,y,z);
}
print3.apply(obj6,[1,2,3]);

// bind function:---
var func = print2.bind(obj6); 
func();

// Closures in JS:--
function parent1(){
    var p = 10;
    return function(){
        p++;
        console.log(p);
    }
}
var res = parent1(); // we need to store result of parent1(), becauz it returns a function.
res();

// DOM: Selection 
// ---------------------

// 1. using h1.  
var dc = document.querySelector('h1');
dc.textContent = "DOM Selection By h1"

// 2. using id.  
var dc1 = document.querySelector('#test');
dc1.textContent = "DOM Selection By id";

// 3. using class.  
var dc2 = document.querySelector('.test');
dc2.textContent = "DOM Selection By class";

// DOM: text modification
// ---------------------

// 1. textContent...
var dc3 = document.querySelector('#test2');
dc3.textContent = "<i>Text Content Used...</i>";
var dc4 = document.querySelector('#btn');
dc4.textContent = "<i>Download</i>";
document.querySelector('.par').textContent = "<i>Second download link:</i>"

// 2. innerHTML...
var dc5 = document.querySelector('#test2');
dc5.innerHTML = "<i>Inner HTML Used...</i>";
var dc4 = document.querySelector('#btn');
dc4.innerHTML = "<i>Download</i>";
document.querySelector('.par').innerHTML = "<i>Second download link:</i>"

// Changing CSS of an element:
// -------------------------------------
dc5.style.color = 'red';
dc5.style.fontFamily = "Courier New";

// Add and remove css class to element:
// -------------------------------------
dc5.classList.add('apniClass');
/* dc5.classList.remove('apniClass'); */

// Creating and deleting element:
// --------------------------------

// creating element...
var head = document.createElement('h1');
head.textContent = "hello";
head.classList.add('apniClass-2')
// adding element...
document.querySelector("body").appendChild(head);

// removing element...
// head.remove();
document.querySelector("body").removeChild(head);

// Event Handling...
var button = document.querySelector("#btn2");
button.addEventListener("keydown",function(){
    console.log("Hello...");
})
