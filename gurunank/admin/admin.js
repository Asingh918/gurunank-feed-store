// ===== ADMIN PANEL =====

const ADMIN_PASSWORD = 'admin123'; // Change this to your own password!

function adminLogin(e) {
  e.preventDefault();
  const pass = document.getElementById('adminPass').value;
  if (pass === ADMIN_PASSWORD) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminDash').style.display = 'block';
    sessionStorage.setItem('gnf_admin', '1');
    renderOrders('all');
    renderAdminProducts();
    renderStats();
  } else {
    alert('Wrong password! / ਗਲਤ ਪਾਸਵਰਡ!');
  }
}

function adminLogout() {
  sessionStorage.removeItem('gnf_admin');
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('adminDash').style.display = 'none';
}

// Auto-login if session exists
window.onload = function() {
  if (sessionStorage.getItem('gnf_admin')) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminDash').style.display = 'block';
    renderOrders('all');
    renderAdminProducts();
    renderStats();
  }
};

function showTab(tab) {
  document.querySelectorAll('.admin-tab').forEach(t => t.style.display = 'none');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tab + '-tab').style.display = 'block';
  document.getElementById('tab-' + tab).classList.add('active');
}

// ===== ORDERS =====
function getOrders() {
  return JSON.parse(localStorage.getItem('gnf_orders') || '[]');
}

function renderOrders(filter) {
  const orders = getOrders();
  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);
  const el = document.getElementById('ordersList');
  if (!el) return;

  if (filtered.length === 0) {
    el.innerHTML = '<p class="no-data">No orders found</p>';
    return;
  }

  el.innerHTML = filtered.map(o => `
    <div class="order-card" id="order-${o.id}">
      <div class="order-header">
        <div>
          <strong>${o.id}</strong>
          <span class="order-date">${new Date(o.date).toLocaleString()}</span>
        </div>
        <div class="order-badges">
          <span class="status-badge ${o.status}">${o.status}</span>
          <span class="pay-badge ${o.paymentMethod}">${o.paymentMethod === 'cod' ? 'COD' : 'Razorpay'}</span>
        </div>
      </div>
      <div class="order-customer">
        <strong>${o.customer.name}</strong> · 📞 ${o.customer.phone}<br>
        📍 ${o.customer.address}
      </div>
      <div class="order-items">
        ${o.items.map(i => `<span>${i.emoji} ${i.name} × ${i.qty} kg</span>`).join('')}
      </div>
      <div class="order-footer">
        <strong>Total: ₹${o.total}</strong>
        <div class="order-actions">
          <select onchange="updateOrderStatus('${o.id}', this.value)">
            <option value="pending" ${o.status==='pending'?'selected':''}>Pending</option>
            <option value="confirmed" ${o.status==='confirmed'?'selected':''}>Confirmed</option>
            <option value="delivered" ${o.status==='delivered'?'selected':''}>Delivered</option>
            <option value="cancelled" ${o.status==='cancelled'?'selected':''}>Cancelled</option>
          </select>
          <button onclick="deleteOrder('${o.id}')" class="delete-btn">🗑 Delete</button>
        </div>
      </div>
    </div>
  `).join('');
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const order = orders.find(o => o.id === orderId);
  if (order) { order.status = newStatus; localStorage.setItem('gnf_orders', JSON.stringify(orders)); renderOrders('all'); renderStats(); }
}

function deleteOrder(orderId) {
  if (!confirm('Delete this order?')) return;
  const orders = getOrders().filter(o => o.id !== orderId);
  localStorage.setItem('gnf_orders', JSON.stringify(orders));
  renderOrders('all');
  renderStats();
}

