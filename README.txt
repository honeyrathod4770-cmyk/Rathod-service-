
Rathod Service – Auto Parts (FREE Demo Site)
============================================

This package is ready to deploy on FREE hosting like Netlify, from mobile or desktop.

Files
-----
- index.html       → Home page
- shop.html        → Product listing with search and Add to Cart
- cart.html        → Cart + Demo checkout
- style.css        → Styles
- app.js           → Products + cart logic (localStorage)
- assets/logo.png  → Placeholder. Replace with your real logo image named exactly logo.png

How to Deploy on Netlify (Mobile-friendly)
-----------------------------------------
1) Go to https://app.netlify.com and create a free account (Google login works).
2) Tap "Add new site" → "Deploy manually".
3) Upload the ZIP file.
4) Netlify gives you a free URL like: https://rathod-service.netlify.app (you can rename it).
5) Share the link!

Replace the Logo
----------------
1) Open the ZIP.
2) Go to /assets/ and delete placeholder logo.png
3) Add your own logo as logo.png (PNG recommended). Keep similar aspect ratio for best look.
4) Re-zip and upload again to Netlify.

Add/Change Products
-------------------
- Open app.js and edit the PRODUCTS array. Each product has: id, name, price (in INR), img, tag.
- Use your own product images hosted on your site or any CDN.
- Keep unique ids.

Enable Real Payments (Later)
----------------------------
- This demo uses a "fakeCheckout()" that simulates order success.
- For real payments, integrate Razorpay/PayU/Stripe:
  • Create a checkout page that calls the payment gateway.
  • On success, clear cart and show confirmation.
  • Add an orders backend (e.g., Firebase/Google Sheets/Airtable) if needed.

License
-------
You can use and modify this template freely for your business.
