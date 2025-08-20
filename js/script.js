// Internet  👇
let noInternet = document.querySelector('.noInternet');
let zhor = document.querySelector('.zhor')

window.onload = function () {
    if (window.navigator.onLine) {
        noInternet.style.display = 'none';
        zhor.classList.remove('d-none');
    } else {
        noInternet.style.display = 'block';
        zhor.classList.add('d-none');
    }
}

window.addEventListener("online", function () {
    noInternet.style.display = 'none';
});

window.addEventListener("offline", function () {
    noInternet.style.display = 'block';
});
// Internet 👆


let allProducts = document.querySelector(".products")
let AddToCartBtn = document.querySelector(".AddToCartBtn")
let RemoveFromCartBtn = document.querySelector(".RemoveFromCartBtn")
// array of products = [];
let products = [
    { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
    { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
    { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
    { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
    { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
    { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
    { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "images/Earbuds3.jpg" },
    { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "images/Earbuds4.jpg" },
    { id: 9, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "images/OverEar1.jpg" },
    { id: 10, title: "Panduo", category: "smart watch", color: "Green", price: "450", salePrice: "375", imageURL: "images/smartwatch1.jpg" },
    { id: 11, title: "Muktrics", category: "smart watch", color: "Black", price: "400", salePrice: "350", imageURL: "images/smartwatch2.jpg" },
    { id: 12, title: "BigPlayer", category: "smart watch", color: "Brown", price: "730", salePrice: "650", imageURL: "images/smartwatch3.jpg" },
    { id: 13, title: "Samsung Galaxy A34", category: "phone", color: "Awesome Silver", price: "11286", salePrice: "10400", imageURL: "images/phone1.jpg" },
    { id: 14, title: "A24", category: "phone", color: "Black", price: "49900", salePrice: "38090", imageURL: "images/phone2.jpg" },
    { id: 15, title: "Oppo Reno 8T", category: "phone", Gold: "gray", price: "12793", salePrice: "12.445", imageURL: "images/phone3.jpg" },
    { id: 16, title: "Galaxy S22", category: "phone", color: "Green", price: "24299", salePrice: "24899", imageURL: "images/phone4.jpg" },
    { id: 17, title: "Galaxy S22 Ultra", category: "phone", color: "Phantom Black", price: "32800", salePrice: "33400", imageURL: "images/phone5.jpg" },
    { id: 18, title: "Galaxy S21", category: "phone", color: "Light Green", price: "21990", salePrice: "19299", imageURL: "images/phone6.jpg" },
    { id: 19, title: "Galaxy Z Fold5", category: "phone", color: "	Light blue", price: "73930", salePrice: "66000", imageURL: "images/phone7.jpg" },
]

// 3ard el proudect fe el page 👇
function drawData() {
    let pro = products.map((item) => {
        let isFavorite = checkFavorite(item.id);
        let heartIconClass = isFavorite ? "fas fa-heart text-danger fs-2" : "far fa-heart fs-2";
        
        let cartItems = JSON.parse(localStorage.getItem('proudectInCart')) || [];
        let isInCart = cartItems.some(product => product.id === item.id);

        let btnFall = '';
        if (isInCart) {
            btnFall = true
        } else {
            btnFull = false
        }
        return `
            <div class="product-item m-auto  col-md-3 col-sm-4 col-12 mb-4 p-2">
                <div class="card border shadow border-info ">
                    <img class="product-item-img card-img-top p-2 m-auto" src="${item.imageURL}" alt="Card image" category=${item.category} >
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title">Product: ${item.title}.</p>
                        <p class="card-text">Category: ${item.category}.</p>
                        <p class="color">Color: ${item.color}.</p>
                        <p class="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between align-items-center px-2">
                        <button id="add-btn-${item.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addTOCartEvent(${item.id})" style="${btnFall ? 'display: none;' : ''}">Add To Cart</button>
                        <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-danger mb-2" onClick="removeFromCart(${item.id})" style="${btnFall ? 'display: inline-block;' : 'display: none;'}">Remove From Cart</button>
                        <i id="fav-${item.id}" class="${heartIconClass} fa-heart text-primary fs-2 " onClick="addFav(${item.id})"></i>
                    </div>
                </div>
            </div>
        `;
    });

    allProducts.innerHTML = pro.join('');
}
drawData();
// 3ard el proudect fe el page 👆


// -------------------------------------------------------------------------------------------------------------

let badge = document.querySelector(".badge");
let buyProudect = document.querySelector(".buyProudect");
let totalPrice = document.querySelector(".total .totalPrice");
// let total = 0;
let quantity = 1;
let total = localStorage.getItem("totalPrice") ? +(localStorage.getItem("totalPrice")) : 0;

let addItemStorage = localStorage.getItem("proudectInCart") ? JSON.parse(localStorage.getItem("proudectInCart")) : [];
if (addItemStorage) {
    addItemStorage.map((item) => {
        drawBuyProudect(item);
        document.getElementById(`add-btn-${item.id}`).style.display = "none";
        document.getElementById(`remove-btn-${item.id}`).style.display = "inline-block";
        total += +item.salePrice * +(localStorage.getItem(`quantity-${item.id}`));
    })
    totalPrice.innerHTML = total.toFixed(2) / 2 +" EGP";

    if (addItemStorage.length != 0) {
        badge.style.display = "block";
        badge.innerHTML = addItemStorage.length;
    }
    else {
        badge.style.display = "none";
    }

}

// buttons for plus and minus 👇
function pls(id, salePrice) {

    let quantityElement = document.getElementById(`quantity-${id}`);
    let quantity = +(quantityElement.innerHTML);

    quantity++;
    quantityElement.innerHTML = quantity;
    localStorage.setItem(`quantity-${id}`, quantity.toString());
    total += (+salePrice);
    totalPrice.innerHTML = total.toFixed(2) +" EGP";
    localStorage.setItem("totalPrice", JSON.stringify(total));
    openCart();
}
function mins(id, salePrice) {
    let quantityElement = document.getElementById(`quantity-${id}`);
    let quantity = +(quantityElement.innerHTML);

    if (quantity > 1) {
        quantity--;
        quantityElement.innerHTML = quantity;
        localStorage.setItem(`quantity-${id}`, quantity.toString());
        total -= (+salePrice);
        totalPrice.innerHTML = total.toFixed(2) +" EGP";
        localStorage.setItem("totalPrice", JSON.stringify(total));
    }
    else {
        removeFromCart(id);
    }
    openCart();
}
// buttons for plus and minus 👆


// function remove Proudect From Cart 👇
function removeFromCart(id) {
    let itemIndex = addItemStorage.findIndex((item) => item.id === id);
    let quantityElement = document.getElementById(`quantity-${id}`);
    let quantity = +(quantityElement.innerHTML);

    if (itemIndex !== -1) {
        addItemStorage.splice(itemIndex, 1);
        localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

        total = 0;
        document.getElementById(`add-btn-${id}`).style.display = "inline-block";
        document.getElementById(`remove-btn-${id}`).style.display = "none";
        let buyProudectItem = document.getElementById(`buyProudectItem-${id}`);
        if (buyProudectItem) {
            buyProudectItem.remove();
        }

        addItemStorage.forEach((item) => {
            drawBuyProudect(item);
            total += +item.salePrice * quantity;

        });
        totalPrice.innerHTML = total.toFixed(2) +" EGP";
        localStorage.setItem("totalPrice", JSON.stringify(total));

        if (addItemStorage.length !== 0) {
            badge.style.display = "block";
            badge.innerHTML = addItemStorage.length;
        } else {
            badge.style.display = "none";
        }
    }
}
// function remove Proudect From Cart 👆


// function add Proudect To Cart 👇
function addTOCartEvent(id) {
    if (localStorage.getItem("isLoggedIn")) {
        let choosenItem = products.find((item) => item.id === id);
        let itemIndex = addItemStorage.findIndex((item) => item.id === id);
        
        if (itemIndex === -1) {
            localStorage.setItem(`quantity-${id}`, "1");
            
            drawBuyProudect(choosenItem);

            addItemStorage = [...addItemStorage, choosenItem];
            localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));

            total += (+choosenItem.salePrice); 
            totalPrice.innerHTML = total.toFixed(2) + " EGP";
            localStorage.setItem("totalPrice", JSON.stringify(total));
            
            document.getElementById(`add-btn-${id}`).style.display = "none";
            document.getElementById(`remove-btn-${id}`).style.display = "inline-block";
            
            if (addItemStorage.length != 0) {
                badge.style.display = "block";
                badge.innerHTML = addItemStorage.length;
            }
        } else {
            badge.style.display = "none";
        }
    } else {
        window.location = "login.html";
    }
}
// function add Proudect To Cart 👆



function drawBuyProudect(item) {
    if (!document.getElementById(`buyProudectItem-${item.id}`)) {
        let quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1;

        buyProudect.innerHTML += `
        <div id="buyProudectItem-${item.id}" class="row align-items-center my-2 py-2 text-primary bg-light rounded rounded-2">
            <span class="col-6 ">${item.title}</span>
            <div class="col-2 ">
                <span class="text-danger mins fw-bold fs-3" onClick="mins(${item.id},${item.salePrice})">-</span>
            </div>
            <span class="col-2 m-0 p-0" id="quantity-${item.id}">${quantity}</span>
            <div class="col-2 ">
                <span class="text-success pls fw-bold fs-5" onClick="pls(${item.id},${item.salePrice})">+</span>
            </div>
        </div>`;
    }
}


// check favorite 👇
function checkFavorite(itemId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    let isFavorite = favorites.includes(itemId);
    return isFavorite;
}
// check favorite 👆


// toggle add & remove favorite color 👇
function addFav(id) {
    if (localStorage.getItem("isLoggedIn")) {
        var heartIcon = document.getElementById(`fav-${id}`);
        if (heartIcon.classList.contains("far")) {
            heartIcon.classList.remove("far");
            heartIcon.classList.add("fas", "fa-solid", "text-danger");
            addToFavorites(id);
        } else {
            heartIcon.classList.remove("fas", "fa-solid", "text-danger");
            heartIcon.classList.add("far");
            removeFromFavorites(id);
        }
    } else {
        window.location = "login.html";
    }
}
// toggle add & remove favorite color 👆


// add item to favorites 👇
function addToFavorites(itemId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    if (!favorites.includes(itemId)) {
        favorites.push(itemId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
}
// add item to favorites 👆


// remove item from favorites 👇
function removeFromFavorites(itemId) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    let index = favorites.indexOf(itemId);
    if (index !== -1) {
        favorites.splice(index, 1);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
}
// remove item from favorites 👆


// -------------------------------------------------------------------


// open div cart navbar 👇
let shoppingCartIcon = document.querySelector(".shoppingCart");
let cartsProudect = document.querySelector(".cartsProudect");
shoppingCartIcon.addEventListener("click", openCart)

// open div cart navbar 👇
function openCart(e) {
    e.preventDefault();
    if (buyProudect.innerHTML != "") {
        if (cartsProudect.style.display == "block") {
            cartsProudect.style.display = "none"
        } else {
            cartsProudect.style.display = "block"
        }
    }
}
// open div cart navbar 👆


// close cart in navbar 👇
let closeCart = document.querySelector('.closeCart')
closeCart.addEventListener('click', function () {
    cartsProudect.style.display = "none";
});
// close cart in navbar 👆

// search  👇👇👇👇👇 ---------

// search selectedValue input 👇
let search = document.getElementById('search');
let searchOption = document.getElementById('searchOption');
let modeSearch = 'title';

searchOption.addEventListener('change', function () {
    let selectedValue = this.value;
    
    if (selectedValue === "searchTittle") {
        modeSearch = 'title';
    } else if (selectedValue === "searchCategory") {
        modeSearch = 'category';
    }
    
    search.placeholder = `search by ${modeSearch}`;
    search.value = '';
    drawData();
});
// search selectedValue input 👆


//  search Data
function searchData(value) {
    let filteredProducts = products.filter((item) => {
        if (modeSearch === 'title') {
            return item.title.toLowerCase().includes(value.toLowerCase());
        } else if (modeSearch === 'category') {
            return item.category.toLowerCase().includes(value.toLowerCase());
        }
    });
    let pro = filteredProducts.map((item) => {

        let isFavorite = checkFavorite(item.id);
        // let heartIconClass = isFavorite ? "fas" : "far";
        let heartIconClass = isFavorite ? "fas fa-heart text-danger fs-2" : "far fa-heart fs-2";
        

        let cartItems = JSON.parse(localStorage.getItem('proudectInCart')) || [];
        let isInCart = cartItems.some(product => product.id === item.id);

        let btnFall = '';
        if (isInCart) {
            btnFall = true
        } else {
            btnFull = false
        }

        return `
            <div class="product-item m-auto  col-md-3 col-sm-4 col-12 mb-4 p-2">
                <div class="card border shadow border-info ">
                    <img class="product-item-img card-img-top p-2 m-auto" src="${item.imageURL}" alt="Card image" category=${item.category} >
                    <div class="product-itm-desc card-body pb-0 pl-4">
                        <p class="card-title">Product: ${item.title}.</p>
                        <p class="card-text">Category: ${item.category}.</p>
                        <p class="color">Color: ${item.color}.</p>
                        <p class="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                    </div>
                    <div class="product-item-action d-flex justify-content-between align-items-center px-2">
                        <button id="add-btn-${item.id}" class="AddToCartBtn btn btn-primary mb-2" onClick="addTOCartEvent(${item.id})" style="${btnFall ? 'display: none;' : ''}">Add To Cart</button>
                        <button id="remove-btn-${item.id}" class="RemoveFromCartBtn btn btn-danger mb-2" onClick="removeFromCart(${item.id})" style="${btnFall ? 'display: inline-block;' : 'display: none;'}">Remove From Cart</button>
                        <i id="fav-${item.id}" class="${heartIconClass} fa-heart text-primary fs-2 " onClick="addFav(${item.id})"></i>
                    </div>
                </div>
            </div>
        `;

    });

    allProducts.innerHTML = pro.join('');
}
// search  👆👆👆👆👆
