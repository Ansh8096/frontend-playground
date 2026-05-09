## DOM   (reference - 'script2.js')
--------
* DOM: 
    - It stands for Document Object Model.
    - it's a way for web browsers to represent and control HTML tags

* But why we need DOM ?
    - In html we don't have control over tag like we want to to show or hide some detail on click of a button, we are not able do it with html so we need to take help from DOM

* what is DOM manipulation ?
    - page me kuch bhi change krna ya manipulate krna use ham DOM manipulation kahte hai.
    
* access ===> reach ==> selection ==> change 

# How to access element?
1. selection of element
    - document.getElementById
    - document.getElementsByTagName
    - document.getElementsByClassName
    - document.querySelector('h1'), 
        document.querySelector('#test'), 
        document.querySelector('.test'), 

2. modifying element in JS
    - textcontent : we will use this only for text because it will not understand the html tags
    - innerHTML : we will use this when we want to use html tags

## Changing CSS of an element
-------------------------------
    - dc5.style.color = 'black';
    - dc5.style.fontFamily = "Courier New";    

## How to add and remove css class to element
------------------------------------------
    - dc5.classList.add('apniClass');
    - dc5.classList.remove('apniClass');  

    Note- Html class should also link that css file, then class-style declared in that css file can be applied to any text selected by JS-Dom... 

## Creating and deleting element
---------------------------------

* creating of element will be done in part = creating + adding in page

- creating : 
    var head = document.createElement('h1');
    head.textContent = "hello";
    head.classList.add('apniClass')    

- add:
    document.querySelector("body").appendChild(head);

* removing: It can be done in 2 ways
    - head.remove();
    - document.querySelector("body").removeChild(head);

## Event Handling in JS:
-------------------------

* changing in state of element is called event: 'element me agr kuch bhi change hoga to event occur hoga'
- if we haven't put listener in particluar event then event will be ignored. 
- if we put listener on event then, when event occur listener will work. 

- eg: 
    x4.addEventListener('click',function(){
        console.log("the saved button is clicked");
    })
    
    x4.addEventListener('dblclick',function(){
        console.log("the saved button is double clicked");
    })
