import {
  auth,
  db,
  onAuthStateChanged,
  signInWithGoogle,
  signOutUser,
  getStandaloneUrl,
  collection,
  query,
  where,
  onSnapshot,
  handleFirestoreError,
  OperationType,
} from './firebase-client.js';
import { renderMandiView, renderTradeView, renderMandiModals } from './mandi-trade.js';
import { renderProduceCard, renderVarietyModal, renderEnhancedReceipt, renderAdminOverview } from './store-views.js';
import { mountCheckoutMap, destroyCheckoutMap, reverseGeocode, searchLocations } from './checkout-map.js';

// Crisp inline Lucide-style icons
const ICONS = {
  leaf: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  home: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  bell: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  bag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  user: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  logout: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  login: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>`,
  star: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  truck: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
  spark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  card: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
  smartphone: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  bank: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  cash: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  code: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  google: `<svg width="19" height="19" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.6h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A11.9 11.9 0 0 0 12 0 12 12 0 0 0 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>`,
  package: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  tag: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,
  chart: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>`,
  handshake: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>`,
  phone: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
};

const DELIVERY_SLOTS = [
  'Morning (7:00 – 10:00 AM)',
  'Midday (12:00 – 3:00 PM)',
  'Evening (5:00 – 8:00 PM)',
];

const ORDER_STEPS = ['Confirmed', 'Packed', 'Picked Up', 'Out for Delivery', 'Delivered'];

const state = {
  route: 'home', // home | mandi | trade | login | checkout | receipt | notifications | profile | api
  authReady: false,
  user: null,
  profile: null,
  isAdmin: false,
  admin: null,
  gatewayMode: 'gateway_test',
  authError: null,
  showOpenInBrowser: false,
  pendingAction: null,

  categories: [],
  products: [],
  loadingProducts: true,
  search: '',
  groupFilter: 'all', // all | vegetable | fruit
  category: 'all',
  organicOnly: false,
  sort: 'featured',

  cart: [],
  cartOpen: false,
  promoCode: '',
  promoError: '',

  notifications: [],
  notifFilter: 'all',
  notifOpen: false,
  accountMenuOpen: false,

  orders: [],
  payments: [],
  activeReceipt: null,
  profileTab: 'details', // details | orders | payments
  selectedProduct: null,

  // All-India Mandi Bhav state
  mandi: {
    loaded: false,
    loading: false,
    states: [],
    locations: {},
    commodities: [],
    state: 'Maharashtra',
    district: 'Nashik',
    mandi: 'Lasalgaon Onion APMC',
    category: 'all',
    search: '',
    rates: [],
    editingRate: null,
  },

  // Farmer & Dealer Connect state
  trade: {
    tab: 'board', // board | deals
    roleFilter: 'all',
    stateFilter: 'all',
    commodityFilter: 'all',
    listings: [],
    deals: [],
    loading: false,
    postOpen: false,
    dealListing: null,
    payDeal: null,
    payMethod: 'upi',
    payUpi: '',
    payCardNum: '',
    payCardExp: '',
    payCardCvv: '',
    payBank: 'HDFC Bank',
    payError: '',
    payProcessing: false,
  },

  checkout: {
    name: '',
    phone: '',
    street: '',
    city: '',
    pincode: '',
    location: null,
    mapQuery: '',
    mapResults: [],
    mapStatus: '',
    mapLoading: false,
    slot: DELIVERY_SLOTS[0],
    method: 'upi',
    upiId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardBrand: 'Visa',
    bank: 'HDFC Bank',
    processing: false,
    error: '',
  },

  apiLab: {
    loading: false,
    results: [],
    selected: null,
  },
};

let unsubNotifs = null;
let unsubOrders = null;
let unsubCart = null;

function esc(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatINR(num) {
  return '₹' + Math.round(Number(num || 0)).toLocaleString('en-IN');
}

function formatTime(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

function toast(msg, type = 'ok') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type === 'error' ? 'error' : ''}`;
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.2s';
    setTimeout(() => el.remove(), 220);
  }, 3000);
}

async function apiFetch(url, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (auth.currentUser) {
    const token = await auth.currentUser.getIdToken();
    headers.Authorization = `Bearer ${token}`;
  }
  const t0 = performance.now();
  const res = await fetch(url, { ...options, headers });
  const latency = Math.round(performance.now() - t0);
  let data = {};
  try {
    data = await res.json();
  } catch {
    data = {};
  }
  return { ok: res.ok, status: res.status, latency, data };
}

function computeCartTotals() {
  const subtotal = state.cart.reduce((s, item) => s + Number(item.price) * Number(item.qty), 0);
  let discount = 0;
  const code = state.promoCode.trim().toUpperCase();
  if (code === 'FRESH10' && subtotal >= 150) {
    discount = Math.min(Math.round(subtotal * 0.1), 150);
  } else if (code === 'MANDI50' && subtotal >= 299) {
    discount = 50;
  }
  const after = Math.max(0, subtotal - discount);
  const deliveryFee = after === 0 ? 0 : after >= 299 ? 0 : 29;
  const total = after + deliveryFee;
  const itemCount = state.cart.reduce((s, item) => s + Number(item.qty), 0);
  return { subtotal, discount, deliveryFee, total, itemCount, validPromo: discount > 0 ? code : '' };
}

function clearSubscriptions() {
  if (unsubNotifs) { unsubNotifs(); unsubNotifs = null; }
  if (unsubOrders) { unsubOrders(); unsubOrders = null; }
  if (unsubCart) { unsubCart(); unsubCart = null; }
}

function attachUserListeners(user) {
  clearSubscriptions();

  // Notifications realtime listener scoped to ownerId
  const nq = query(collection(db, 'notifications'), where('ownerId', '==', user.uid));
  unsubNotifs = onSnapshot(
    nq,
    (snap) => {
      state.notifications = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      render();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'notifications')
  );

  // Orders realtime listener scoped to ownerId
  const oq = query(collection(db, 'orders'), where('ownerId', '==', user.uid));
  unsubOrders = onSnapshot(
    oq,
    (snap) => {
      state.orders = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      if (state.activeReceipt) {
        const latest = state.orders.find((o) => o.id === state.activeReceipt.id);
        if (latest) state.activeReceipt = latest;
      }
      render();
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'orders')
  );
}

async function loadInitialCatalog() {
  state.loadingProducts = true;
  try {
    const [catRes, prodRes, payCfg] = await Promise.all([
      apiFetch('/api/categories'),
      apiFetch('/api/products'),
      apiFetch('/api/payments/config'),
    ]);
    if (catRes.ok && catRes.data.categories) state.categories = catRes.data.categories;
    if (prodRes.ok && prodRes.data.products) state.products = prodRes.data.products;
    if (payCfg.ok && payCfg.data.mode) state.gatewayMode = payCfg.data.mode;
  } catch (err) {
    toast('Could not load today’s catalog. Please retry.', 'error');
  } finally {
    state.loadingProducts = false;
    render();
  }
}

async function loadAdminOverview() {
  if (!state.isAdmin || !auth.currentUser) return;
  const res = await apiFetch('/api/admin/overview');
  if (res.ok) {
    state.admin = res.data;
    render();
  }
}

async function syncUserData() {
  if (!auth.currentUser) return;
  const verifyRes = await apiFetch('/api/auth/verify', { method: 'POST' });
  if (verifyRes.ok && verifyRes.data.profile) {
    state.profile = verifyRes.data.profile;
    state.isAdmin = Boolean(verifyRes.data.isAdmin);
    prefillCheckoutFromProfile();
  }
  const [cartRes, payRes] = await Promise.all([
    apiFetch('/api/cart'),
    apiFetch('/api/payments'),
  ]);
  if (cartRes.ok && Array.isArray(cartRes.data.items)) state.cart = cartRes.data.items;
  if (payRes.ok && Array.isArray(payRes.data.payments)) state.payments = payRes.data.payments;
  if (state.isAdmin) loadAdminOverview();
  render();
}

function prefillCheckoutFromProfile() {
  const p = state.profile || {};
  state.checkout.name = state.checkout.name || p.displayName || state.user?.displayName || '';
  state.checkout.phone = state.checkout.phone || p.phone || '';
  state.checkout.street = state.checkout.street || p.address || '';
  state.checkout.city = state.checkout.city || p.city || '';
  state.checkout.pincode = state.checkout.pincode || p.pincode || '';
  state.checkout.location = state.checkout.location || p.lastLocation || null;
  state.checkout.slot = p.preferredSlot || state.checkout.slot || DELIVERY_SLOTS[0];
}

let cartSaveTimer = null;
function persistCart() {
  if (!auth.currentUser) return;
  clearTimeout(cartSaveTimer);
  cartSaveTimer = setTimeout(async () => {
    try {
      await apiFetch('/api/cart', {
        method: 'PUT',
        body: JSON.stringify({ items: state.cart }),
      });
    } catch {
      // handled silently; server verifies on checkout
    }
  }, 220);
}

async function handleSignIn(afterRoute = null) {
  state.authError = null;
  state.showOpenInBrowser = false;
  const inIframe = window.self !== window.top;
  try {
    const cred = await signInWithGoogle();
    toast(`Welcome, ${cred.user.displayName || 'Customer'}!`);
    await syncUserData();
    if (state.pendingAction) {
      const fn = state.pendingAction;
      state.pendingAction = null;
      await fn();
    } else if (afterRoute) {
      navigate(afterRoute);
    } else if (state.route === 'login') {
      navigate('home');
    }
  } catch (err) {
    const code = err?.code || '';
    if (code === 'auth/unauthorized-domain') {
      state.showOpenInBrowser = true;
      state.authError = `This domain (${window.location.hostname}) is not authorized for Google Sign-In yet. Add it in Firebase Console → Authentication → Settings → Authorized domains, OR sign in directly on the official FreshMandi URL below.`;
    } else if (
      inIframe ||
      ['auth/popup-blocked', 'auth/popup-closed-by-user', 'auth/cancelled-popup-request'].includes(code)
    ) {
      state.showOpenInBrowser = true;
      state.authError = 'Google Sign-In popup was blocked or closed. Please allow popups or open in a new browser tab.';
    } else {
      state.authError = err?.message || 'Sign-in could not be completed. Please try again.';
    }
    toast('Sign-in needs attention.', 'error');
    render();
  }
}

async function handleLogout() {
  try {
    clearSubscriptions();
    await signOutUser();
    state.user = null;
    state.profile = null;
    state.cart = [];
    state.notifications = [];
    state.orders = [];
    state.payments = [];
    state.activeReceipt = null;
    state.cartOpen = false;
    state.notifOpen = false;
    state.accountMenuOpen = false;
    toast('You have been logged out safely.');
    navigate('home');
  } catch (err) {
    toast('Could not log out right now.', 'error');
  }
}

