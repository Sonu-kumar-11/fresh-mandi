import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp as initializeAdminApp, getApps } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';
import { SEED_PRODUCTS, CATEGORIES } from './lib/seed-products.js';
import {
  INDIA_MANDI_DATA,
  INDIAN_STATES,
  MANDI_COMMODITIES,
  slugifyMandiKey,
  buildBaselineMandiRates,
  isValidMandiLocation,
} from './lib/india-mandis.js';
import {
  calculateCheckoutTotals,
  validatePaymentInput,
  validateProfilePatch,
  filterAndSortProducts,
  getNextOrderStatus,
  generateId,
  generateDeliveryOtp,
  validateMandiPriceUpdate,
  validateTradeListing,
  validateDealProposal,
  maskPhoneNumber,
  ALLOWED_SLOTS,
  PROMO_CODES,
} from './lib/commerce.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ADMIN_ALERT_EMAIL = (process.env.ADMIN_ALERT_EMAIL || 'sonukumarkushwaha60376@gmail.com').trim().toLowerCase();

// Load Firebase client config (public identifiers + firestoreDatabaseId)
const configPath = path.join(__dirname, '..', 'firebase-applet-config.json');
let firebaseConfig = null;
if (fs.existsSync(configPath)) {
  firebaseConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

const projectId = process.env.GOOGLE_CLOUD_PROJECT || firebaseConfig?.projectId;
const databaseId = process.env.FIRESTORE_DATABASE_ID || firebaseConfig?.firestoreDatabaseId || 'freshmandi-db';

let adminAuth = null;
let db = null;

export function getFirebaseAdmin() {
  if (db && adminAuth) return { db, adminAuth };
  if (!projectId) {
    throw new Error('Missing Firebase projectId configuration.');
  }
  const app = getApps().length
    ? getApps()[0]
    : initializeAdminApp({ projectId });
  adminAuth = getAdminAuth(app);
  db = getAdminFirestore(app, databaseId);
  return { db, adminAuth };
}

async function sendOwnerLoginEmail({ user, loginAt, isNewUser, userAgent }) {
  const apiKey = process.env.RESEND_API_KEY || '';
  if (!apiKey) {
    return { status: 'logged_only', reason: 'RESEND_API_KEY not configured yet' };
  }
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || 'FreshMandi Alerts <onboarding@resend.dev>',
        to: [ADMIN_ALERT_EMAIL],
        subject: `${isNewUser ? 'New User Signup' : 'User Login Alert'} — ${user.name} (${user.email})`,
        html: `<h2>FreshMandi Login Alert</h2>
               <p><strong>Event:</strong> ${isNewUser ? 'New User Registered & Logged In' : 'Returning User Logged In'}</p>
               <p><strong>Name:</strong> ${user.name}</p>
               <p><strong>Email:</strong> ${user.email}</p>
               <p><strong>Time:</strong> ${loginAt}</p>
               <p><strong>Device:</strong> ${String(userAgent || 'Unknown').slice(0, 140)}</p>`,
      }),
    });
    if (resp.ok) return { status: 'sent', provider: 'resend' };
    return { status: 'failed', reason: `HTTP ${resp.status}` };
  } catch (err) {
    return { status: 'failed', reason: err?.message || 'network_error' };
  }
}

let seedPromise = null;
async function ensureCatalogSeeded() {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    try {
      const { db: firestore } = getFirebaseAdmin();
      const snap = await firestore.collection('products').get();
      const seedById = new Map(SEED_PRODUCTS.map((p) => [p.id, p]));
      const staleDocs = snap.docs.filter((d) => !seedById.has(d.id));
      const inSync =
        snap.size === SEED_PRODUCTS.length &&
        staleDocs.length === 0 &&
        snap.docs.every((d) => {
          const data = d.data() || {};
          const seed = seedById.get(d.id);
          if (!seed || data.image !== seed.image) return false;
          if (!Array.isArray(data.varieties) || data.varieties.length !== seed.varieties.length) return false;
          return seed.varieties.every((sv, idx) => {
            const dv = data.varieties[idx] || {};
            return dv.varietyId === sv.varietyId && dv.name === sv.name && dv.image === sv.image;
          });
        });
      if (inSync) return;
      const batch = firestore.batch();
      const now = new Date().toISOString();
      for (const product of SEED_PRODUCTS) {
        const ref = firestore.collection('products').doc(product.id);
        batch.set(ref, { ...product, createdAt: now, updatedAt: now }, { merge: true });
      }
      for (const oldDoc of staleDocs) {
        batch.delete(oldDoc.ref);
      }
      await batch.commit();
      console.log(`Synced ${SEED_PRODUCTS.length} products (removed ${staleDocs.length} legacy docs) in Firestore (${databaseId}).`);
    } catch (err) {
      seedPromise = null;
      console.error('Catalog seed skipped or failed:', err?.message || err);
    }
  })();
  return seedPromise;
}

