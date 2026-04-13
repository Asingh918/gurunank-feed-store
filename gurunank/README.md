# 🌽 Gurunank Feed Store - Website

A complete e-commerce website with English + Punjabi support.

## 📁 Files
```
gurunank/
├── index.html          ← Home page
├── shop.html           ← All products
├── cart.html           ← Cart + Checkout
├── css/
│   ├── style.css       ← Main styles
│   └── admin.css       ← Admin styles
├── js/
│   ├── products.js     ← Product data (edit here!)
│   ├── cart.js         ← Cart logic
│   ├── checkout.js     ← Payment logic
│   └── main.js         ← Utilities
└── admin/
    ├── index.html      ← Admin panel
    └── admin.js        ← Admin logic
```

## 🚀 How to Deploy FREE on GitHub Pages

1. Go to github.com → Sign up / Log in
2. Click "New repository" → Name it: gurunank-feed-store
3. Upload all these files keeping the folder structure
4. Go to Settings → Pages → Select "main" branch → Save
5. Your website will be live at: https://yourusername.github.io/gurunank-feed-store

## 💳 Setting Up Razorpay Payments

1. Go to razorpay.com → Sign up with your business details
2. Go to Settings → API Keys → Generate Test Key
3. Open js/checkout.js
4. Replace `YOUR_RAZORPAY_KEY` with your real key
5. Add this script to cart.html before </body>:
   <script src="https://checkout.razorpay.com/v1/checkout.js"></script>

## 🔐 Admin Panel

- URL: yoursite.com/admin/
- Default password: admin123
- IMPORTANT: Change password in admin/admin.js line 3

## ✏️ Editing Products

Open js/products.js and edit the DEFAULT_PRODUCTS array.
Each product has: id, name, namePa (Punjabi), price, unit, category, desc, emoji, badge, inStock

## 📞 Updating Contact Info

Search for "+91 XXXXX XXXXX" and "Village, Punjab, India" in index.html and replace with your real details.
