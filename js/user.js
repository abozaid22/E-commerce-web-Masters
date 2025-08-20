
let userInfo = document.querySelector("#userInfo")
let links = document.querySelector("#links")
let welcomeFirstName = document.getElementById("welcomeFirstName")

if (localStorage.getItem("isLoggedIn")) {
    links.remove();
    userInfo.style.display = "flex";
    welcomeFirstName.innerHTML = "Welcom : " + localStorage.getItem("userName").split(" ").slice(0,1).join(" ");
}

let logOutBtn = document.querySelector("#logOut")
logOutBtn.addEventListener("click",function (e) {
    e.preventDefault();
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("favorites");
    localStorage.removeItem("proudectInCart");
    localStorage.removeItem("totalPrice");
    // localStorage.clear();
    localStorage.removeItem("quantity-1");
    localStorage.removeItem("quantity-2");
    localStorage.removeItem("quantity-3");
    localStorage.removeItem("quantity-4");
    localStorage.removeItem("quantity-5");
    localStorage.removeItem("quantity-6");
    localStorage.removeItem("quantity-7");
    localStorage.removeItem("quantity-8");
    localStorage.removeItem("quantity-9");
    localStorage.removeItem("quantity-10");
    localStorage.removeItem("quantity-11");
    localStorage.removeItem("quantity-12");
    localStorage.removeItem("quantity-13");
    localStorage.removeItem("quantity-14");
    localStorage.removeItem("quantity-15");
    localStorage.removeItem("quantity-16");
    localStorage.removeItem("quantity-17");
    localStorage.removeItem("quantity-18");
    localStorage.removeItem("quantity-19");

    setTimeout(() => {
        window.location = "index.html"
    }, 500);
})
