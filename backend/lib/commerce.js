export const DELIVERY_FREE_THRESHOLD = 299;
export const STANDARD_DELIVERY_FEE = 29;

export const PROMO_CODES = {
  FRESH10: { type: 'percent', value: 10, maxDiscount: 150, minOrder: 150, label: '10% off up to ₹150' },
  MANDI50: { type: 'flat', value: 50, minOrder: 299, label: 'Flat ₹50 off orders ₹299+' },
};

export const ORDER_STATUS_FLOW = ['Confirmed', 'Packed', 'Picked Up', 'Out for Delivery', 'Delivered'];

export const ALLOWED_SLOTS = [
  'Morning (7:00 – 10:00 AM)',
  'Midday (12:00 – 3:00 PM)',
  'Evening (5:00 – 8:00 PM)',
];

export function generateDeliveryOtp() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

/**
 * Pure server-side pricing calculator supporting product varieties.
 * Always trusts authoritative catalogMap prices, never client-supplied prices.
 */
export function calculateCheckoutTotals(requestedItems, catalogMap, promoCodeRaw = '') {
  if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
    const err = new Error('Your cart is empty. Add fresh vegetables or fruits first.');
    err.status = 400;
    throw err;
  }

  const lineItems = [];
  let subtotal = 0;

  for (const entry of requestedItems) {
    const productId = String(entry?.productId || '').trim();
    const varietyId = String(entry?.varietyId || '').trim();
    const qty = Number(entry?.qty);

    if (!productId || !catalogMap.has(productId)) {
      const err = new Error(`Product "${productId || 'unknown'}" was not found in our catalog.`);
      err.status = 400;
      throw err;
    }
    if (!Number.isInteger(qty) || qty < 1 || qty > 25) {
      const err = new Error(`Invalid quantity for "${productId}". Choose between 1 and 25.`);
      err.status = 400;
      throw err;
    }

    const product = catalogMap.get(productId);
    let unitPrice = product.price;
    let unitLabel = product.unit;
    let displayName = product.name;
    let resolvedVarietyId = '';

    if (varietyId && Array.isArray(product.varieties)) {
      const chosen = product.varieties.find((vr) => vr.varietyId === varietyId);
      if (!chosen) {
        const err = new Error(`Variety "${varietyId}" was not found for "${product.name}".`);
        err.status = 400;
        throw err;
      }
      unitPrice = Number(chosen.price);
      unitLabel = chosen.unit;
      displayName = `${product.name} — ${chosen.name}`;
      resolvedVarietyId = chosen.varietyId;
    }

    const lineTotal = Math.round(unitPrice * qty);
    subtotal += lineTotal;

    lineItems.push({
      productId: product.id,
      varietyId: resolvedVarietyId,
      name: displayName,
      unit: unitLabel,
      image: product.image,
      price: unitPrice,
      qty,
      lineTotal,
    });
  }

  const promoCode = String(promoCodeRaw || '').trim().toUpperCase();
  let discount = 0;
  let appliedPromo = '';

  if (promoCode) {
    const promo = PROMO_CODES[promoCode];
    if (!promo) {
      const err = new Error(`Promo code "${promoCode}" is invalid. Try FRESH10 or MANDI50.`);
      err.status = 400;
      throw err;
    }
    if (subtotal < promo.minOrder) {
      const err = new Error(`Promo code "${promoCode}" requires a minimum order of ₹${promo.minOrder}.`);
      err.status = 400;
      throw err;
    }
    if (promo.type === 'percent') {
      discount = Math.min(Math.round((subtotal * promo.value) / 100), promo.maxDiscount);
    } else {
      discount = Math.min(promo.value, subtotal);
    }
    appliedPromo = promoCode;
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const deliveryFee = afterDiscount >= DELIVERY_FREE_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
  const total = afterDiscount + deliveryFee;

  return {
    items: lineItems,
    subtotal,
    discount,
    promoCode: appliedPromo,
    deliveryFee,
    total,
  };
}

/**
 * Validates payment metadata WITHOUT storing raw card numbers or CVV.
 */
