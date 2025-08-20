let userName = document.querySelector("#userName")
let password = document.querySelector("#password")
let email = document.querySelector("#email")
let signUPBtn = document.querySelector("#signUP")
let errorName = document.querySelector(".errorName");
let errorEmail = document.querySelector(".errorEmail");
let errorPassword = document.querySelector(".errorPassword");
let errorRegister = document.querySelectorAll(".errorRegister");
let welcomeUser = document.querySelector(".welcomeUser");

window.onload = function() {
    userName.focus();
  };
let regexEmail = /^[A-Za-z_0-9]{3,15}@[A-Za-z]{3,12}\.[a-zA-Z]{2,3}$/;
let regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
let regexUserName = /^[a-zA-Z]{2,}( [a-zA-Z]{2,}){0,3}$/;

errorRegister.forEach(error => {
    error.style.display = "none";
});

signUPBtn.addEventListener("click", function(e) {
    e.preventDefault();

    let isValid = true;
    
    errorRegister.forEach(error => {
        error.style.display = "none";
    });
    
    if (userName.value === "") {
        errorName.style.display = "block";
        isValid = false;
    } else if (!regexUserName.test(userName.value)) {
        errorName.style.display = "block";
        isValid = false;
    }
    
    if (email.value === "") {
        errorEmail.style.display = "block";
        isValid = false;
    } else if (!regexEmail.test(email.value)) {
        errorEmail.style.display = "block";
        isValid = false;
    }
    
    if (password.value === "") {
        errorPassword.style.display = "block";
        isValid = false;
    } else if (!regexPassword.test(password.value)) {
        errorPassword.style.display = "block";
        isValid = false;
    }
    
    if (isValid) {
        localStorage.setItem("userName" , userName.value);
        localStorage.setItem("password" , password.value);
        welcomeUser.style.display = "flex";        
        setTimeout(() => {
            window.location = "login.html";
        }, 1000);
    }
});
 
userName.addEventListener("input", function() {
    if (userName.value !== "") {
        errorName.style.display = "none";
    }
});

password.addEventListener("input", function() {
    if (password.value !== "") {
        errorPassword.style.display = "none";
    }
});

email.addEventListener("input", function() {
    if (email.value !== "") {
        errorEmail.style.display = "none";
    }
});
