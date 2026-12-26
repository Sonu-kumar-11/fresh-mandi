export function renderProduceCard({ p, qtyCount, esc, formatINR, ICONS }) {
  const varietyCount = Array.isArray(p.varieties) ? p.varieties.length : 0;
  const minPrice = varietyCount
    ? Math.min(...p.varieties.map((v) => Number(v.price)))
    : Number(p.price);
  const maxMrp = varietyCount
    ? Math.max(...p.varieties.map((v) => Number(v.mrp || v.price)))
    : Number(p.mrp || p.price);
  const offPct = maxMrp > minPrice ? Math.round(((maxMrp - minPrice) / maxMrp) * 100) : 0;

  return `
    <article class="product-card" data-open-product="${esc(p.id)}" style="cursor:pointer;">
      <div class="product-media">
        <img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />
        <div class="product-tag-row">
          <span class="tag-pill">${varietyCount > 1 ? `${varietyCount} Varieties` : esc(p.badge || 'Fresh')}</span>
          ${offPct > 0 ? `<span class="tag-pill discount">Up to ${offPct}% OFF</span>` : ''}
        </div>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${esc(p.categoryLabel)}</span>
          <span class="rating-pill">${ICONS.star} ${Number(p.rating || 4.7).toFixed(1)}</span>
        </div>
        <h3 class="product-title">${esc(p.name)}</h3>
        <div class="product-sub">${esc(p.unit)} · ${p.isOrganic ? 'Organic options' : 'Farm fresh'}</div>
        <div class="product-footer">
          <div class="price-stack">
            <span class="price-now">${varietyCount > 1 ? `From ${formatINR(minPrice)}` : formatINR(minPrice)}</span>
          </div>
          <button type="button" class="add-btn" data-open-product="${esc(p.id)}">
            ${qtyCount > 0 ? `${qtyCount} in Bag` : varietyCount > 1 ? 'Choose Variety' : '+ Add'}
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderVarietyModal({ state, esc, formatINR, ICONS }) {
  const p = state.selectedProduct;
  if (!p) return '';
  const varieties = Array.isArray(p.varieties) && p.varieties.length
    ? p.varieties
    : [{ varietyId: '', name: p.name, origin: p.origin, tasteNote: p.description, unit: p.unit, price: p.price, mrp: p.mrp, isOrganic: p.isOrganic, badge: p.badge }];

  const getQty = (productId, varietyId) => {
    const found = state.cart.find((i) => i.productId === productId && (i.varietyId || '') === (varietyId || ''));
    return found ? found.qty : 0;
  };

  return `
    <div class="overlay-backdrop center" id="product-backdrop">
      <div class="modal-card variety-modal" role="dialog" aria-label="${esc(p.name)} Varieties">
        <button class="modal-close" id="btn-modal-close" aria-label="Close modal">${ICONS.x}</button>
        <div class="variety-head">
          <img src="${esc(p.image)}" alt="${esc(p.name)}" />
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="status-pill">${p.group === 'fruit' ? 'Fresh Fruit' : p.group === 'spice' ? 'Spice &amp; Herb' : p.group === 'dryfruit' ? 'Dry Fruit &amp; Nut' : 'Fresh Vegetable'}</span>
              <span class="status-pill amber">${varieties.length} Varieties Available</span>
            </div>
            <h2 style="font-family:var(--font-display);font-size:1.65rem;margin:0 0 4px;">${esc(p.name)}</h2>
            <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0;">${esc(p.description)}</p>
            <div style="font-size:0.78rem;color:var(--forest);margin-top:8px;"><strong>Nutrition:</strong> ${esc(p.nutrition || 'Fresh vitamins & minerals')}</div>
          </div>
        </div>

        <h3 style="font-size:0.92rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);margin:18px 0 10px;">Select Variety</h3>
        <div class="variety-list">
          ${varieties
            .map((vr) => {
              const qty = getQty(p.id, vr.varietyId);
              const off = vr.mrp > vr.price ? Math.round(((vr.mrp - vr.price) / vr.mrp) * 100) : 0;
              return `
                <div class="variety-row">
                  <div class="variety-thumb-wrap">
                    <img class="variety-thumb" src="${esc(vr.image || p.image)}" alt="${esc(vr.name)}" loading="lazy" onerror="this.onerror=null;this.src='${esc(p.image)}';" />
                  </div>
                  <div class="variety-info">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <strong style="font-size:0.94rem;">${esc(vr.name)}</strong>
                      ${vr.isOrganic ? `<span class="tag-pill" style="font-size:0.64rem;padding:2px 7px;background:var(--sage-soft);">Organic</span>` : ''}
                      ${vr.badge ? `<span class="status-pill" style="font-size:0.66rem;padding:2px 7px;">${esc(vr.badge)}</span>` : ''}
                    </div>
                    <div style="font-size:0.78rem;color:var(--ink-secondary);margin-top:2px;">${esc(vr.tasteNote)}</div>
                    <div style="font-size:0.73rem;color:var(--ink-muted);margin-top:2px;">${esc(vr.origin)} · ${esc(vr.unit)}</div>
                  </div>
                  <div class="variety-price-col">
                    <div class="price-stack">
                      <span class="price-now" style="font-size:1.05rem;">${formatINR(vr.price)}</span>
                      ${vr.mrp > vr.price ? `<span class="price-mrp" style="font-size:0.76rem;">${formatINR(vr.mrp)}</span>` : ''}
                    </div>
                    ${off > 0 ? `<span style="font-size:0.68rem;color:var(--accent);font-weight:700;">Save ${off}%</span>` : ''}
                    ${
                      qty === 0
                        ? `<button type="button" class="add-btn" data-add-var="${esc(p.id)}|${esc(vr.varietyId)}">+ Add</button>`
                        : `<div class="qty-stepper" style="height:34px;">
                            <button type="button" data-dec-var="${esc(p.id)}|${esc(vr.varietyId)}" style="height:34px;width:28px;">−</button>
                            <span>${qty}</span>
                            <button type="button" data-add-var="${esc(p.id)}|${esc(vr.varietyId)}" style="height:34px;width:28px;">+</button>
                          </div>`
                    }
                  </div>
                </div>`;
            })
            .join('')}
        </div>
        <div style="margin-top:18px;display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-modal-done">Continue Browsing</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-modal-open-cart">View Basket</button>
        </div>
      </div>
    </div>
  `;
}

export function renderEnhancedReceipt({ o, esc, formatINR, formatTime, ICONS }) {
  const STEPS = ['Confirmed', 'Packed', 'Picked Up', 'Out for Delivery', 'Delivered'];
  const isCancelled = o.status === 'Cancelled';
  const idx = STEPS.indexOf(o.status);
  const canAdvance = !isCancelled && idx >= 0 && idx < STEPS.length - 1;
  const canCancel = !isCancelled && ['Confirmed', 'Packed'].includes(o.status);
  const payLabel =
    o.paymentStatus === 'paid'
      ? 'Paid'
      : o.paymentStatus === 'refund_initiated'
      ? 'Refund Initiated'
      : o.paymentStatus === 'cancelled'
      ? 'Cancelled'
      : 'Pay on Delivery';

  return `
    <section class="container" style="padding-top:24px;">
      <div class="card" style="max-width:860px;margin:0 auto;">
        <div style="text-align:center;margin-bottom:20px;">
          <div style="width:58px;height:58px;border-radius:50%;background:${isCancelled ? 'var(--danger-soft)' : 'var(--success-soft)'};color:${isCancelled ? 'var(--danger)' : 'var(--success)'};display:grid;place-items:center;margin:0 auto 12px;">
            ${isCancelled ? ICONS.x : ICONS.check}
          </div>
          <h1 style="font-family:var(--font-display);font-size:1.95rem;margin:0 0 6px;">${isCancelled ? 'Order Cancelled' : `Order ${esc(o.status)}!`}</h1>
          <p style="color:var(--ink-secondary);margin:0;">
            ${isCancelled ? 'Your cancellation & refund update has been logged.' : 'Live tracking, delivery partner details, invoice & support are all right here.'}
          </p>
        </div>

        <div class="order-meta-strip">
          <div><div class="meta-lbl">ORDER ID</div><div class="mono-id">${esc(o.id)}</div></div>
          <div><div class="meta-lbl">PAYMENT REF</div><div class="mono-id">${esc(o.transactionId)}</div></div>
          <div><div class="meta-lbl">STATUS</div><span class="status-pill ${o.paymentStatus === 'paid' ? 'paid' : isCancelled ? 'err' : 'amber'}">${esc(payLabel)}</span></div>
          ${o.deliveryOtp && !isCancelled ? `<div><div class="meta-lbl">DELIVERY OTP</div><div class="mono-id" style="color:var(--forest);font-size:1.05rem;">${esc(o.deliveryOtp)}</div></div>` : ''}
        </div>

        ${
          !isCancelled
            ? `<div class="track-stepper five">
                ${STEPS.map((step, sIdx) => `<div class="track-step ${sIdx < idx ? 'done' : sIdx === idx ? 'current' : ''}">${step}</div>`).join('')}
              </div>`
            : `<div class="alert-banner error" style="margin:14px 0;">Cancelled Reason: ${esc(o.cancelReason || 'Cancelled by customer')}. ${o.paymentStatus === 'refund_initiated' ? `Refund of ${formatINR(o.total)} initiated (3–5 business days).` : ''}</div>`
        }

        ${
          o.deliveryAddress
            ? `<div class="partner-card" style="background:#fff;">
                <div>
                  <strong style="display:block;">Deliver To: ${esc(o.deliveryAddress.name || o.customerName || 'Customer')} · ${esc(o.deliveryAddress.phone || o.customerPhone || '')}</strong>
                  <span style="font-size:0.8rem;color:var(--ink-secondary);">${esc(o.deliveryAddress.street || '')}, ${esc(o.deliveryAddress.city || '')} – ${esc(o.deliveryAddress.pincode || '')}</span>
                  ${
                    o.deliveryAddress.location && Number.isFinite(Number(o.deliveryAddress.location.lat))
                      ? `<div style="font-size:0.74rem;color:var(--forest);margin-top:3px;">Pinned (${esc(o.deliveryAddress.location.source || 'map')}): ${Number(o.deliveryAddress.location.lat).toFixed(5)}, ${Number(o.deliveryAddress.location.lng).toFixed(5)}</div>`
                      : ''
                  }
                </div>
                ${
                  o.deliveryAddress.location && Number.isFinite(Number(o.deliveryAddress.location.lat))
                    ? `<a class="btn btn-outline btn-sm no-print" href="https://www.google.com/maps?q=${encodeURIComponent(o.deliveryAddress.location.lat + ',' + o.deliveryAddress.location.lng)}" target="_blank" rel="noopener">Open in Maps</a>`
                    : ''
                }
              </div>`
            : ''
        }

        ${
          o.deliveryPartner && !isCancelled
            ? `<div class="partner-card">
                <div>
                  <strong style="display:block;">Delivery Partner: ${esc(o.deliveryPartner.name)}</strong>
                  <span style="font-size:0.8rem;color:var(--ink-secondary);">${esc(o.deliveryPartner.vehicle)} · Contact: ${esc(o.deliveryPartner.phone)} · Slot: ${esc(o.deliverySlot)}</span>
                </div>
                <span class="status-pill">Share OTP ${esc(o.deliveryOtp || '—')}</span>
              </div>`
            : ''
        }

        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:18px 0;" class="no-print">
          ${canAdvance ? `<button class="btn btn-primary btn-sm" data-advance-order="${esc(o.id)}">Update Status → ${esc(STEPS[idx + 1])}</button>` : ''}
          <button class="btn btn-outline btn-sm" data-reorder-order="${esc(o.id)}">Reorder All Items</button>
          <button class="btn btn-outline btn-sm" onclick="window.print()">Print Invoice</button>
          ${canCancel ? `<button class="btn btn-danger-outline btn-sm" data-cancel-order="${esc(o.id)}">Cancel Order</button>` : ''}
        </div>

        <h3 style="font-size:0.98rem;margin:18px 0 8px;">Itemized Tax Invoice</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Item &amp; Variety</th><th>Unit</th><th>Qty</th><th>Rate</th><th style="text-align:right;">Total</th></tr></thead>
            <tbody>
              ${(o.items || [])
                .map(
                  (i) => `<tr>
                    <td><strong>${esc(i.name)}</strong></td>
                    <td>${esc(i.unit || '')}</td>
                    <td>${i.qty}</td>
                    <td>${formatINR(i.price)}</td>
                    <td style="text-align:right;">${formatINR(i.lineTotal || i.price * i.qty)}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
        <div style="max-width:310px;margin-left:auto;margin-top:12px;">
          <div class="summary-row"><span>Subtotal</span><span>${formatINR(o.subtotal)}</span></div>
          ${o.discount > 0 ? `<div class="summary-row savings"><span>Discount</span><span>−${formatINR(o.discount)}</span></div>` : ''}
          <div class="summary-row"><span>Delivery</span><span>${o.deliveryFee === 0 ? 'FREE' : formatINR(o.deliveryFee)}</span></div>
          <div class="summary-row total"><span>Total Paid</span><span>${formatINR(o.total)}</span></div>
        </div>

        ${
          Array.isArray(o.statusHistory) && o.statusHistory.length > 0
            ? `<div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line);">
                <h3 style="font-size:0.94rem;margin:0 0 10px;">Timeline History</h3>
                <div class="timeline-list">
                  ${o.statusHistory
                    .map(
                      (h) => `<div class="timeline-row">
                        <strong>${esc(h.status)}</strong>
                        <span>${esc(h.note || '')}</span>
                        <time>${esc(formatTime(h.at))}</time>
                      </div>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }

        <div class="post-order-grid no-print">
          <div class="card" style="box-shadow:none;background:var(--surface-soft);">
            <h3 style="font-size:0.96rem;margin:0 0 8px;">Rate Your Order</h3>
            ${
              o.rating
                ? `<div class="status-pill paid">Rated ${o.rating}/5 ★</div><p style="font-size:0.82rem;color:var(--ink-secondary);margin:8px 0 0;">${esc(o.reviewComment || 'Thank you for rating!')}</p>`
                : `<form id="form-order-review" data-order-id="${esc(o.id)}" style="display:grid;gap:8px;">
                    <select id="rv-stars" style="height:38px;border-radius:8px;border:1px solid var(--line-strong);padding:0 10px;background:#fff;">
                      <option value="5">5 Stars — Super Fresh</option>
                      <option value="4">4 Stars — Good Quality</option>
                      <option value="3">3 Stars — Average</option>
                      <option value="2">2 Stars — Below Expected</option>
                      <option value="1">1 Star — Issue with Quality</option>
                    </select>
                    <input id="rv-comment" type="text" placeholder="Share feedback on freshness or delivery…" style="height:38px;border-radius:8px;border:1px solid var(--line-strong);padding:0 10px;background:#fff;" />
                    <button type="submit" class="btn btn-primary btn-sm">Submit Review</button>
                  </form>`
            }
          </div>

          <div class="card" style="box-shadow:none;background:var(--surface-soft);">
            <h3 style="font-size:0.96rem;margin:0 0 8px;">Need Help?</h3>
            <form id="form-order-support" data-order-id="${esc(o.id)}" style="display:grid;gap:8px;">
              <input id="sup-issue" type="text" placeholder="Missing item, damaged pack, refund help…" style="height:38px;border-radius:8px;border:1px solid var(--line-strong);padding:0 10px;background:#fff;" required />
              <button type="submit" class="btn btn-outline btn-sm">Raise Support Ticket</button>
            </form>
            ${
              Array.isArray(o.supportTickets) && o.supportTickets.length > 0
                ? `<div style="margin-top:10px;display:grid;gap:6px;">
                    ${o.supportTickets.map((t) => `<div style="font-size:0.76rem;background:#fff;border:1px solid var(--line);border-radius:8px;padding:7px 10px;"><strong>${esc(t.id)}</strong> (${esc(t.status)}): ${esc(t.issue)}</div>`).join('')}
                  </div>`
                : ''
            }
          </div>
        </div>

        <div style="margin-top:22px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;" class="no-print">
          <button class="btn btn-primary" data-nav="home">Continue Shopping</button>
          <button class="btn btn-outline" data-nav="profile" data-tab="orders">All Orders</button>
          <button class="btn btn-outline" data-nav="notifications">Notifications</button>
        </div>
      </div>
    </section>
  `;
}

export function renderAdminOverview({ state, esc, formatINR, formatTime }) {
  const adm = state.admin;
  if (!adm) {
    return `<div class="empty-state"><h3>Loading admin login alerts &amp; real users…</h3></div>`;
  }
  return `
    <div style="display:grid;gap:18px;">
      <div class="alert-banner ${adm.emailConfigured ? 'success' : ''}">
        <strong>Owner Login Email Alert: ${esc(adm.adminEmail)}</strong>
        <span>
          ${
            adm.emailConfigured
              ? 'Real email notifications are ACTIVE via Resend for every user login.'
              : 'In-app Admin Login Alerts are LIVE! To send real emails directly to your Gmail inbox, add the RESEND_API_KEY environment variable on your server.'
          }
        </span>
      </div>

      <div class="stat-mini-grid" style="grid-template-columns:repeat(3,1fr);">
        <div class="stat-mini"><strong>${adm.counts.users}</strong><span>Real Registered Users</span></div>
        <div class="stat-mini"><strong>${adm.counts.logins}</strong><span>Login Events Logged</span></div>
        <div class="stat-mini"><strong>${adm.counts.orders}</strong><span>Total Store Orders</span></div>
      </div>

      <div class="card data-table-wrap">
        <h3 style="margin:0 0 12px;">Recent Login Alerts</h3>
        <table class="data-table">
          <thead><tr><th>User</th><th>Email</th><th>Type</th><th>Email Alert</th><th>Time</th></tr></thead>
          <tbody>
            ${(adm.loginLogs || [])
              .map(
                (l) => `<tr>
                  <td><strong>${esc(l.displayName)}</strong></td>
                  <td>${esc(l.email)}</td>
                  <td><span class="status-pill ${l.isNewUser ? 'paid' : ''}">${l.isNewUser ? 'New Signup' : 'Login'}</span></td>
                  <td>${esc(l.emailStatus)}</td>
                  <td>${esc(formatTime(l.loginAt))}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="card data-table-wrap">
        <h3 style="margin:0 0 12px;">Registered Users</h3>
        <table class="data-table">
          <thead><tr><th>Name</th><th>Email</th><th>City</th><th>Logins</th><th>Last Active</th></tr></thead>
          <tbody>
            ${(adm.users || [])
              .map(
                (u) => `<tr>
                  <td><strong>${esc(u.displayName)}</strong></td>
                  <td>${esc(u.email)}</td>
                  <td>${esc(u.city || '—')}</td>
                  <td>${Number(u.loginCount || 1)}</td>
                  <td>${esc(formatTime(u.lastLoginAt || u.createdAt))}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