function navigate(route) {
  state.route = route;
  state.notifOpen = false;
  state.accountMenuOpen = false;
  if (route === 'checkout' && !state.user) {
    state.route = 'login';
    state.pendingAction = () => navigate('checkout');
  }
  if ((route === 'profile' || route === 'notifications') && !state.user) {
    state.route = 'login';
    state.pendingAction = () => navigate(route);
  }
  if (window.location.hash !== `#${state.route}`) {
    history.replaceState(null, '', `#${state.route}`);
  }
  if (state.route === 'mandi') {
    ensureMandiLoaded();
  } else if (state.route === 'trade') {
    ensureMandiLoaded(false).then(() => loadTradeData());
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
  render();
}

async function ensureMandiLoaded(fetchRates = true) {
  if (!state.mandi.loaded) {
    state.mandi.loading = true;
    const res = await apiFetch('/api/mandi/locations');
    if (res.ok && res.data.states) {
      state.mandi.states = res.data.states;
      state.mandi.locations = res.data.locations || {};
      state.mandi.commodities = res.data.commodities || [];
      state.mandi.loaded = true;
      if (!state.mandi.locations[state.mandi.state]) {
        state.mandi.state = res.data.states[0];
      }
      const dNames = Object.keys(state.mandi.locations[state.mandi.state]?.districts || {});
      if (!dNames.includes(state.mandi.district)) state.mandi.district = dNames[0];
      const yNames = state.mandi.locations[state.mandi.state]?.districts?.[state.mandi.district] || [];
      if (!yNames.includes(state.mandi.mandi)) state.mandi.mandi = yNames[0];
    }
    state.mandi.loading = false;
  }
  if (fetchRates) await loadMandiPrices();
}

async function loadMandiPrices() {
  state.mandi.loading = true;
  render();
  const qs = new URLSearchParams({
    state: state.mandi.state,
    district: state.mandi.district,
    mandi: state.mandi.mandi,
  });
  const res = await apiFetch(`/api/mandi/prices?${qs.toString()}`);
  state.mandi.loading = false;
  if (res.ok && Array.isArray(res.data.rates)) {
    state.mandi.rates = res.data.rates;
  } else {
    toast(res.data.error || 'Could not load mandi rates.', 'error');
  }
  render();
}

async function loadTradeData() {
  state.trade.loading = true;
  render();
  const listRes = await apiFetch('/api/trade/listings');
  state.trade.loading = false;
  if (listRes.ok && Array.isArray(listRes.data.listings)) {
    state.trade.listings = listRes.data.listings;
  }
  if (auth.currentUser) {
    const dealRes = await apiFetch('/api/deals');
    if (dealRes.ok && Array.isArray(dealRes.data.deals)) {
      state.trade.deals = dealRes.data.deals;
    }
  }
  render();
}

function addToCart(productId, delta = 1, varietyId = '') {
  if (!state.user) {
    state.pendingAction = () => addToCart(productId, delta, varietyId);
    toast('Please sign in with Google to add items to your basket.');
    navigate('login');
    return;
  }
  const prod = state.products.find((p) => p.id === productId);
  if (!prod) return;
  const chosenVar = varietyId && Array.isArray(prod.varieties)
    ? prod.varieties.find((vr) => vr.varietyId === varietyId)
    : null;
  const resolvedVarId = chosenVar ? chosenVar.varietyId : '';
  const itemName = chosenVar ? `${prod.name} — ${chosenVar.name}` : prod.name;
  const itemUnit = chosenVar ? chosenVar.unit : prod.unit;
  const itemPrice = chosenVar ? Number(chosenVar.price) : Number(prod.price);

  const idx = state.cart.findIndex((i) => i.productId === productId && (i.varietyId || '') === resolvedVarId);
  if (idx === -1 && delta > 0) {
    state.cart.push({
      productId: prod.id,
      varietyId: resolvedVarId,
      name: itemName,
      unit: itemUnit,
      price: itemPrice,
      image: (chosenVar && chosenVar.image) ? chosenVar.image : prod.image,
      qty: delta,
    });
    toast(`${itemName} added to basket`);
  } else if (idx !== -1) {
    const nextQty = state.cart[idx].qty + delta;
    if (nextQty <= 0) {
      state.cart.splice(idx, 1);
    } else if (nextQty <= 25) {
      state.cart[idx].qty = nextQty;
    }
  }
  persistCart();
  render();
}

function getCartQty(productId) {
  return state.cart
    .filter((i) => i.productId === productId)
    .reduce((sum, i) => sum + Number(i.qty || 0), 0);
}

function getFilteredProducts() {
  let list = [...state.products];
  if (state.groupFilter !== 'all') list = list.filter((p) => p.group === state.groupFilter);
  if (state.category !== 'all') list = list.filter((p) => p.category === state.category);
  if (state.organicOnly) list = list.filter((p) => Boolean(p.isOrganic));
  const q = state.search.trim().toLowerCase();
  if (q) {
    list = list.filter((p) => {
      const varietyHit = Array.isArray(p.varieties)
        ? p.varieties.some((vr) => String(vr.name || '').toLowerCase().includes(q) || String(vr.origin || '').toLowerCase().includes(q))
        : false;
      return (
        p.name.toLowerCase().includes(q) ||
        (p.categoryLabel || '').toLowerCase().includes(q) ||
        (p.origin || '').toLowerCase().includes(q) ||
        varietyHit
      );
    });
  }
  if (state.sort === 'price_asc') list.sort((a, b) => a.price - b.price);
  else if (sortIsDesc(state.sort)) list.sort((a, b) => b.price - a.price);
  else if (state.sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else list.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || a.name.localeCompare(b.name));
  return list;
}

function sortIsDesc(s) {
  return s === 'price_desc';
}

// --- RENDER HELPERS ---

function renderNavbar() {
  const unread = state.notifications.filter((n) => !n.isRead).length;
  const totals = computeCartTotals();
  const initial = (state.profile?.displayName || state.user?.displayName || state.user?.email || 'U')[0].toUpperCase();
  const photo = state.profile?.photoURL || state.user?.photoURL || '';
  const firstName = (state.profile?.displayName || state.user?.displayName || 'Account').split(' ')[0];

  return `
    <div class="promo-bar">
      Morning harvest delivered in <strong>same-day slots</strong> · Free delivery above <strong>₹299</strong> · Use code <strong>MANDI50</strong> for ₹50 off
    </div>
    <header class="navbar">
      <div class="container nav-inner">
        <button class="brand" data-nav="home" aria-label="FreshMandi Home">
          <span class="brand-mark">${ICONS.leaf}</span>
          <span class="brand-text">
            <span class="brand-name">FreshMandi</span>
            <span class="brand-tag">Farm to Table</span>
          </span>
        </button>

        <form class="nav-search" id="nav-search-form">
          ${ICONS.search}
          <input id="nav-search-input" type="search" placeholder="Search tomato, cabbage, brinjal, mango, apple…" value="${esc(state.search)}" aria-label="Search vegetables and fruits" />
        </form>

        <nav class="nav-links" aria-label="Primary Navigation">
          <button class="nav-btn hide-mobile ${state.route === 'home' ? 'active' : ''}" data-nav="home" id="btn-nav-home">
            ${ICONS.home}<span>Home</span>
          </button>
          <button class="nav-btn hide-mobile ${state.route === 'mandi' ? 'active' : ''}" data-nav="mandi" id="btn-nav-mandi">
            ${ICONS.chart}<span>Mandi Bhav</span>
          </button>
          <button class="nav-btn hide-mobile ${state.route === 'trade' ? 'active' : ''}" data-nav="trade" id="btn-nav-trade">
            ${ICONS.handshake}<span>Farmer–Dealer</span>
          </button>

          <div class="notif-wrap">
            <button class="nav-icon-btn" id="btn-notif-toggle" aria-label="Notifications">
              ${ICONS.bell}
              ${unread > 0 ? `<span class="nav-badge">${unread > 9 ? '9+' : unread}</span>` : ''}
            </button>
            ${
              state.notifOpen
                ? `<div class="dropdown-panel">
                    <div class="dropdown-head">
                      <strong>Notifications ${unread > 0 ? `(${unread})` : ''}</strong>
                      ${unread > 0 ? `<button class="btn btn-ghost btn-sm" id="btn-read-all-dd">Mark all read</button>` : ''}
                    </div>
                    <div class="dropdown-list">
                      ${
                        !state.user
                          ? `<div style="padding:20px;text-align:center;color:var(--ink-secondary);font-size:0.86rem;">
                              Sign in to receive live order &amp; delivery updates.
                              <div style="margin-top:12px;"><button class="btn btn-primary btn-sm" data-nav="login">Login</button></div>
                            </div>`
                          : state.notifications.length === 0
                          ? `<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.86rem;">No notifications yet.</div>`
                          : state.notifications
                              .slice(0, 5)
                              .map(
                                (n) => `
                            <button class="dropdown-item ${n.isRead ? '' : 'unread'}" data-read-notif="${esc(n.id)}">
                              <span class="notif-icon ${esc(n.type)}" style="width:32px;height:32px;">${notifIconSvg(n.type)}</span>
                              <span style="flex:1;min-width:0;">
                                <strong style="display:block;font-size:0.82rem;margin-bottom:2px;">${esc(n.title)}</strong>
                                <span style="display:block;font-size:0.76rem;color:var(--ink-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(n.message)}</span>
                              </span>
                            </button>`
                              )
                              .join('')
                      }
                    </div>
                    <div class="dropdown-foot">
                      <button class="btn btn-ghost btn-sm btn-block" data-nav="notifications">View all notifications</button>
                    </div>
                  </div>`
                : ''
            }
          </div>

          ${
            state.user
              ? `<div class="account-wrap hide-mobile">
                  <button class="avatar-chip" id="btn-account-toggle" aria-label="Account menu">
                    ${photo ? `<img src="${esc(photo)}" alt="${esc(firstName)}" referrerpolicy="no-referrer" />` : `<span class="avatar-fallback">${esc(initial)}</span>`}
                    <span>${esc(firstName)}</span>
                  </button>
                  ${
                    state.accountMenuOpen
                      ? `<div class="dropdown-panel narrow">
                          <div class="dropdown-head" style="flex-direction:column;align-items:flex-start;gap:2px;">
                            <strong>${esc(state.profile?.displayName || state.user.displayName || 'Customer')}</strong>
                            <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${esc(state.user.email || '')}</span>
                          </div>
                          <button class="menu-item" data-nav="profile" data-tab="details">${ICONS.user}<span>My Profile</span></button>
                          <button class="menu-item" data-nav="profile" data-tab="orders">${ICONS.package}<span>My Orders</span></button>
                          <button class="menu-item" data-nav="notifications">${ICONS.bell}<span>Notifications ${unread ? `(${unread})` : ''}</span></button>
                          <button class="menu-item" data-nav="api">${ICONS.code}<span>API Tester</span></button>
                          <div class="menu-divider"></div>
                          <button class="menu-item danger" id="btn-logout-menu">${ICONS.logout}<span>Logout</span></button>
                        </div>`
                      : ''
                  }
                </div>`
              : `<button class="nav-btn hide-mobile ${state.route === 'login' ? 'active' : ''}" data-nav="login" id="btn-nav-login">
                  ${ICONS.login}<span>Login</span>
                </button>`
          }

          <button class="cart-btn" id="btn-cart-toggle" aria-label="Open Basket">
            ${ICONS.bag}
            <span class="hide-mobile">Basket</span>
            <span class="cart-count-pill">${totals.itemCount}</span>
          </button>
        </nav>
      </div>
    </header>
  `;
}

function notifIconSvg(type) {
  if (type === 'offer') return ICONS.tag;
  if (type === 'payment') return ICONS.card;
  if (type === 'delivery') return ICONS.truck;
  if (type === 'deal') return ICONS.handshake;
  if (type === 'mandi') return ICONS.chart;
  return ICONS.package;
}

function renderHome() {
  const filtered = getFilteredProducts();
  const vegs = filtered.filter((p) => p.group === 'vegetable');
  const fruits = filtered.filter((p) => p.group === 'fruit');
  const spices = filtered.filter((p) => p.group === 'spice');
  const dryfruits = filtered.filter((p) => p.group === 'dryfruit');
  const totalVeg = state.products.filter((p) => p.group === 'vegetable').length || 21;
  const totalFruit = state.products.filter((p) => p.group === 'fruit').length || 15;
  const totalSpice = state.products.filter((p) => p.group === 'spice').length || 15;
  const totalDry = state.products.filter((p) => p.group === 'dryfruit').length || 15;
  const totalVarieties = state.products.reduce((s, p) => s + (Array.isArray(p.varieties) ? p.varieties.length : 1), 0) || 210;
  const catCards = state.categories.length
    ? state.categories
    : [{ id: 'all', label: 'All Produce', image: '/images/hero.jpg' }];

  return `
    <section class="hero-section">
      <div class="container">
        <div class="mobile-search-bar">
          ${ICONS.search}
          <input id="mobile-search-input" type="search" placeholder="Search vegetables, fruits, spices, dry fruits…" value="${esc(state.search)}" aria-label="Search produce" />
        </div>

        <div class="hero-grid">
          <div>
            <p class="hero-eyebrow">Harvested daily · Direct from partner farms</p>
            <h1 class="hero-title">Fresh vegetables, fruits, spices &amp; dry fruits.</h1>
            <p class="hero-subtitle">Explore separate sections for Vegetables, Fruits, Spices &amp; Dry Fruits. Click any item to pick authentic varieties, then book your order with live GPS or manual map location.</p>
            <div class="hero-actions">
              <button class="btn btn-primary" data-jump-group="vegetable">Vegetables (${totalVeg})</button>
              <button class="btn btn-accent" data-jump-group="fruit">Fruits (${totalFruit})</button>
              <button class="btn btn-outline" data-jump-group="spice">Spices (${totalSpice})</button>
              <button class="btn btn-outline" data-jump-group="dryfruit">Dry Fruits (${totalDry})</button>
            </div>
            <div class="hero-metrics">
              <div class="hero-metric">
                <strong>${state.products.length || 66}</strong>
                <span>Total items</span>
              </div>
              <div class="hero-metric">
                <strong>${totalVarieties}+</strong>
                <span>Varieties</span>
              </div>
              <div class="hero-metric">
                <strong>Free</strong>
                <span>Delivery over ₹299</span>
              </div>
            </div>
          </div>

          <div class="hero-media">
            <img src="/images/hero.jpg" alt="Baskets of farm-fresh vegetables, fruits, spices and dry fruits" />
            <div class="hero-float-card">
              <div>
                <strong>Today’s Freshness Drop</strong>
                <span>Coriander, Radish, Ivy Gourd, Saffron, Almonds &amp; Alphonso</span>
              </div>
              <span class="hero-float-pill">Up to 25% off</span>
            </div>
          </div>
        </div>

        <div class="trust-strip">
          <div class="trust-card">
            <span class="trust-icon">${ICONS.truck}</span>
            <div><strong>Same-Day Delivery</strong><span>Morning, midday &amp; evening slots</span></div>
          </div>
          <div class="trust-card">
            <span class="trust-icon">${ICONS.leaf}</span>
            <div><strong>4 Fresh Sections</strong><span>Vegetables, Fruits, Spices &amp; Dry Fruits</span></div>
          </div>
          <div class="trust-card">
            <span class="trust-icon">${ICONS.shield}</span>
            <div><strong>Online Gateway</strong><span>UPI, Card, Net Banking, Wallet &amp; COD</span></div>
          </div>
          <div class="trust-card">
            <span class="trust-icon">${ICONS.spark}</span>
            <div><strong>Live Map Pin</strong><span>Current GPS or manual address search</span></div>
          </div>
        </div>

        <div class="section-head">
          <div>
            <h2>Shop by category</h2>
            <p>Separate categories for fresh vegetables, seasonal fruits, Indian spices, and dry fruits.</p>
          </div>
        </div>
        <div class="category-grid">
          ${catCards
            .map(
              (c) => `
            <button class="category-card ${state.category === c.id ? 'active' : ''}" data-category="${esc(c.id)}">
              <img src="${esc(c.image)}" alt="${esc(c.label)}" loading="lazy" />
              <span>${esc(c.label)}</span>
            </button>`
            )
            .join('')}
        </div>

        <div id="catalog-anchor" class="catalog-toolbar">
          <div class="filter-chips">
            <button class="chip ${state.groupFilter === 'all' && state.category === 'all' && !state.organicOnly ? 'active' : ''}" data-group="all">All (${state.products.length})</button>
            <button class="chip ${state.groupFilter === 'vegetable' ? 'active' : ''}" data-group="vegetable">Vegetables (${totalVeg})</button>
            <button class="chip ${state.groupFilter === 'fruit' ? 'active' : ''}" data-group="fruit">Fruits (${totalFruit})</button>
            <button class="chip ${state.groupFilter === 'spice' ? 'active' : ''}" data-group="spice">Spices (${totalSpice})</button>
            <button class="chip ${state.groupFilter === 'dryfruit' ? 'active' : ''}" data-group="dryfruit">Dry Fruits (${totalDry})</button>
            <button class="chip ${state.organicOnly ? 'active' : ''}" id="btn-organic-toggle">Organic Options</button>
          </div>
          <select class="sort-select" id="select-sort" aria-label="Sort produce">
            <option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>Sort: Featured</option>
            <option value="price_asc" ${state.sort === 'price_asc' ? 'selected' : ''}>Price: Low to High</option>
            <option value="price_desc" ${state.sort === 'price_desc' ? 'selected' : ''}>Price: High to Low</option>
            <option value="rating" ${state.sort === 'rating' ? 'selected' : ''}>Highest Rated</option>
          </select>
        </div>

        ${
          state.loadingProducts
            ? `<div class="empty-state"><h3>Loading morning harvest…</h3><p>Fetching fresh varieties and prices.</p></div>`
            : filtered.length === 0
            ? `<div class="empty-state"><h3>No matching items found</h3><p>Try searching for “coriander”, “radish”, “turmeric”, “almonds”, “makhana”, or “mango”.</p><button class="btn btn-primary btn-sm" id="btn-reset-filters-empty">Show all items</button></div>`
            : `
              ${
                vegs.length > 0
                  ? `<div id="section-vegetables" class="split-section-head">
                      <h2>Fresh Vegetables (${vegs.length})</h2>
                      <span style="font-size:0.82rem;color:var(--ink-muted);">Click any vegetable to see all varieties</span>
                    </div>
                    <div class="product-grid">${vegs.map(renderProductCard).join('')}</div>`
                  : ''
              }
              ${
                fruits.length > 0
                  ? `<div id="section-fruits" class="split-section-head">
                      <h2>Fresh Fruits (${fruits.length})</h2>
                      <span style="font-size:0.82rem;color:var(--ink-muted);">Click any fruit to see all varieties</span>
                    </div>
                    <div class="product-grid">${fruits.map(renderProductCard).join('')}</div>`
                  : ''
              }
              ${
                spices.length > 0
                  ? `<div id="section-spices" class="split-section-head">
                      <h2>Spices &amp; Herbs (${spices.length})</h2>
                      <span style="font-size:0.82rem;color:var(--ink-muted);">Whole, ground &amp; GI-tagged Indian spices</span>
                    </div>
                    <div class="product-grid">${spices.map(renderProductCard).join('')}</div>`
                  : ''
              }
              ${
                dryfruits.length > 0
                  ? `<div id="section-dryfruits" class="split-section-head">
                      <h2>Dry Fruits &amp; Nuts (${dryfruits.length})</h2>
                      <span style="font-size:0.82rem;color:var(--ink-muted);">Premium almonds, cashews, walnuts, dates &amp; more</span>
                    </div>
                    <div class="product-grid">${dryfruits.map(renderProductCard).join('')}</div>`
                  : ''
              }
            `
        }

        <div class="harvest-banner">
          <div>
            <h3>Fresh savings on your first basket</h3>
            <p>Enjoy flat ₹50 off on orders above ₹299 with code <strong>MANDI50</strong>, or 10% off up to ₹150 with <strong>FRESH10</strong>. Verified securely at checkout.</p>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;">
            <span class="coupon-pill">MANDI50</span>
            <button class="btn btn-accent" id="btn-banner-cart">View Basket</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderProductCard(p) {
  return renderProduceCard({ p, qtyCount: getCartQty(p.id), esc, formatINR, ICONS });
}

function renderLogin() {
  const standaloneUrl = getStandaloneUrl().toString();
  const officialLiveUrl = 'https://freshmandi-883093285619.asia-south1.run.app/#login';
  if (state.user) {
    return `
      <section class="auth-page">
        <div class="container">
          <div class="card" style="max-width:520px;margin:0 auto;text-align:center;padding:38px;">
            <div class="profile-avatar">${esc((state.user.displayName || 'U')[0].toUpperCase())}</div>
            <h1 style="font-family:var(--font-display);margin:0 0 6px;">You’re signed in</h1>
            <p style="color:var(--ink-secondary);margin:0 0 22px;">${esc(state.user.email || '')}</p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" data-nav="home">Go to Home</button>
              <button class="btn btn-outline" data-nav="profile">My Profile</button>
              <button class="btn btn-danger-outline" id="btn-logout-login">Logout</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="auth-page">
      <div class="container">
        <div class="auth-grid">
          <div class="auth-visual">
            <img src="/images/cat_berries.jpg" alt="Fresh oranges, strawberries and green grapes" />
            <div class="auth-visual-overlay">
              <h2>Freshness delivered to your kitchen daily.</h2>
              <p>Sign in once to save addresses, pay online securely, and get live order updates.</p>
            </div>
          </div>
          <div class="auth-panel">
            <h1>Welcome to FreshMandi</h1>
            <p class="lead">Sign in securely with your real Google account to manage your basket, checkout, delivery tracking, and profile.</p>

            <button class="google-btn" id="btn-google-signin">
              ${ICONS.google}
              <span>Sign in with Google</span>
            </button>

            ${
              state.authError
                ? `<div class="alert-banner error">
                    <span>${esc(state.authError)}</span>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <a class="btn btn-primary btn-sm" href="${officialLiveUrl}" target="_blank" rel="noopener noreferrer">Open Official Live App (Login Ready)</a>
                      ${state.showOpenInBrowser ? `<a class="btn btn-outline btn-sm" href="${esc(standaloneUrl)}" target="_blank" rel="noopener noreferrer">Open Current Tab Directly</a>` : ''}
                    </div>
                  </div>`
                : window.self !== window.top
                ? `<div class="alert-banner">
                    <span>Previewing inside an embedded frame? Open directly in your browser to sign in:</span>
                    <a class="btn btn-outline btn-sm" href="${esc(standaloneUrl)}" target="_blank" rel="noopener noreferrer">Open in Browser to Sign In</a>
                  </div>`
                : ''
            }

            <div class="auth-perks">
              <div class="auth-perk">${ICONS.check}<span>Save your delivery address &amp; preferred time slot</span></div>
              <div class="auth-perk">${ICONS.check}<span>Online Payment Gateway: UPI, Card, Net Banking, Wallet &amp; COD</span></div>
              <div class="auth-perk">${ICONS.check}<span>Real-time order updates, OTP &amp; easy cancellation</span></div>
              <div class="auth-perk">${ICONS.check}<span>Owner login alerts &amp; verified customer profiles</span></div>
            </div>

            <div style="margin-top:24px;">
              <button class="btn btn-ghost btn-sm" data-nav="home">${ICONS.home}<span>Back to Home</span></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCheckout() {
  const totals = computeCartTotals();
  if (state.cart.length === 0) {
    return `
      <section class="container" style="padding:36px 0;">
        <div class="empty-state">
          <h3>Your basket is empty</h3>
          <p>Add fresh vegetables and fruits before proceeding to payment.</p>
          <button class="btn btn-primary" data-nav="home">Browse Produce</button>
        </div>
      </section>
    `;
  }
  const c = state.checkout;
  return `
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Checkout &amp; Payment</h1>
          <p>Confirm your doorstep address and choose your preferred payment method.</p>
        </div>
        <button class="btn btn-outline btn-sm" data-nav="home">${ICONS.home}<span>Continue Shopping</span></button>
      </div>

      <div class="checkout-grid">
        <div style="display:grid;gap:20px;">
          <div class="card">
            <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:6px;">1. Customer Details, Address &amp; Map Location</h2>
            <p style="font-size:0.82rem;color:var(--ink-secondary);margin:0 0 16px;">Enter your name &amp; mobile number, then pick your current GPS location or search/pin your address manually on the map.</p>
            <div class="form-grid">
              <div class="form-field">
                <label for="co-name">Customer Full Name *</label>
                <input id="co-name" type="text" required placeholder="Rahul Sharma" value="${esc(c.name)}" />
              </div>
              <div class="form-field">
                <label for="co-phone">Mobile Number (10 digits) *</label>
                <input id="co-phone" type="tel" required maxlength="14" placeholder="9876543210" value="${esc(c.phone)}" />
              </div>
            </div>

            <div class="map-box-wrap">
              <div style="font-size:0.84rem;font-weight:700;color:var(--forest);margin-bottom:8px;">Delivery Map Location (Current GPS or Manual Search)</div>
              <div class="map-toolbar">
                <button type="button" class="btn btn-primary btn-sm" id="btn-geo-locate" ${c.mapLoading ? 'disabled' : ''}>
                  ${c.mapLoading ? 'Locating…' : 'Use My Current Location'}
                </button>
                <div class="map-search-row">
                  <input id="co-map-search" type="text" placeholder="Search area, road, city or PIN code…" value="${esc(c.mapQuery)}" />
                  <button type="button" class="btn btn-outline btn-sm" id="btn-map-search">Find on Map</button>
                </div>
              </div>
              ${
                Array.isArray(c.mapResults) && c.mapResults.length > 0
                  ? `<div class="map-suggestions">
                      ${c.mapResults
                        .map(
                          (item, idx) => `<button type="button" class="map-suggestion-btn" data-map-pick="${idx}">${esc(item.label)}</button>`
                        )
                        .join('')}
                    </div>`
                  : ''
              }
              <div id="checkout-map" class="checkout-map" aria-label="Interactive delivery location map"></div>
              <div class="map-pin-status">
                <span>
                  ${
                    c.location && Number.isFinite(Number(c.location.lat))
                      ? `<strong>Pinned (${esc(c.location.source === 'gps' ? 'Current GPS' : c.location.source === 'manual' ? 'Manual Search' : 'Map Pin')}):</strong> ${Number(c.location.lat).toFixed(5)}, ${Number(c.location.lng).toFixed(5)}${c.location.label ? ` · ${esc(c.location.label.slice(0, 68))}` : ''}`
                      : esc(c.mapStatus || 'Click on the map or drag the marker to pin your exact doorstep.')
                  }
                </span>
                ${c.location ? `<button type="button" class="btn btn-outline btn-sm" id="btn-map-clear" style="padding:4px 10px;font-size:0.74rem;">Clear Pin</button>` : ''}
              </div>
            </div>

            <div class="form-grid" style="margin-top:16px;">
              <div class="form-field full">
                <label for="co-street">Flat / House / Street &amp; Landmark *</label>
                <textarea id="co-street" required placeholder="B-204, Green Meadows Apartment, MG Road">${esc(c.street)}</textarea>
              </div>
              <div class="form-field">
                <label for="co-city">City *</label>
                <input id="co-city" type="text" required placeholder="Pune" value="${esc(c.city)}" />
              </div>
              <div class="form-field">
                <label for="co-pincode">PIN Code *</label>
                <input id="co-pincode" type="text" required maxlength="6" placeholder="411001" value="${esc(c.pincode)}" />
              </div>
              <div class="form-field full">
                <label for="co-slot">Preferred Delivery Slot</label>
                <select id="co-slot">
                  ${DELIVERY_SLOTS.map((s) => `<option value="${esc(s)}" ${c.slot === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
                </select>
              </div>
            </div>
          </div>

          <div class="card">
            <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:16px;">2. Payment Method</h2>
            <div class="payment-methods">
              <button type="button" class="pay-option ${c.method === 'upi' ? 'active' : ''}" data-pay-method="upi">
                ${ICONS.smartphone}<div><strong>UPI</strong><span>GPay, PhonePe, Paytm</span></div>
              </button>
              <button type="button" class="pay-option ${c.method === 'card' ? 'active' : ''}" data-pay-method="card">
                ${ICONS.card}<div><strong>Credit / Debit Card</strong><span>Visa, Mastercard, RuPay</span></div>
              </button>
              <button type="button" class="pay-option ${c.method === 'netbanking' ? 'active' : ''}" data-pay-method="netbanking">
                ${ICONS.bank}<div><strong>Net Banking</strong><span>All major Indian banks</span></div>
              </button>
              <button type="button" class="pay-option ${c.method === 'wallet' ? 'active' : ''}" data-pay-method="wallet">
                ${ICONS.spark}<div><strong>Wallets</strong><span>PhonePe / Paytm / Amazon Pay</span></div>
              </button>
              <button type="button" class="pay-option ${c.method === 'cod' ? 'active' : ''}" data-pay-method="cod">
                ${ICONS.cash}<div><strong>Cash on Delivery</strong><span>Pay cash or UPI at door</span></div>
              </button>
            </div>
            <div style="margin-bottom:14px;font-size:0.78rem;color:var(--ink-muted);">
              Payment Gateway: <strong style="color:var(--forest);">${state.gatewayMode === 'razorpay_live' ? 'Live Razorpay Secured' : 'Test / Demo Gateway Mode (no real money charged)'}</strong>
            </div>

            ${
              c.method === 'upi'
                ? `<div class="form-field">
                    <label for="pay-upi">Enter UPI ID</label>
                    <input id="pay-upi" type="text" placeholder="yourname@okaxis" value="${esc(c.upiId)}" />
                    <span style="font-size:0.76rem;color:var(--ink-muted);">Instant simulated payment verification with receipt ID.</span>
                  </div>`
                : c.method === 'card'
                ? `<div class="form-grid">
                    <div class="form-field full">
                      <label for="pay-card-num">Card Number (only last 4 digits saved)</label>
                      <input id="pay-card-num" type="text" maxlength="19" placeholder="4532 1122 3344 5566" value="${esc(c.cardNumber)}" />
                    </div>
                    <div class="form-field">
                      <label for="pay-card-exp">Expiry (MM/YY)</label>
                      <input id="pay-card-exp" type="text" maxlength="5" placeholder="08/29" value="${esc(c.cardExpiry)}" />
                    </div>
                    <div class="form-field">
                      <label for="pay-card-cvv">CVV</label>
                      <input id="pay-card-cvv" type="password" maxlength="4" placeholder="123" value="${esc(c.cardCvv)}" />
                    </div>
                  </div>`
                : c.method === 'netbanking'
                ? `<div class="form-field">
                    <label for="pay-bank">Select Bank</label>
                    <select id="pay-bank">
                      ${['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank'].map((b) => `<option value="${esc(b)}" ${c.bank === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}
                    </select>
                  </div>`
                : `<div class="alert-banner success">You can pay <strong>${formatINR(totals.total)}</strong> via cash or UPI QR when your fresh basket arrives.</div>`
            }

            ${c.error ? `<div class="alert-banner error">${esc(c.error)}</div>` : ''}
          </div>
        </div>

        <div class="card">
          <h3 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:14px;">Order Summary (${totals.itemCount} items)</h3>
          <div style="max-height:240px;overflow-y:auto;margin-bottom:12px;">
            ${state.cart
              .map(
                (i) => `
              <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);">
                <img src="${esc(i.image)}" alt="${esc(i.name)}" style="width:44px;height:44px;border-radius:8px;object-fit:cover;" />
                <div style="flex:1;font-size:0.84rem;">
                  <strong>${esc(i.name)}</strong>
                  <div style="color:var(--ink-muted);font-size:0.76rem;">${i.qty} × ${formatINR(i.price)}</div>
                </div>
                <strong style="font-size:0.88rem;">${formatINR(i.qty * i.price)}</strong>
              </div>`
              )
              .join('')}
          </div>

          <div class="promo-input-row">
            <input id="co-promo-input" type="text" placeholder="FRESH10 / MANDI50" value="${esc(state.promoCode)}" />
            <button type="button" class="btn btn-outline btn-sm" id="btn-apply-promo-co">Apply</button>
          </div>
          ${state.promoError ? `<div style="font-size:0.76rem;color:var(--danger);margin-bottom:8px;">${esc(state.promoError)}</div>` : ''}

          <div class="summary-row"><span>Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="summary-row savings"><span>Promo (${esc(totals.validPromo)})</span><span>−${formatINR(totals.discount)}</span></div>` : ''}
          <div class="summary-row"><span>Delivery Fee</span><span>${totals.deliveryFee === 0 ? '<strong style="color:var(--success);">FREE</strong>' : formatINR(totals.deliveryFee)}</span></div>
          <div class="summary-row total"><span>Total Payable</span><span>${formatINR(totals.total)}</span></div>

          <button class="btn btn-primary btn-block" id="btn-place-order" style="margin-top:16px;" ${c.processing ? 'disabled' : ''}>
            ${c.processing ? 'Processing payment…' : c.method === 'cod' ? `Place COD Order • ${formatINR(totals.total)}` : `Pay ${formatINR(totals.total)} Securely`}
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderReceipt() {
  const o = state.activeReceipt || state.orders[0];
  if (!o) {
    return `<section class="container" style="padding:36px 0;"><div class="empty-state"><h3>No order selected</h3><button class="btn btn-primary" data-nav="home">Return Home</button></div></section>`;
  }
  return renderEnhancedReceipt({ o, esc, formatINR, formatTime, ICONS });
}

function renderNotifications() {
  const unread = state.notifications.filter((n) => !n.isRead).length;
  let list = [...state.notifications];
  if (state.notifFilter === 'unread') list = list.filter((n) => !n.isRead);
  else if (state.notifFilter === 'orders') list = list.filter((n) => ['order', 'delivery', 'payment'].includes(n.type));

  return `
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Notifications</h1>
          <p>${unread > 0 ? `${unread} unread update${unread === 1 ? '' : 's'} from your orders & offers.` : 'You’re all caught up!'}</p>
        </div>
        <div style="display:flex;gap:10px;">
          ${unread > 0 ? `<button class="btn btn-outline btn-sm" id="btn-mark-all-read">Mark all read</button>` : ''}
          <button class="btn btn-primary btn-sm" data-nav="home">${ICONS.home}<span>Home</span></button>
        </div>
      </div>

      <div class="tab-bar">
        <button class="tab-btn ${state.notifFilter === 'all' ? 'active' : ''}" data-notif-filter="all">All (${state.notifications.length})</button>
        <button class="tab-btn ${state.notifFilter === 'unread' ? 'active' : ''}" data-notif-filter="unread">Unread (${unread})</button>
        <button class="tab-btn ${state.notifFilter === 'orders' ? 'active' : ''}" data-notif-filter="orders">Orders &amp; Payments</button>
      </div>

      ${
        list.length === 0
          ? `<div class="empty-state"><h3>No notifications here</h3><p>Place an order or check back for seasonal harvest deals.</p><button class="btn btn-primary btn-sm" data-nav="home">Browse Produce</button></div>`
          : list
              .map(
                (n) => `
            <article class="notif-card ${n.isRead ? '' : 'unread'}">
              <span class="notif-icon ${esc(n.type)}">${notifIconSvg(n.type)}</span>
              <div class="notif-content">
                <h4>${esc(n.title)} ${n.isRead ? '' : `<span class="status-pill" style="margin-left:6px;">New</span>`}</h4>
                <p>${esc(n.message)}</p>
                <time>${esc(formatTime(n.createdAt))}</time>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                ${!n.isRead ? `<button class="btn btn-outline btn-sm" data-read-notif="${esc(n.id)}">Mark read</button>` : ''}
                ${n.orderId ? `<button class="btn btn-ghost btn-sm" data-view-order="${esc(n.orderId)}">Track</button>` : ''}
                <button class="btn btn-ghost btn-sm" data-del-notif="${esc(n.id)}" aria-label="Delete notification">${ICONS.trash}</button>
              </div>
            </article>`
              )
              .join('')
      }
    </section>
  `;
}

function renderProfile() {
  const p = state.profile || {};
  const name = p.displayName || state.user?.displayName || 'Customer';
  const email = p.email || state.user?.email || '';
  const photo = p.photoURL || state.user?.photoURL || '';
  const totalSpent = state.orders.reduce((s, o) => s + Number(o.total || 0), 0);

  return `
    <section class="container">
      <div class="page-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your delivery details, track orders, and download payment receipts.</p>
        </div>
        <button class="btn btn-danger-outline btn-sm" id="btn-logout-profile">${ICONS.logout}<span>Logout</span></button>
      </div>

      <div class="profile-grid">
        <aside class="card profile-hero">
          ${photo ? `<img class="profile-avatar" src="${esc(photo)}" alt="${esc(name)}" referrerpolicy="no-referrer" />` : `<div class="profile-avatar">${esc(name[0].toUpperCase())}</div>`}
          <h2 style="font-family:var(--font-display);font-size:1.45rem;margin:0 0 4px;">${esc(name)}</h2>
          <p style="font-size:0.84rem;color:var(--ink-muted);margin:0;word-break:break-all;">${esc(email)}</p>
          <div class="stat-mini-grid">
            <div class="stat-mini"><strong>${state.orders.length}</strong><span>Orders</span></div>
            <div class="stat-mini"><strong>${formatINR(totalSpent)}</strong><span>Total spent</span></div>
          </div>
          <div style="display:grid;gap:8px;">
            <button class="btn btn-outline btn-sm btn-block" data-nav="notifications">${ICONS.bell}<span>Notifications (${state.notifications.filter((n) => !n.isRead).length} new)</span></button>
            <button class="btn btn-outline btn-sm btn-block" data-nav="api">${ICONS.code}<span>API Tester</span></button>
            <button class="btn btn-primary btn-sm btn-block" data-nav="home">${ICONS.home}<span>Back to Store</span></button>
          </div>
        </aside>

        <div>
          <div class="tab-bar">
            <button class="tab-btn ${state.profileTab === 'details' ? 'active' : ''}" data-profile-tab="details">Account Details</button>
            <button class="tab-btn ${state.profileTab === 'orders' ? 'active' : ''}" data-profile-tab="orders">My Orders (${state.orders.length})</button>
            <button class="tab-btn ${state.profileTab === 'payments' ? 'active' : ''}" data-profile-tab="payments">Payment History (${state.payments.length})</button>
            ${state.isAdmin ? `<button class="tab-btn ${state.profileTab === 'admin' ? 'active' : ''}" data-profile-tab="admin">Owner Login Alerts</button>` : ''}
          </div>

          ${
            state.profileTab === 'admin' && state.isAdmin
              ? renderAdminOverview({ state, esc, formatINR, formatTime })
              : state.profileTab === 'details'
              ? `<div class="card">
                  <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:16px;">Personal &amp; Delivery Details</h3>
                  <form id="profile-form" class="form-grid">
                    <div class="form-field">
                      <label for="pf-name">Full Name</label>
                      <input id="pf-name" type="text" required value="${esc(name)}" />
                    </div>
                    <div class="form-field">
                      <label for="pf-phone">Mobile Number</label>
                      <input id="pf-phone" type="tel" placeholder="9876543210" value="${esc(p.phone || '')}" />
                    </div>
                    <div class="form-field full">
                      <label for="pf-address">Saved Delivery Address</label>
                      <textarea id="pf-address" placeholder="Flat, street, area, landmark">${esc(p.address || '')}</textarea>
                    </div>
                    <div class="form-field">
                      <label for="pf-city">City</label>
                      <input id="pf-city" type="text" placeholder="Mumbai" value="${esc(p.city || '')}" />
                    </div>
                    <div class="form-field">
                      <label for="pf-pincode">PIN Code</label>
                      <input id="pf-pincode" type="text" maxlength="6" placeholder="400001" value="${esc(p.pincode || '')}" />
                    </div>
                    <div class="form-field full">
                      <label for="pf-slot">Preferred Delivery Window</label>
                      <select id="pf-slot">
                        ${DELIVERY_SLOTS.map((s) => `<option value="${esc(s)}" ${(p.preferredSlot || DELIVERY_SLOTS[0]) === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="form-field full" style="display:flex;flex-direction:row;justify-content:flex-end;margin-top:6px;">
                      <button type="submit" class="btn btn-primary" id="btn-save-profile">Save Profile Changes</button>
                    </div>
                  </form>
                </div>`
              : state.profileTab === 'orders'
              ? state.orders.length === 0
                ? `<div class="empty-state"><h3>No orders placed yet</h3><p>When you buy vegetables or fruits, your live order tracking appears here.</p><button class="btn btn-primary btn-sm" data-nav="home">Start Shopping</button></div>`
                : state.orders
                    .map((o) => {
                      const stepIdx = ORDER_STEPS.indexOf(o.status);
                      const canAdv = stepIdx >= 0 && stepIdx < ORDER_STEPS.length - 1;
                      return `
                        <article class="order-card">
                          <div class="order-card-head">
                            <div>
                              <span class="mono-id">${esc(o.id)}</span>
                              <div style="font-size:0.76rem;color:var(--ink-muted);">${esc(formatTime(o.createdAt))} · ${esc(o.deliverySlot)}</div>
                            </div>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                              <span class="status-pill ${o.status === 'Delivered' ? 'delivered' : ''}">${esc(o.status)}</span>
                              <strong>${formatINR(o.total)}</strong>
                            </div>
                          </div>
                          <div class="order-items-mini">
                            ${(o.items || []).map((i) => `<span class="order-item-chip"><img src="${esc(i.image)}" alt="" />${i.qty}× ${esc(i.name)}</span>`).join('')}
                          </div>
                          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                            <span style="font-size:0.78rem;color:var(--ink-muted);">Payment: ${esc(o.maskedPayment || o.paymentMethod)} (${esc(o.paymentStatus)})</span>
                            <div style="display:flex;gap:8px;">
                              ${canAdv ? `<button class="btn btn-outline btn-sm" data-advance-order="${esc(o.id)}">Next Update →</button>` : ''}
                              <button class="btn btn-primary btn-sm" data-view-order="${esc(o.id)}">View Receipt</button>
                            </div>
                          </div>
                        </article>`;
                    })
                    .join('')
              : state.payments.length === 0
              ? `<div class="empty-state"><h3>No payment receipts yet</h3><p>Your UPI, Card, Net Banking, and COD receipts will appear here.</p></div>`
              : `<div class="card data-table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Transaction ID</th><th>Order ID</th><th>Method</th><th>Status</th><th style="text-align:right;">Amount</th></tr></thead>
                    <tbody>
                      ${state.payments
                        .map(
                          (pay) => `
                        <tr>
                          <td class="mono-id">${esc(pay.id)}</td>
                          <td class="mono-id">${esc(pay.orderId)}</td>
                          <td>${esc(pay.maskedDetail || pay.method)}</td>
                          <td><span class="status-pill ${esc(pay.status)}">${pay.status === 'success' ? 'Paid' : 'Pending COD'}</span></td>
                          <td style="text-align:right;"><strong>${formatINR(pay.amount)}</strong></td>
                        </tr>`
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>`
          }
        </div>
      </div>
    </section>
  `;
}

const API_TESTS = [
  { id: 'health', method: 'GET', path: '/api/health', label: 'Service & DB Health Check', auth: false },
  { id: 'categories', method: 'GET', path: '/api/categories', label: 'List Produce Categories & Promos', auth: false },
  { id: 'products', method: 'GET', path: '/api/products', label: 'Fetch Full Produce Catalog', auth: false },
  { id: 'products_filter', method: 'GET', path: '/api/products?category=fruits&organic=true', label: 'Filter Organic Fruits', auth: false },
  { id: 'product_one', method: 'GET', path: '/api/products/mango', label: 'Single Product with Varieties', auth: false },
  { id: 'product_404', method: 'GET', path: '/api/products/does-not-exist', label: '404 Error Handling Check', auth: false },
  { id: 'profile', method: 'GET', path: '/api/profile', label: 'Get Authenticated Profile', auth: true },
  { id: 'orders', method: 'GET', path: '/api/orders', label: 'List Customer Orders', auth: true },
  { id: 'notifications', method: 'GET', path: '/api/notifications', label: 'Fetch Notifications & Unread', auth: true },
  { id: 'payments', method: 'GET', path: '/api/payments', label: 'List Payment Receipts', auth: true },
  { id: 'mandi_locations', method: 'GET', path: '/api/mandi/locations', label: 'All-India 36 States/UTs & Mandis', auth: false },
  { id: 'mandi_prices', method: 'GET', path: '/api/mandi/prices?state=Maharashtra&district=Nashik&mandi=Lasalgaon%20Onion%20APMC', label: 'Daily Location Mandi Prices', auth: false },
  { id: 'trade_listings', method: 'GET', path: '/api/trade/listings', label: 'Farmer & Dealer Contact Board', auth: false },
  { id: 'deals', method: 'GET', path: '/api/deals', label: 'List Farmer–Dealer Deals', auth: true },
];

function renderApiLab() {
  const sel = state.apiLab.selected;
  return `
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Live API Testing Console</h1>
          <p>Run real HTTP requests against FreshMandi endpoints and inspect status codes, latency, and JSON responses.</p>
        </div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-primary btn-sm" id="btn-run-all-api" ${state.apiLab.loading ? 'disabled' : ''}>
            ${state.apiLab.loading ? 'Running suite…' : 'Run All Tests'}
          </button>
          <button class="btn btn-outline btn-sm" data-nav="home">${ICONS.home}<span>Home</span></button>
        </div>
      </div>

      <div class="api-grid">
        <div>
          ${API_TESTS.map((t) => {
            const res = state.apiLab.results.find((r) => r.id === t.id);
            const cls = !res ? '' : res.status >= 200 && res.status < 300 ? 'paid' : res.status === 404 || res.status === 401 ? 'amber' : 'err';
            return `
              <button class="api-endpoint-btn" data-run-api="${esc(t.id)}">
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;">
                    <span class="method-tag">${t.method}</span>
                    <strong style="font-size:0.84rem;">${esc(t.label)}</strong>
                  </div>
                  <div class="mono-id" style="font-size:0.72rem;color:var(--ink-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(t.path)}</div>
                </div>
                ${res ? `<span class="status-pill ${cls}">${res.status} · ${res.latency}ms</span>` : `<span style="font-size:0.74rem;color:var(--ink-muted);">${t.auth ? 'Auth' : 'Public'}</span>`}
              </button>`;
          }).join('')}
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:0.95rem;">${sel ? `${sel.method} ${sel.path}` : 'Response Inspector'}</strong>
            ${sel ? `<span class="status-pill ${sel.status < 300 ? 'paid' : sel.status < 500 ? 'amber' : 'err'}">HTTP ${sel.status} · ${sel.latency} ms</span>` : ''}
          </div>
          <pre class="json-viewer">${esc(sel ? JSON.stringify(sel.data, null, 2) : '// Click any endpoint on the left or "Run All Tests" to inspect live JSON responses.')}</pre>
          ${!state.user ? `<p style="font-size:0.8rem;color:var(--ink-muted);margin:10px 0 0;">Tip: Protected routes return <strong>401 Unauthorized</strong> until you sign in on the Login page.</p>` : ''}
        </div>
      </div>
    </section>
  `;
}

function renderCartDrawer() {
  if (!state.cartOpen) return '';
  const totals = computeCartTotals();
  return `
    <div class="overlay-backdrop" id="cart-backdrop">
      <div class="cart-drawer" role="dialog" aria-label="Shopping Basket">
        <div class="drawer-head">
          <h3>Your Basket (${totals.itemCount})</h3>
          <button class="nav-icon-btn" id="btn-cart-close" aria-label="Close basket">${ICONS.x}</button>
        </div>
        <div class="drawer-body">
          ${
            state.cart.length === 0
              ? `<div class="empty-state" style="border:none;"><h3>Basket is empty</h3><p>Add fresh vegetables &amp; fruits to get started.</p><button class="btn btn-primary btn-sm" id="btn-cart-browse">Browse Produce</button></div>`
              : state.cart
                  .map(
                    (i) => `
                <div class="cart-row">
                  <img src="${esc(i.image)}" alt="${esc(i.name)}" />
                  <div class="cart-row-info">
                    <strong>${esc(i.name)}</strong>
                    <span>${esc(i.unit)} · ${formatINR(i.price)}</span>
                  </div>
                  <div class="qty-stepper" style="height:32px;">
                    <button data-dec-var="${esc(i.productId)}|${esc(i.varietyId || '')}" style="height:32px;width:28px;">−</button>
                    <span>${i.qty}</span>
                    <button data-add-var="${esc(i.productId)}|${esc(i.varietyId || '')}" style="height:32px;width:28px;">+</button>
                  </div>
                </div>`
                  )
                  .join('')
          }
        </div>
        ${
          state.cart.length > 0
            ? `<div class="drawer-foot">
                <div class="summary-row"><span>Subtotal</span><span>${formatINR(totals.subtotal)}</span></div>
                <div class="summary-row"><span>Delivery</span><span>${totals.deliveryFee === 0 ? '<strong style="color:var(--success);">FREE</strong>' : `${formatINR(totals.deliveryFee)} (Free ₹299+)`}</span></div>
                <div class="summary-row total"><span>Total</span><span>${formatINR(totals.total)}</span></div>
                <button class="btn btn-primary btn-block" id="btn-go-checkout" style="margin-top:12px;">Proceed to Payment</button>
              </div>`
            : ''
        }
      </div>
    </div>
  `;
}

function renderProductModal() {
  return renderVarietyModal({ state, esc, formatINR, ICONS });
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <span class="brand-mark">${ICONS.leaf}</span>
              <strong style="font-family:var(--font-display);font-size:1.3rem;color:var(--forest);">FreshMandi</strong>
            </div>
            <p style="font-size:0.86rem;color:var(--ink-secondary);max-width:34ch;margin:0;">Daily farm-fresh vegetables, leafy greens, and hand-graded seasonal fruits delivered straight to your kitchen.</p>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <button data-category="vegetables">Fresh Vegetables</button>
            <button data-category="fruits">Seasonal Fruits</button>
            <button data-category="spices">Spices &amp; Herbs</button>
            <button data-category="dryfruits">Dry Fruits &amp; Nuts</button>
          </div>
          <div class="footer-col">
            <h4>Account</h4>
            <button data-nav="home">Home</button>
            <button data-nav="login">Login</button>
            <button data-nav="profile">My Profile</button>
            <button data-nav="notifications">Notifications</button>
          </div>
          <div class="footer-col">
            <h4>Market &amp; Trade</h4>
            <button data-nav="mandi">All-India Mandi Prices</button>
            <button data-nav="trade">Farmer–Dealer Connect</button>
            <button data-nav="api">API Tester</button>
            <a href="mailto:hello@freshmandi.example">hello@freshmandi.example</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 FreshMandi. Fresh produce marketplace.</span>
          <span>Free same-day delivery on orders ₹299+</span>
        </div>
      </div>
    </footer>
  `;
}

function renderMobileNav() {
  const unread = state.notifications.filter((n) => !n.isRead).length;
  const count = state.cart.reduce((s, i) => s + Number(i.qty), 0);
  return `
    <nav class="mobile-nav" aria-label="Mobile Navigation">
      <button class="${state.route === 'home' ? 'active' : ''}" data-nav="home">${ICONS.home}<span>Home</span></button>
      <button class="${state.route === 'mandi' ? 'active' : ''}" data-nav="mandi">${ICONS.chart}<span>Mandi</span></button>
      <button class="${state.route === 'trade' ? 'active' : ''}" data-nav="trade">${ICONS.handshake}<span>Deals</span></button>
      <button class="${state.route === 'notifications' ? 'active' : ''}" data-nav="notifications">${ICONS.bell}<span>Alerts${unread ? ` (${unread})` : ''}</span></button>
      <button class="${state.route === 'profile' ? 'active' : ''}" data-nav="${state.user ? 'profile' : 'login'}">${state.user ? ICONS.user : ICONS.login}<span>${state.user ? 'Profile' : 'Login'}</span></button>
    </nav>
  `;
}

function render() {
  const app = document.getElementById('app');
  if (!app) return;

  let bodyHtml = '';
  if (state.route === 'mandi') bodyHtml = renderMandiView({ state, esc, formatINR, ICONS });
  else if (state.route === 'trade') bodyHtml = renderTradeView({ state, esc, formatINR, formatTime, ICONS });
  else if (state.route === 'login') bodyHtml = renderLogin();
  else if (state.route === 'checkout') bodyHtml = renderCheckout();
  else if (state.route === 'receipt') bodyHtml = renderReceipt();
  else if (state.route === 'notifications') bodyHtml = renderNotifications();
  else if (state.route === 'profile') bodyHtml = renderProfile();
  else if (state.route === 'api') bodyHtml = renderApiLab();
  else bodyHtml = renderHome();

  app.innerHTML = `
    ${renderNavbar()}
    <main class="page-main">${bodyHtml}</main>
    ${renderFooter()}
    ${renderMobileNav()}
    ${renderCartDrawer()}
    ${renderProductModal()}
    ${renderMandiModals({ state, esc, formatINR, ICONS })}
  `;

  bindEvents();

  if (state.route === 'checkout' && state.cart.length > 0) {
    mountCheckoutMap({
      containerId: 'checkout-map',
      location: state.checkout.location,
      onPinChange: async (lat, lng, source) => {
        state.checkout.location = { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), label: 'Fetching address…', source };
        state.checkout.mapStatus = 'Updating address from pinned location…';
        const geo = await reverseGeocode(lat, lng);
        if (geo) {
          state.checkout.location = { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), label: geo.label, source };
          if (geo.street) state.checkout.street = geo.street;
          if (geo.city) state.checkout.city = geo.city;
          if (geo.pincode) state.checkout.pincode = geo.pincode;
          state.checkout.mapStatus = '';
        } else {
          state.checkout.location = { lat: Number(lat.toFixed(6)), lng: Number(lng.toFixed(6)), label: `${lat.toFixed(5)}, ${lng.toFixed(5)}`, source };
          state.checkout.mapStatus = 'Location pinned — confirm street & PIN code below.';
        }
        render();
      },
    });
  } else {
    destroyCheckoutMap();
  }
}

function bindEvents() {
  // Navigation links
  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = el.getAttribute('data-nav');
      const tab = el.getAttribute('data-tab');
      if (tab) state.profileTab = tab;
      state.selectedProduct = null;
      navigate(target);
    });
  });

  // Search form
  const searchInput = document.getElementById('nav-search-input');
  const searchForm = document.getElementById('nav-search-form');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      if (state.route !== 'home') state.route = 'home';
      const cursor = e.target.selectionStart;
      render();
      const restored = document.getElementById('nav-search-input');
      if (restored) {
        restored.focus();
        try { restored.setSelectionRange(cursor, cursor); } catch {}
      }
    });
  }
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      navigate('home');
      setTimeout(() => document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' }), 60);
    });
  }

  // Dropdown toggles
  document.getElementById('btn-notif-toggle')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.notifOpen = !state.notifOpen;
    state.accountMenuOpen = false;
    render();
  });
  document.getElementById('btn-account-toggle')?.addEventListener('click', (e) => {
    e.stopPropagation();
    state.accountMenuOpen = !state.accountMenuOpen;
    state.notifOpen = false;
    render();
  });

  // Cart toggles
  document.getElementById('btn-cart-toggle')?.addEventListener('click', () => { state.cartOpen = true; render(); });
  document.getElementById('btn-cart-mobile')?.addEventListener('click', () => { state.cartOpen = true; render(); });
  document.getElementById('btn-banner-cart')?.addEventListener('click', () => { state.cartOpen = true; render(); });
  document.getElementById('btn-cart-close')?.addEventListener('click', () => { state.cartOpen = false; render(); });
  document.getElementById('btn-cart-browse')?.addEventListener('click', () => { state.cartOpen = false; navigate('home'); });
  document.getElementById('cart-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'cart-backdrop') { state.cartOpen = false; render(); }
  });
  document.getElementById('btn-go-checkout')?.addEventListener('click', () => {
    state.cartOpen = false;
    prefillCheckoutFromProfile();
    navigate('checkout');
  });

  // Home CTA
  document.getElementById('btn-shop-now')?.addEventListener('click', () => {
    document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('btn-filter-organic')?.addEventListener('click', () => {
    state.organicOnly = true;
    state.category = 'all';
    render();
    setTimeout(() => document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' }), 60);
  });

  // Category & filter controls
  document.querySelectorAll('[data-category]').forEach((el) => {
    el.addEventListener('click', () => {
      state.category = el.getAttribute('data-category');
      if (state.route !== 'home') navigate('home');
      else render();
    });
  });
  document.getElementById('btn-organic-toggle')?.addEventListener('click', () => {
    state.organicOnly = !state.organicOnly;
    render();
  });
  document.getElementById('select-sort')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });
  ['btn-reset-filters', 'btn-reset-filters-empty'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      state.category = 'all';
      state.search = '';
      state.organicOnly = false;
      state.sort = 'featured';
      render();
    });
  });

  // Product modal
  document.querySelectorAll('[data-open-product]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-open-product');
      state.selectedProduct = state.products.find((p) => p.id === id) || null;
      render();
    });
  });
  document.getElementById('btn-modal-close')?.addEventListener('click', () => { state.selectedProduct = null; render(); });
  document.getElementById('product-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'product-backdrop') { state.selectedProduct = null; render(); }
  });

  // Cart item +/-
  document.querySelectorAll('[data-add]').forEach((el) => {
    el.addEventListener('click', () => addToCart(el.getAttribute('data-add'), 1));
  });
  document.querySelectorAll('[data-dec]').forEach((el) => {
    el.addEventListener('click', () => addToCart(el.getAttribute('data-dec'), -1));
  });

  // Login / Logout
  document.getElementById('btn-google-signin')?.addEventListener('click', () => handleSignIn());
  ['btn-logout-menu', 'btn-logout-profile', 'btn-logout-login', 'btn-logout-mobile'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', handleLogout);
  });

  // Checkout fields sync
  const bindVal = (id, key) => {
    document.getElementById(id)?.addEventListener('input', (e) => {
      state.checkout[key] = e.target.value;
    });
  };
  bindVal('co-name', 'name');
  bindVal('co-phone', 'phone');
  bindVal('co-street', 'street');
  bindVal('co-city', 'city');
  bindVal('co-pincode', 'pincode');
  bindVal('co-map-search', 'mapQuery');
  bindVal('pay-upi', 'upiId');
  bindVal('pay-card-num', 'cardNumber');
  bindVal('pay-card-exp', 'cardExpiry');
  bindVal('pay-card-cvv', 'cardCvv');
  document.getElementById('co-slot')?.addEventListener('change', (e) => { state.checkout.slot = e.target.value; });
  document.getElementById('pay-bank')?.addEventListener('change', (e) => { state.checkout.bank = e.target.value; });

  document.getElementById('btn-geo-locate')?.addEventListener('click', () => {
    if (!navigator.geolocation) {
      state.checkout.mapStatus = 'GPS location is not supported by your browser. Use manual search instead.';
      toast(state.checkout.mapStatus, 'error');
      return render();
    }
    state.checkout.mapLoading = true;
    state.checkout.mapStatus = 'Requesting current GPS location…';
    render();
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        state.checkout.mapLoading = false;
        const geo = await reverseGeocode(latitude, longitude);
        state.checkout.location = {
          lat: Number(latitude.toFixed(6)),
          lng: Number(longitude.toFixed(6)),
          label: geo?.label || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`,
          source: 'gps',
        };
        if (geo?.street) state.checkout.street = geo.street;
        if (geo?.city) state.checkout.city = geo.city;
        if (geo?.pincode) state.checkout.pincode = geo.pincode;
        state.checkout.mapResults = [];
        state.checkout.mapStatus = '';
        toast('Current GPS location pinned!');
        render();
      },
      (err) => {
        state.checkout.mapLoading = false;
        state.checkout.mapStatus = err?.code === 1
          ? 'Location permission denied. Search or pin your address manually on the map.'
          : 'Could not detect GPS location. Try manual search below.';
        toast(state.checkout.mapStatus, 'error');
        render();
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });

  const runMapSearch = async () => {
    const q = (state.checkout.mapQuery || '').trim();
    if (q.length < 2) {
      state.checkout.mapStatus = 'Enter at least 2 characters to search a location.';
      return render();
    }
    state.checkout.mapLoading = true;
    state.checkout.mapStatus = 'Searching locations in India…';
    render();
    const results = await searchLocations(q);
    state.checkout.mapLoading = false;
    state.checkout.mapResults = results;
    state.checkout.mapStatus = results.length ? 'Select a location below to pin it on the map.' : 'No matching places found — try another landmark, city, or PIN code.';
    render();
  };
  document.getElementById('btn-map-search')?.addEventListener('click', runMapSearch);
  document.getElementById('co-map-search')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runMapSearch();
    }
  });
  document.querySelectorAll('[data-map-pick]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.getAttribute('data-map-pick'));
      const item = state.checkout.mapResults[idx];
      if (!item) return;
      state.checkout.location = {
        lat: Number(item.lat.toFixed(6)),
        lng: Number(item.lng.toFixed(6)),
        label: item.label,
        source: 'manual',
      };
      if (item.street) state.checkout.street = item.street;
      if (item.city) state.checkout.city = item.city;
      if (item.pincode) state.checkout.pincode = item.pincode;
      state.checkout.mapResults = [];
      state.checkout.mapQuery = '';
      state.checkout.mapStatus = '';
      toast('Selected location pinned on map!');
      render();
    });
  });
  document.getElementById('btn-map-clear')?.addEventListener('click', () => {
    state.checkout.location = null;
    state.checkout.mapResults = [];
    state.checkout.mapStatus = 'Pin cleared. Click the map or use GPS anytime.';
    render();
  });
  document.querySelectorAll('[data-pay-method]').forEach((el) => {
    el.addEventListener('click', () => {
      state.checkout.method = el.getAttribute('data-pay-method');
      state.checkout.error = '';
      render();
    });
  });

  document.getElementById('btn-apply-promo-co')?.addEventListener('click', () => {
    const val = (document.getElementById('co-promo-input')?.value || '').trim().toUpperCase();
    state.promoCode = val;
    const totals = computeCartTotals();
    if (!val) state.promoError = '';
    else if (totals.discount > 0) { state.promoError = ''; toast(`Promo ${val} applied — saved ${formatINR(totals.discount)}!`); }
    else state.promoError = 'Try FRESH10 (min ₹150) or MANDI50 (min ₹299).';
    render();
  });

  document.getElementById('btn-place-order')?.addEventListener('click', submitOrder);

  // Orders & receipts
  document.querySelectorAll('[data-view-order]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-view-order');
      state.activeReceipt = state.orders.find((o) => o.id === id) || null;
      if (state.activeReceipt) navigate('receipt');
    });
  });
  document.querySelectorAll('[data-advance-order]').forEach((el) => {
    el.addEventListener('click', async () => {
      const id = el.getAttribute('data-advance-order');
      const res = await apiFetch(`/api/orders/${encodeURIComponent(id)}/advance`, { method: 'PATCH' });
      if (res.ok && res.data.order) {
        state.activeReceipt = res.data.order;
        toast(res.data.message || 'Order status updated!');
        const payRes = await apiFetch('/api/payments');
        if (payRes.ok) state.payments = payRes.data.payments || [];
        render();
      } else {
        toast(res.data.error || 'Could not update status.', 'error');
      }
    });
  });

  // Notifications
  document.querySelectorAll('[data-notif-filter]').forEach((el) => {
    el.addEventListener('click', () => { state.notifFilter = el.getAttribute('data-notif-filter'); render(); });
  });
  document.querySelectorAll('[data-read-notif]').forEach((el) => {
    el.addEventListener('click', async () => {
      const id = el.getAttribute('data-read-notif');
      const res = await apiFetch(`/api/notifications/${encodeURIComponent(id)}/read`, { method: 'PATCH' });
      if (res.ok) {
        const target = state.notifications.find((n) => n.id === id);
        if (target) target.isRead = true;
        render();
      }
    });
  });
  ['btn-mark-all-read', 'btn-read-all-dd'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', async () => {
      const res = await apiFetch('/api/notifications/read-all', { method: 'PATCH' });
      if (res.ok) {
        state.notifications.forEach((n) => (n.isRead = true));
        toast('All notifications marked read');
        render();
      }
    });
  });
  document.querySelectorAll('[data-del-notif]').forEach((el) => {
    el.addEventListener('click', async () => {
      const id = el.getAttribute('data-del-notif');
      const res = await apiFetch(`/api/notifications/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) {
        state.notifications = state.notifications.filter((n) => n.id !== id);
        toast('Notification removed');
        render();
      }
    });
  });

  // Profile tabs & save form
  document.querySelectorAll('[data-profile-tab]').forEach((el) => {
    el.addEventListener('click', () => { state.profileTab = el.getAttribute('data-profile-tab'); render(); });
  });
  document.getElementById('profile-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      displayName: document.getElementById('pf-name').value,
      phone: document.getElementById('pf-phone').value,
      address: document.getElementById('pf-address').value,
      city: document.getElementById('pf-city').value,
      pincode: document.getElementById('pf-pincode').value,
      preferredSlot: document.getElementById('pf-slot').value,
    };
    const res = await apiFetch('/api/profile', { method: 'PUT', body: JSON.stringify(payload) });
    if (res.ok && res.data.profile) {
      state.profile = res.data.profile;
      prefillCheckoutFromProfile();
      toast('Profile updated successfully!');
      render();
    } else {
      toast(res.data.error || 'Could not update profile.', 'error');
    }
  });

  // API Testing Lab
  document.querySelectorAll('[data-run-api]').forEach((el) => {
    el.addEventListener('click', () => runSingleApiTest(el.getAttribute('data-run-api')));
  });
  document.getElementById('btn-run-all-api')?.addEventListener('click', runAllApiTests);

  bindMandiAndTradeEvents();
}

