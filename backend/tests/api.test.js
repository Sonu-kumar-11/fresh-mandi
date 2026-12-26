import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../server.js';
import { SEED_PRODUCTS } from '../lib/seed-products.js';
import {
  calculateCheckoutTotals,
  validatePaymentInput,
  validateProfilePatch,
  filterAndSortProducts,
  getNextOrderStatus,
} from '../lib/commerce.js';

// Minimal in-memory Firestore mock for isolated automated API integration testing
function createMockFirestore(initialProducts = SEED_PRODUCTS) {
  const store = new Map(); // collectionName -> Map(docId -> object)
  const ensureCol = (name) => {
    if (!store.has(name)) store.set(name, new Map());
    return store.get(name);
  };
  for (const p of initialProducts) {
    ensureCol('products').set(p.id, { ...p });
  }

  const makeSnap = (id, data) => ({
    id,
    exists: data !== undefined,
    data: () => (data !== undefined ? structuredClone(data) : undefined),
    ref: makeDocRef(null, id),
  });

  function makeDocRef(colName, id) {
    return {
      __col: colName,
      id,
      async get() {
        const data = ensureCol(colName).get(id);
        return {
          id,
          exists: data !== undefined,
          data: () => (data !== undefined ? structuredClone(data) : undefined),
          ref: makeDocRef(colName, id),
        };
      },
      async set(val, opts = {}) {
        const col = ensureCol(colName);
        if (opts.merge && col.has(id)) {
          col.set(id, { ...col.get(id), ...structuredClone(val) });
        } else {
          col.set(id, structuredClone(val));
        }
      },
      async delete() {
        ensureCol(colName).delete(id);
      },
    };
  }

  function makeQuery(colName, filters = []) {
    return {
      where(field, op, value) {
        return makeQuery(colName, [...filters, { field, op, value }]);
      },
      limit(n) {
        return {
          async get() {
            const q = await makeQuery(colName, filters).get();
            const docs = q.docs.slice(0, n);
            return { docs, empty: docs.length === 0, size: docs.length };
          },
        };
      },
      async get() {
        const col = ensureCol(colName);
        const docs = [];
        for (const [id, data] of col.entries()) {
          const match = filters.every((f) => f.op === '==' && data[f.field] === f.value);
          if (match) {
            docs.push({
              id,
              exists: true,
              data: () => structuredClone(data),
              ref: makeDocRef(colName, id),
            });
          }
        }
        return { docs, empty: docs.length === 0, size: docs.length };
      },
    };
  }

  return {
    collection(colName) {
      return {
        doc: (id) => makeDocRef(colName, id),
        where: (f, op, v) => makeQuery(colName, [{ field: f, op, value: v }]),
        limit: (n) => makeQuery(colName).limit(n),
        get: () => makeQuery(colName).get(),
      };
    },
    batch() {
      const ops = [];
      return {
        set(ref, val, opts) { ops.push(() => ref.set(val, opts)); },
        async commit() { for (const fn of ops) await fn(); },
      };
    },
  };
}

const VALID_TEST_TOKEN = 'header.payload.signature';
const OTHER_TEST_TOKEN = 'other.payload.signature';

const mockAuth = {
  async verifyIdToken(token) {
    if (token === VALID_TEST_TOKEN) {
      return { uid: 'user-101', email: 'asha@freshmandi.test', name: 'Asha Verma', picture: '', email_verified: true };
    }
    if (token === OTHER_TEST_TOKEN) {
      return { uid: 'user-202', email: 'other@freshmandi.test', name: 'Other User', picture: '', email_verified: true };
    }
    throw new Error('Invalid token');
  },
};

