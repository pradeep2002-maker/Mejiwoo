/* MAJIWOO - one script for every page (Home, Product, Categories, Sale).
   Each part checks that its elements exist, so the same file works on all pages. */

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
let toastTimer = null;

/* ---------- Small helpers ---------- */

function byId(id) {
  return document.getElementById(id);
}

function on(id, eventName, handler) {
  const element = byId(id);
  if (element) element.addEventListener(eventName, handler);
}

function formatPrice(price) {
  return "Rp. " + price.toLocaleString("id-ID");
}

function findProduct(id) {
  return products.find(function (product) {
    return product.id === id;
  });
}

/* ---------- Toast (small message at the bottom) ---------- */

function showToast(message, duration, isBig) {
  const toast = byId("toast");
  if (!toast) return;
  toast.innerText = message;
  toast.classList.toggle("confirm", Boolean(isBig));
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    toast.classList.remove("show");
  }, duration || 1800);
}

/* ---------- Overlays: product details and cart ---------- */

function showOverlay(id) {
  const overlay = byId(id);
  overlay.style.display = "flex";
  overlay.setAttribute("aria-hidden", "false");
}

function hideOverlay(id) {
  const overlay = byId(id);
  overlay.style.display = "none";
  overlay.setAttribute("aria-hidden", "true");
}

function openProduct(product) {
  selectedProduct = product;
  byId("detailImage").src = product.image;
  byId("detailImage").alt = product.name;
  byId("detailName").innerText = product.name;
  byId("detailPrice").innerText = formatPrice(product.price);
  showOverlay("productOverlay");
}

function closeProduct() {
  hideOverlay("productOverlay");
  selectedProduct = null;
}

function openCart() {
  updateCart();
  showOverlay("cartOverlay");
}

function closeCart() {
  hideOverlay("cartOverlay");
}

/* ---------- Mobile menu ---------- */

const menuButton = document.querySelector(".menu-btn");
const mainNav = document.querySelector(".nav");

function closeMenu() {
  if (!menuButton || !mainNav) return;
  menuButton.classList.remove("open");
  mainNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    menuButton.classList.toggle("open");
    mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(mainNav.classList.contains("open")));
  });
}

/* ---------- Product grid (Product and Categories and Sale pages) ---------- */

const productGrid = byId("productGrid");
const productSearch = byId("productSearch");
const categoryTabs = document.querySelectorAll(".tab");

function getActiveCategory() {
  const activeTab = document.querySelector(".tab.active");
  return activeTab ? activeTab.getAttribute("data-cat") : "all";
}

function displayProducts() {
  if (!productGrid) return;

  const category = getActiveCategory();
  const search = productSearch ? productSearch.value.trim().toLowerCase() : "";
  let html = "";
  let shown = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const matchesCategory = category === "all" || product.category === category;
    const matchesSearch = product.name.toLowerCase().includes(search);

    if (matchesCategory && matchesSearch) {
      html += `
        <article class="product-card" data-product-id="${product.id}" tabindex="0" role="button" aria-label="View ${product.name}">
          <img class="photo" src="${product.image}" alt="${product.name}">
          <p class="p-name">${product.name}</p>
          <p class="p-price">${formatPrice(product.price)}</p>
          <button class="card-add-btn" type="button" data-add-id="${product.id}">ADD TO CART</button>
        </article>`;
      shown++;
    }
  }

  productGrid.innerHTML = shown > 0 ? html : '<p class="empty">No products found.</p>';
}

if (productGrid) {
  productGrid.addEventListener("click", function (event) {
    const addButton = event.target.closest("[data-add-id]");
    const card = event.target.closest(".product-card");

    if (addButton) {
      const product = findProduct(Number(addButton.dataset.addId));
      if (product) addProduct(product);
    } else if (card) {
      const product = findProduct(Number(card.dataset.productId));
      if (product) openProduct(product);
    }
  });

  productGrid.addEventListener("keydown", function (event) {
    if (event.target.closest("[data-add-id]")) return;
    const card = event.target.closest(".product-card");
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      const product = findProduct(Number(card.dataset.productId));
      if (product) openProduct(product);
    }
  });
}

categoryTabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    categoryTabs.forEach(function (other) {
      other.classList.remove("active");
    });
    tab.classList.add("active");
    displayProducts();
  });
});