export function validatePaymentInput(methodRaw, details = {}) {
  const method = String(methodRaw || '').trim().toLowerCase();
  const allowed = ['upi', 'card', 'netbanking', 'wallet', 'razorpay', 'cod'];
  if (!allowed.includes(method)) {
    const err = new Error('Please choose a valid payment method: UPI, Card, Net Banking, Wallet, or Cash on Delivery.');
    err.status = 400;
    throw err;
  }

  if (method === 'razorpay') {
    const payId = String(details.razorpay_payment_id || '').trim().slice(0, 64);
    if (!payId) {
      const err = new Error('Missing gateway payment reference.');
      err.status = 400;
      throw err;
    }
    return { method: 'razorpay', status: 'paid', paymentRecordStatus: 'success', maskedDetail: `Online Gateway • ${payId}` };
  }

  if (method === 'wallet') {
    const wallet = String(details.wallet || 'PhonePe Wallet').trim().slice(0, 40);
    return { method: 'wallet', status: 'paid', paymentRecordStatus: 'success', maskedDetail: `Wallet • ${wallet}` };
  }

  if (method === 'upi') {
    const upiId = String(details.upiId || '').trim().toLowerCase();
    if (!/^[a-z0-9._-]{2,50}@[a-z]{2,20}$/.test(upiId)) {
      const err = new Error('Enter a valid UPI ID (e.g. name@okaxis or 9876543210@ybl).');
      err.status = 400;
      throw err;
    }
    const [handle, bank] = upiId.split('@');
    const masked = `${handle.slice(0, 2)}${'•'.repeat(Math.max(2, handle.length - 2))}@${bank}`;
    return { method, status: 'paid', paymentRecordStatus: 'success', maskedDetail: `UPI • ${masked}` };
  }

  if (method === 'card') {
    const last4 = String(details.cardLast4 || '').replace(/\D/g, '');
    const cardBrand = String(details.cardBrand || 'Card').trim().slice(0, 24);
    if (!/^\d{4}$/.test(last4)) {
      const err = new Error('Card verification failed. Please enter a valid 16-digit card number.');
      err.status = 400;
      throw err;
    }
    return { method, status: 'paid', paymentRecordStatus: 'success', maskedDetail: `${cardBrand} •••• ${last4}` };
  }

  if (method === 'netbanking') {
    const bank = String(details.bank || '').trim();
    if (bank.length < 2 || bank.length > 60) {
      const err = new Error('Please select your bank for Net Banking payment.');
      err.status = 400;
      throw err;
    }
    return { method, status: 'paid', paymentRecordStatus: 'success', maskedDetail: `NetBanking • ${bank}` };
  }

  return { method: 'cod', status: 'pending_cod', paymentRecordStatus: 'pending_cod', maskedDetail: 'Pay on Delivery (Cash / UPI)' };
}

export function validateProfilePatch(input = {}) {
  const out = {};
  if (input.displayName !== undefined) {
    const name = String(input.displayName).trim();
    if (name.length < 2 || name.length > 100) {
      const err = new Error('Full name must be between 2 and 100 characters.');
      err.status = 400;
      throw err;
    }
    out.displayName = name;
  }
  if (input.phone !== undefined) {
    const phone = String(input.phone).replace(/[^\d+\-\s]/g, '').trim();
    if (phone && phone.replace(/\D/g, '').length < 10) {
      const err = new Error('Please enter a valid 10-digit mobile number.');
      err.status = 400;
      throw err;
    }
    out.phone = phone.slice(0, 20);
  }
  if (input.address !== undefined) {
    out.address = String(input.address).trim().slice(0, 300);
  }
  if (input.city !== undefined) {
    out.city = String(input.city).trim().slice(0, 80);
  }
  if (input.pincode !== undefined) {
    const pin = String(input.pincode).replace(/\D/g, '').slice(0, 6);
    if (pin && pin.length !== 6) {
      const err = new Error('PIN code must be exactly 6 digits.');
      err.status = 400;
      throw err;
    }
    out.pincode = pin;
  }
  if (input.preferredSlot !== undefined) {
    const slot = String(input.preferredSlot).trim();
    out.preferredSlot = ALLOWED_SLOTS.includes(slot) ? slot : ALLOWED_SLOTS[0];
  }
  return out;
}

export function filterAndSortProducts(products, query = {}) {
  let list = [...products];
  const group = String(query.group || 'all').trim().toLowerCase();
  if (group === 'vegetable' || group === 'fruit' || group === 'spice' || group === 'dryfruit') {
    list = list.filter((p) => p.group === group);
  }
  const cat = String(query.category || 'all').trim().toLowerCase();
  if (cat && cat !== 'all') {
    list = list.filter((p) => p.category === cat);
  }
  if (String(query.organic || '').toLowerCase() === 'true') {
    list = list.filter((p) => Boolean(p.isOrganic));
  }
  const search = String(query.search || '').trim().toLowerCase();
  if (search) {
    list = list.filter((p) => {
      const varietyHit = Array.isArray(p.varieties)
        ? p.varieties.some((vr) => String(vr.name || '').toLowerCase().includes(search) || String(vr.origin || '').toLowerCase().includes(search))
        : false;
      return (
        p.name.toLowerCase().includes(search) ||
        (p.hindiName || '').toLowerCase().includes(search) ||
        (p.description || '').toLowerCase().includes(search) ||
        (p.categoryLabel || '').toLowerCase().includes(search) ||
        (p.origin || '').toLowerCase().includes(search) ||
        varietyHit
      );
    });
  }
  const sort = String(query.sort || 'featured').trim().toLowerCase();
  if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else list.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || a.name.localeCompare(b.name));
  return list;
}