function filterOrders(status, btn) {
  document.querySelectorAll('.order-filters .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderOrders(status);
}

// ===== PRODUCTS =====
function renderAdminProducts() {
  const products = getProducts();
  const el = document.getElementById('adminProductsList');
  if (!el) return;
  el.innerHTML = `
    <div class="admin-products-grid">
      ${products.map(p => `
        <div class="admin-product-card">
          <div class="apc-emoji">${p.emoji}</div>
          <div class="apc-info">
            <strong>${p.name}</strong>
            <span>${p.namePa}</span>
            <span>₹${p.price}/${p.unit}</span>
            <span class="${p.inStock ? 'in-stock' : 'out-stock'}">${p.inStock ? '✓ In Stock' : '✗ Out of Stock'}</span>
          </div>
          <div class="apc-actions">
            <button onclick="editProduct(${p.id})" class="edit-btn">✏️ Edit</button>
            <button onclick="deleteProduct(${p.id})" class="delete-btn">🗑</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function showAddProduct() {
  document.getElementById('productForm').style.display = 'block';
  document.getElementById('productFormTitle').textContent = 'Add New Product';
  document.getElementById('pf-id').value = '';
  document.getElementById('pf-name').value = '';
  document.getElementById('pf-name-pa').value = '';
  document.getElementById('pf-price').value = '';
  document.getElementById('pf-desc').value = '';
  document.getElementById('pf-emoji').value = '🌽';
}

function editProduct(id) {
  const p = getProducts().find(p => p.id === id);
  if (!p) return;
  document.getElementById('productForm').style.display = 'block';
  document.getElementById('productFormTitle').textContent = 'Edit Product';
  document.getElementById('pf-id').value = p.id;
  document.getElementById('pf-name').value = p.name;
  document.getElementById('pf-name-pa').value = p.namePa;
  document.getElementById('pf-price').value = p.price;
  document.getElementById('pf-unit').value = p.unit;
  document.getElementById('pf-category').value = p.category;
  document.getElementById('pf-desc').value = p.desc;
  document.getElementById('pf-emoji').value = p.emoji;
  document.getElementById('pf-stock').value = p.inStock.toString();
}

function saveProduct(e) {
  e.preventDefault();
  const products = getProducts();
  const id = document.getElementById('pf-id').value;
  const productData = {
    name: document.getElementById('pf-name').value,
    namePa: document.getElementById('pf-name-pa').value,
    price: parseFloat(document.getElementById('pf-price').value),
    unit: document.getElementById('pf-unit').value,
    category: document.getElementById('pf-category').value,
    desc: document.getElementById('pf-desc').value,
    emoji: document.getElementById('pf-emoji').value || '🌽',
    badge: '',
    inStock: document.getElementById('pf-stock').value === 'true'
  };

  if (id) {
    const idx = products.findIndex(p => p.id === parseInt(id));
    if (idx !== -1) { products[idx] = { ...products[idx], ...productData }; }
  } else {
    productData.id = Date.now();
    products.push(productData);
  }
  saveProducts(products);
  cancelProductForm();
  renderAdminProducts();
  alert('Product saved! ✓');
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  const products = getProducts().filter(p => p.id !== id);
  saveProducts(products);
  renderAdminProducts();
}

function cancelProductForm() {
  document.getElementById('productForm').style.display = 'none';
}

// ===== STATS =====
function renderStats() {
  const orders = getOrders();
  const totalRevenue = orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length;

  const el = document.getElementById('statsGrid');
  if (el) el.innerHTML = `
    <div class="stat-card"><div class="stat-label">Total Revenue</div><div class="stat-value">₹${totalRevenue}</div></div>
    <div class="stat-card"><div class="stat-label">Total Orders</div><div class="stat-value">${totalOrders}</div></div>
    <div class="stat-card"><div class="stat-label">Pending Orders</div><div class="stat-value pending">${pendingOrders}</div></div>
    <div class="stat-card"><div class="stat-label">Delivered Orders</div><div class="stat-value delivered">${deliveredOrders}</div></div>
  `;

  const recentEl = document.getElementById('recentOrdersStats');
  if (recentEl) {
    const recent = orders.slice(0, 5);
    recentEl.innerHTML = recent.length ? recent.map(o => `
      <div class="recent-order-row">
        <span>${o.id}</span>
        <span>${o.customer.name}</span>
        <span>₹${o.total}</span>
        <span class="status-badge ${o.status}">${o.status}</span>
      </div>
    `).join('') : '<p class="no-data">No orders yet</p>';
  }
}
