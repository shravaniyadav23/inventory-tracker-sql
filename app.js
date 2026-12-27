import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQLxJnETUqfdD8m_PmHe7-yf4caFVycjE",
  authDomain: "my-online-shop-4d3d0.firebaseapp.com",
  projectId: "my-online-shop-4d3d0",
  storageBucket: "my-online-shop-4d3d0.firebasestorage.app",
  messagingSenderId: "312251782469",
  appId: "1:312251782469:web:ec0fd0e6852c586a899a2c",
  measurementId: "G-4TYT6MN6R5"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Comprehensive Indian E-Commerce Product Catalog (28 Products across 8 Categories in INR ₹)
const products = [
  // Mobiles & Tablets
  {
    id: 1,
    name: "Samsung Galaxy S24 Ultra 5G (256GB)",
    category: "Mobiles",
    price: 119999,
    oldPrice: 134999,
    discount: "11% OFF",
    rating: "4.8",
    reviews: "4,520",
    description: "6.8-inch QHD+ AMOLED 120Hz, 200MP Pro Camera, Snapdragon 8 Gen 3, S-Pen.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80"
  },
  {
    id: 2,
    name: "Apple iPhone 15 Pro Max (256GB)",
    category: "Mobiles",
    price: 148900,
    oldPrice: 159900,
    discount: "7% OFF",
    rating: "4.9",
    reviews: "6,810",
    description: "Natural Titanium design, A17 Pro chip, 48MP triple camera with 5x Optical Zoom.",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&q=80"
  },
  {
    id: 3,
    name: "OnePlus 12R 5G (16GB RAM, 256GB)",
    category: "Mobiles",
    price: 42999,
    oldPrice: 45999,
    discount: "7% OFF",
    rating: "4.6",
    reviews: "3,240",
    description: "120Hz ProXDR Display, 5500mAh battery with 100W SUPERVOOC fast charger.",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80"
  },
  {
    id: 4,
    name: "iPad Air 11-inch M2 Wi-Fi Tablet",
    category: "Mobiles",
    price: 59900,
    oldPrice: 64900,
    discount: "8% OFF",
    rating: "4.8",
    reviews: "1,190",
    description: "Liquid Retina display, Apple M2 chip, 12MP landscape front camera.",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&q=80"
  },

  // Electronics & Laptops
  {
    id: 5,
    name: "MacBook Air M3 15-inch Laptop",
    category: "Electronics",
    price: 124900,
    oldPrice: 134900,
    discount: "7% OFF",
    rating: "4.9",
    reviews: "2,150",
    description: "16GB Unified Memory, 512GB SSD, up to 18 hours battery life, Liquid Retina.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80"
  },
  {
    id: 6,
    name: "ASUS ROG Gaming Laptop (RTX 4060)",
    category: "Electronics",
    price: 94990,
    oldPrice: 115990,
    discount: "18% OFF",
    rating: "4.7",
    reviews: "1,840",
    description: "Core i7 13th Gen, 16GB DDR5, 1TB SSD, 165Hz FHD+ anti-glare display.",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&q=80"
  },
  {
    id: 7,
    name: "Sony WH-1000XM5 ANC Headphones",
    category: "Electronics",
    price: 26990,
    oldPrice: 34990,
    discount: "23% OFF",
    rating: "4.8",
    reviews: "5,420",
    description: "Industry-leading noise cancellation, 30-hour battery, crystal clear hands-free calling.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80"
  },
  {
    id: 8,
    name: "boAt Stone 1200 Bluetooth Speaker",
    category: "Electronics",
    price: 3499,
    oldPrice: 6990,
    discount: "50% OFF",
    rating: "4.4",
    reviews: "12,900",
    description: "14W RMS stereo sound, RGB LEDs, IPX7 water resistance, 9 hours playback.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80"
  },
  {
    id: 9,
    name: "Canon EOS R50 Mirrorless Camera",
    category: "Electronics",
    price: 62999,
    oldPrice: 75995,
    discount: "17% OFF",
    rating: "4.7",
    reviews: "890",
    description: "24.2MP APS-C sensor, 4K 30p video recording, RF-S 18-45mm lens kit.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500&q=80"
  },

  // Fashion & Footwear
  {
    id: 10,
    name: "Nike Air Max Running Shoes",
    category: "Fashion",
    price: 5499,
    oldPrice: 8995,
    discount: "39% OFF",
    rating: "4.6",
    reviews: "4,310",
    description: "Breathable mesh upper, cushioned air sole for daily running and gym workouts.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80"
  },
  {
    id: 11,
    name: "Levi's Men's Classic Denim Jacket",
    category: "Fashion",
    price: 3299,
    oldPrice: 5499,
    discount: "40% OFF",
    rating: "4.5",
    reviews: "2,180",
    description: "100% pure cotton rugged indigo denim jacket with button closure.",
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500&q=80"
  },
  {
    id: 12,
    name: "Allen Solly Men's Cotton Casual Shirt",
    category: "Fashion",
    price: 1299,
    oldPrice: 2299,
    discount: "43% OFF",
    rating: "4.4",
    reviews: "7,650",
    description: "Slim fit checked casual shirt crafted from soft breathable cotton fabric.",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&q=80"
  },
  {
    id: 13,
    name: "Women's Ethnic Silk Blend Kurta Set",
    category: "Fashion",
    price: 1799,
    oldPrice: 3999,
    discount: "55% OFF",
    rating: "4.6",
    reviews: "5,120",
    description: "Embroidered festive kurta with matching palazzo pants and dupatta.",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&q=80"
  },

  // Watches & Accessories
  {
    id: 14,
    name: "Noise ColorFit Pro 5 Smart Watch",
    category: "Accessories",
    price: 3999,
    oldPrice: 7999,
    discount: "50% OFF",
    rating: "4.4",
    reviews: "18,400",
    description: "1.85-inch AMOLED display, Bluetooth calling, SpO2 & heart rate tracking.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
  },
  {
    id: 15,
    name: "Fossil Chronograph Leather Watch",
    category: "Accessories",
    price: 8995,
    oldPrice: 12495,
    discount: "28% OFF",
    rating: "4.7",
    reviews: "3,410",
    description: "Stainless steel dial, genuine brown leather strap, water resistant up to 50m.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80"
  },
  {
    id: 16,
    name: "Ray-Ban Polarized Aviator Sunglasses",
    category: "Accessories",
    price: 6490,
    oldPrice: 8590,
    discount: "24% OFF",
    rating: "4.7",
    reviews: "2,890",
    description: "100% UV protection polarized green classic G-15 lenses with gold frame.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80"
  },
  {
    id: 17,
    name: "Urban Tribe 32L Laptop Backpack",
    category: "Accessories",
    price: 1599,
    oldPrice: 3299,
    discount: "52% OFF",
    rating: "4.5",
    reviews: "9,340",
    description: "Water-resistant office & college backpack with padded 15.6-inch laptop compartment.",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80"
  },

  // Home & Kitchen
  {
    id: 18,
    name: "Philips Digital Air Fryer (4.1 Litre)",
    category: "Home",
    price: 7499,
    oldPrice: 10995,
    discount: "32% OFF",
    rating: "4.6",
    reviews: "11,200",
    description: "Rapid Air Technology for healthy frying with up to 90% less fat, touch panel.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500&q=80"
  },
  {
    id: 19,
    name: "Milton Thermosteel Vacuum Flask (1L)",
    category: "Home",
    price: 949,
    oldPrice: 1299,
    discount: "27% OFF",
    rating: "4.6",
    reviews: "24,500",
    description: "24 hours hot & cold insulated stainless steel water bottle, rust-proof.",
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&q=80"
  },
  {
    id: 20,
    name: "Ergonomic Mesh Office Study Chair",
    category: "Home",
    price: 6499,
    oldPrice: 11999,
    discount: "46% OFF",
    rating: "4.5",
    reviews: "4,780",
    description: "Adjustable lumbar support, breathable mesh back, heavy-duty metal base.",
    image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&q=80"
  },
  {
    id: 21,
    name: "Mechanical RGB Gaming Keyboard",
    category: "Home",
    price: 3899,
    oldPrice: 5999,
    discount: "35% OFF",
    rating: "4.7",
    reviews: "3,120",
    description: "Tactile blue switches, 18 RGB lighting modes, detachable Type-C cable.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80"
  },

  // TV & Appliances
  {
    id: 22,
    name: "Sony Bravia 55-inch 4K Ultra HD Smart TV",
    category: "Appliances",
    price: 57990,
    oldPrice: 99900,
    discount: "42% OFF",
    rating: "4.8",
    reviews: "6,340",
    description: "4K Processor X1, Dolby Audio, Google TV, Live Color display.",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500&q=80"
  },
  {
    id: 23,
    name: "LG 7 Kg 5-Star Front Load Washing Machine",
    category: "Appliances",
    price: 28990,
    oldPrice: 38990,
    discount: "26% OFF",
    rating: "4.6",
    reviews: "5,890",
    description: "Inverter Direct Drive technology, Steam wash, Hygiene care, in-built heater.",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500&q=80"
  },
  {
    id: 24,
    name: "Dyson V8 Absolute Cord-Free Vacuum Cleaner",
    category: "Appliances",
    price: 29900,
    oldPrice: 43900,
    discount: "32% OFF",
    rating: "4.7",
    reviews: "2,450",
    description: "Powerful suction for home & car cleaning, up to 40 mins run time.",
    image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&q=80"
  },

  // Beauty & Grooming
  {
    id: 25,
    name: "Philips All-in-One Beard & Hair Trimmer",
    category: "Beauty",
    price: 1699,
    oldPrice: 2495,
    discount: "32% OFF",
    rating: "4.5",
    reviews: "19,800",
    description: "Self-sharpening stainless steel blades, 60 mins cordless use, 9 attachments.",
    image: "https://images.unsplash.com/photo-1621607512214-68297480165e?w=500&q=80"
  },
  {
    id: 26,
    name: "Minimalist Vitamin C 10% Face Serum (30ml)",
    category: "Beauty",
    price: 649,
    oldPrice: 699,
    discount: "7% OFF",
    rating: "4.5",
    reviews: "14,300",
    description: "Glowing skin serum with Ethyl Ascorbic Acid for daily morning skincare.",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80"
  },

  // Sports & Fitness
  {
    id: 27,
    name: "Boldfit Rubber Hex Dumbbells Pair (10 Kg x 2)",
    category: "Sports",
    price: 2199,
    oldPrice: 3999,
    discount: "45% OFF",
    rating: "4.6",
    reviews: "8,750",
    description: "Anti-slip chrome handle dumbbells for home gym strength training.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=500&q=80"
  },
  {
    id: 28,
    name: "Strauss Anti-Skid Yoga Mat (6mm)",
    category: "Sports",
    price: 699,
    oldPrice: 1499,
    discount: "53% OFF",
    rating: "4.4",
    reviews: "11,400",
    description: "Sweat-resistant EVA foam exercise & meditation mat with carrying strap.",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&q=80"
  }
];