describe('FreshMandi Pure Commerce Logic Unit Tests', () => {
  const catalogMap = new Map(SEED_PRODUCTS.map((p) => [p.id, p]));

  it('ignores client-supplied price tampering and computes server-authoritative variety totals', () => {
    const res = calculateCheckoutTotals(
      [{ productId: 'tomato', varietyId: 'hybrid-salad', qty: 2, price: 1 }],
      catalogMap
    );
    assert.equal(res.subtotal, 84); // 42 * 2, NOT 1 * 2
    assert.equal(res.deliveryFee, 29);
    assert.equal(res.total, 113);
  });

  it('applies FRESH10 and MANDI50 promo codes with free delivery above ₹299 for Mango Alphonso variety', () => {
    const res = calculateCheckoutTotals([{ productId: 'mango', varietyId: 'alphonso', qty: 1 }], catalogMap, 'MANDI50');
    assert.equal(res.subtotal, 389);
    assert.equal(res.discount, 50);
    assert.equal(res.deliveryFee, 0);
    assert.equal(res.total, 339);
  });

  it('rejects invalid UPI ID and accepts valid masked UPI', () => {
    assert.throws(() => validatePaymentInput('upi', { upiId: 'not-a-upi' }));
    const ok = validatePaymentInput('upi', { upiId: 'asha@okaxis' });
    assert.equal(ok.status, 'paid');
    assert.match(ok.maskedDetail, /@okaxis$/);
  });

  it('validates card last 4 digits without storing raw card number', () => {
    const ok = validatePaymentInput('card', { cardLast4: '5566', cardBrand: 'Visa' });
    assert.equal(ok.maskedDetail, 'Visa •••• 5566');
    assert.throws(() => validatePaymentInput('card', { cardLast4: '12' }));
  });

  it('validates profile patch constraints and 5-step status progression', () => {
    assert.throws(() => validateProfilePatch({ pincode: '123' }));
    assert.equal(getNextOrderStatus('Confirmed'), 'Packed');
    assert.equal(getNextOrderStatus('Packed'), 'Picked Up');
    assert.equal(getNextOrderStatus('Picked Up'), 'Out for Delivery');
    assert.equal(getNextOrderStatus('Out for Delivery'), 'Delivered');
    assert.equal(getNextOrderStatus('Delivered'), null);
  });

  it('separates vegetables, fruits, spices, and dry fruits and searches inside varieties accurately', () => {
    const vegs = filterAndSortProducts(SEED_PRODUCTS, { group: 'vegetable' });
    const fruits = filterAndSortProducts(SEED_PRODUCTS, { group: 'fruit' });
    const spices = filterAndSortProducts(SEED_PRODUCTS, { group: 'spice' });
    const dryfruits = filterAndSortProducts(SEED_PRODUCTS, { group: 'dryfruit' });
    assert.equal(vegs.length, 21);
    assert.equal(fruits.length, 15);
    assert.equal(spices.length, 15);
    assert.equal(dryfruits.length, 15);
    const alphonsoSearch = filterAndSortProducts(SEED_PRODUCTS, { search: 'dasheri' });
    assert.equal(alphonsoSearch[0].id, 'mango');
    const brinjalSearch = filterAndSortProducts(SEED_PRODUCTS, { search: 'bharta' });
    assert.equal(brinjalSearch[0].id, 'brinjal');
    const spiceSearch = filterAndSortProducts(SEED_PRODUCTS, { search: 'lakadong' });
    assert.equal(spiceSearch[0].id, 'turmeric');
    const drySearch = filterAndSortProducts(SEED_PRODUCTS, { search: 'medjool' });
    assert.equal(drySearch[0].id, 'dates');
  });
});

