// =============================================
// FIREBASE CONFIG — Replace with your own!
// Get this from: console.firebase.google.com
// =============================================
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// =============================================
// PRODUCTS DATA
// =============================================
const PRODUCTS = [
  {
    id: "corn-yellow",
    name: "Yellow Corn",
    desc: "Fresh yellow corn, ideal for poultry, cattle & pigs. High energy seasonal feed.",
    price: 18,
    unit: "kg",
    icon: "🌽",
    badge: "In Season",
    bg: "#fffae8",
    category: "corn"
  },
  {
    id: "corn-white",
    name: "White Corn",
    desc: "Premium white corn variety, great for cattle and buffalo. High protein content.",
    price: 20,
    unit: "kg",
    icon: "🌾",
    badge: null,
    bg: "#f5f5f0",
    category: "corn"
  },
  {
    id: "corn-husk",
    name: "Corn Husk & Stover",
    desc: "Dried corn husks and stalks, perfect roughage for cattle, goats and buffaloes.",
    price: 8,
    unit: "kg",
    icon: "🍂",
    badge: null,
    bg: "#f5f0e0",
    category: "roughage"
  },
  {
    id: "cattle-mix",
    name: "Cattle Feed Mix",
    desc: "Balanced mix of corn, wheat bran & minerals for dairy & beef cattle. Boosts milk production.",
    price: 22,
    unit: "kg",
    icon: "🐄",
    badge: "Popular",
    bg: "#eaf5e8",
    category: "feed-mix"
  },
  {
    id: "poultry-grain",
    name: "Poultry Grain Mix",
    desc: "Corn-based grain mix specially formulated for hens, roosters and broilers.",
    price: 20,
    unit: "kg",
    icon: "🐔",
    badge: null,
    bg: "#fdf0e8",
    category: "feed-mix"
  },
  {
    id: "goat-feed",
    name: "Goat & Sheep Feed",
    desc: "Natural dry feed blend with corn and grass for goats and sheep. Seasonal stock.",
    price: 16,
    unit: "kg",
    icon: "🐐",
    badge: null,
    bg: "#f0f5e8",
    category: "feed-mix"
  },
  {
    id: "corn-bulk-50",
    name: "Corn Bulk Bag — 50kg",
    desc: "Full 50kg sack of fresh yellow corn. Best value for large farms and bulk buyers.",
    price: 800,
    unit: "bag",
    icon: "🌽",
    badge: "Best Value",
    bg: "#fffae8",
    category: "bulk"
  },
  {
    id: "feed-mix-bulk",
    name: "Feed Mix Bulk — 50kg",
    desc: "50kg bulk bag of our best-selling cattle feed mix. Ideal for large dairy farms.",
    price: 950,
    unit: "bag",
    icon: "🐄",
    badge: "Bulk Deal",
    bg: "#eaf5e8",
    category: "bulk"
  }
];

// =============================================
// CART STATE
// =============================================
let cart = JSON.parse(localStorage.getItem('gfs_cart') || '[]');

function saveCart() {
  localStorage.setItem('gfs_cart', JSON.stringify(cart));
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, name: product.name, price: product.price, unit: product.unit, icon: product.icon, qty });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { saveCart(); updateCartUI(); }
}

function updateCartUI() {
  const count = getCartCount();
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
  renderCartItems();
}

function renderCartItems() {
  const container = document.getElementById('cart-items');
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = `<div class="cart-empty"><span>🛒</span><p>Your cart is empty</p></div>`;
    document.getElementById('cart-total-amount').textContent = '₹0';
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon">${item.icon}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} / ${item.unit}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQty('${item.id}', -1)">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="updateQty('${item.id}', 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart('${item.id}')">✕</button>
    </div>
  `).join('');
  document.getElementById('cart-total-amount').textContent = `₹${getCartTotal()}`;
}

// =============================================
// TOAST
// =============================================
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// =============================================
// CART SIDEBAR TOGGLE
// =============================================
function openCart() {
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('open');
  renderCartItems();
}

function closeCart() {
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('open');
}

// =============================================
// CHECKOUT MODAL
// =============================================
function openCheckout() {
  if (cart.length === 0) { showToast('Your cart is empty!'); return; }
  closeCart();
  renderOrderSummary();
  document.getElementById('checkout-modal')?.classList.add('open');
}

function closeCheckout() {
  document.getElementById('checkout-modal')?.classList.remove('open');
}

function renderOrderSummary() {
  const container = document.getElementById('order-summary-items');
  if (!container) return;
  container.innerHTML = cart.map(item =>
    `<div class="order-summary-item"><span>${item.name} × ${item.qty} ${item.unit}</span><span>₹${item.price * item.qty}</span></div>`
  ).join('');
  document.getElementById('order-summary-total').textContent = `₹${getCartTotal()}`;
}

// =============================================
// PLACE ORDER (Firebase)
// =============================================
async function placeOrder(e) {
  e.preventDefault();
  const name = document.getElementById('customer-name').value.trim();
  const phone = document.getElementById('customer-phone').value.trim();
  const address = document.getElementById('customer-address').value.trim();
  const payment = document.getElementById('payment-method').value;
  const notes = document.getElementById('order-notes').value.trim();

  if (!name || !phone || !address) { showToast('Please fill all required fields!'); return; }

  const order = {
    id: 'ORD' + Date.now(),
    customerName: name,
    customerPhone: phone,
    customerAddress: address,
    paymentMethod: payment,
    notes: notes,
    items: [...cart],
    total: getCartTotal(),
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  const btn = document.getElementById('place-order-btn');
  btn.textContent = 'Placing Order...';
  btn.disabled = true;

  try {
    // Save to Firebase
    if (typeof db !== 'undefined') {
      await db.collection('orders').add(order);
    }
    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();
    closeCheckout();
    showOrderSuccess(order);
  } catch (err) {
    console.error(err);
    showToast('Error placing order. Please try again.');
  } finally {
    btn.textContent = 'Place Order';
    btn.disabled = false;
  }
}

function showOrderSuccess(order) {
  const modal = document.getElementById('success-modal');
  if (modal) {
    document.getElementById('success-order-id').textContent = order.id;
    document.getElementById('success-total').textContent = `₹${order.total}`;
    modal.classList.add('open');
  }
}
