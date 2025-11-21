const products = [
  {
    id: 1,
    name: "Camping Tent",
    category: "others",
    price: 599,
    stock: 324,
    image: "img/tent.png",
  },
  {
    id: 2,
    name: "Boom-Box Pro",
    category: "tools",
    price: 321,
    stock: 15,
    image: "img/boombox.png",
  },
  {
    id: 3,
    name: "Generator 3000",
    category: "tools",
    price: 1250,
    stock: 8,
    image: "img/generator.png",
  },
  {
    id: 4,
    name: "Water Bottle",
    category: "drinks",
    price: 5,
    stock: 100,
    image: "img/water.png",
  },
  {
    id: 5,
    name: "Burger Meal",
    category: "food",
    price: 15,
    stock: 50,
    image: "img/burger.png",
  },
  {
    id: 6,
    name: "Repair Kit",
    category: "tools",
    price: 85,
    stock: 20,
    image: "img/repair.png",
  },
  {
    id: 7,
    name: "Energy Drink",
    category: "drinks",
    price: 8,
    stock: 200,
    image: "img/water.png",
  },
  {
    id: 8,
    name: "Flashlight",
    category: "tools",
    price: 25,
    stock: 45,
    image: "img/repair.png",
  },
  {
    id: 9,
    name: "Backpack",
    category: "others",
    price: 120,
    stock: 30,
    image: "img/tent.png",
  },
  {
    id: 10,
    name: "Canned Beans",
    category: "food",
    price: 4,
    stock: 150,
    image: "img/burger.png",
  },
  {
    id: 11,
    name: "Radio",
    category: "tools",
    price: 45,
    stock: 12,
    image: "img/boombox.png",
  },
  {
    id: 12,
    name: "Sleeping Bag",
    category: "others",
    price: 80,
    stock: 25,
    image: "img/tent.png",
  },
];

let cart = [];
let currentCategory = "all";

let productGrid;
let cartItemsContainer;
let totalAmountEl;
let categoryBtns;

document.addEventListener("DOMContentLoaded", () => {
  productGrid = document.getElementById("product-grid");
  cartItemsContainer = document.getElementById("cart-items");
  totalAmountEl = document.getElementById("total-amount");
  categoryBtns = document.querySelectorAll(".category-btn");

  if (!productGrid || !cartItemsContainer || !totalAmountEl) {
    return;
  }

  renderProducts("all");
  setupEventListeners();
});

function setupEventListeners() {
  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      categoryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.category;
      currentCategory = category;
      renderProducts(category);
    });
  });
}

function renderProducts(category) {
  productGrid.innerHTML = "";

  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<div style="padding:20px; color:#888;">No items in this category</div>';
    return;
  }

  filtered.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
            <div class="stock-badge"><i class="fa-solid fa-box"></i> ${product.stock} in stock</div>
            <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/150?text=No+Img'">
            <div class="product-info">
                <span class="product-name">${product.name}</span>
                <span class="product-price">($ ${product.price})</span>
            </div>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
    productGrid.appendChild(card);
  });
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateQuantity(id, change) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    removeFromCart(id);
  } else {
    updateCartUI();
  }
}

function updateCartUI() {
  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
            <div class="cart-item-info">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://via.placeholder.com/40?text=?'">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <span>x${item.quantity}</span>
                </div>
            </div>
            <div class="cart-actions">
                <div class="qty-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)"><i class="fa-solid fa-plus"></i></button>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)"><i class="fa-solid fa-minus"></i></button>
                </div>
                <button class="delete-btn" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
        `;
    cartItemsContainer.appendChild(el);
  });

  totalAmountEl.textContent = `$ ${total.toLocaleString()}`;
}

window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
