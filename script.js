/* MAJIWOO - simple shopping website interactions
   Uses beginner-friendly functions, loops, conditions and click events. */

const products = [
  { id: 1, name: "Euphoria Crop Blouse", price: 125000, image: "image 41.jpg", category: "top" },
  { id: 2, name: "Venus Halter Dress", price: 180000, image: "image 42.jpg", category: "dress" },
  { id: 3, name: "Snap Pure Blouse", price: 139000, image: "image 43.jpg", category: "top" },
  { id: 4, name: "Soft Knit Top", price: 98000, image: "Frame 67.jpg", category: "knit" },
  { id: 5, name: "Pleated Midi Skirt", price: 115000, image: "Frame 68.jpg", category: "bottom" },
  { id: 6, name: "Midi Skirt", price: 155000, image: "Frame 69.jpg", category: "bottom" },
  { id: 7, name: "Spring Casual Top", price: 110000, image: "image 71.jpg", category: "top" },
  { id: 8, name: "Special Knitwear", price: 145000, image: "image 72.jpg", category: "knit" },
  { id: 9, name: "Fresher Top", price: 99000, image: "image 73.jpg", category: "top" },
  { id: 10, name: "Classic Pants", price: 160000, image: "image 74.jpg", category: "bottom" },
  { id: 11, name: "Sweet Dress", price: 175000, image: "image 75.jpg", category: "dress" }
];

const bestSellerProducts = [
  { id: 1, name: "Euphoria Crop Blouse", price: 125000, image: "image 41.jpg" },
  { id: 2, name: "Venus Halter Dress", price: 180000, image: "image 42.jpg" },
  { id: 3, name: "Snap Pure Blouse", price: 139000, image: "image 43.jpg" },
  { id: 4, name: "Soft Knit Top", price: 98000, image: "Frame 67.jpg" },
  { id: 5, name: "Pleated Midi Skirt", price: 115000, image: "Frame 68.jpg" },
  { id: 6, name: "Midi Skirt", price: 155000, image: "Frame 69.jpg" }
];

let cart = [];
let selectedProduct = null;

function formatPrice(price) {
  return "Rp. " + price.toLocaleString("id-ID");
}

/* Mobile menu */
function menuFunction() {
  const menuButton = document.querySelector(".menu-btn");
  const navigation = document.querySelector(".nav");

  menuButton.classList.toggle("open");
  navigation.classList.toggle("open");

  const isOpen = navigation.classList.contains("open");
  menuButton.setAttribute("aria-expanded", isOpen);
}

const menuButton = document.querySelector(".menu-btn");
if (menuButton) {
  menuButton.addEventListener("click", menuFunction);
}

/* Close the mobile menu after choosing a navigation link */
const navLinks = document.querySelectorAll(".nav a");
for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    document.querySelector(".nav").classList.remove("open");
    document.querySelector(".menu-btn").classList.remove("open");
    document.querySelector(".menu-btn").setAttribute("aria-expanded", "false");
  });
}

/* Show products and filter by category */
function displayProducts(category, searchText) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  let shown = 0;
  const search = (searchText || "").toLowerCase();

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const matchesCategory = category === "all" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(search);

    if (matchesCategory && matchesSearch) {
      grid.innerHTML += `
        <article class="product-card" data-product-id="${product.id}" tabindex="0" role="button" aria-label="View ${product.name}">
          <img class="photo" src="${product.image}" alt="${product.name}">
          <p class="p-name">${product.name}</p>
          <p class="p-price">${formatPrice(product.price)}</p>
          <button class="card-add-btn" type="button" data-add-id="${product.id}">ADD TO CART</button>
        </article>`;
      shown++;
    }
  }

  if (shown === 0) {
    grid.innerHTML = '<p class="empty">No products found.</p>';
  }
}

displayProducts("all", "");

/* Category buttons */
const categoryTabs = document.querySelectorAll(".tab");
for (let i = 0; i < categoryTabs.length; i++) {
  categoryTabs[i].addEventListener("click", function () {
    for (let j = 0; j < categoryTabs.length; j++) {
      categoryTabs[j].classList.remove("active");
    }

    this.classList.add("active");
    displayProducts(this.getAttribute("data-cat"), document.getElementById("productSearch").value);
  });
}

/* Product details dialog */
function openProduct(product) {
  selectedProduct = product;
  document.getElementById("detailImage").src = product.image;
  document.getElementById("detailImage").alt = product.name;
  document.getElementById("detailName").innerText = product.name;
  document.getElementById("detailPrice").innerText = formatPrice(product.price);
  document.getElementById("productOverlay").style.display = "flex";
  document.getElementById("productOverlay").setAttribute("aria-hidden", "false");
}

function closePopup() {
  document.getElementById("productOverlay").style.display = "none";
  document.getElementById("productOverlay").setAttribute("aria-hidden", "true");
  selectedProduct = null;
}

/* Click product card to see details; click its Add button to add directly */
document.getElementById("productGrid").addEventListener("click", function (event) {
  const addButton = event.target.closest("[data-add-id]");
  const card = event.target.closest(".product-card");

  if (addButton) {
    const id = Number(addButton.getAttribute("data-add-id"));
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === id) addProduct(products[i]);
    }
  } else if (card) {
    const id = Number(card.getAttribute("data-product-id"));
    for (let i = 0; i < products.length; i++) {
      if (products[i].id === id) openProduct(products[i]);
    }
  }
});

