// app.js

const page = document.body.getAttribute('data-page') || window.location.pathname.split("/").pop().split(".")[0];

let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

// Common helper to save cart
function saveCart() {
  sessionStorage.setItem("cart", JSON.stringify(cart));
}

// -------- HOME PAGE --------
function renderFeatured() {
  if (!document.querySelector(".featured-items")) return;

  const featuredItemsEl = document.querySelector(".featured-items");
  featuredItemsEl.innerHTML = "";
  const featuredProducts = products.filter(p => p.featured);

  featuredProducts.forEach(product => {
    const div = document.createElement("div");
    div.className = "featured-item";
    div.setAttribute("data-id", product.id);

    div.innerHTML = `
      <img src="${product.images[0]}" alt="${product.name}" />
      <div class="featured-item-name">${product.name}</div>
      <div class="featured-item-price">$${product.price.toFixed(2)}</div>
      <button class="buy-now-btn" data-id="${product.id}">Buy Now</button>
    `;

    featuredItemsEl.appendChild(div);
  });
}

// -------- PRODUCTS PAGE --------
function renderProducts() {
  if (!document.querySelector(".product-list")) return;

  const productListEl = document.querySelector(".product-list");
  productListEl.innerHTML = "";

  products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.setAttribute("data-id", product.id);

    card.innerHTML = `
      <img src="${product.images[0]}" alt="${product.name}" class="product-image" />
      <div class="product-name">${product.name}</div>
      <div class="product-price">$${product.price.toFixed(2)}</div>
      <div class="product-actions">
        <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        <button class="buy-now-btn" data-id="${product.id}">Buy Now</button>
      </div>
    `;

    productListEl.appendChild(card);
  });
}

// -------- CART PAGE --------
function renderCart() {
  if (!document.querySelector(".cart-items")) return;

  const cartItemsEl = document.querySelector(".cart-items");
  const cartTotalAmountEl = document.querySelector(".cart-total-amount");

  cartItemsEl.innerHTML = "";
  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<li>Your cart is empty</li>";
  } else {
    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      const li = document.createElement("li");
      li.className = "cart-item";
      li.innerHTML = `
        ${product.name} x${item.qty} - $${(product.price * item.qty).toFixed(2)}
        <button class="remove-btn" data-id="${item.id}" aria-label="Remove item">&times;</button>
      `;
      cartItemsEl.appendChild(li);
    });
  }
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.qty;
  }, 0);
  cartTotalAmountEl.textContent = total.toFixed(2);

  // Add event listeners for remove buttons
  const removeButtons = document.querySelectorAll(".remove-btn");
  removeButtons.forEach(btn =>
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      removeFromCart(id);
    })
  );
}

// -------- CART MANAGEMENT --------
function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  showToast("Added to cart!");
}

function buyNow(productId) {
  const product = products.find(p => p.id === productId);
  showToast(`Buy Now clicked for: ${product.name}. Stripe checkout coming soon!`);
}


// -------- CONTACT PAGE --------
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", () => {
    alert("Thank you for your message! We'll get back to you soon.");
    form.reset();
  });
}

// -------- EVENT DELEGATION --------
document.body.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart-btn")) {
    const id = e.target.getAttribute("data-id");
    addToCart(id);
  } else if (e.target.classList.contains("buy-now-btn")) {
    const id = e.target.getAttribute("data-id");
    buyNow(id);
  }
});

document.addEventListener("DOMContentLoaded", () => {
  if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/" ) {
    renderFeatured();
  } else if (window.location.pathname.endsWith("products.html")) {
    renderProducts();
  } else if (window.location.pathname.endsWith("cart.html")) {
    renderCart();
    const checkoutBtn = document.querySelector(".checkout-btn");
    if (checkoutBtn) checkoutBtn.addEventListener("click", checkout);
  } else if (window.location.pathname.endsWith("contact.html")) {
    setupContactForm();
  }
});

// Toast notifications system
function showToast(message, duration = 3000) {
  let toast = document.createElement("div");
  toast.className = "toast-notification";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100); // allow CSS transition

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => document.body.removeChild(toast), 300);
  }, duration);
}

// Add remove from cart function
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
  showToast("Item removed from cart");
}