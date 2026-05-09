var x1 = document.querySelector("h1");
x1.textContent = "JS DOM BY ANSH"
x1.style.backgroundColor='black'
x1.style.color='yellow'

var x2 = document.querySelector("#item1");
x2.innerHTML = "<i>it is very good</i>"
x2.classList.add('apna-css')

var x3 = document.querySelector("#item2");
x3.innerHTML = "<i>it is very interesting</i>"
x3.classList.add('apna-css')

var x4 = document.querySelector(".btn");
x4.innerHTML = "<i>save the data</i>";
x4.style.backgroundColor='aqua'
x4.addEventListener('click',function(){
    console.log("the saved button is clicked");
    
})

x4.addEventListener('dblclick',function(){
    console.log("the saved button is double clicked");
    
})


element = document.createElement('h1');
element.innerHTML = "This is the example of creating element";
element.classList.add('apna-css');

document.body.appendChild(element);
// document.body.removeChild(element);

