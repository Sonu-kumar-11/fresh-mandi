# FreshMandi — Farm-Fresh Market & All-India Mandi Connect

Cleanly separated **`backend/`** and **`frontend/`** full-stack architecture.

## Live App
- **Live URL:** https://freshmandi-883093285619.asia-south1.run.app

## Folder Structure (Backend & Frontend Separated)
```text
freshmandi/
├── package.json                  # Unified scripts: start, dev, build, test
├── netlify.toml                  # Netlify publish = frontend/public + /api proxy
├── firebase-applet-config.json   # Shared public Firebase Web SDK config + DB ID
├── firebase-blueprint.json       # Firestore collection schemas
├── firestore.rules               # Audited 5/5 Firestore security rules
├── .firebaserc / .gitignore / .gcloudignore
│
├── backend/                      # ALL BACKEND FILES
│   ├── server.js                 # Express 5 REST API, Auth verification, Razorpay, login alerts
│   ├── lib/
│   │   ├── commerce.js           # Variety pricing, promo codes, payment, mandi & deal validators
│   │   ├── india-mandis.js       # All 36 Indian States/UTs, districts, APMC mandis & rates
│   │   └── seed-products.js      # 15 Vegetables + 15 Fruits (English names) with 3–6 varieties each
│   └── tests/
│       └── api.test.js           # 17 automated unit & REST API integration tests
│
└── frontend/                     # ALL FRONTEND FILES
    ├── src/
    │   ├── main.js               # Core SPA routing, Home, Login, Cart, Checkout, Profile, Alerts, API Tester
    │   ├── mandi-trade.js        # All-India Mandi Bhav & Farmer-Dealer Connect UI
    │   ├── store-views.js        # Split Veg/Fruit cards, Variety modal, 5-step Order Hub, Admin alerts
    │   └── firebase-client.js    # Firebase Web SDK init & realtime listeners
    └── public/
        ├── index.html            # HTML shell
        ├── css/styles.css        # Full responsive editorial stylesheet
        ├── js/bundle.js          # Built frontend bundle (esbuild output)
        └── images/               # 26 produce studio images
```

## Run Locally
```bash
npm install
npm run build     # Builds frontend/src/main.js -> frontend/public/js/bundle.js
npm test          # Runs 17 automated tests from backend/tests/api.test.js
npm start         # Starts backend/server.js at http://localhost:8080
```

## Optional Production Environment Variables
- `RESEND_API_KEY` — Enables real Gmail login alert emails to `ADMIN_ALERT_EMAIL` (`sonukumarkushwaha60376@gmail.com`)
- `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET` — Switches checkout from Test/Demo Gateway to Live Razorpay