let cart = JSON.parse(localStorage.getItem("novacart_in_items")) || [];
let currentCategory = "All";
let currentSort = "default";
let searchQuery = "";
let isSignupMode = false;

// Format INR Currency nicely (e.g., ₹1,19,999)
function formatINR(amount) {
  return amount.toLocaleString("en-IN");
}

// DOM Elements
const productsGrid = document.getElementById("products-grid");
const productCount = document.getElementById("product-count");
const currentCategoryTitle = document.getElementById("current-category-title");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items-container");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");
const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");
const toast = document.getElementById("toast");

// Render Products
function renderProducts() {
  let filtered = products.filter(p => {
    const matchesCat = currentCategory === "All" || p.category === currentCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (currentSort === "low-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (currentSort === "high-low") {
    filtered.sort((a, b) => b.price - a.price);
  }

  currentCategoryTitle.innerText = currentCategory === "All" ? "All Products" : currentCategory;
  productCount.innerText = filtered.length;

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 2rem;">No products found matching your search.</p>`;
    return;
  }

  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-img-wrapper">
        <span class="category-pill">${product.category}</span>
        <span class="discount-pill">${product.discount}</span>
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div>
          <span class="rating-badge">${product.rating} <i class="fa-solid fa-star" style="font-size:0.65rem;"></i></span>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.description}</p>
        <div class="free-del-tag"><i class="fa-solid fa-truck"></i> FREE Delivery by Tomorrow</div>
        <div class="product-bottom">
          <div class="price-box">
            <span class="product-price">&#8377;${formatINR(product.price)}</span>
            <span class="old-price">&#8377;${formatINR(product.oldPrice)}</span>
          </div>
          <button class="btn-add-cart" data-id="${product.id}">
            <i class="fa-solid fa-cart-plus"></i> Add
          </button>
        </div>
      </div>
    </div>
  `).join("");

  document.querySelectorAll(".btn-add-cart").forEach(btn => {
    btn.addEventListener("click", () => {
      addToCart(Number(btn.getAttribute("data-id")));
    });
  });
}

// Cart Management
function saveCart() {
  localStorage.setItem("novacart_in_items", JSON.stringify(cart));
}

function showToast(message) {
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`Added "${product.name}" to cart`);
}

function updateQuantity(id, change) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.innerText = totalQty;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart-msg">Your cart is currently empty.</p>`;
    cartSubtotal.innerText = "0";
    cartTotal.innerText = "0";
    return;
  }

  let subtotal = 0;
  cartItemsContainer.innerHTML = cart.map(item => {
    subtotal += item.price * item.quantity;
    return `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-item-details">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">&#8377;${formatINR(item.price)} each</div>
          <div class="qty-controls">
            <button class="qty-btn dec-btn" data-id="${item.id}">-</button>
            <span>${item.quantity}</span>
            <button class="qty-btn inc-btn" data-id="${item.id}">+</button>
          </div>
        </div>
        <button class="remove-item-btn" data-id="${item.id}" title="Remove">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  }).join("");

  cartSubtotal.innerText = formatINR(subtotal);
  cartTotal.innerText = formatINR(subtotal);

  document.querySelectorAll(".dec-btn").forEach(b => b.addEventListener("click", () => updateQuantity(Number(b.dataset.id), -1)));
  document.querySelectorAll(".inc-btn").forEach(b => b.addEventListener("click", () => updateQuantity(Number(b.dataset.id), 1)));
  document.querySelectorAll(".remove-item-btn").forEach(b => b.addEventListener("click", () => removeFromCart(Number(b.dataset.id))));
}

// Cart Drawer Controls
function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
}

document.getElementById("cart-toggle-btn").addEventListener("click", openCart);
document.getElementById("close-cart-btn").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Filters, Search & Sort
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

document.getElementById("search-input").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

document.getElementById("sort-select").addEventListener("change", (e) => {
  currentSort = e.target.value;
  renderProducts();
});

// Authentication Modal Logic (Google + Email/Password)
const authModal = document.getElementById("auth-modal");
const openAuthModalBtn = document.getElementById("open-auth-modal-btn");
const closeAuthModal = document.getElementById("close-auth-modal");
const signOutBtn = document.getElementById("sign-out-btn");
const userDisplay = document.getElementById("user-display");
const userAvatar = document.getElementById("user-avatar");

const tabLogin = document.getElementById("tab-login");
const tabSignup = document.getElementById("tab-signup");
const nameFieldGroup = document.getElementById("name-field-group");
const emailSubmitBtn = document.getElementById("email-submit-btn");
const authErrorMsg = document.getElementById("auth-error-msg");

openAuthModalBtn.addEventListener("click", () => {
  authErrorMsg.innerText = "";
  authModal.classList.add("open");
});

closeAuthModal.addEventListener("click", () => {
  authModal.classList.remove("open");
});

tabLogin.addEventListener("click", () => {
  isSignupMode = false;
  tabLogin.classList.add("active");
  tabSignup.classList.remove("active");
  nameFieldGroup.style.display = "none";
  emailSubmitBtn.innerText = "Login";
  authErrorMsg.innerText = "";
});

tabSignup.addEventListener("click", () => {
  isSignupMode = true;
  tabSignup.classList.add("active");
  tabLogin.classList.remove("active");
  nameFieldGroup.style.display = "block";
  emailSubmitBtn.innerText = "Create Account";
  authErrorMsg.innerText = "";
});

// Google Login
document.getElementById("google-login-btn").addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
    authModal.classList.remove("open");
    showToast("Signed in with Google!");
  } catch (err) {
    authErrorMsg.innerText = err.message;
  }
});

// Email & Password Login / Register
document.getElementById("email-auth-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  authErrorMsg.innerText = "";
  const email = document.getElementById("auth-email").value.trim();
  const password = document.getElementById("auth-password").value;
  const fullName = document.getElementById("auth-name").value.trim();

  try {
    if (isSignupMode) {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      if (fullName) {
        await updateProfile(userCred.user, { displayName: fullName });
      }
      userDisplay.innerText = fullName || email.split("@")[0];
      showToast("Account created & signed in!");
    } else {
      await signInWithEmailAndPassword(auth, email, password);
      showToast("Logged in successfully!");
    }
    authModal.classList.remove("open");
    e.target.reset();
  } catch (err) {
    authErrorMsg.innerText = err.message.replace("Firebase:", "").trim();
  }
});

onAuthStateChanged(auth, (user) => {
  if (user) {
    const name = user.displayName || user.email.split("@")[0];
    openAuthModalBtn.style.display = "none";
    signOutBtn.style.display = "inline-block";
    userDisplay.innerText = name;
    userAvatar.src = user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=ff9900&color=131921`;
  } else {
    openAuthModalBtn.style.display = "inline-block";
    signOutBtn.style.display = "none";
    userDisplay.innerText = "Guest";
    userAvatar.src = "https://ui-avatars.com/api/?name=Guest&background=334155&color=fff";
  }
});