export async function createApp({ dbOverride = null, authOverride = null, skipSeed = false } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '512kb' }));

  // Basic security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  const getServices = () => {
    if (dbOverride || authOverride) {
      return { db: dbOverride, adminAuth: authOverride };
    }
    return getFirebaseAdmin();
  };

  async function requireAuth(req, res, next) {
    const authHeader = String(req.headers.authorization || '');
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Authentication required. Please sign in with Google to continue.',
        code: 'AUTH_REQUIRED',
      });
    }
    const token = authHeader.slice(7).trim();
    if (!token || token.split('.').length !== 3) {
      return res.status(401).json({
        error: 'Invalid authentication token format.',
        code: 'AUTH_INVALID',
      });
    }
    try {
      const { adminAuth: authService } = getServices();
      const decoded = await authService.verifyIdToken(token);
      req.user = {
        uid: decoded.uid,
        email: decoded.email || '',
        name: decoded.name || (decoded.email ? decoded.email.split('@')[0] : 'Customer'),
        picture: decoded.picture || '',
        emailVerified: Boolean(decoded.email_verified),
      };
      return next();
    } catch (err) {
      return res.status(401).json({
        error: 'Session expired or invalid token. Please sign in again.',
        code: 'AUTH_EXPIRED',
      });
    }
  }

  async function fetchProductsCatalog() {
    if (!skipSeed) await ensureCatalogSeeded();
    const { db: firestore } = getServices();
    const snap = await firestore.collection('products').get();
    if (snap.empty) return [];
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  }

  async function ensureUserProfileAndWelcome(user) {
    const { db: firestore } = getServices();
    const userRef = firestore.collection('users').doc(user.uid);
    const snap = await userRef.get();
    const now = new Date().toISOString();

    if (!snap.exists) {
      const profile = {
        uid: user.uid,
        ownerId: user.uid,
        email: user.email,
        displayName: user.name,
        photoURL: user.picture,
        phone: '',
        address: '',
        city: '',
        pincode: '',
        preferredSlot: ALLOWED_SLOTS[0],
        createdAt: now,
        updatedAt: now,
      };
      await userRef.set(profile);

      const notifId = generateId('NTF');
      await firestore.collection('notifications').doc(notifId).set({
        id: notifId,
        ownerId: user.uid,
        type: 'offer',
        title: 'Welcome to FreshMandi! 🎉',
        message: 'Enjoy ₹50 off your first basket of ₹299+ with code MANDI50, or 10% off with FRESH10.',
        orderId: '',
        isRead: false,
        createdAt: now,
      });
      return profile;
    }

    const existing = snap.data();
    if (!existing.photoURL && user.picture) {
      await userRef.set({ photoURL: user.picture, updatedAt: now }, { merge: true });
      return { ...existing, photoURL: user.picture, updatedAt: now };
    }
    return existing;
  }

  // --- PUBLIC ROUTES ---

  app.get('/api/health', async (req, res) => {
    let databaseStatus = 'configured';
    try {
      if (dbOverride) {
        databaseStatus = 'connected';
      } else {
        const { db: firestore } = getServices();
        await firestore.collection('products').limit(1).get();
        databaseStatus = 'connected';
      }
    } catch {
      databaseStatus = 'unavailable';
    }
    res.json({
      status: 'ok',
      service: 'FreshMandi Marketplace API',
      version: '1.0.0',
      database: databaseStatus,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/categories', (req, res) => {
    res.json({ categories: CATEGORIES, slots: ALLOWED_SLOTS, promos: PROMO_CODES });
  });

  app.get('/api/products', async (req, res) => {
    try {
      const products = await fetchProductsCatalog();
      const filtered = filterAndSortProducts(products, req.query);
      res.json({
        count: filtered.length,
        products: filtered,
      });
    } catch (err) {
      console.error('GET /api/products error:', err);
      res.status(500).json({ error: 'Unable to load produce catalog right now.' });
    }
  });

  app.get('/api/products/:id', async (req, res) => {
    try {
      const id = String(req.params.id || '').trim();
      if (!/^[a-z0-9-]+$/.test(id)) {
        return res.status(400).json({ error: 'Invalid product ID format.' });
      }
      if (!skipSeed) await ensureCatalogSeeded();
      const { db: firestore } = getServices();
      const doc = await firestore.collection('products').doc(id).get();
      if (!doc.exists) {
        return res.status(404).json({ error: `Product "${id}" not found.` });
      }
      return res.json({ product: { id: doc.id, ...doc.data() } });
    } catch (err) {
      console.error('GET /api/products/:id error:', err);
      return res.status(500).json({ error: 'Unable to fetch product details.' });
    }
  });

  // --- AUTHENTICATED ROUTES ---

  app.post('/api/auth/verify', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const userRef = firestore.collection('users').doc(req.user.uid);
      const beforeSnap = await userRef.get();
      const isNewUser = !beforeSnap.exists;

      const profile = await ensureUserProfileAndWelcome(req.user);
      const now = new Date().toISOString();
      const prevCount = Number(beforeSnap.data()?.loginCount || 0);
      const userAgent = String(req.headers['user-agent'] || '').slice(0, 180);

      await userRef.set(
        { lastLoginAt: now, loginCount: prevCount + 1, updatedAt: now },
        { merge: true }
      );

      // Record login alert log + email owner notification hook
      const emailResult = await sendOwnerLoginEmail({
        user: req.user,
        loginAt: now,
        isNewUser,
        userAgent,
      });
      const logId = generateId('LOG');
      const batch = firestore.batch();
      batch.set(firestore.collection('admin_login_logs').doc(logId), {
        id: logId,
        uid: req.user.uid,
        email: req.user.email,
        displayName: req.user.name,
        isNewUser,
        userAgent,
        alertRecipient: ADMIN_ALERT_EMAIL,
        emailStatus: emailResult.status,
        loginAt: now,
      });

      // Notify owner in-app if owner has signed in before and someone else logs in
      if (req.user.email.toLowerCase() !== ADMIN_ALERT_EMAIL) {
        const ownerSnap = await firestore.collection('users').where('email', '==', ADMIN_ALERT_EMAIL).get();
        if (!ownerSnap.empty) {
          const ownerUid = ownerSnap.docs[0].id;
          const nId = generateId('NTF');
          batch.set(firestore.collection('notifications').doc(nId), {
            id: nId,
            ownerId: ownerUid,
            type: 'account',
            title: isNewUser ? `New User Joined: ${req.user.name}` : `User Login: ${req.user.name}`,
            message: `${req.user.email} logged in (${emailResult.status === 'sent' ? 'Email sent' : 'Logged for email alert'}).`,
            orderId: '',
            dealId: '',
            isRead: false,
            createdAt: now,
          });
        }
      }
      await batch.commit();

      const freshSnap = await userRef.get();
      const isAdmin = req.user.emailVerified && req.user.email.toLowerCase() === ADMIN_ALERT_EMAIL;
      res.json({
        authenticated: true,
        isAdmin,
        emailAlertStatus: emailResult.status,
        profile: freshSnap.data() || profile,
      });
    } catch (err) {
      console.error('POST /api/auth/verify error:', err);
      res.status(500).json({ error: 'Could not verify account profile.' });
    }
  });

  app.get('/api/admin/overview', requireAuth, async (req, res) => {
    if (!req.user.emailVerified || req.user.email.toLowerCase() !== ADMIN_ALERT_EMAIL) {
      return res.status(403).json({ error: 'Admin access restricted to the store owner email.' });
    }
    try {
      const { db: firestore } = getServices();
      const [usersSnap, logsSnap, ordersSnap] = await Promise.all([
        firestore.collection('users').get(),
        firestore.collection('admin_login_logs').get(),
        firestore.collection('orders').get(),
      ]);
      const users = usersSnap.docs
        .map((d) => d.data())
        .sort((a, b) => String(b.lastLoginAt || b.createdAt).localeCompare(String(a.lastLoginAt || a.createdAt)));
      const loginLogs = logsSnap.docs
        .map((d) => d.data())
        .sort((a, b) => String(b.loginAt).localeCompare(String(a.loginAt)))
        .slice(0, 50);
      const orders = ordersSnap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))
        .slice(0, 50);
      res.json({
        adminEmail: ADMIN_ALERT_EMAIL,
        emailConfigured: Boolean(process.env.RESEND_API_KEY),
        counts: { users: usersSnap.size, logins: logsSnap.size, orders: ordersSnap.size },
        users,
        loginLogs,
        orders,
      });
    } catch (err) {
      res.status(500).json({ error: 'Unable to load admin overview.' });
    }
  });

  app.get('/api/profile', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const profile = await ensureUserProfileAndWelcome(req.user);
      const [ordersSnap, notifsSnap] = await Promise.all([
        firestore.collection('orders').where('ownerId', '==', req.user.uid).get(),
        firestore.collection('notifications').where('ownerId', '==', req.user.uid).get(),
      ]);
      const unreadCount = notifsSnap.docs.filter((d) => !d.data().isRead).length;
      const totalSpent = ordersSnap.docs.reduce((sum, d) => sum + Number(d.data().total || 0), 0);
      const isAdmin = req.user.emailVerified && req.user.email.toLowerCase() === ADMIN_ALERT_EMAIL;
      res.json({
        profile,
        isAdmin,
        stats: {
          orderCount: ordersSnap.size,
          unreadNotifications: unreadCount,
          totalSpent,
        },
      });
    } catch (err) {
      console.error('GET /api/profile error:', err);
      res.status(500).json({ error: 'Unable to load profile.' });
    }
  });

  app.put('/api/profile', requireAuth, async (req, res) => {
    try {
      const patch = validateProfilePatch(req.body || {});
      const { db: firestore } = getServices();
      await ensureUserProfileAndWelcome(req.user);
      const now = new Date().toISOString();
      const updated = { ...patch, updatedAt: now };
      await firestore.collection('users').doc(req.user.uid).set(updated, { merge: true });
      const fresh = await firestore.collection('users').doc(req.user.uid).get();
      res.json({ message: 'Profile saved successfully.', profile: fresh.data() });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'Could not update profile.' });
    }
  });

  app.get('/api/cart', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const snap = await firestore.collection('carts').doc(req.user.uid).get();
      const items = snap.exists && Array.isArray(snap.data()?.items) ? snap.data().items : [];
      res.json({ items });
    } catch (err) {
      console.error('GET /api/cart error:', err);
      res.status(500).json({ error: 'Unable to load shopping cart.' });
    }
  });

  app.put('/api/cart', requireAuth, async (req, res) => {
    try {
      const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];
      const products = await fetchProductsCatalog();
      const catalogMap = new Map(products.map((p) => [p.id, p]));

      const sanitized = [];
      for (const entry of rawItems.slice(0, 40)) {
        const productId = String(entry?.productId || '').trim();
        const varietyId = String(entry?.varietyId || '').trim();
        const qty = Math.min(25, Math.max(1, Math.floor(Number(entry?.qty) || 0)));
        if (!catalogMap.has(productId) || qty < 1) continue;
        const p = catalogMap.get(productId);
        let name = p.name;
        let unit = p.unit;
        let price = p.price;
        let savedVarietyId = '';
        if (varietyId && Array.isArray(p.varieties)) {
          const found = p.varieties.find((vr) => vr.varietyId === varietyId);
          if (found) {
            name = `${p.name} — ${found.name}`;
            unit = found.unit;
            price = Number(found.price);
            savedVarietyId = found.varietyId;
          }
        }
        sanitized.push({
          productId: p.id,
          varietyId: savedVarietyId,
          name,
          unit,
          price,
          image: p.image,
          qty,
        });
      }

      const { db: firestore } = getServices();
      const now = new Date().toISOString();
      await firestore.collection('carts').doc(req.user.uid).set({
        ownerId: req.user.uid,
        items: sanitized,
        updatedAt: now,
      });
      res.json({ items: sanitized, updatedAt: now });
    } catch (err) {
      console.error('PUT /api/cart error:', err);
      res.status(500).json({ error: 'Unable to save cart.' });
    }
  });

  app.delete('/api/cart', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      await firestore.collection('carts').doc(req.user.uid).set({
        ownerId: req.user.uid,
        items: [],
        updatedAt: new Date().toISOString(),
      });
      res.json({ cleared: true });
    } catch (err) {
      res.status(500).json({ error: 'Unable to clear cart.' });
    }
  });

  app.post('/api/orders/checkout', requireAuth, async (req, res) => {
    try {
      const {
        items,
        promoCode = '',
        paymentMethod,
        paymentDetails = {},
        deliveryAddress = {},
        deliverySlot,
      } = req.body || {};

      // Validate address with upper length bounds
      const recipientName = String(deliveryAddress.name || req.user.name).trim().slice(0, 100);
      const phone = String(deliveryAddress.phone || '').replace(/[^\d+\-\s]/g, '').trim().slice(0, 20);
      const street = String(deliveryAddress.street || '').trim().slice(0, 300);
      const city = String(deliveryAddress.city || '').trim().slice(0, 80);
      const pincode = String(deliveryAddress.pincode || '').replace(/\D/g, '').slice(0, 6);

      // Optional map pin coordinates (GPS / manual search / drag pin)
      let location = null;
      const rawLoc = deliveryAddress.location;
      if (rawLoc && rawLoc.lat !== undefined && rawLoc.lng !== undefined && rawLoc.lat !== null && rawLoc.lng !== null && rawLoc.lat !== '' && rawLoc.lng !== '') {
        const lat = Number(rawLoc.lat);
        const lng = Number(rawLoc.lng);
        if (Number.isFinite(lat) && Number.isFinite(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
          const allowedSources = ['gps', 'manual', 'pin'];
          const source = allowedSources.includes(rawLoc.source) ? rawLoc.source : 'pin';
          location = {
            lat: Number(lat.toFixed(6)),
            lng: Number(lng.toFixed(6)),
            label: String(rawLoc.label || '').trim().slice(0, 240),
            source,
          };
        }
      }

      if (recipientName.length < 2 || street.length < 5 || city.length < 2 || pincode.length !== 6) {
        return res.status(400).json({
          error: 'Please enter a complete delivery name, street address, city, and 6-digit PIN code.',
        });
      }
      if (phone.replace(/\D/g, '').length < 10) {
        return res.status(400).json({
          error: 'Please enter a valid 10-digit mobile number for delivery updates.',
        });
      }
      if (Array.isArray(items) && items.length > 80) {
        return res.status(400).json({ error: 'A maximum of 80 distinct items are allowed per order.' });
      }

      const products = await fetchProductsCatalog();
      const catalogMap = new Map(products.map((p) => [p.id, p]));
      const pricing = calculateCheckoutTotals(items, catalogMap, promoCode);
      const paymentCheck = validatePaymentInput(paymentMethod, paymentDetails);
      const chosenSlot = ALLOWED_SLOTS.includes(deliverySlot) ? deliverySlot : ALLOWED_SLOTS[0];

      await ensureUserProfileAndWelcome(req.user);
      const { db: firestore } = getServices();
      const orderId = generateId('FM');
      const txnId = paymentDetails.razorpay_payment_id
        ? String(paymentDetails.razorpay_payment_id).slice(0, 64)
        : generateId('pay_FM');
      const notifOrderId = generateId('NTF');
      const notifPayId = generateId('NTF');
      const now = new Date().toISOString();

      // Verify Razorpay HMAC signature if live Razorpay secret is configured & signature sent
      if (paymentMethod === 'razorpay' && process.env.RAZORPAY_KEY_SECRET && paymentDetails.razorpay_signature) {
        const expected = crypto
          .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
          .update(`${paymentDetails.razorpay_order_id}|${paymentDetails.razorpay_payment_id}`)
          .digest('hex');
        if (expected !== paymentDetails.razorpay_signature) {
          return res.status(400).json({ error: 'Payment signature verification failed. Please retry.' });
        }
      }

      const partners = [
        { name: 'Vikram Singh', phone: '98XX-XX-4120', vehicle: 'EV Fresh Van' },
        { name: 'Amit Yadav', phone: '98XX-XX-7751', vehicle: 'Insulated Bike Crate' },
        { name: 'Suresh Kumar', phone: '97XX-XX-3094', vehicle: 'FreshMandi Express' },
      ];
      const deliveryPartner = partners[Math.floor(Math.random() * partners.length)];
      const deliveryOtp = generateDeliveryOtp();
      const statusHistory = [
        { status: 'Confirmed', at: now, note: 'Order verified & sent to nearest farm hub.' },
      ];

      const orderDoc = {
        id: orderId,
        ownerId: req.user.uid,
        customerEmail: req.user.email,
        customerName: recipientName,
        customerPhone: phone,
        items: pricing.items,
        subtotal: pricing.subtotal,
        discount: pricing.discount,
        promoCode: pricing.promoCode,
        deliveryFee: pricing.deliveryFee,
        total: pricing.total,
        paymentMethod: paymentCheck.method,
        paymentStatus: paymentCheck.status,
        maskedPayment: paymentCheck.maskedDetail,
        gatewayMode: process.env.RAZORPAY_KEY_ID ? 'razorpay_live' : 'gateway_test',
        transactionId: txnId,
        status: 'Confirmed',
        statusHistory,
        deliveryOtp,
        deliveryPartner,
        rating: null,
        reviewComment: '',
        supportTickets: [],
        deliveryAddress: { name: recipientName, phone, street, city, pincode, ...(location ? { location } : {}) },
        deliverySlot: chosenSlot,
        createdAt: now,
        updatedAt: now,
      };

      const paymentDoc = {
        id: txnId,
        orderId,
        ownerId: req.user.uid,
        amount: pricing.total,
        currency: 'INR',
        method: paymentCheck.method,
        maskedDetail: paymentCheck.maskedDetail,
        status: paymentCheck.paymentRecordStatus,
        createdAt: now,
      };

      const orderNotif = {
        id: notifOrderId,
        ownerId: req.user.uid,
        type: 'order',
        title: `Order ${orderId} Confirmed • OTP ${deliveryOtp}`,
        message: `Fresh basket (${pricing.items.reduce((s, i) => s + i.qty, 0)} item(s)) confirmed for ${chosenSlot}. Partner: ${deliveryPartner.name}.`,
        orderId,
        isRead: false,
        createdAt: now,
      };

      const payNotif = {
        id: notifPayId,
        ownerId: req.user.uid,
        type: 'payment',
        title: paymentCheck.status === 'paid' ? `Payment Received • ₹${pricing.total}` : `Cash on Delivery Selected • ₹${pricing.total}`,
        message:
          paymentCheck.status === 'paid'
            ? `Ref ${txnId} (${paymentCheck.maskedDetail}) succeeded for order ${orderId}.`
            : `Pay ₹${pricing.total} via cash or UPI when your order ${orderId} arrives.`,
        orderId,
        isRead: false,
        createdAt: new Date(Date.now() + 50).toISOString(),
      };

      const batch = firestore.batch();
      batch.set(firestore.collection('orders').doc(orderId), orderDoc);
      batch.set(firestore.collection('payments').doc(txnId), paymentDoc);
      batch.set(firestore.collection('notifications').doc(notifOrderId), orderNotif);
      batch.set(firestore.collection('notifications').doc(notifPayId), payNotif);
      batch.set(firestore.collection('carts').doc(req.user.uid), {
        ownerId: req.user.uid,
        items: [],
        updatedAt: now,
      });
      batch.set(
        firestore.collection('users').doc(req.user.uid),
        {
          displayName: recipientName,
          phone,
          address: street,
          city,
          pincode,
          ...(location ? { lastLocation: location } : {}),
          preferredSlot: chosenSlot,
          updatedAt: now,
        },
        { merge: true }
      );
      await batch.commit();

      return res.status(201).json({
        message: 'Order placed successfully!',
        order: orderDoc,
        payment: paymentDoc,
      });
    } catch (err) {
      console.error('POST /api/orders/checkout error:', err);
      return res.status(err.status || 500).json({ error: err.message || 'Checkout failed. Please try again.' });
    }
  });

  app.get('/api/payments/config', (req, res) => {
    const hasLive = Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
    res.json({
      mode: hasLive ? 'razorpay_live' : 'gateway_test',
      keyId: hasLive ? process.env.RAZORPAY_KEY_ID : '',
      methods: ['upi', 'card', 'netbanking', 'wallet', 'cod'],
    });
  });

  app.post('/api/payments/razorpay/order', requireAuth, async (req, res) => {
    try {
      const { items, promoCode = '' } = req.body || {};
      const products = await fetchProductsCatalog();
      const catalogMap = new Map(products.map((p) => [p.id, p]));
      const pricing = calculateCheckoutTotals(items, catalogMap, promoCode);
      const amountPaise = Math.round(pricing.total * 100);

      if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
        const authBasic = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString('base64');
        const rzRes = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: { Authorization: `Basic ${authBasic}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: amountPaise,
            currency: 'INR',
            receipt: generateId('RCPT'),
          }),
        });
        const rzData = await rzRes.json();
        if (!rzRes.ok) {
          return res.status(502).json({ error: rzData?.error?.description || 'Razorpay order creation failed.' });
        }
        return res.json({
          mode: 'razorpay_live',
          keyId: process.env.RAZORPAY_KEY_ID,
          orderId: rzData.id,
          amount: rzData.amount,
          currency: 'INR',
          pricing,
        });
      }

      return res.json({
        mode: 'gateway_test',
        keyId: '',
        orderId: generateId('order_FM'),
        amount: amountPaise,
        currency: 'INR',
        pricing,
      });
    } catch (err) {
      return res.status(err.status || 500).json({ error: err.message || 'Could not initialize payment gateway.' });
    }
  });

  app.get('/api/orders', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const snap = await firestore.collection('orders').where('ownerId', '==', req.user.uid).get();
      const orders = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      res.json({ count: orders.length, orders });
    } catch (err) {
      console.error('GET /api/orders error:', err);
      res.status(500).json({ error: 'Unable to fetch orders.' });
    }
  });

  app.get('/api/orders/:id', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const doc = await firestore.collection('orders').doc(req.params.id).get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Order not found.' });
      }
      res.json({ order: { id: doc.id, ...doc.data() } });
    } catch (err) {
      res.status(500).json({ error: 'Unable to fetch order.' });
    }
  });

  app.patch('/api/orders/:id/advance', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const ref = firestore.collection('orders').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Order not found.' });
      }
      const order = doc.data();
      if (order.status === 'Cancelled') {
        return res.status(400).json({ error: 'Cancelled orders cannot be updated.' });
      }
      const nextStatus = getNextOrderStatus(order.status);
      if (!nextStatus) {
        return res.json({ order: { id: doc.id, ...order }, message: 'Order is already delivered.' });
      }
      const now = new Date().toISOString();
      const statusNotes = {
        Packed: `Our farm team quality-checked & hygienically packed order ${doc.id}.`,
        'Picked Up': `Delivery partner ${order.deliveryPartner?.name || 'Express Partner'} picked up your chilled crate.`,
        'Out for Delivery': `Your fresh produce (${doc.id}) is nearby! Share OTP ${order.deliveryOtp || ''} at doorstep.`,
        Delivered: `Order ${doc.id} delivered fresh! Rate your basket experience anytime.`,
      };
      const prevHist = Array.isArray(order.statusHistory) ? order.statusHistory : [];
      const updates = {
        status: nextStatus,
        statusHistory: [...prevHist, { status: nextStatus, at: now, note: statusNotes[nextStatus] || '' }],
        updatedAt: now,
      };
      if (nextStatus === 'Delivered' && order.paymentStatus === 'pending_cod') {
        updates.paymentStatus = 'paid';
      }

      const notifId = generateId('NTF');
      const batch = firestore.batch();
      batch.set(ref, updates, { merge: true });
      if (updates.paymentStatus === 'paid' && order.transactionId) {
        batch.set(
          firestore.collection('payments').doc(order.transactionId),
          { status: 'success' },
          { merge: true }
        );
      }
      batch.set(firestore.collection('notifications').doc(notifId), {
        id: notifId,
        ownerId: req.user.uid,
        type: 'delivery',
        title: `Order ${doc.id}: ${nextStatus}`,
        message: statusNotes[nextStatus] || `Order status updated to ${nextStatus}.`,
        orderId: doc.id,
        isRead: false,
        createdAt: now,
      });
      await batch.commit();

      res.json({ order: { id: doc.id, ...order, ...updates }, message: `Status updated to ${nextStatus}.` });
    } catch (err) {
      console.error('PATCH /api/orders/:id/advance error:', err);
      res.status(500).json({ error: 'Unable to update order status.' });
    }
  });

  app.patch('/api/orders/:id/cancel', requireAuth, async (req, res) => {
    try {
      const reason = String(req.body?.reason || 'Changed my mind').trim().slice(0, 200);
      const { db: firestore } = getServices();
      const ref = firestore.collection('orders').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Order not found.' });
      }
      const order = doc.data();
      if (!['Confirmed', 'Packed'].includes(order.status)) {
        return res.status(400).json({ error: 'Orders can only be cancelled before pickup.' });
      }
      const now = new Date().toISOString();
      const prevHist = Array.isArray(order.statusHistory) ? order.statusHistory : [];
      const nextPayStatus = order.paymentStatus === 'paid' ? 'refund_initiated' : 'cancelled';
      const updates = {
        status: 'Cancelled',
        paymentStatus: nextPayStatus,
        cancelReason: reason,
        statusHistory: [...prevHist, { status: 'Cancelled', at: now, note: `Cancelled: ${reason}` }],
        updatedAt: now,
      };
      const notifId = generateId('NTF');
      const batch = firestore.batch();
      batch.set(ref, updates, { merge: true });
      batch.set(firestore.collection('notifications').doc(notifId), {
        id: notifId,
        ownerId: req.user.uid,
        type: 'order',
        title: `Order ${doc.id} Cancelled`,
        message: nextPayStatus === 'refund_initiated'
          ? `Refund of ₹${order.total} initiated to your original payment method (3–5 business days).`
          : `Order ${doc.id} cancelled cleanly. No charge applied.`,
        orderId: doc.id,
        isRead: false,
        createdAt: now,
      });
      await batch.commit();
      res.json({ order: { id: doc.id, ...order, ...updates }, message: 'Order cancelled.' });
    } catch (err) {
      res.status(500).json({ error: 'Unable to cancel order.' });
    }
  });

  app.post('/api/orders/:id/review', requireAuth, async (req, res) => {
    try {
      const rating = Math.round(Number(req.body?.rating));
      const comment = String(req.body?.comment || '').trim().slice(0, 400);
      if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5 stars.' });
      }
      const { db: firestore } = getServices();
      const ref = firestore.collection('orders').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Order not found.' });
      }
      const now = new Date().toISOString();
      const updates = { rating, reviewComment: comment, reviewedAt: now, updatedAt: now };
      await ref.set(updates, { merge: true });
      res.json({ order: { id: doc.id, ...doc.data(), ...updates }, message: 'Thank you for your feedback!' });
    } catch (err) {
      res.status(500).json({ error: 'Unable to save review.' });
    }
  });

  app.post('/api/orders/:id/support', requireAuth, async (req, res) => {
    try {
      const issue = String(req.body?.issue || '').trim().slice(0, 400);
      if (issue.length < 5) {
        return res.status(400).json({ error: 'Please describe your issue in at least 5 characters.' });
      }
      const { db: firestore } = getServices();
      const ref = firestore.collection('orders').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Order not found.' });
      }
      const order = doc.data();
      const now = new Date().toISOString();
      const ticket = { id: generateId('SUP'), issue, status: 'Open', createdAt: now };
      const tickets = Array.isArray(order.supportTickets) ? [...order.supportTickets, ticket] : [ticket];
      const updates = { supportTickets: tickets, updatedAt: now };
      const notifId = generateId('NTF');
      const batch = firestore.batch();
      batch.set(ref, updates, { merge: true });
      batch.set(firestore.collection('notifications').doc(notifId), {
        id: notifId,
        ownerId: req.user.uid,
        type: 'order',
        title: `Support Ticket ${ticket.id}`,
        message: `We received your request for order ${doc.id}: “${issue.slice(0, 80)}”. Our team will assist shortly.`,
        orderId: doc.id,
        isRead: false,
        createdAt: now,
      });
      await batch.commit();
      res.status(201).json({ order: { id: doc.id, ...order, ...updates }, ticket, message: 'Support request submitted!' });
    } catch (err) {
      res.status(500).json({ error: 'Unable to submit support request.' });
    }
  });

  app.get('/api/payments', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const snap = await firestore.collection('payments').where('ownerId', '==', req.user.uid).get();
      const payments = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      res.json({ count: payments.length, payments });
    } catch (err) {
      res.status(500).json({ error: 'Unable to fetch payment receipts.' });
    }
  });

  app.get('/api/notifications', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const snap = await firestore.collection('notifications').where('ownerId', '==', req.user.uid).get();
      const notifications = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      const unreadCount = notifications.filter((n) => !n.isRead).length;
      res.json({ count: notifications.length, unreadCount, notifications });
    } catch (err) {
      res.status(500).json({ error: 'Unable to fetch notifications.' });
    }
  });

  app.patch('/api/notifications/read-all', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const snap = await firestore.collection('notifications').where('ownerId', '==', req.user.uid).get();
      const batch = firestore.batch();
      let updated = 0;
      for (const doc of snap.docs) {
        if (!doc.data().isRead) {
          batch.set(doc.ref, { isRead: true }, { merge: true });
          updated++;
        }
      }
      if (updated > 0) await batch.commit();
      res.json({ updated, message: 'All notifications marked as read.' });
    } catch (err) {
      res.status(500).json({ error: 'Unable to update notifications.' });
    }
  });

  app.patch('/api/notifications/:id/read', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const ref = firestore.collection('notifications').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Notification not found.' });
      }
      await ref.set({ isRead: true }, { merge: true });
      res.json({ notification: { id: doc.id, ...doc.data(), isRead: true } });
    } catch (err) {
      res.status(500).json({ error: 'Unable to mark notification as read.' });
    }
  });

  app.delete('/api/notifications/:id', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const ref = firestore.collection('notifications').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Notification not found.' });
      }
      await ref.delete();
      res.json({ deleted: true });
    } catch (err) {
      res.status(500).json({ error: 'Unable to delete notification.' });
    }
  });

  // --- ALL-INDIA MANDI BHAV (LOCATION-BASED DAILY MARKET PRICES) ---

  const SAMPLE_LISTINGS = [
    {
      id: 'sample-nashik-onion',
      ownerId: 'system-mandi-demo',
      isDemo: true,
      role: 'farmer',
      contactName: 'Ramesh Patil (Sample Farmer)',
      phone: '9822001101',
      state: 'Maharashtra',
      district: 'Nashik',
      mandi: 'Lasalgaon Onion APMC',
      commodityId: 'onion',
      commodityName: 'Red Onion',
      image: '/images/onion.jpg',
      quantityKg: 1200,
      pricePerKg: 23,
      marketModalPerKg: 24,
      qualityGrade: 'Grade A',
      notes: 'Freshly cured dark-red Nashik onions ready for loading today morning.',
      status: 'open',
    },
    {
      id: 'sample-ratnagiri-mango',
      ownerId: 'system-mandi-demo',
      isDemo: true,
      role: 'farmer',
      contactName: 'Sandeep Sawant (Sample Farmer)',
      phone: '9823002202',
      state: 'Maharashtra',
      district: 'Ratnagiri',
      mandi: 'Ratnagiri Alphonso Market',
      commodityId: 'mango',
      commodityName: 'Alphonso Mango',
      image: '/images/mango.jpg',
      quantityKg: 500,
      pricePerKg: 162,
      marketModalPerKg: 165,
      qualityGrade: 'Export Quality',
      notes: 'Zero-carbide wooden crate pack. Available for wholesale dealers.',
      status: 'open',
    },
    {
      id: 'sample-shimla-apple',
      ownerId: 'system-mandi-demo',
      isDemo: true,
      role: 'farmer',
      contactName: 'Mahesh Thakur (Sample Farmer)',
      phone: '9418003303',
      state: 'Himachal Pradesh',
      district: 'Shimla',
      mandi: 'Shimla Bhattakufar Apple Mandi',
      commodityId: 'apple',
      commodityName: 'Shimla Apple',
      image: '/images/apple.jpg',
      quantityKg: 800,
      pricePerKg: 118,
      marketModalPerKg: 121,
      qualityGrade: 'Organic Premium',
      notes: 'Direct orchard harvest, crisp skin, wax-free boxes.',
      status: 'open',
    },
    {
      id: 'sample-azadpur-dealer',
      ownerId: 'system-mandi-demo',
      isDemo: true,
      role: 'dealer',
      contactName: 'Gupta Fresh Traders (Sample Dealer)',
      phone: '9811004404',
      state: 'Delhi',
      district: 'North Delhi',
      mandi: 'Azadpur APMC Mandi (Asia Largest)',
      commodityId: 'tomato',
      commodityName: 'Tomato',
      image: '/images/tomato.jpg',
      quantityKg: 2500,
      pricePerKg: 27,
      marketModalPerKg: 26.8,
      qualityGrade: 'Grade A',
      notes: 'Buying daily farm lots of firm hybrid tomatoes with instant UPI/bank payout.',
      status: 'open',
    },
    {
      id: 'sample-agra-potato',
      ownerId: 'system-mandi-demo',
      isDemo: true,
      role: 'dealer',
      contactName: 'Braj Agro Commission (Sample Dealer)',
      phone: '9756005505',
      state: 'Uttar Pradesh',
      district: 'Agra',
      mandi: 'Agra Sikandra Potato Mandi',
      commodityId: 'potato',
      commodityName: 'Potato',
      image: '/images/potato.jpg',
      quantityKg: 4000,
      pricePerKg: 16.5,
      marketModalPerKg: 16,
      qualityGrade: 'Grade A',
      notes: 'Seeking bulk clean thin-skin potato suppliers for cold-chain dispatch.',
      status: 'open',
    },
    {
      id: 'sample-kolar-tomato',
      ownerId: 'system-mandi-demo',
      isDemo: true,
      role: 'farmer',
      contactName: 'Venkatesh Gowda (Sample Farmer)',
      phone: '9845006606',
      state: 'Karnataka',
      district: 'Kolar',
      mandi: 'Kolar Tomato APMC',
      commodityId: 'tomato',
      commodityName: 'Tomato',
      image: '/images/tomato.jpg',
      quantityKg: 1500,
      pricePerKg: 24.5,
      marketModalPerKg: 25.5,
      qualityGrade: 'Grade A',
      notes: 'High-brix polyhouse tomatoes, crate packing arranged at mandi.',
      status: 'open',
    },
  ];

  let listingsSeedPromise = null;
  async function ensureSampleListingsSeeded() {
    if (skipSeed || listingsSeedPromise) return listingsSeedPromise;
    listingsSeedPromise = (async () => {
      try {
        const { db: firestore } = getServices();
        const snap = await firestore.collection('listings').limit(1).get();
        if (!snap.empty) return;
        const batch = firestore.batch();
        const now = new Date().toISOString();
        for (const item of SAMPLE_LISTINGS) {
          batch.set(firestore.collection('listings').doc(item.id), {
            ...item,
            createdAt: now,
            updatedAt: now,
          });
        }
        await batch.commit();
      } catch (err) {
        listingsSeedPromise = null;
        console.error('Sample listings seed failed:', err?.message || err);
      }
    })();
    return listingsSeedPromise;
  }

  async function tryDecodeOptionalAuth(req) {
    const authHeader = String(req.headers.authorization || '');
    if (!authHeader.startsWith('Bearer ')) return null;
    const token = authHeader.slice(7).trim();
    if (!token || token.split('.').length !== 3) return null;
    try {
      const { adminAuth: authService } = getServices();
      const decoded = await authService.verifyIdToken(token);
      return { uid: decoded.uid, email: decoded.email || '', name: decoded.name || 'Trader' };
    } catch {
      return null;
    }
  }

  app.get('/api/mandi/locations', (req, res) => {
    res.json({
      stateCount: INDIAN_STATES.length,
      states: INDIAN_STATES,
      locations: INDIA_MANDI_DATA,
      commodities: MANDI_COMMODITIES,
    });
  });

  app.get('/api/mandi/prices', async (req, res) => {
    try {
      const state = String(req.query.state || 'Maharashtra').trim();
      const stateObj = INDIA_MANDI_DATA[state];
      if (!stateObj) {
        return res.status(400).json({ error: `Unknown state/UT: "${state}".` });
      }
      const districtNames = Object.keys(stateObj.districts);
      const district = String(req.query.district || districtNames[0]).trim();
      const mandiNames = stateObj.districts[district];
      if (!Array.isArray(mandiNames) || mandiNames.length === 0) {
        return res.status(400).json({ error: `Unknown district "${district}" in ${state}.` });
      }
      const mandi = String(req.query.mandi || mandiNames[0]).trim();
      if (!mandiNames.includes(mandi)) {
        return res.status(400).json({ error: `Unknown mandi "${mandi}" in ${district}, ${state}.` });
      }

      const { db: firestore } = getServices();
      const snap = await firestore
        .collection('mandi_prices')
        .where('state', '==', state)
        .get();
      const overridesMap = new Map();
      for (const d of snap.docs) {
        const row = d.data();
        if (row.district === district && row.mandi === mandi) {
          overridesMap.set(d.id, { id: d.id, ...row });
        }
      }

      let rates = buildBaselineMandiRates(state, district, mandi, overridesMap);
      const cat = String(req.query.category || 'all').trim().toLowerCase();
      if (cat === 'vegetable' || cat === 'fruit') {
        rates = rates.filter((r) => r.category === cat);
      }
      const search = String(req.query.search || '').trim().toLowerCase();
      if (search) {
        rates = rates.filter(
          (r) =>
            r.commodityName.toLowerCase().includes(search) ||
            (r.hindiName || '').toLowerCase().includes(search)
        );
      }

      res.json({
        state,
        district,
        mandi,
        districts: districtNames,
        mandis: mandiNames,
        count: rates.length,
        rates,
      });
    } catch (err) {
      console.error('GET /api/mandi/prices error:', err);
      res.status(500).json({ error: 'Unable to load mandi prices.' });
    }
  });

  app.put('/api/mandi/prices', requireAuth, async (req, res) => {
    try {
      const state = String(req.body?.state || '').trim();
      const district = String(req.body?.district || '').trim();
      const mandi = String(req.body?.mandi || '').trim();
      const commodityId = String(req.body?.commodityId || '').trim().toLowerCase();

      if (!isValidMandiLocation(state, district, mandi)) {
        return res.status(400).json({ error: 'Please select a valid State, District, and Mandi.' });
      }
      const commodity = MANDI_COMMODITIES.find((c) => c.id === commodityId);
      if (!commodity) {
        return res.status(400).json({ error: 'Please select a valid vegetable or fruit commodity.' });
      }

      const validated = validateMandiPriceUpdate(req.body);
      const { db: firestore } = getServices();
      const priceId = slugifyMandiKey(state, district, mandi, commodityId);
      const ref = firestore.collection('mandi_prices').doc(priceId);
      const existingSnap = await ref.get();
      const baseline = buildBaselineMandiRates(state, district, mandi).find((r) => r.commodityId === commodityId);
      const previousModal = existingSnap.exists
        ? Number(existingSnap.data().modalPrice || baseline?.modalPrice || validated.modalPrice)
        : Number(baseline?.modalPrice || validated.modalPrice);

      const now = new Date().toISOString();
      const record = {
        id: priceId,
        state,
        district,
        mandi,
        commodityId,
        minPrice: validated.minPrice,
        modalPrice: validated.modalPrice,
        maxPrice: validated.maxPrice,
        previousModal,
        updatedByUid: req.user.uid,
        updatedByName: req.user.name,
        updatedByRole: validated.updatedByRole,
        updatedAt: now,
      };

      const notifId = generateId('NTF');
      const batch = firestore.batch();
      batch.set(ref, record);
      batch.set(firestore.collection('notifications').doc(notifId), {
        id: notifId,
        ownerId: req.user.uid,
        type: 'mandi',
        title: `Mandi Price Updated • ${commodity.name}`,
        message: `${mandi} (${district}, ${state}): ₹${validated.modalPrice}/qtl (₹${(validated.modalPrice / 100).toFixed(2)}/kg) saved for today.`,
        orderId: '',
        dealId: '',
        isRead: false,
        createdAt: now,
      });
      await batch.commit();

      const changePct = previousModal > 0 ? Number((((validated.modalPrice - previousModal) / previousModal) * 100).toFixed(1)) : 0;
      res.json({
        message: `Daily mandi price updated for ${commodity.name} at ${mandi}.`,
        rate: {
          ...record,
          commodityName: commodity.name,
          hindiName: commodity.hindiName,
          category: commodity.category,
          image: commodity.image,
          unit: commodity.unit,
          modalPerKg: Number((validated.modalPrice / 100).toFixed(2)),
          changePct,
          isLiveUpdated: true,
        },
      });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'Could not update mandi price.' });
    }
  });

  // --- FARMER & DEALER CONTACT BOARD ---

  app.get('/api/trade/listings', async (req, res) => {
    try {
      await ensureSampleListingsSeeded();
      const optionalUser = await tryDecodeOptionalAuth(req);
      const { db: firestore } = getServices();
      const snap = await firestore.collection('listings').get();
      let listings = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

      const role = String(req.query.role || 'all').trim().toLowerCase();
      if (role === 'farmer' || role === 'dealer') listings = listings.filter((l) => l.role === role);
      const state = String(req.query.state || '').trim();
      if (state && state !== 'all') listings = listings.filter((l) => l.state === state);
      const district = String(req.query.district || '').trim();
      if (district && district !== 'all') listings = listings.filter((l) => l.district === district);
      const commodity = String(req.query.commodity || '').trim().toLowerCase();
      if (commodity && commodity !== 'all') listings = listings.filter((l) => l.commodityId === commodity);

      // Protect trader contact phone numbers from unauthenticated visitors
      listings = listings.map((l) => ({
        ...l,
        phone: optionalUser ? l.phone : maskPhoneNumber(l.phone),
        phoneMasked: !optionalUser,
      }));

      res.json({ count: listings.length, listings });
    } catch (err) {
      console.error('GET /api/trade/listings error:', err);
      res.status(500).json({ error: 'Unable to load farmer & dealer listings.' });
    }
  });

  app.post('/api/trade/listings', requireAuth, async (req, res) => {
    try {
      const state = String(req.body?.state || '').trim();
      const district = String(req.body?.district || '').trim();
      const mandi = String(req.body?.mandi || '').trim();
      const commodityId = String(req.body?.commodityId || '').trim().toLowerCase();

      if (!isValidMandiLocation(state, district, mandi)) {
        return res.status(400).json({ error: 'Please select a valid State, District, and Mandi.' });
      }
      const commodity = MANDI_COMMODITIES.find((c) => c.id === commodityId);
      if (!commodity) {
        return res.status(400).json({ error: 'Please select a valid vegetable or fruit.' });
      }

      const valid = validateTradeListing(req.body);
      const { db: firestore } = getServices();
      const priceId = slugifyMandiKey(state, district, mandi, commodityId);
      const ovSnap = await firestore.collection('mandi_prices').doc(priceId).get();
      const overridesMap = new Map();
      if (ovSnap.exists) overridesMap.set(priceId, ovSnap.data());
      const mandiRate = buildBaselineMandiRates(state, district, mandi, overridesMap).find((r) => r.commodityId === commodityId);
      const marketModalPerKg = mandiRate ? mandiRate.modalPerKg : Number((commodity.baseModal / 100).toFixed(2));

      const id = generateId('LST');
      const now = new Date().toISOString();
      const listing = {
        id,
        ownerId: req.user.uid,
        isDemo: false,
        ...valid,
        state,
        district,
        mandi,
        commodityId,
        commodityName: commodity.name,
        image: commodity.image,
        marketModalPerKg,
        status: 'open',
        createdAt: now,
        updatedAt: now,
      };

      const notifId = generateId('NTF');
      const batch = firestore.batch();
      batch.set(firestore.collection('listings').doc(id), listing);
      batch.set(firestore.collection('notifications').doc(notifId), {
        id: notifId,
        ownerId: req.user.uid,
        type: 'deal',
        title: `Listing Posted • ${commodity.name}`,
        message: `Your ${valid.role} post for ${valid.quantityKg} kg at ₹${valid.pricePerKg}/kg in ${mandi} is now live.`,
        orderId: '',
        dealId: '',
        isRead: false,
        createdAt: now,
      });
      await batch.commit();

      res.status(201).json({ message: 'Contact listing published successfully!', listing });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'Could not create listing.' });
    }
  });

  app.delete('/api/trade/listings/:id', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const ref = firestore.collection('listings').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists || doc.data().ownerId !== req.user.uid) {
        return res.status(404).json({ error: 'Listing not found or unauthorized.' });
      }
      await ref.delete();
      res.json({ deleted: true });
    } catch (err) {
      res.status(500).json({ error: 'Unable to delete listing.' });
    }
  });

  // --- FARMER <-> DEALER DEALS, NOTIFICATIONS & SECURE PAYMENT SETTLEMENT ---

  app.get('/api/deals', requireAuth, async (req, res) => {
    try {
      const { db: firestore } = getServices();
      const [initSnap, cpSnap] = await Promise.all([
        firestore.collection('deals').where('initiatorId', '==', req.user.uid).get(),
        firestore.collection('deals').where('counterpartyId', '==', req.user.uid).get(),
      ]);
      const byId = new Map();
      for (const d of [...initSnap.docs, ...cpSnap.docs]) {
        byId.set(d.id, { id: d.id, ...d.data() });
      }
      const deals = [...byId.values()].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      res.json({ count: deals.length, deals });
    } catch (err) {
      console.error('GET /api/deals error:', err);
      res.status(500).json({ error: 'Unable to load deals.' });
    }
  });

  app.post('/api/deals', requireAuth, async (req, res) => {
    try {
      const listingId = String(req.body?.listingId || '').trim();
      if (!listingId) {
        return res.status(400).json({ error: 'listingId is required.' });
      }
      const { db: firestore } = getServices();
      const listingDoc = await firestore.collection('listings').doc(listingId).get();
      if (!listingDoc.exists) {
        return res.status(404).json({ error: 'Listing not found.' });
      }
      const listing = listingDoc.data();
      if (listing.ownerId === req.user.uid) {
        return res.status(400).json({ error: 'You cannot make a deal offer on your own listing.' });
      }
      if (listing.status !== 'open') {
        return res.status(400).json({ error: 'This listing is no longer open for new deals.' });
      }

      const proposal = validateDealProposal(req.body, listing);
      const initiatorRole = listing.role === 'farmer' ? 'dealer' : 'farmer';
      const dealId = generateId('DL');
      const now = new Date().toISOString();

      // Demo sample listings auto-accept so a user testing the live app can immediately experience
      // deal acceptance notification + secure payment settlement end-to-end!
      const autoAccept = Boolean(listing.isDemo);

      const deal = {
        id: dealId,
        listingId,
        initiatorId: req.user.uid,
        initiatorName: req.user.name,
        initiatorRole,
        counterpartyId: listing.ownerId,
        counterpartyName: listing.contactName,
        counterpartyRole: listing.role,
        commodityId: listing.commodityId,
        commodityName: listing.commodityName,
        image: listing.image || '',
        state: listing.state,
        district: listing.district,
        mandi: listing.mandi,
        marketModalPerKg: listing.marketModalPerKg || proposal.offeredPricePerKg,
        quantityKg: proposal.quantityKg,
        offeredPricePerKg: proposal.offeredPricePerKg,
        totalAmount: proposal.totalAmount,
        status: autoAccept ? 'accepted' : 'proposed',
        paymentStatus: 'unpaid',
        transactionId: '',
        maskedPayment: '',
        message: proposal.message,
        isDemo: autoAccept,
        createdAt: now,
        updatedAt: now,
      };

      const batch = firestore.batch();
      batch.set(firestore.collection('deals').doc(dealId), deal);

      const initNotifId = generateId('NTF');
      batch.set(firestore.collection('notifications').doc(initNotifId), {
        id: initNotifId,
        ownerId: req.user.uid,
        type: 'deal',
        title: autoAccept ? `Deal Accepted! (${dealId})` : `Deal Offer Sent (${dealId})`,
        message: autoAccept
          ? `${listing.contactName} accepted ${proposal.quantityKg} kg ${listing.commodityName} at ₹${proposal.offeredPricePerKg}/kg (₹${proposal.totalAmount}). Proceed to secure payment.`
          : `Sent offer for ${proposal.quantityKg} kg ${listing.commodityName} at ₹${proposal.offeredPricePerKg}/kg to ${listing.contactName}.`,
        orderId: '',
        dealId,
        isRead: false,
        createdAt: now,
      });

      if (!autoAccept) {
        const cpNotifId = generateId('NTF');
        batch.set(firestore.collection('notifications').doc(cpNotifId), {
          id: cpNotifId,
          ownerId: listing.ownerId,
          type: 'deal',
          title: `New Deal Offer from ${req.user.name}`,
          message: `${req.user.name} (${initiatorRole}) offered ₹${proposal.offeredPricePerKg}/kg for ${proposal.quantityKg} kg ${listing.commodityName} (₹${proposal.totalAmount}).`,
          orderId: '',
          dealId,
          isRead: false,
          createdAt: new Date(Date.now() + 20).toISOString(),
        });
      }

      await batch.commit();
      res.status(201).json({
        message: autoAccept
          ? 'Sample deal instantly accepted! Complete secure payment to settle.'
          : 'Deal offer sent! Both parties received notifications.',
        deal,
      });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'Could not create deal.' });
    }
  });

  app.patch('/api/deals/:id/respond', requireAuth, async (req, res) => {
    try {
      const action = String(req.body?.action || '').trim().toLowerCase();
      if (!['accept', 'reject'].includes(action)) {
        return res.status(400).json({ error: 'Action must be "accept" or "reject".' });
      }
      const { db: firestore } = getServices();
      const ref = firestore.collection('deals').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists) {
        return res.status(404).json({ error: 'Deal not found.' });
      }
      const deal = doc.data();
      if (deal.counterpartyId !== req.user.uid) {
        return res.status(403).json({ error: 'Only the receiving farmer or dealer can respond to this offer.' });
      }
      if (deal.status !== 'proposed') {
        return res.status(400).json({ error: `Deal cannot be updated from status "${deal.status}".` });
      }

      const nextStatus = action === 'accept' ? 'accepted' : 'rejected';
      const now = new Date().toISOString();
      const batch = firestore.batch();
      batch.set(ref, { status: nextStatus, updatedAt: now }, { merge: true });

      const initNotifId = generateId('NTF');
      batch.set(firestore.collection('notifications').doc(initNotifId), {
        id: initNotifId,
        ownerId: deal.initiatorId,
        type: 'deal',
        title: action === 'accept' ? `Deal Accepted • ${deal.id}` : `Deal Declined • ${deal.id}`,
        message:
          action === 'accept'
            ? `${req.user.name} accepted your offer of ₹${deal.offeredPricePerKg}/kg for ${deal.quantityKg} kg ${deal.commodityName}. Ready for secure payment (₹${deal.totalAmount}).`
            : `${req.user.name} declined your deal offer for ${deal.commodityName}.`,
        orderId: '',
        dealId: deal.id,
        isRead: false,
        createdAt: now,
      });

      const cpNotifId = generateId('NTF');
      batch.set(firestore.collection('notifications').doc(cpNotifId), {
        id: cpNotifId,
        ownerId: req.user.uid,
        type: 'deal',
        title: action === 'accept' ? `Deal Confirmed • ${deal.id}` : `Offer Declined • ${deal.id}`,
        message:
          action === 'accept'
            ? `You accepted ${deal.initiatorName}'s deal (${deal.quantityKg} kg ${deal.commodityName}, ₹${deal.totalAmount}).`
            : `You declined ${deal.initiatorName}'s offer for ${deal.commodityName}.`,
        orderId: '',
        dealId: deal.id,
        isRead: false,
        createdAt: new Date(Date.now() + 20).toISOString(),
      });

      await batch.commit();
      res.json({ message: `Deal ${nextStatus}. Both parties notified.`, deal: { ...deal, status: nextStatus, updatedAt: now } });
    } catch (err) {
      res.status(500).json({ error: 'Unable to respond to deal.' });
    }
  });

  app.post('/api/deals/:id/pay', requireAuth, async (req, res) => {
    try {
      const { paymentMethod, paymentDetails = {} } = req.body || {};
      const { db: firestore } = getServices();
      const ref = firestore.collection('deals').doc(req.params.id);
      const doc = await ref.get();
      if (!doc.exists) {
        return res.status(404).json({ error: 'Deal not found.' });
      }
      const deal = doc.data();
      if (deal.initiatorId !== req.user.uid && deal.counterpartyId !== req.user.uid) {
        return res.status(403).json({ error: 'You are not authorized to pay for this deal.' });
      }
      if (deal.status !== 'accepted') {
        return res.status(400).json({ error: 'Only accepted deals can be paid and settled.' });
      }
      if (deal.paymentStatus === 'paid') {
        return res.status(400).json({ error: 'This deal has already been paid and settled.' });
      }

      const paymentCheck = validatePaymentInput(paymentMethod, paymentDetails);
      const txnId = generateId('TXNDL');
      const now = new Date().toISOString();
      const authoritativeTotal = Math.round(Number(deal.quantityKg) * Number(deal.offeredPricePerKg));

      const paymentDoc = {
        id: txnId,
        orderId: deal.id,
        dealId: deal.id,
        ownerId: req.user.uid,
        amount: authoritativeTotal,
        currency: 'INR',
        method: paymentCheck.method,
        maskedDetail: paymentCheck.maskedDetail,
        status: paymentCheck.paymentRecordStatus,
        createdAt: now,
      };

      const dealUpdates = {
        status: 'settled',
        paymentStatus: paymentCheck.status,
        transactionId: txnId,
        maskedPayment: paymentCheck.maskedDetail,
        updatedAt: now,
      };

      const batch = firestore.batch();
      batch.set(ref, dealUpdates, { merge: true });
      batch.set(firestore.collection('payments').doc(txnId), paymentDoc);

      const otherUid = deal.initiatorId === req.user.uid ? deal.counterpartyId : deal.initiatorId;
      const payerNotifId = generateId('NTF');
      batch.set(firestore.collection('notifications').doc(payerNotifId), {
        id: payerNotifId,
        ownerId: req.user.uid,
        type: 'payment',
        title: `Deal Payment Settled • ₹${authoritativeTotal}`,
        message: `Ref ${txnId} (${paymentCheck.maskedDetail}) completed for deal ${deal.id} (${deal.quantityKg} kg ${deal.commodityName}).`,
        orderId: '',
        dealId: deal.id,
        isRead: false,
        createdAt: now,
      });

      if (otherUid && otherUid !== 'system-mandi-demo') {
        const sellerNotifId = generateId('NTF');
        batch.set(firestore.collection('notifications').doc(sellerNotifId), {
          id: sellerNotifId,
          ownerId: otherUid,
          type: 'payment',
          title: `Deal Settled & Paid • ₹${authoritativeTotal}`,
          message: `${req.user.name} settled deal ${deal.id} (${deal.quantityKg} kg ${deal.commodityName}) via ${paymentCheck.maskedDetail}. Ref: ${txnId}.`,
          orderId: '',
          dealId: deal.id,
          isRead: false,
          createdAt: new Date(Date.now() + 20).toISOString(),
        });
      }

      await batch.commit();
      res.json({
        message: 'Deal payment settled securely! Both parties notified.',
        deal: { ...deal, ...dealUpdates },
        payment: paymentDoc,
      });
    } catch (err) {
      res.status(err.status || 500).json({ error: err.message || 'Deal payment failed.' });
    }
  });

  // Unknown API route -> JSON 404
  app.use('/api', (req, res) => {
    res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.originalUrl}` });
  });

  // Static files
  app.use(express.static(path.join(__dirname, '..', 'frontend', 'public'), { extensions: ['html'] }));

  // SPA fallback for client routes
  app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'frontend', 'public', 'index.html'));
  });

  return app;
}

const isMainModule = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isMainModule) {
  const PORT = Number(process.env.PORT) || 8080;
  const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
  createApp()
    .then((app) => {
      app.listen(PORT, host, () => {
        console.log(`FreshMandi running at http://localhost:${PORT}`);
        ensureCatalogSeeded().catch(() => {});
      });
    })
    .catch((err) => {
      console.error('Failed to start FreshMandi server:', err);
      process.exit(1);
    });
}