/* Keyboard support for product cards */
document.getElementById("productGrid").addEventListener("keydown", function (event) {
  if (event.key === "Enter" || event.key === " ") {
    const card = event.target.closest(".product-card");
    if (card) {
      event.preventDefault();
      const id = Number(card.getAttribute("data-product-id"));
      for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) openProduct(products[i]);
      }
    }
  }
});

/* Best seller cards */
const bestCards = document.querySelectorAll(".best-card");
for (let i = 0; i < bestCards.length; i++) {
  bestCards[i].style.cursor = "pointer";
  bestCards[i].addEventListener("click", function () {
    openProduct(bestSellerProducts[i]);
  });
}

/* Add item to cart */
function addProduct(product) {
  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].id === product.id) {
      cart[i].quantity++;
      found = true;
    }
  }

  if (found === false) {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  updateCart();
  showToast("Added to your cart");
}

function addToCart() {
  if (selectedProduct !== null) {
    addProduct(selectedProduct);
    closePopup();
  }
}

document.getElementById("addCartBtn").addEventListener("click", addToCart);

/* Cart content and total */
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  let itemCount = 0;
  let total = 0;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Choose a product to get started.</p>';
  }

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    itemCount += item.quantity;
    total += item.price * item.quantity;

    cartItems.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <span>${formatPrice(item.price)}</span>
          <div class="quantity-controls">
            <button type="button" data-quantity-minus="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity-plus="${item.id}" aria-label="Increase quantity">+</button>
            <button type="button" class="remove-item" data-remove-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>`;
  }

  cartCount.innerText = itemCount;
  document.getElementById("totalPrice").innerText = "Total: " + formatPrice(total);
}

document.getElementById("cartItems").addEventListener("click", function (event) {
  const plusId = event.target.getAttribute("data-quantity-plus");
  const minusId = event.target.getAttribute("data-quantity-minus");
  const removeId = event.target.getAttribute("data-remove-id");

  if (plusId) {
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id === Number(plusId)) cart[i].quantity++;
    }
  } else if (minusId) {
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id === Number(minusId)) {
        cart[i].quantity--;
        if (cart[i].quantity <= 0) cart.splice(i, 1);
      }
    }
  } else if (removeId) {
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id === Number(removeId)) cart.splice(i, 1);
    }
  }

  updateCart();
});

/* Open and close cart */
document.getElementById("cartBtn").addEventListener("click", function () {
  document.getElementById("cartOverlay").style.display = "flex";
  document.getElementById("cartOverlay").setAttribute("aria-hidden", "false");
  updateCart();
});

function closeCart() {
  document.getElementById("cartOverlay").style.display = "none";
  document.getElementById("cartOverlay").setAttribute("aria-hidden", "true");
}

document.getElementById("continueShopping").addEventListener("click", closeCart);

/* Close dialogs from close button or outside area */
const closeButtons = document.querySelectorAll("[data-close]");
for (let i = 0; i < closeButtons.length; i++) {
  closeButtons[i].addEventListener("click", function () {
    if (this.getAttribute("data-close") === "product") closePopup();
    else closeCart();
  });
}

document.querySelectorAll(".shop-overlay").forEach(function (overlay) {
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      overlay.style.display = "none";
      overlay.setAttribute("aria-hidden", "true");
    }
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closePopup();
    closeCart();
  }
});

/* Slider arrows: best sellers and reviews */
function sliderFunction(button, direction) {
  const slider = button.parentElement;
  const track = slider.querySelector(".best-track, .track");

  if (track) {
    track.scrollBy({ left: direction * 280, behavior: "smooth" });
  }
}

const nextButtons = document.querySelectorAll(".slider-btn.next");
const prevButtons = document.querySelectorAll(".slider-btn.prev");

for (let i = 0; i < nextButtons.length; i++) {
  nextButtons[i].addEventListener("click", function () {
    sliderFunction(this, 1);
  });
}
for (let i = 0; i < prevButtons.length; i++) {
  prevButtons[i].addEventListener("click", function () {
    sliderFunction(this, -1);
  });
}

/* Search products */
document.getElementById("productSearch").addEventListener("input", function () {
  let activeCategory = "all";

  for (let i = 0; i < categoryTabs.length; i++) {
    if (categoryTabs[i].classList.contains("active")) {
      activeCategory = categoryTabs[i].getAttribute("data-cat");
    }
  }

  displayProducts(activeCategory, this.value);
});

/* MORE and SEE MORE take the visitor to the full product list */
const showAllLinks = document.querySelectorAll("[data-show-all], #seeMore");
for (let i = 0; i < showAllLinks.length; i++) {
  showAllLinks[i].addEventListener("click", function () {
    for (let j = 0; j < categoryTabs.length; j++) {
      categoryTabs[j].classList.remove("active");
    }
    if (categoryTabs.length > 0) categoryTabs[0].classList.add("active");
    displayProducts("all", "");
  });
}

/* Signup form demo validation */
const signupForm = document.getElementById("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for signing up!");
    signupForm.reset();
  });
}

/* Small confirmation message */
let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, 1800);
}

/* Initial cart display */
updateCart();