/* ---------- Search ---------- */

if (productSearch) {
  if (productGrid) {
    // Search words passed from another page, e.g. product.html?q=dress
    const fromLink = new URLSearchParams(window.location.search).get("q");
    if (fromLink) productSearch.value = fromLink;
    productSearch.addEventListener("input", displayProducts);
  } else {
    // On pages without a product grid (Home), Enter opens the Product page with the search words
    productSearch.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        window.location.href = "product.html?q=" + encodeURIComponent(productSearch.value.trim());
      }
    });
  }
}

/* ---------- Best seller cards (Home page) ---------- */

document.querySelectorAll(".best-card").forEach(function (card, index) {
  card.style.cursor = "pointer";
  card.addEventListener("click", function () {
    openProduct(bestSellerProducts[index]);
  });
});

/* ---------- Cart ---------- */

function addProduct(product) {
  const existing = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  updateCart();
  showToast("Added to your cart", 1800, false);
}

function changeQuantity(id, change) {
  const item = cart.find(function (entry) {
    return entry.id === id;
  });
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(function (entry) {
      return entry.id !== id;
    });
  }
}

function removeItem(id) {
  cart = cart.filter(function (entry) {
    return entry.id !== id;
  });
}

function updateCart() {
  const cartItems = byId("cartItems");
  if (!cartItems) return;

  let itemCount = 0;
  let total = 0;
  let html = "";

  if (cart.length === 0) {
    html = '<p class="empty-cart">Your cart is empty. Choose a product to get started.</p>';
  }

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    itemCount += item.quantity;
    total += item.price * item.quantity;

    html += `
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

  cartItems.innerHTML = html;
  byId("cartCount").innerText = itemCount;
  byId("totalPrice").innerText = "Total: " + formatPrice(total);
}

if (byId("cartItems")) {
  byId("cartItems").addEventListener("click", function (event) {
    const plus = event.target.closest("[data-quantity-plus]");
    const minus = event.target.closest("[data-quantity-minus]");
    const remove = event.target.closest("[data-remove-id]");

    if (plus) {
      changeQuantity(Number(plus.dataset.quantityPlus), 1);
    } else if (minus) {
      changeQuantity(Number(minus.dataset.quantityMinus), -1);
    } else if (remove) {
      removeItem(Number(remove.dataset.removeId));
    } else {
      return;
    }
    updateCart();
  });
}

// "Continue shopping" is the checkout step here: confirm the order and empty the cart
function confirmOrder() {
  if (cart.length > 0) {
    cart = [];
    updateCart();
    showToast("ORDER CONFIRMED! Thank you for shopping.", 2600, true);
  }
  closeCart();
}

on("cartBtn", "click", openCart);
on("addCartBtn", "click", function () {
  if (selectedProduct !== null) {
    addProduct(selectedProduct);
    closeProduct();
  }
});
on("continueShopping", "click", confirmOrder);

/* ---------- Closing dialogs ---------- */

document.querySelectorAll("[data-close]").forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.getAttribute("data-close") === "product") {
      closeProduct();
    } else {
      closeCart();
    }
  });
});

document.querySelectorAll(".shop-overlay").forEach(function (overlay) {
  overlay.addEventListener("click", function (event) {
    if (event.target !== overlay) return;
    if (overlay.id === "productOverlay") {
      closeProduct();
    } else {
      closeCart();
    }
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeProduct();
    closeCart();
  }
});

/* ---------- Slider arrows: best sellers and reviews (Home page) ---------- */

function slide(button, direction) {
  const track = button.parentElement.querySelector(".best-track, .track");
  if (track) {
    track.scrollBy({ left: direction * 280, behavior: "smooth" });
  }
}

document.querySelectorAll(".slider-btn.next").forEach(function (button) {
  button.addEventListener("click", function () {
    slide(button, 1);
  });
});

document.querySelectorAll(".slider-btn.prev").forEach(function (button) {
  button.addEventListener("click", function () {
    slide(button, -1);
  });
});

/* ---------- Signup form demo (Home page) ---------- */

const signupForm = byId("signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for signing up!");
    signupForm.reset();
  });
}

/* ---------- Start ---------- */

displayProducts();
updateCart();