signOutBtn.addEventListener("click", async () => {
  await signOut(auth);
  showToast("Signed out successfully");
});

// Checkout & Payment Options Modal
const checkoutModal = document.getElementById("checkout-modal");
const checkoutModalBody = document.getElementById("checkout-modal-body");

document.getElementById("close-checkout-modal").addEventListener("click", () => {
  checkoutModal.classList.remove("open");
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }

  if (!auth.currentUser) {
    closeCart();
    authErrorMsg.innerText = "Please login or continue with Google to place your order.";
    authModal.classList.add("open");
    return;
  }

  closeCart();
  const orderTotalFormatted = cartTotal.innerText;

  checkoutModalBody.innerHTML = `
    <h3 style="margin-bottom: 0.3rem;"><i class="fa-solid fa-truck-fast" style="color:#2874f0;"></i> Delivery & Payment</h3>
    <p style="font-size: 0.9rem; color: #475569; margin-bottom: 1rem;">Total Amount Payable: <strong>&#8377;${orderTotalFormatted}</strong></p>

    <form id="place-order-form">
      <div class="form-group">
        <label>Full Delivery Address & Pincode</label>
        <textarea id="delivery-address" rows="2" placeholder="House/Flat No., Area, City, State - Pincode" required></textarea>
      </div>

      <div style="text-align: left; font-size: 0.85rem; font-weight: 700; margin-top: 0.5rem;">Choose Delivery & Payment Option:</div>
      <div class="payment-options-list">
        <label class="payment-option-card">
          <input type="radio" name="paymentMethod" value="Cash on Delivery (COD)" checked>
          <div class="payment-label-info">
            <strong><i class="fa-solid fa-money-bill-wave" style="color:#16a34a;"></i> Cash on Delivery (COD)</strong>
            <span>Pay in cash or UPI at your doorstep upon delivery</span>
          </div>
        </label>

        <label class="payment-option-card">
          <input type="radio" name="paymentMethod" value="Google Pay / PhonePe / Paytm UPI">
          <div class="payment-label-info">
            <strong><i class="fa-brands fa-google-pay" style="color:#2874f0; font-size:1.2rem;"></i> Google Pay / PhonePe / UPI</strong>
            <span>Instant & secure UPI payment</span>
          </div>
        </label>

        <label class="payment-option-card">
          <input type="radio" name="paymentMethod" value="Express 1-Day Delivery (Card / Net Banking)">
          <div class="payment-label-info">
            <strong><i class="fa-solid fa-bolt" style="color:#ff9900;"></i> Fast / Express Delivery (Card / Net Banking)</strong>
            <span>Priority next-day delivery via Credit/Debit Card or Net Banking</span>
          </div>
        </label>
      </div>

      <button type="submit" class="btn-checkout">Place Order (&#8377;${orderTotalFormatted})</button>
    </form>
  `;

  checkoutModal.classList.add("open");

  document.getElementById("place-order-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const address = document.getElementById("delivery-address").value.trim();
    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked').value;
    const orderId = "ORD-IN-" + Math.floor(100000 + Math.random() * 900000);
    const customerName = auth.currentUser.displayName || auth.currentUser.email;

    cart = [];
    saveCart();
    updateCartUI();

    checkoutModalBody.innerHTML = `
      <div style="text-align: center; padding: 0.5rem 0;">
        <i class="fa-solid fa-circle-check" style="font-size: 3.2rem; color: #16a34a; margin-bottom: 0.8rem;"></i>
        <h3>Order Placed Successfully!</h3>
        <p style="margin: 0.5rem 0; color: #475569;">Thank you for shopping, <strong>${customerName}</strong>!</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.9rem; margin: 1rem 0; text-align: left; font-size: 0.88rem;">
          <p><strong>Order ID:</strong> ${orderId}</p>
          <p><strong>Payment Method:</strong> ${selectedPayment}</p>
          <p><strong>Total Amount:</strong> &#8377;${orderTotalFormatted}</p>
          <p><strong>Delivery Address:</strong> ${address}</p>
        </div>
        <button id="done-order-btn" class="btn-primary full-width">Continue Shopping</button>
      </div>
    `;

    document.getElementById("done-order-btn").addEventListener("click", () => {
      checkoutModal.classList.remove("open");
    });
  });
});

// Initialize App
renderProducts();
updateCartUI();