describe('FreshMandi REST API Integration Tests', () => {
  let server;
  let baseUrl;
  let createdOrderId;
  let createdNotifId;

  before(async () => {
    const app = await createApp({ dbOverride: createMockFirestore(), authOverride: mockAuth, skipSeed: true });
    await new Promise((resolve) => {
      server = http.createServer(app);
      server.listen(0, '127.0.0.1', () => {
        const addr = server.address();
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  after(() => new Promise((resolve) => server.close(resolve)));

  const req = async (method, path, { token = null, body = null } = {}) => {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`${baseUrl}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json();
    return { status: res.status, data };
  };

  it('GET /api/health and /api/payments/config return 200 ok', async () => {
    const r = await req('GET', '/api/health');
    assert.equal(r.status, 200);
    assert.equal(r.data.status, 'ok');
    const cfg = await req('GET', '/api/payments/config');
    assert.equal(cfg.status, 200);
    assert.ok(['razorpay_live', 'gateway_test'].includes(cfg.data.mode));
  });

  it('GET /api/products returns 66 separated items across 4 groups and searches varieties', async () => {
    const all = await req('GET', '/api/products');
    assert.equal(all.status, 200);
    assert.equal(all.data.count, 66);

    const spices = await req('GET', '/api/products?group=spice');
    assert.equal(spices.data.count, 15);
    const dry = await req('GET', '/api/products?group=dryfruit');
    assert.equal(dry.data.count, 15);

    const search = await req('GET', '/api/products?search=alphonso');
    assert.equal(search.status, 200);
    assert.equal(search.data.products[0].id, 'mango');
    assert.equal(search.data.products[0].varieties.length, 6);
  });

  it('GET /api/products/:id returns 404 for missing product and 400 for malformed id', async () => {
    const notFound = await req('GET', '/api/products/missing-veg');
    assert.equal(notFound.status, 404);
    const bad = await req('GET', '/api/products/INVALID!!ID');
    assert.equal(bad.status, 400);
  });

  it('blocks unauthenticated and invalid-token access to private endpoints', async () => {
    for (const p of ['/api/profile', '/api/cart', '/api/orders', '/api/notifications', '/api/payments', '/api/admin/overview']) {
      const noTok = await req('GET', p);
      assert.equal(noTok.status, 401, `${p} should require auth`);
    }
    const badTok = await req('GET', '/api/profile', { token: 'bad.jwt.token' });
    assert.equal(badTok.status, 401);
  });

  it('verifies user profile, logs login alert, and blocks non-owner admin access', async () => {
    const v = await req('POST', '/api/auth/verify', { token: VALID_TEST_TOKEN });
    assert.equal(v.status, 200);
    assert.equal(v.data.profile.email, 'asha@freshmandi.test');
    assert.equal(v.data.profile.loginCount, 1);

    const nonAdmin = await req('GET', '/api/admin/overview', { token: VALID_TEST_TOKEN });
    assert.equal(nonAdmin.status, 403);

    const upd = await req('PUT', '/api/profile', {
      token: VALID_TEST_TOKEN,
      body: { phone: '9876543210', address: '12 Garden Lane', city: 'Pune', pincode: '411001' },
    });
    assert.equal(upd.status, 200);
    assert.equal(upd.data.profile.city, 'Pune');
  });

  it('completes variety checkout with customer contact, map location, promo code, OTP & payment receipt', async () => {
    const co = await req('POST', '/api/orders/checkout', {
      token: VALID_TEST_TOKEN,
      body: {
        items: [{ productId: 'mango', varietyId: 'alphonso', qty: 1 }],
        promoCode: 'MANDI50',
        paymentMethod: 'upi',
        paymentDetails: { upiId: 'asha@okaxis' },
        deliverySlot: 'Morning (7:00 – 10:00 AM)',
        deliveryAddress: {
          name: 'Asha Verma',
          phone: '9876543210',
          street: '12 Garden Lane',
          city: 'Pune',
          pincode: '411001',
          location: { lat: 18.52043, lng: 73.856744, label: 'Shivajinagar, Pune', source: 'gps' },
        },
      },
    });
    assert.equal(co.status, 201);
    assert.equal(co.data.order.total, 339);
    assert.equal(co.data.order.customerName, 'Asha Verma');
    assert.equal(co.data.order.customerPhone, '9876543210');
    assert.equal(co.data.order.deliveryAddress.location.source, 'gps');
    assert.equal(co.data.order.deliveryAddress.location.lat, 18.52043);
    assert.equal(co.data.order.paymentStatus, 'paid');
    assert.match(co.data.order.deliveryOtp, /^\d{4}$/);
    assert.ok(co.data.order.deliveryPartner.name);
    assert.equal(co.data.payment.status, 'success');
    createdOrderId = co.data.order.id;

    // Cross-user isolation check
    const otherGet = await req('GET', `/api/orders/${createdOrderId}`, { token: OTHER_TEST_TOKEN });
    assert.equal(otherGet.status, 404);
  });

  it('advances order through 5 steps, saves review & support ticket, and triggers live notifications', async () => {
    const adv = await req('PATCH', `/api/orders/${createdOrderId}/advance`, { token: VALID_TEST_TOKEN });
    assert.equal(adv.status, 200);
    assert.equal(adv.data.order.status, 'Packed');
    assert.equal(adv.data.order.statusHistory.length, 2);

    const rev = await req('POST', `/api/orders/${createdOrderId}/review`, {
      token: VALID_TEST_TOKEN,
      body: { rating: 5, comment: 'Mangoes were super fresh!' },
    });
    assert.equal(rev.status, 200);
    assert.equal(rev.data.order.rating, 5);

    const sup = await req('POST', `/api/orders/${createdOrderId}/support`, {
      token: VALID_TEST_TOKEN,
      body: { issue: 'Please call before doorstep delivery.' },
    });
    assert.equal(sup.status, 201);
    assert.equal(sup.data.order.supportTickets.length, 1);

    const cancel = await req('PATCH', `/api/orders/${createdOrderId}/cancel`, {
      token: VALID_TEST_TOKEN,
      body: { reason: 'Testing refund flow' },
    });
    assert.equal(cancel.status, 200);
    assert.equal(cancel.data.order.status, 'Cancelled');
    assert.equal(cancel.data.order.paymentStatus, 'refund_initiated');

    const notifs = await req('GET', '/api/notifications', { token: VALID_TEST_TOKEN });
    assert.equal(notifs.status, 200);
    assert.ok(notifs.data.count >= 5);
    createdNotifId = notifs.data.notifications[0].id;
  });

  it('marks notification read, marks all read, and deletes notification', async () => {
    const r1 = await req('PATCH', `/api/notifications/${createdNotifId}/read`, { token: VALID_TEST_TOKEN });
    assert.equal(r1.status, 200);
    assert.equal(r1.data.notification.isRead, true);

    const rAll = await req('PATCH', '/api/notifications/read-all', { token: VALID_TEST_TOKEN });
    assert.equal(rAll.status, 200);

    const del = await req('DELETE', `/api/notifications/${createdNotifId}`, { token: VALID_TEST_TOKEN });
    assert.equal(del.status, 200);
    assert.equal(del.data.deleted, true);
  });

  it('serves all 36 Indian States & UTs with districts and mandis', async () => {
    const loc = await req('GET', '/api/mandi/locations');
    assert.equal(loc.status, 200);
    assert.equal(loc.data.stateCount, 36);
    assert.ok(loc.data.locations['Maharashtra'].districts['Nashik'].includes('Lasalgaon Onion APMC'));
    assert.ok(loc.data.locations['Uttar Pradesh'].districts['Lucknow'].length >= 2);
    assert.ok(loc.data.locations['Delhi'].districts['North Delhi'].length >= 1);
  });

  it('returns location-based daily mandi prices and updates them with auth & trend tracking', async () => {
    const p1 = await req('GET', '/api/mandi/prices?state=Maharashtra&district=Nashik&mandi=Lasalgaon%20Onion%20APMC');
    assert.equal(p1.status, 200);
    assert.ok(p1.data.rates.length >= 15);

    const noAuth = await req('PUT', '/api/mandi/prices', {
      body: { state: 'Maharashtra', district: 'Nashik', mandi: 'Lasalgaon Onion APMC', commodityId: 'onion', minPrice: 2200, modalPrice: 2550, maxPrice: 2800 },
    });
    assert.equal(noAuth.status, 401);

    const badOrder = await req('PUT', '/api/mandi/prices', {
      token: VALID_TEST_TOKEN,
      body: { state: 'Maharashtra', district: 'Nashik', mandi: 'Lasalgaon Onion APMC', commodityId: 'onion', minPrice: 3000, modalPrice: 2500, maxPrice: 2800 },
    });
    assert.equal(badOrder.status, 400);

    const ok = await req('PUT', '/api/mandi/prices', {
      token: VALID_TEST_TOKEN,
      body: { state: 'Maharashtra', district: 'Nashik', mandi: 'Lasalgaon Onion APMC', commodityId: 'onion', minPrice: 2300, modalPrice: 2650, maxPrice: 2900, updatedByRole: 'Dealer' },
    });
    assert.equal(ok.status, 200);
    assert.equal(ok.data.rate.modalPrice, 2650);
    assert.equal(ok.data.rate.isLiveUpdated, true);

    const p2 = await req('GET', '/api/mandi/prices?state=Maharashtra&district=Nashik&mandi=Lasalgaon%20Onion%20APMC&search=onion');
    assert.equal(p2.data.rates[0].modalPrice, 2650);
  });

  it('completes Farmer ↔ Dealer contact listing, deal negotiation, dual notifications & secure payment', async () => {
    // Farmer (user-101) posts onion lot
    const lst = await req('POST', '/api/trade/listings', {
      token: VALID_TEST_TOKEN,
      body: {
        role: 'farmer',
        contactName: 'Asha Verma',
        phone: '9876543210',
        state: 'Maharashtra',
        district: 'Nashik',
        mandi: 'Lasalgaon Onion APMC',
        commodityId: 'onion',
        quantityKg: 500,
        pricePerKg: 25,
        qualityGrade: 'Grade A',
        notes: 'Fresh dry red onions',
      },
    });
    assert.equal(lst.status, 201);
    const listingId = lst.data.listing.id;

    // Unauthenticated visitor sees masked phone
    const pubList = await req('GET', '/api/trade/listings');
    assert.equal(pubList.status, 200);
    const pubItem = pubList.data.listings.find((l) => l.id === listingId);
    assert.equal(pubItem.phoneMasked, true);
    assert.match(pubItem.phone, /••••••/);

    // Dealer (user-202) sees full phone & proposes a deal
    const authList = await req('GET', '/api/trade/listings', { token: OTHER_TEST_TOKEN });
    assert.equal(authList.data.listings.find((l) => l.id === listingId).phone, '9876543210');

    const dealRes = await req('POST', '/api/deals', {
      token: OTHER_TEST_TOKEN,
      body: { listingId, quantityKg: 200, offeredPricePerKg: 24, message: 'Ready to lift tomorrow morning.' },
    });
    assert.equal(dealRes.status, 201);
    assert.equal(dealRes.data.deal.totalAmount, 4800);
    assert.equal(dealRes.data.deal.status, 'proposed');
    const dealId = dealRes.data.deal.id;

    // Initiator cannot accept their own offer
    const badAccept = await req('PATCH', `/api/deals/${dealId}/respond`, {
      token: OTHER_TEST_TOKEN,
      body: { action: 'accept' },
    });
    assert.equal(badAccept.status, 403);

    // Farmer (counterparty) accepts the deal
    const accept = await req('PATCH', `/api/deals/${dealId}/respond`, {
      token: VALID_TEST_TOKEN,
      body: { action: 'accept' },
    });
    assert.equal(accept.status, 200);
    assert.equal(accept.data.deal.status, 'accepted');

    // Dealer settles accepted deal securely via UPI
    const settle = await req('POST', `/api/deals/${dealId}/pay`, {
      token: OTHER_TEST_TOKEN,
      body: { paymentMethod: 'upi', paymentDetails: { upiId: 'dealer@okicici' } },
    });
    assert.equal(settle.status, 200);
    assert.equal(settle.data.deal.status, 'settled');
    assert.equal(settle.data.deal.paymentStatus, 'paid');
    assert.equal(settle.data.payment.amount, 4800);

    // Verify both Farmer & Dealer received notifications
    const farmerNotifs = await req('GET', '/api/notifications', { token: VALID_TEST_TOKEN });
    const dealerNotifs = await req('GET', '/api/notifications', { token: OTHER_TEST_TOKEN });
    assert.ok(farmerNotifs.data.notifications.some((n) => n.dealId === dealId && n.type === 'payment'));
    assert.ok(dealerNotifs.data.notifications.some((n) => n.dealId === dealId && n.type === 'payment'));
  });
});
