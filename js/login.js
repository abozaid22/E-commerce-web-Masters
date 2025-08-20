let userName = document.querySelector("#userName");
let password = document.querySelector("#password");
let signInBtn = document.querySelector("#signIn");
let getUserName = localStorage.getItem("userName");
let getPassword = localStorage.getItem("password");
let errorNameLogin = document.querySelector(".errorNameLogin");
let errorPasswordLogin = document.querySelector(".errorPasswordLogin");
let hiUser = document.querySelector(".hiUser");

window.onload = function() {
    userName.focus();
  };


signInBtn.addEventListener("click", function (e) {
    e.preventDefault();

    if (userName.value === "" && password.value === "") {
        errorNameLogin.style.display = "block";
        errorPasswordLogin.style.display = "block";
    }

    if (getUserName && getUserName.trim() === userName.value.trim() && getPassword && getPassword.trim() === password.value.trim()) {
        localStorage.setItem("isLoggedIn", "true");
        errorNameLogin.style.display = "none";
        errorPasswordLogin.style.display = "none";
        hiUser.textContent = `Hi ${getUserName}`;
        hiUser.style.display = "flex";
        setTimeout(() => {
            window.location = "index.html"
        }, 1000)
    } else {
        if (getUserName && getUserName.trim() !== userName.value.trim()) {
            errorNameLogin.style.display = "block";
        }
        if (getPassword && getPassword.trim() !== password.value.trim()) {
            errorPasswordLogin.style.display = "block";
        }
    }
});


userName.addEventListener("input", function() {
    if (userName.value !== "") {
        errorNameLogin.style.display = "none";
    }
});

password.addEventListener("input", function() {
    if (password.value !== "") {
        errorPasswordLogin.style.display = "none";
    }
});

