
let proudectInCart = localStorage.getItem("proudectInCart")
let allProducts = document.querySelector(".products");

if (proudectInCart) {
  drawProudectCart(JSON.parse(proudectInCart));
}
// 3ard Product Cart 👇
function drawProudectCart(products) {
  
  let y = products.map((item) => {
    let quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1;
    
    return `
      <div id="product-${item.id}" class="product-item m-auto  col-md-3 col-sm-4 col-12 mb-4 p-2">
        <div class="card shadow border border-info">
          <div class="row m-auto ">
            
              <div class="text-center">
                <img class=" product-item-img card-img-top ml-3 mt-4" category="${item.category}" src="${item.imageURL}" alt="Card image">
              </div>

              <div class="p-2">

                <div class="product-item-desc card-body p-1">
                  <p class="card-title">Product: ${item.title}.</p>
                  <p class="card-text">Category: ${item.category}.</p>
                  <p class="color">Color: ${item.color}.</p>
                  <p class="card-price">Price: <span><del>${item.price}</del> EGP ${item.salePrice}</span></p>
                </div>

                <div class="product-item-action m-1 d-flex justify-content-between align-items-center">
                  <button id="remove-btn-${item.id}" class=" btn btn-danger" onClick="removeFromCart(${item.id})">Remove From Cart</button>
                  <span class="text-danger mins p-0 m-0" style="font-size : 30px;  cursor: pointer; " onClick="mins(${item.id},${item.salePrice})">-</span>
                  <div class="text-primary" style="font-size : 25px" id="quantity-${item.id}">${quantity}</div>
                  <span class="text-success pls p-0 m-0" style="font-size : 30px;  cursor: pointer; " onClick="pls(${item.id},${item.salePrice})">+</span>
                </div>

              </div>
            
          </div>
        </div>
      </div>
    `
  })
  allProducts.innerHTML = y.join('');
}
// 3ard Product Cart 👆

// ----------------------------------------------------

// total cart ✔✔✔✔✔✔✅✅✅✅
let totalPrice = document.querySelector(".totalPrice");
let addItemStorage = localStorage.getItem("proudectInCart") ? JSON.parse(localStorage.getItem("proudectInCart")) : [];
let total = 0;
addItemStorage.forEach((item) => {
  let quantity = +(localStorage.getItem(`quantity-${item.id}`)) || 1; // لو مفيش كمية نخليها 1
  total += (+item.salePrice) * quantity;
});
totalPrice.innerHTML = total.toFixed(2);
// total cart ✔✔✔✔✔✔✅✅✅✅

// ----------------------------------------------------

// removeFromCart 👇
let num = JSON.parse(localStorage.getItem("proudectInCart"))
document.querySelector(".productDetails").innerHTML = `Product Details ${num.length}`;

function removeFromCart(id) {
  let itemIndex = addItemStorage.findIndex((item) => item.id === id);
  
  if (itemIndex !== -1) {
    let quantity = +(localStorage.getItem(`quantity-${id}`)) || 1;
    let item = addItemStorage[itemIndex];
    total -= item.salePrice * quantity;
    addItemStorage.splice(itemIndex, 1);
    localStorage.setItem("proudectInCart", JSON.stringify(addItemStorage));
    localStorage.setItem("totalPrice", JSON.stringify(total));
    localStorage.removeItem(`quantity-${id}`);
    
    updateUIAfterRemoval(id);
  }
}

function updateUIAfterRemoval(id) {
  let productItem = document.getElementById(`product-${id}`);
  if (productItem) productItem.remove();
  
  let buyProudectItem = document.getElementById(`buyProudectItem-${id}`);
  if (buyProudectItem) buyProudectItem.remove();
  
  let addBtn = document.getElementById(`add-btn-${id}`);
  let removeBtn = document.getElementById(`remove-btn-${id}`);
  if (addBtn && removeBtn) {
    addBtn.style.display = "inline-block";
    removeBtn.style.display = "none";
  }
  
  let totalPriceElement = document.querySelector(".totalPrice");
  if (totalPriceElement) {
    totalPriceElement.innerHTML = total ;
  }
  
  updateCartCount();
}

function updateCartCount() {
  let num = addItemStorage.length;
  let productDetailsElement = document.querySelector(".productDetails");
  let badgeElement = document.querySelector(".badge");
  
  if (productDetailsElement) {
    productDetailsElement.innerHTML = `Product Details ${num}`;
  }
  
  if (badgeElement) {
    badgeElement.style.display = num > 0 ? "block" : "none";
    badgeElement.innerHTML = num;
  }
  
  let num1 = JSON.parse(localStorage.getItem("proudectInCart")) || [];
  document.querySelector(".productDetails").innerHTML = `Product Details ${num1.length}`;
  
  if (num1.length > 0) {
    badgeElement.style.display = "block";
    badgeElement.innerHTML = num1.length;
  } else {
    badge.style.display = "none";
  }

}

// removeFromCart 👆

// ----------- btn plus + & btn minus - -----------

// btn plus + 👇
function pls(id, salePrice) {
  let quantityElement = document.getElementById(`quantity-${id}`);
  let quantity = +(quantityElement.innerHTML);
  quantity++;
  quantityElement.innerHTML = quantity;
  localStorage.setItem(`quantity-${id}`, quantity.toString());
  total += (+salePrice);
  totalPrice.innerHTML = total.toFixed(2);
  localStorage.setItem("totalPrice", JSON.stringify(total));
}
// btn plus + 👆


