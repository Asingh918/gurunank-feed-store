// ===== CHECKOUT =====
// IMPORTANT: Replace YOUR_RAZORPAY_KEY with your real Razorpay key from razorpay.com

const RAZORPAY_KEY = 'YOUR_RAZORPAY_KEY'; // <-- Replace this!

let currentTotal = 0;

function openCheckout(total) {
  currentTotal = total;
  document.getElementById('modal-total').textContent = '₹' + total;
  document.getElementById('checkoutModal').style.display = 'flex';
}

function closeCheckout() {
  document.getElementById('checkoutModal').style.display = 'none';
}

function placeOrder(e) {
  e.preventDefault();
  const name = document.getElementById('co-name').value;
  const phone = document.getElementById('co-phone').value;
  const address = document.getElementById('co-address').value;
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const cart = getCart();

  if (payment === 'razorpay') {
    payWithRazorpay(name, phone, address, cart);
  } else {
    placeCODOrder(name, phone, address, cart);
  }
}

function payWithRazorpay(name, phone, address, cart) {
  if (RAZORPAY_KEY === 'YOUR_RAZORPAY_KEY') {
    alert('⚠️ Razorpay not set up yet!\n\nTo enable online payments:\n1. Sign up at razorpay.com\n2. Get your API key\n3. Replace YOUR_RAZORPAY_KEY in js/checkout.js\n\nFor now, placing as COD order.');
    placeCODOrder(name, phone, address, cart);
    return;
  }

  const options = {
    key: RAZORPAY_KEY,
    amount: currentTotal * 100,
    currency: 'INR',
    name: 'Gurunank Feed Store',
    description: 'Feed Order',
    handler: function(response) {
      saveOrderToStorage(name, phone, address, cart, 'razorpay', 'paid', response.razorpay_payment_id);
      clearCartAndConfirm();
    },
    prefill: { name, contact: phone },
    theme: { color: '#3a6b1a' }
  };
  const rzp = new Razorpay(options);
  rzp.open();
}

function placeCODOrder(name, phone, address, cart) {
  saveOrderToStorage(name, phone, address, cart, 'cod', 'pending', null);
  clearCartAndConfirm();
}

function saveOrderToStorage(name, phone, address, cart, paymentMethod, paymentStatus, transactionId) {
  const orders = JSON.parse(localStorage.getItem('gnf_orders') || '[]');
  const order = {
    id: 'ORD' + Date.now(),
    date: new Date().toISOString(),
    customer: { name, phone, address },
    items: cart,
    total: currentTotal,
    paymentMethod,
    paymentStatus,
    transactionId,
    status: 'pending'
  };
  orders.unshift(order);
  localStorage.setItem('gnf_orders', JSON.stringify(orders));
}

function clearCartAndConfirm() {
  localStorage.removeItem('gnf_cart');
  closeCheckout();
  document.querySelector('.cart-section').innerHTML = `
    <div class="container">
      <div class="order-success">
        <div class="success-icon">✅</div>
        <h2>Order Placed! / ਆਰਡਰ ਮਿਲ ਗਿਆ!</h2>
        <p>Thank you for your order. We will contact you on WhatsApp to confirm delivery.</p>
        <p>ਤੁਹਾਡੇ ਆਰਡਰ ਲਈ ਧੰਨਵਾਦ। ਅਸੀਂ ਡਿਲੀਵਰੀ ਦੀ ਪੁਸ਼ਟੀ ਲਈ WhatsApp ਤੇ ਸੰਪਰਕ ਕਰਾਂਗੇ।</p>
        <a href="index.html" class="btn-primary" style="margin-top:1.5rem">Back to Home</a>
      </div>
    </div>
  `;
  updateCartCount();
}

function submitContact(e) {
  e.preventDefault();
  showToast('✓ Message sent! We will contact you soon.');
  e.target.reset();
}
