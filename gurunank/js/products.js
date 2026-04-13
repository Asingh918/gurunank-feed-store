// ===== GURUNANK FEED STORE - PRODUCTS =====
// Edit this file to change your products

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Yellow Corn",
    namePa: "ਪੀਲੀ ਮੱਕੀ",
    price: 18,
    unit: "kg",
    category: "corn",
    desc: "Fresh yellow corn, ideal for poultry, cattle & pigs. High energy, natural feed.",
    emoji: "🌽",
    badge: "In Season",
    inStock: true
  },
  {
    id: 2,
    name: "Corn Husk & Stover",
    namePa: "ਮੱਕੀ ਦੀ ਭੁੱਕੀ",
    price: 8,
    unit: "kg",
    category: "corn",
    desc: "Dried corn husks and stalks, perfect roughage for cattle and goats.",
    emoji: "🌾",
    badge: "",
    inStock: true
  },
  {
    id: 3,
    name: "Cattle Feed Mix",
    namePa: "ਪਸ਼ੂ ਚਾਰਾ ਮਿਕਸ",
    price: 22,
    unit: "kg",
    category: "cattle",
    desc: "Balanced mix of corn, wheat bran & minerals for dairy & beef cattle.",
    emoji: "🐄",
    badge: "Popular",
    inStock: true
  },
  {
    id: 4,
    name: "Poultry Grain Mix",
    namePa: "ਮੁਰਗੀ ਅਨਾਜ ਮਿਕਸ",
    price: 20,
    unit: "kg",
    category: "poultry",
    desc: "Corn-based grain mix specially formulated for hens and broilers.",
    emoji: "🐔",
    badge: "",
    inStock: true
  },
  {
    id: 5,
    name: "Goat Feed",
    namePa: "ਬੱਕਰੀ ਚਾਰਾ",
    price: 16,
    unit: "kg",
    category: "cattle",
    desc: "High-fiber corn stover mix perfect for goats. Aids digestion and growth.",
    emoji: "🐐",
    badge: "",
    inStock: true
  },
  {
    id: 6,
    name: "Corn Grain (Bulk)",
    namePa: "ਮੱਕੀ ਦਾਣਾ (ਥੋਕ)",
    price: 15,
    unit: "kg",
    category: "corn",
    desc: "Best value — buy in bulk (min 50kg). Freshly harvested corn grain.",
    emoji: "🌽",
    badge: "Bulk Deal",
    inStock: true
  }
];

function getProducts() {
  const saved = localStorage.getItem('gnf_products');
  if (saved) return JSON.parse(saved);
  localStorage.setItem('gnf_products', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
  localStorage.setItem('gnf_products', JSON.stringify(products));
}

function renderProductCard(p, showAddToCart = true) {
  return `
    <div class="product-card" data-category="${p.category}" data-id="${p.id}">
      <div class="product-img" style="background:${getCategoryBg(p.category)}">${p.emoji}</div>
      <div class="product-info">
        <div class="product-name">
          ${p.name}
          ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-name-pa">${p.namePa}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-footer">
          <span class="product-price">₹${p.price}/${p.unit}</span>
          ${showAddToCart ? (p.inStock
            ? `<div class="qty-control">
                <button onclick="changeQty(${p.id}, -1)">−</button>
                <span id="qty-${p.id}">1</span>
                <button onclick="changeQty(${p.id}, 1)">+</button>
              </div>
              <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>`
            : `<span class="out-of-stock">Out of Stock</span>`)
          : ''}
        </div>
      </div>
    </div>
  `;
}

function getCategoryBg(cat) {
  const map = { corn: '#fffae8', cattle: '#eaf5e8', poultry: '#fdf0e8' };
  return map[cat] || '#f5f0e8';
}

function renderFeaturedProducts() {
  const products = getProducts().slice(0, 4);
  const el = document.getElementById('featuredProducts');
  if (el) el.innerHTML = products.map(p => renderProductCard(p)).join('');
}

function renderShopProducts(filter) {
  const products = getProducts();
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  const el = document.getElementById('shopProducts');
  if (el) el.innerHTML = filtered.length
    ? filtered.map(p => renderProductCard(p)).join('')
    : '<p class="no-products">No products found / ਕੋਈ ਉਤਪਾਦ ਨਹੀਂ ਮਿਲਿਆ</p>';
}

function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderShopProducts(cat);
}

const qtys = {};
function changeQty(id, delta) {
  if (!qtys[id]) qtys[id] = 1;
  qtys[id] = Math.max(1, qtys[id] + delta);
  const el = document.getElementById('qty-' + id);
  if (el) el.textContent = qtys[id];
}
