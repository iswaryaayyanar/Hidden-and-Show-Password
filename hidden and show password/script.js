let image = document.getElementById('image');
let password = document.getElementById('password');

image.addEventListener("click",(e)=>{
    e.preventDefault();
    if(password.type== "password"){
        password.type="text";
        image.src = "show.png";
    }
    else{
        password.type = "password";
        image.src = "hidden.png";
    }
})