export function getNextOrderStatus(currentStatus) {
  const idx = ORDER_STATUS_FLOW.indexOf(currentStatus);
  if (idx === -1 || idx >= ORDER_STATUS_FLOW.length - 1) return null;
  return ORDER_STATUS_FLOW[idx + 1];
}

export function generateId(prefix = 'FM') {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  const ts = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${ts}${rand}`;
}

export function validateMandiPriceUpdate(input = {}) {
  const minPrice = Number(input.minPrice);
  const modalPrice = Number(input.modalPrice);
  const maxPrice = Number(input.maxPrice);

  if (
    !Number.isFinite(minPrice) ||
    !Number.isFinite(modalPrice) ||
    !Number.isFinite(maxPrice) ||
    minPrice <= 0 ||
    modalPrice <= 0 ||
    maxPrice <= 0
  ) {
    const err = new Error('Min, Modal, and Max mandi prices must be positive numbers (₹ per Quintal).');
    err.status = 400;
    throw err;
  }
  if (minPrice > modalPrice || modalPrice > maxPrice) {
    const err = new Error('Price order must satisfy: Min Price ≤ Modal Price ≤ Max Price.');
    err.status = 400;
    throw err;
  }
  if (maxPrice > 100000) {
    const err = new Error('Price per Quintal cannot exceed ₹1,00,000.');
    err.status = 400;
    throw err;
  }
  const roleRaw = String(input.updatedByRole || 'Farmer').trim();
  const updatedByRole = ['Farmer', 'Dealer', 'Mandi Reporter'].includes(roleRaw) ? roleRaw : 'Farmer';

  return {
    minPrice: Math.round(minPrice),
    modalPrice: Math.round(modalPrice),
    maxPrice: Math.round(maxPrice),
    updatedByRole,
  };
}

export function validateTradeListing(input = {}) {
  const role = String(input.role || '').trim().toLowerCase();
  if (!['farmer', 'dealer'].includes(role)) {
    const err = new Error('Role must be either "farmer" or "dealer".');
    err.status = 400;
    throw err;
  }
  const contactName = String(input.contactName || '').trim().slice(0, 100);
  if (contactName.length < 2) {
    const err = new Error('Contact name must be at least 2 characters.');
    err.status = 400;
    throw err;
  }
  const phone = String(input.phone || '').replace(/[^\d+\-\s]/g, '').trim().slice(0, 20);
  if (phone.replace(/\D/g, '').length < 10) {
    const err = new Error('Please enter a valid 10-digit mobile contact number.');
    err.status = 400;
    throw err;
  }
  const quantityKg = Number(input.quantityKg);
  if (!Number.isFinite(quantityKg) || quantityKg < 10 || quantityKg > 100000) {
    const err = new Error('Quantity must be between 10 kg and 1,00,000 kg.');
    err.status = 400;
    throw err;
  }
  const pricePerKg = Number(input.pricePerKg);
  if (!Number.isFinite(pricePerKg) || pricePerKg < 1 || pricePerKg > 1000) {
    const err = new Error('Expected price per kg must be between ₹1 and ₹1,000.');
    err.status = 400;
    throw err;
  }
  const gradeRaw = String(input.qualityGrade || 'Grade A').trim();
  const qualityGrade = ['Grade A', 'Grade B', 'Organic Premium', 'Export Quality'].includes(gradeRaw)
    ? gradeRaw
    : 'Grade A';
  const notes = String(input.notes || '').trim().slice(0, 400);

  return {
    role,
    contactName,
    phone,
    quantityKg: Math.round(quantityKg),
    pricePerKg: Number(pricePerKg.toFixed(2)),
    qualityGrade,
    notes,
  };
}

export function validateDealProposal(input = {}, listing) {
  const quantityKg = Number(input.quantityKg);
  if (!Number.isFinite(quantityKg) || quantityKg < 5 || quantityKg > Number(listing.quantityKg || 100000)) {
    const err = new Error(`Quantity must be between 5 kg and ${listing.quantityKg} kg available.`);
    err.status = 400;
    throw err;
  }
  const offeredPricePerKg = Number(input.offeredPricePerKg);
  if (!Number.isFinite(offeredPricePerKg) || offeredPricePerKg < 1 || offeredPricePerKg > 1000) {
    const err = new Error('Offered price per kg must be between ₹1 and ₹1,000.');
    err.status = 400;
    throw err;
  }
  const message = String(input.message || '').trim().slice(0, 400);
  const roundedQty = Math.round(quantityKg);
  const cleanPrice = Number(offeredPricePerKg.toFixed(2));
  const totalAmount = Math.round(roundedQty * cleanPrice);

  return {
    quantityKg: roundedQty,
    offeredPricePerKg: cleanPrice,
    totalAmount,
    message,
  };
}

export function maskPhoneNumber(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length < 6) return 'Sign in to view';
  return `${digits.slice(0, 2)}••••••${digits.slice(-2)}`;
}