// btn minus - 👇
function mins(id, salePrice) {
  let quantityElement = document.getElementById(`quantity-${id}`);
  let quantity = +(quantityElement.innerHTML);
  if (quantity > 1) {
    quantity--;
    quantityElement.innerHTML = quantity;
    localStorage.setItem(`quantity-${id}`, quantity.toString());
    total -= (+salePrice);
    totalPrice.innerHTML = total.toFixed(2);
    localStorage.setItem("totalPrice", JSON.stringify(total));
  }
  else {
    removeFromCart(id);
  }
}
// btn minus - 👆

// ----------------------------------------------------
let products = [
    { id: 1, title: "Dell G15-5520", category: "Labtop", color: "Black", price: "36870", salePrice: "36270", imageURL: "images/Labtop1.jpg" },
    { id: 2, title: "Lenovo V15", category: "Labtop", color: "gray", price: "13333", salePrice: "13011", imageURL: "images/Labtop2.jpg" },
    { id: 3, title: "HP Victus", category: "Labtop", color: "Black", price: "47699", salePrice: "47438", imageURL: "images/Labtop3.jpg" },
    { id: 4, title: "Dell Vostro", category: "Labtop", color: "Black", price: "29660", salePrice: "29320", imageURL: "images/Labtop4.jpg" },
    { id: 5, title: "R50i", category: "Earbuds", color: "Black", price: "1699", salePrice: "1399", imageURL: "images/Earbuds1.jpg" },
    { id: 6, title: "R100", category: "Earbuds", color: "White", price: "1600", salePrice: "1499", imageURL: "images/Earbuds.jpg" },
    { id: 7, title: "Life P2", category: "Earbuds", color: "Black", price: "2899", salePrice: "2699", imageURL: "images/Earbuds3.jpg" },
    { id: 8, title: "Life Note E", category: "Earbuds", color: "Black", price: "2485", salePrice: "1600", imageURL: "images/Earbuds4.jpg" },
    { id: 9, title: "Generic", category: "Over Ear", color: "Blue", price: "215", salePrice: "185", imageURL: "images/Over Ear1.jpg" },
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
// ----------------------------------------------------

// favorites heart 👇❤ 
function drawFavData() {
  let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
  document.querySelector(".fav-header-title").innerHTML = favorites.length > 0 ? `Favorites ${favorites.length}` : "Favorites";
  let pro = [];
  let slideContent = '';
  const itemsPerSlide = 1;

  for (let i = 0; i < favorites.length; i++) {
    const favoriteId = favorites[i];
    const item = products.find((product) => product.id === favoriteId);
    if (item) {
      slideContent += `
        <div class="col-md-3 col-12 m-auto my-3 divWidth">
          <div class="card border border-3 border-light shadow bg-dark text-light pt-4 rounded rounded-5">
            <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image">
            <div class="row m-auto mt-2">
              <div class="p-1 d-flex justify-content-between align-items-center">
                <div class="product-itm-desc text-center card-body py-1">
                  <p class="card-title">Product: ${item.title}.</p>
                  <p class="card-text">Category: ${item.category}.</p>
                  <p class="color">Color: ${item.color}.</p>
                  <p class="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;

      if ((i + 1) % itemsPerSlide === 0 || i === favorites.length - 1) {
        pro.push(`
          <div class="carousel-item ${pro.length === 0 ? 'active' : ''}">
            <div class="row">${slideContent}</div>
          </div>
        `);
        slideContent = '';
      }
    }
  }

  const carouselInner = document.querySelector('.carousel-inner');
  carouselInner.innerHTML = pro.join('');

  // 3ard El div favorites
  let html = favorites.map(favId => {
  const item = products.find(p => p.id === favId);
  if (!item) return '';
  return `
    <div class="col-md-3 col-12 m-auto my-3 divWidth">
      <div class="card border border-info pt-3">
        <img class="product-item-img card-img-top m-auto" src="${item.imageURL}" alt="Card image" style="width:80%; height: 150px;">
        <div class="row m-auto mt-2">
          <div class="p-1 d-flex justify-content-between align-items-center">
            <div class="product-itm-desc card-body py-1">
              <p class="card-title">Product: ${item.title}.</p>
              <p class="card-text">Category: ${item.category}.</p>
              <p class="color">Color: ${item.color}.</p>
              <p class="card-price">Price: <span> <del>${item.price} EGP</del> ${item.salePrice} EGP</span></p>
            </div>
            <div class="product-item-action">
              <i id="fav-${item.id}" class="fas fa-heart fs-2 fa-solid text-danger" onClick="removeFromFavorites(${item.id})"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
    `;
}).join("");
document.querySelector(".a3rd").innerHTML = html;
}
drawFavData();
// favorites heart 👆❤ 

// ----------------------------------------------------

// removeFromFavorites 👇
function removeFromFavorites(id) {
  const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
  var heartIcon = document.getElementById(`fav-${id}`);
  heartIcon.classList.remove("fas");
  heartIcon.classList.add("far");
  const index = favorites.indexOf(id);
  if (index !== -1) {
    favorites.splice(index, 1);
  }
  localStorage.setItem('favorites', JSON.stringify(favorites));
  drawFavData();
}
// removeFromFavorites 👆
