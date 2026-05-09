## How to add JS in HTML page
------------------------------
    <script src="script.js"></script>

## Understanding console
-------------------------
console.log() --> printing 
console.warn() --> warning
console.error() --> error 
console.debug() --> debugging

## Understanding prompt and alert
----------------------------------

1. alert() or window.alert() - shows a popup message box to the user.

- What happens?
    - A popup appears
    - Shows the message
    - Has only OK button
    - Script stops until user clicks OK

2. prompt() -  shows a popup that, Displays a message, Takes input from user, Has OK and Cancel buttons
    
- What happens?
    - Popup asks for name
    - User types something
    - That value gets stored in variable
    - Then shown using alert    

* Note: Prompt is a advanced version of alert And we can hold its response in variables But in alert We can't do that

## How to use variables?
-------------------------

- var & let: These are like containers
- const: Once we assign value to it, we cannot change it later on


## Data types in JS
--------------------

- types :

- primitive and reference type:

1. primitive data type - Number, String, Boolean, Undefined, Null, BigInt (used for very large numbers) ...

2. reference data types - 
    - Object ('{}') : stores key-value pairs...
    - Array ('[]') : Stores multiple values in order...
    - Function ('()') : Functions are also objects in JS... 

* Note: 'Primitive' → copied by value, 'Non-Primitive' → copied by reference

## To avoid copying the reference data type:
--------------------------------------------

* spread operator: 
    - The spread operator is written as: '...'
    - It is used to expand (spread out) elements of an array or object.

## conditionals in javascript
-------------------------------
1. if else /else if
2. switch
3. ternory operator

Note: if-else executed based on true false right but let's understand some types also
null, undefined, , 0, NAN , '" , "", document.all ---- > false
baki sab --- > true

## loops in javascript
-----------------------

1. for loop
2. while loop
3. dowhile-loop
4. foreach loop

## functions in javascript
---------------------------

function in javascript are different from java here we don't need to give return type and in parameter type (we can pass anything in it)

* note: in js we treat function as value also

In ES5 -- we have 3 types of function
---------------------------------------

1. function statement(normal function)
2. function expresion
3. anonymous functions

In ES6 -- we can write same function in 3 types
------------------------------------------------

1. fat arrow functions:
    a. basic fat arrow
    b. fat arrow with one param
    c. fat arrow with implicit return

* note: In JS functions with no return is actually returning undefined...    

## ARRAYS: 
-----------

- In JS we can store heterogenious values in the arrays, eg => var arr = [1,2,3,"Ansh",[10,20], function(){}];

## OBJECTS:
------------

- In JS we create objects like this:
    - var obj1 = new Object();
    - var obj2 = {};
    - var obj3 = {   
        "Name": "Ansh",
        "Branch":"B.tech",
        "RollNo":454
    }

## 'this' keyword is javascript
--------------------------------

in JAVA 'this' refer to the current objest instance, but in javascript 'this' value is different at different place

- global - 'window'
- function - 'window'
- methods (functions inside objects) - 'object'
- function inside method(ES5) - 'window' 
- function inside method(ES6) - 'object'
- constructor - new blank object
- event listener - that element jispe listener laga hai
    

## Call, apply, bind
---------------------

1. call - through call we can change the 'this' value in function...
2. apply - through apply we can change the 'this' value and can also pass the parameters...
3. bind - It is same as call function, In this we just need to store the result of bind in a var then we call that var just like function.     

## Closures in JS:
-------------------

- closures: A function in which we return a another function that uses some value of it's parent.   

## Async wait
--------------

- We can make JS a non blocking thread language by:
    1. async-await
    2. Promise