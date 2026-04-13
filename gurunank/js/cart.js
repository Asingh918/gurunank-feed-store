// ===== CART MANAGEMENT =====

function getCart() {
  return JSON.parse(localStorage.getItem('gnf_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('gnf_cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const qty = qtys[productId] || 1;
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, namePa: product.namePa, price: product.price, unit: product.unit, emoji: product.emoji, qty });
  }
  saveCart(cart);
  updateCartCount();
  showToast(`${product.emoji} ${product.name} added to cart!`);
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = total);
}

function renderCart() {
  const cart = getCart();
  const itemsEl = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<div class="empty-cart">
      <div style="font-size:64px">🛒</div>
      <h3>Your cart is empty</h3>
      <p>ਤੁਹਾਡੀ ਟੋਕਰੀ ਖਾਲੀ ਹੈ</p>
      <a href="shop.html" class="btn-primary">Shop Now →</a>
    </div>`;
    summaryEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = `
    <h3 class="cart-title">Cart Items (${cart.length})</h3>
    ${cart.map(item => `
      <div class="cart-item">
        <div class="ci-emoji">${item.emoji}</div>
        <div class="ci-info">
          <div class="ci-name">${item.name} <span class="ci-pa">${item.namePa}</span></div>
          <div class="ci-price">₹${item.price}/${item.unit}</div>
        </div>
        <div class="ci-qty">
          <button onclick="updateQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${item.id}, 1)">+</button>
        </div>
        <div class="ci-total">₹${item.price * item.qty}</div>
        <button class="ci-remove" onclick="removeFromCart(${item.id})">✕</button>
      </div>
    `).join('')}
  `;

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = subtotal >= 500 ? 0 : 50;
  const total = subtotal + delivery;

  summaryEl.innerHTML = `
    <div class="summary-card">
      <h3>Order Summary</h3>
      <div class="summary-line"><span>Subtotal</span><span>₹${subtotal}</span></div>
      <div class="summary-line"><span>Delivery</span><span>${delivery === 0 ? 'FREE' : '₹' + delivery}</span></div>
      ${delivery > 0 ? `<div class="free-delivery-note">Add ₹${500 - subtotal} more for free delivery!</div>` : ''}
      <div class="summary-line total"><span>Total</span><span>₹${total}</span></div>
      <button class="btn-primary full-width" onclick="openCheckout(${total})">
        Checkout / ਭੁਗਤਾਨ ਕਰੋ →
      </button>
      <a href="shop.html" class="continue-shopping">← Continue Shopping</a>
    </div>
  `;
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2500);
}
