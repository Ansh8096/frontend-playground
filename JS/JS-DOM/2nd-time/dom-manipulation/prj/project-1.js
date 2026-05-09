document.addEventListener("DOMContentLoaded",()=>{
    const form = document.getElementById("userForm");
    const nameInput = document.getElementById("nameInput");
    const subscribe = document.getElementById("subscribe");
    const preview = document.getElementById("preview");

    form.addEventListener("submit",(e)=>{
        e.preventDefault() // it prevent page reloading...
        const name = nameInput.value.trim();
        const isSubs = subscribe.checked;

        preview.innerHTML = "" // clear previous preview
        if(name ===""){
            const err = document.createElement("p"); 
            err.textContent = "Name can't be empty!";
            err.classList.add("err");
            preview.appendChild(err);
        }
        else{
            const welcome = document.createElement("h3");
            welcome.textContent = `hello , ${name}`;
            preview.appendChild(welcome);

            if(isSubs){
                const msg = document.createElement("p");
                msg.textContent = "You are subscriber of Ansh...";
                msg.classList.add("success");
                preview.appendChild(msg);
            }
        }
        form.reset();
    });
});