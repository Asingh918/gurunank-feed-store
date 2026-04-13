# 🌽 Gurunank Feed Store — Full Website

A complete e-commerce website for selling corn and animal feed online.

## 📁 Files
```
gurunank-feed-store/
├── index.html       ← Homepage
├── shop.html        ← All products + filter
├── admin.html       ← Admin panel (orders + products)
├── css/
│   └── style.css    ← All styling
└── js/
    └── app.js       ← Products data + cart logic + Firebase
```

## 🚀 How to Launch (Free)

### Step 1 — Set Up Firebase (Free Database)
1. Go to https://console.firebase.google.com
2. Click "Add project" → give it a name → Create
3. Click "Add app" → choose Web (</> icon)
4. Copy the `firebaseConfig` object
5. Open `js/app.js` and paste your config at the top (replace the placeholder)
6. In Firebase console → Firestore Database → Create Database → Start in test mode

### Step 2 — Host on GitHub Pages (Free)
1. Create a free account at https://github.com
2. Create a new repository named `gurunank-feed-store`
3. Upload all your files
4. Go to Settings → Pages → Source: main branch → Save
5. Your site will be live at: `https://yourusername.github.io/gurunank-feed-store`

### Step 3 — Custom Domain (Optional, ~₹800/year)
1. Buy `gurunankfeedstore.com` from GoDaddy or Namecheap
2. In GitHub Pages settings, add your custom domain

## 🔐 Admin Panel
- URL: `yoursite.com/admin.html`
- Default login: `admin` / `gurunank2026`
- Change password inside the Settings tab

## ✏️ How to Edit Products
Open `js/app.js` and edit the `PRODUCTS` array.
Each product has: id, name, desc, price, unit, icon, badge, category

## 💳 Adding Real Payments (Optional)
To accept online payments via Razorpay:
1. Sign up at https://razorpay.com (free)
2. Get your API key
3. Add Razorpay checkout button in the checkout form

## 📞 Need Help?
Ask Claude for help with any step!
