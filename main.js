// main.js

let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

const productListEl = document.querySelector(".product-list");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");
const checkoutBtn = document.getElementById("checkout-btn");
const featuredItemsEl = document.querySelector(".featured-items");

// Render products on homepage
function renderProducts() {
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

// Render featured products section
function renderFeatured() {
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

// Update cart UI
function updateCartUI() {
  cartItemsEl.innerHTML = "";
  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<li>Your cart is empty</li>";
  } else {
    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      const li = document.createElement("li");
      li.textContent = `${product.name} x${item.qty} - $${(product.price * item.qty).toFixed(2)}`;
      cartItemsEl.appendChild(li);
    });
  }
  cartCountEl.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.qty;
  }, 0);
  cartTotalEl.textContent = total.toFixed(2);
}

// Add product to cart and save in session storage
function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  sessionStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

// Handle Buy Now action (placeholder)
function buyNow(productId) {
  const product = products.find(p => p.id === productId);
  alert(`Buy Now clicked for: ${product.name}. Stripe checkout integration coming soon!`);
}

// Checkout button click handler (placeholder)
function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Checkout functionality coming soon!");
}

// Initialize app
function init() {
  renderFeatured();
  renderProducts();
  updateCartUI();

  // Add to cart button handler
  document.body.addEventListener("click", e => {
    if (e.target.classList.contains("add-to-cart-btn")) {
      const id = e.target.getAttribute("data-id");
      addToCart(id);
    } else if (e.target.classList.contains("buy-now-btn")) {
      const id = e.target.getAttribute("data-id");
      buyNow(id);
    }
  });

  checkoutBtn.addEventListener("click", checkout);
}

init();