function bindMandiAndTradeEvents() {
  const m = state.mandi;
  const t = state.trade;

  // Separate Vegetable / Fruit section tabs & hero jump buttons
  document.querySelectorAll('[data-group]').forEach((el) => {
    el.addEventListener('click', () => {
      state.groupFilter = el.getAttribute('data-group');
      state.category = 'all';
      render();
    });
  });
  document.querySelectorAll('[data-jump-group]').forEach((el) => {
    el.addEventListener('click', () => {
      const grp = el.getAttribute('data-jump-group');
      state.groupFilter = 'all';
      state.category = 'all';
      render();
      const targetId =
        grp === 'fruit'
          ? 'section-fruits'
          : grp === 'spice'
          ? 'section-spices'
          : grp === 'dryfruit'
          ? 'section-dryfruits'
          : 'section-vegetables';
      setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' }), 60);
    });
  });

  // Mobile search bar
  const mobSearch = document.getElementById('mobile-search-input');
  if (mobSearch) {
    mobSearch.addEventListener('input', (e) => {
      state.search = e.target.value;
      const cur = e.target.selectionStart;
      render();
      const restored = document.getElementById('mobile-search-input');
      if (restored) { restored.focus(); try { restored.setSelectionRange(cur, cur); } catch {} }
    });
  }

  // Variety modal & Cart Drawer +/- with varietyId
  document.querySelectorAll('[data-add-var]').forEach((el) => {
    el.addEventListener('click', () => {
      const [pid, vid] = String(el.getAttribute('data-add-var') || '').split('|');
      addToCart(pid, 1, vid || '');
    });
  });
  document.querySelectorAll('[data-dec-var]').forEach((el) => {
    el.addEventListener('click', () => {
      const [pid, vid] = String(el.getAttribute('data-dec-var') || '').split('|');
      addToCart(pid, -1, vid || '');
    });
  });
  document.getElementById('btn-modal-done')?.addEventListener('click', () => { state.selectedProduct = null; render(); });
  document.getElementById('btn-modal-open-cart')?.addEventListener('click', () => { state.selectedProduct = null; state.cartOpen = true; render(); });

  // Owner Admin tab lazy refresh
  document.querySelectorAll('[data-profile-tab="admin"]').forEach((el) => {
    el.addEventListener('click', () => loadAdminOverview());
  });

  // Post-order Cancel / Reorder / Review / Support Ticket
  document.querySelectorAll('[data-cancel-order]').forEach((el) => {
    el.addEventListener('click', async () => {
      const id = el.getAttribute('data-cancel-order');
      const res = await apiFetch(`/api/orders/${encodeURIComponent(id)}/cancel`, {
        method: 'PATCH',
        body: JSON.stringify({ reason: 'Cancelled by customer before pickup' }),
      });
      if (!res.ok) return toast(res.data.error || 'Could not cancel order.', 'error');
      state.activeReceipt = res.data.order;
      toast('Order cancelled & notification sent.');
      render();
    });
  });

  document.querySelectorAll('[data-reorder-order]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-reorder-order');
      const ord = state.orders.find((o) => o.id === id) || state.activeReceipt;
      if (!ord || !Array.isArray(ord.items)) return;
      for (const item of ord.items) {
        addToCart(item.productId, item.qty, item.varietyId || '');
      }
      state.cartOpen = true;
      toast('All items added back to your basket!');
      render();
    });
  });

  document.getElementById('form-order-review')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = e.currentTarget.getAttribute('data-order-id');
    const rating = Number(document.getElementById('rv-stars').value);
    const comment = document.getElementById('rv-comment').value;
    const res = await apiFetch(`/api/orders/${encodeURIComponent(id)}/review`, {
      method: 'POST',
      body: JSON.stringify({ rating, comment }),
    });
    if (!res.ok) return toast(res.data.error || 'Could not save review.', 'error');
    state.activeReceipt = res.data.order;
    toast('Thank you for rating your order!');
    render();
  });

  document.getElementById('form-order-support')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = e.currentTarget.getAttribute('data-order-id');
    const issue = document.getElementById('sup-issue').value;
    const res = await apiFetch(`/api/orders/${encodeURIComponent(id)}/support`, {
      method: 'POST',
      body: JSON.stringify({ issue }),
    });
    if (!res.ok) return toast(res.data.error || 'Could not submit ticket.', 'error');
    state.activeReceipt = res.data.order;
    toast('Support ticket created! Check Notifications.');
    render();
  });

  // Mandi State / District / Yard cascading selects
  document.getElementById('mandi-state-select')?.addEventListener('change', (e) => {
    m.state = e.target.value;
    const dNames = Object.keys(m.locations[m.state]?.districts || {});
    m.district = dNames[0] || '';
    const yNames = m.locations[m.state]?.districts?.[m.district] || [];
    m.mandi = yNames[0] || '';
    loadMandiPrices();
  });
  document.getElementById('mandi-district-select')?.addEventListener('change', (e) => {
    m.district = e.target.value;
    const yNames = m.locations[m.state]?.districts?.[m.district] || [];
    m.mandi = yNames[0] || '';
    loadMandiPrices();
  });
  document.getElementById('mandi-yard-select')?.addEventListener('change', (e) => {
    m.mandi = e.target.value;
    loadMandiPrices();
  });
  const mSearch = document.getElementById('mandi-search-input');
  if (mSearch) {
    mSearch.addEventListener('input', (e) => {
      m.search = e.target.value;
      const cur = e.target.selectionStart;
      render();
      const restored = document.getElementById('mandi-search-input');
      if (restored) { restored.focus(); try { restored.setSelectionRange(cur, cur); } catch {} }
    });
  }
  document.querySelectorAll('[data-mandi-cat]').forEach((el) => {
    el.addEventListener('click', () => { m.category = el.getAttribute('data-mandi-cat'); render(); });
  });

  // Update Daily Mandi Rate Modal
  document.querySelectorAll('[data-edit-mandi]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!state.user) {
        toast('Please sign in with Google to update daily mandi prices.');
        return navigate('login');
      }
      const cid = el.getAttribute('data-edit-mandi');
      m.editingRate = m.rates.find((r) => r.commodityId === cid) || null;
      render();
    });
  });
  ['btn-close-mandi-edit', 'btn-cancel-mandi-edit'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => { m.editingRate = null; render(); });
  });
  document.getElementById('mandi-edit-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'mandi-edit-backdrop') { m.editingRate = null; render(); }
  });
  document.getElementById('form-update-mandi')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await apiFetch('/api/mandi/prices', {
      method: 'PUT',
      body: JSON.stringify({
        state: m.state,
        district: m.district,
        mandi: m.mandi,
        commodityId: m.editingRate.commodityId,
        minPrice: Number(document.getElementById('mp-min').value),
        modalPrice: Number(document.getElementById('mp-modal').value),
        maxPrice: Number(document.getElementById('mp-max').value),
        updatedByRole: document.getElementById('mp-role').value,
      }),
    });
    if (!res.ok) return toast(res.data.error || 'Could not update rate.', 'error');
    toast(res.data.message || 'Mandi rate updated!');
    m.editingRate = null;
    await loadMandiPrices();
  });

  // Trade tabs & filters
  document.querySelectorAll('[data-trade-tab]').forEach((el) => {
    el.addEventListener('click', () => { t.tab = el.getAttribute('data-trade-tab'); render(); });
  });
  document.querySelectorAll('[data-trade-role]').forEach((el) => {
    el.addEventListener('click', () => { t.roleFilter = el.getAttribute('data-trade-role'); render(); });
  });
  document.getElementById('trade-state-filter')?.addEventListener('change', (e) => { t.stateFilter = e.target.value; render(); });
  document.getElementById('trade-commodity-filter')?.addEventListener('change', (e) => { t.commodityFilter = e.target.value; render(); });

  // Post Farmer / Dealer Listing Modal
  ['btn-open-post-listing', 'btn-empty-post-listing'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      if (!state.user) {
        toast('Please sign in with Google to post your contact & produce lot.');
        return navigate('login');
      }
      t.postOpen = true;
      render();
    });
  });
  ['btn-close-post-listing', 'btn-cancel-post-listing'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => { t.postOpen = false; render(); });
  });
  document.getElementById('post-listing-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'post-listing-backdrop') { t.postOpen = false; render(); }
  });
  document.getElementById('pl-state')?.addEventListener('change', (e) => {
    const st = e.target.value;
    const distSel = document.getElementById('pl-district');
    const yardSel = document.getElementById('pl-mandi');
    const dNames = Object.keys(m.locations[st]?.districts || {});
    distSel.innerHTML = dNames.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('');
    const yNames = m.locations[st]?.districts?.[dNames[0]] || [];
    yardSel.innerHTML = yNames.map((y) => `<option value="${esc(y)}">${esc(y)}</option>`).join('');
  });
  document.getElementById('pl-district')?.addEventListener('change', (e) => {
    const st = document.getElementById('pl-state').value;
    const yardSel = document.getElementById('pl-mandi');
    const yNames = m.locations[st]?.districts?.[e.target.value] || [];
    yardSel.innerHTML = yNames.map((y) => `<option value="${esc(y)}">${esc(y)}</option>`).join('');
  });
  document.getElementById('form-post-listing')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await apiFetch('/api/trade/listings', {
      method: 'POST',
      body: JSON.stringify({
        role: document.getElementById('pl-role').value,
        commodityId: document.getElementById('pl-commodity').value,
        contactName: document.getElementById('pl-name').value,
        phone: document.getElementById('pl-phone').value,
        state: document.getElementById('pl-state').value,
        district: document.getElementById('pl-district').value,
        mandi: document.getElementById('pl-mandi').value,
        quantityKg: Number(document.getElementById('pl-qty').value),
        pricePerKg: Number(document.getElementById('pl-price').value),
        qualityGrade: document.getElementById('pl-grade').value,
        notes: document.getElementById('pl-notes').value,
      }),
    });
    if (!res.ok) return toast(res.data.error || 'Could not publish listing.', 'error');
    toast('Listing published! Notification added.');
    t.postOpen = false;
    await loadTradeData();
  });

  document.querySelectorAll('[data-del-listing]').forEach((el) => {
    el.addEventListener('click', async () => {
      const id = el.getAttribute('data-del-listing');
      const res = await apiFetch(`/api/trade/listings/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (res.ok) { toast('Listing removed'); await loadTradeData(); }
      else toast(res.data.error || 'Could not delete listing.', 'error');
    });
  });

  // Make a Deal Modal
  document.querySelectorAll('[data-open-deal]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!state.user) {
        toast('Please sign in with Google to negotiate a deal.');
        return navigate('login');
      }
      const id = el.getAttribute('data-open-deal');
      t.dealListing = t.listings.find((l) => l.id === id) || null;
      render();
    });
  });
  ['btn-close-deal-modal', 'btn-cancel-deal-modal'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => { t.dealListing = null; render(); });
  });
  document.getElementById('deal-modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'deal-modal-backdrop') { t.dealListing = null; render(); }
  });
  const updateEst = () => {
    const q = Number(document.getElementById('dl-qty')?.value || 0);
    const p = Number(document.getElementById('dl-price')?.value || 0);
    const el = document.getElementById('dl-estimate');
    if (el) el.textContent = formatINR(Math.round(q * p));
  };
  document.getElementById('dl-qty')?.addEventListener('input', updateEst);
  document.getElementById('dl-price')?.addEventListener('input', updateEst);

  document.getElementById('form-propose-deal')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await apiFetch('/api/deals', {
      method: 'POST',
      body: JSON.stringify({
        listingId: t.dealListing.id,
        quantityKg: Number(document.getElementById('dl-qty').value),
        offeredPricePerKg: Number(document.getElementById('dl-price').value),
        message: document.getElementById('dl-message').value,
      }),
    });
    if (!res.ok) return toast(res.data.error || 'Could not send deal offer.', 'error');
    toast(res.data.message || 'Deal sent! Both parties notified.');
    t.dealListing = null;
    t.tab = 'deals';
    await loadTradeData();
  });

  // Respond to incoming deal (Accept / Decline)
  document.querySelectorAll('[data-deal-respond]').forEach((el) => {
    el.addEventListener('click', async () => {
      const id = el.getAttribute('data-deal-respond');
      const action = el.getAttribute('data-action');
      const res = await apiFetch(`/api/deals/${encodeURIComponent(id)}/respond`, {
        method: 'PATCH',
        body: JSON.stringify({ action }),
      });
      if (!res.ok) return toast(res.data.error || 'Could not respond.', 'error');
      toast(res.data.message || 'Deal updated!');
      await loadTradeData();
    });
  });

  // Secure Deal Payment Modal
  document.querySelectorAll('[data-open-pay-deal]').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.getAttribute('data-open-pay-deal');
      t.payDeal = t.deals.find((d) => d.id === id) || null;
      t.payError = '';
      render();
    });
  });
  document.getElementById('btn-close-pay-deal')?.addEventListener('click', () => { t.payDeal = null; render(); });
  document.getElementById('pay-deal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'pay-deal-backdrop') { t.payDeal = null; render(); }
  });
  document.querySelectorAll('[data-deal-pay-method]').forEach((el) => {
    el.addEventListener('click', () => { t.payMethod = el.getAttribute('data-deal-pay-method'); t.payError = ''; render(); });
  });
  document.getElementById('dp-upi')?.addEventListener('input', (e) => { t.payUpi = e.target.value; });
  document.getElementById('dp-card-num')?.addEventListener('input', (e) => { t.payCardNum = e.target.value; });
  document.getElementById('dp-card-exp')?.addEventListener('input', (e) => { t.payCardExp = e.target.value; });
  document.getElementById('dp-card-cvv')?.addEventListener('input', (e) => { t.payCardCvv = e.target.value; });
  document.getElementById('dp-bank')?.addEventListener('change', (e) => { t.payBank = e.target.value; });

  document.getElementById('btn-submit-deal-pay')?.addEventListener('click', async () => {
    t.payError = '';
    const details = {};
    if (t.payMethod === 'upi') details.upiId = t.payUpi;
    else if (t.payMethod === 'card') {
      const digits = t.payCardNum.replace(/\D/g, '');
      if (digits.length < 13 || digits.length > 19) { t.payError = 'Enter a valid 16-digit card number.'; return render(); }
      if (!/^\d{2}\/\d{2}$/.test(t.payCardExp.trim())) { t.payError = 'Enter expiry as MM/YY.'; return render(); }
      if (t.payCardCvv.replace(/\D/g, '').length < 3) { t.payError = 'Enter valid CVV.'; return render(); }
      details.cardLast4 = digits.slice(-4);
      details.cardBrand = digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : 'RuPay';
    } else if (t.payMethod === 'netbanking') details.bank = t.payBank;

    t.payProcessing = true;
    render();
    const res = await apiFetch(`/api/deals/${encodeURIComponent(t.payDeal.id)}/pay`, {
      method: 'POST',
      body: JSON.stringify({ paymentMethod: t.payMethod, paymentDetails: details }),
    });
    t.payProcessing = false;
    if (!res.ok) { t.payError = res.data.error || 'Payment failed.'; return render(); }
    toast('Deal settled securely! Both parties notified.');
    t.payDeal = null;
    t.payCardNum = '';
    t.payCardCvv = '';
    const payRes = await apiFetch('/api/payments');
    if (payRes.ok && Array.isArray(payRes.data.payments)) state.payments = payRes.data.payments;
    await loadTradeData();
  });
}

async function submitOrder() {
  const c = state.checkout;
  c.error = '';

  if (String(c.name || '').trim().length < 2) {
    c.error = 'Please enter customer full name before placing the order.';
    toast(c.error, 'error');
    return render();
  }
  if (String(c.phone || '').replace(/\D/g, '').length < 10) {
    c.error = 'Please enter a valid 10-digit mobile number for delivery updates.';
    toast(c.error, 'error');
    return render();
  }
  if (String(c.street || '').trim().length < 5 || String(c.city || '').trim().length < 2 || String(c.pincode || '').replace(/\D/g, '').length !== 6) {
    c.error = 'Please complete your delivery address, city, and 6-digit PIN code (or pick a point on the map).';
    toast(c.error, 'error');
    return render();
  }

  const paymentDetails = {};
  if (c.method === 'upi') {
    paymentDetails.upiId = c.upiId;
  } else if (c.method === 'card') {
    const digits = c.cardNumber.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) {
      c.error = 'Please enter a valid 16-digit card number.';
      return render();
    }
    if (!/^\d{2}\/\d{2}$/.test(c.cardExpiry.trim())) {
      c.error = 'Enter expiry date as MM/YY (e.g. 08/29).';
      return render();
    }
    if (c.cardCvv.replace(/\D/g, '').length < 3) {
      c.error = 'Enter a valid 3-digit CVV.';
      return render();
    }
    paymentDetails.cardLast4 = digits.slice(-4);
    paymentDetails.cardBrand = digits.startsWith('4') ? 'Visa' : digits.startsWith('5') ? 'Mastercard' : 'RuPay';
  } else if (c.method === 'netbanking') {
    paymentDetails.bank = c.bank;
  }

  c.processing = true;
  render();

  const res = await apiFetch('/api/orders/checkout', {
    method: 'POST',
    body: JSON.stringify({
      items: state.cart.map((i) => ({ productId: i.productId, varietyId: i.varietyId || '', qty: i.qty })),
      promoCode: state.promoCode,
      paymentMethod: c.method,
      paymentDetails,
      deliverySlot: c.slot,
      deliveryAddress: {
        name: c.name,
        phone: c.phone,
        street: c.street,
        city: c.city,
        pincode: c.pincode,
        ...(c.location ? { location: c.location } : {}),
      },
    }),
  });

  c.processing = false;
  if (!res.ok) {
    c.error = res.data.error || 'Checkout failed. Please review your details.';
    toast(c.error, 'error');
    return render();
  }

  state.cart = [];
  state.promoCode = '';
  state.activeReceipt = res.data.order;
  c.cardNumber = '';
  c.cardCvv = '';
  toast('Order placed! Receipt sent to Notifications.');

  const payRes = await apiFetch('/api/payments');
  if (payRes.ok && Array.isArray(payRes.data.payments)) state.payments = payRes.data.payments;
  navigate('receipt');
}

async function runSingleApiTest(id) {
  const test = API_TESTS.find((t) => t.id === id);
  if (!test) return;
  const res = await apiFetch(test.path, { method: test.method });
  const entry = { ...test, status: res.status, latency: res.latency, data: res.data };
  const existing = state.apiLab.results.findIndex((r) => r.id === id);
  if (existing === -1) state.apiLab.results.push(entry);
  else state.apiLab.results[existing] = entry;
  state.apiLab.selected = entry;
  render();
}

async function runAllApiTests() {
  state.apiLab.loading = true;
  state.apiLab.results = [];
  render();
  for (const t of API_TESTS) {
    await runSingleApiTest(t.id);
  }
  state.apiLab.loading = false;
  toast(`Completed ${API_TESTS.length} live API checks!`);
  render();
}

// Close dropdowns on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.notif-wrap') && !e.target.closest('.account-wrap')) {
    if (state.notifOpen || state.accountMenuOpen) {
      state.notifOpen = false;
      state.accountMenuOpen = false;
      render();
    }
  }
});

// Boot application
function initRouteFromHash() {
  const raw = (window.location.hash || '#home').replace('#', '');
  const valid = ['home', 'mandi', 'trade', 'login', 'checkout', 'receipt', 'notifications', 'profile', 'api'];
  if (valid.includes(raw)) state.route = raw;
}

initRouteFromHash();
loadInitialCatalog();
if (state.route === 'mandi') ensureMandiLoaded();
if (state.route === 'trade') ensureMandiLoaded(false).then(() => loadTradeData());

onAuthStateChanged(auth, async (user) => {
  state.authReady = true;
  if (user) {
    state.user = user;
    attachUserListeners(user);
    await syncUserData();
    if (state.route === 'login' && !state.pendingAction) {
      navigate('home');
    } else {
      render();
    }
  } else {
    clearSubscriptions();
    state.user = null;
    state.profile = null;
    state.notifications = [];
    state.orders = [];
    state.payments = [];
    state.cart = [];
    render();
  }
});
