export function renderMandiView({ state, esc, formatINR, ICONS }) {
  const m = state.mandi;
  const states = m.states || [];
  const stateData = m.locations[m.state] || { districts: {} };
  const districts = Object.keys(stateData.districts || {});
  const mandis = (stateData.districts && stateData.districts[m.district]) || [];

  const filtered = (m.rates || []).filter((r) => {
    if (m.category !== 'all' && r.category !== m.category) return false;
    const q = (m.search || '').trim().toLowerCase();
    if (q) {
      return (
        r.commodityName.toLowerCase().includes(q) ||
        (r.hindiName || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const liveCount = (m.rates || []).filter((r) => r.isLiveUpdated).length;

  return `
    <section class="container">
      <div class="page-header">
        <div>
          <h1>All-India Daily Mandi Prices</h1>
          <p>Select any State, District &amp; APMC Mandi across all <strong>${states.length || 36} Indian States &amp; UTs</strong>. Update today’s live wholesale rates anytime.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" data-nav="trade">${ICONS.handshake}<span>Farmer–Dealer Deals</span></button>
          <button class="btn btn-outline btn-sm" data-nav="home">${ICONS.home}<span>Home</span></button>
        </div>
      </div>

      <div class="mandi-hero-bar">
        <div class="location-grid">
          <div class="form-field">
            <label for="mandi-state-select">State / Union Territory (${states.length || 36})</label>
            <select id="mandi-state-select">
              ${states.map((s) => `<option value="${esc(s)}" ${m.state === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="mandi-district-select">District (${districts.length})</label>
            <select id="mandi-district-select">
              ${districts.map((d) => `<option value="${esc(d)}" ${m.district === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="mandi-yard-select">Mandi / Market Yard</label>
            <select id="mandi-yard-select">
              ${mandis.map((y) => `<option value="${esc(y)}" ${m.mandi === y ? 'selected' : ''}>${esc(y)}</option>`).join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="mandi-search-input">Filter Vegetable / Fruit</label>
            <input id="mandi-search-input" type="search" placeholder="Tomato, Onion, Mango…" value="${esc(m.search)}" />
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;padding-top:14px;border-top:1px solid var(--line);">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="status-pill">${ICONS.pin} ${esc(m.mandi)}, ${esc(m.district)}</span>
            <span class="status-pill ${liveCount > 0 ? 'paid' : 'amber'}">${liveCount > 0 ? `${liveCount} Live Updated Today` : 'Reference Market Rates'}</span>
          </div>
          <div class="filter-chips">
            <button class="chip ${m.category === 'all' ? 'active' : ''}" data-mandi-cat="all">All (${(m.rates || []).length})</button>
            <button class="chip ${m.category === 'vegetable' ? 'active' : ''}" data-mandi-cat="vegetable">Vegetables</button>
            <button class="chip ${m.category === 'fruit' ? 'active' : ''}" data-mandi-cat="fruit">Fruits</button>
          </div>
        </div>
      </div>

      ${
        m.loading
          ? `<div class="empty-state"><h3>Fetching mandi rates…</h3><p>Loading daily wholesale prices for ${esc(m.mandi)}.</p></div>`
          : `<div class="card data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Commodity</th>
                    <th>Min (₹/Qtl)</th>
                    <th>Modal (₹/Qtl)</th>
                    <th>Max (₹/Qtl)</th>
                    <th>Per Kg Rate</th>
                    <th>Trend</th>
                    <th>Updated By</th>
                    <th style="text-align:right;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map((r) => {
                      const cls = r.changePct > 0 ? 'up' : r.changePct < 0 ? 'down' : 'flat';
                      const arrow = r.changePct > 0 ? '↑' : r.changePct < 0 ? '↓' : '→';
                      return `
                        <tr>
                          <td>
                            <div style="display:flex;align-items:center;gap:10px;">
                              <img src="${esc(r.image)}" alt="${esc(r.commodityName)}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" />
                              <div>
                                <strong>${esc(r.commodityName)}</strong>
                                <div style="font-size:0.74rem;color:var(--ink-muted);">${esc(r.hindiName || '')}</div>
                              </div>
                            </div>
                          </td>
                          <td class="mono-id">${formatINR(r.minPrice)}</td>
                          <td class="mono-id" style="color:var(--forest);font-size:0.9rem;">${formatINR(r.modalPrice)}</td>
                          <td class="mono-id">${formatINR(r.maxPrice)}</td>
                          <td><strong>${formatINR(r.modalPerKg)}/kg</strong></td>
                          <td><span class="trend-pill ${cls}">${arrow} ${Math.abs(r.changePct || 0)}%</span></td>
                          <td style="font-size:0.78rem;color:var(--ink-secondary);">
                            ${r.isLiveUpdated ? `<strong style="color:var(--success);">${esc(r.updatedByName)}</strong>` : esc(r.updatedByName)}
                            <div style="font-size:0.7rem;color:var(--ink-muted);">${esc(r.updatedByRole)}</div>
                          </td>
                          <td style="text-align:right;">
                            <button class="btn btn-outline btn-sm" data-edit-mandi="${esc(r.commodityId)}">Update Rate</button>
                          </td>
                        </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
      }
    </section>
  `;
}

export function renderTradeView({ state, esc, formatINR, formatTime, ICONS }) {
  const t = state.trade;
  const states = state.mandi.states || [];
  const listings = (t.listings || []).filter((l) => {
    if (t.roleFilter !== 'all' && l.role !== t.roleFilter) return false;
    if (t.stateFilter !== 'all' && l.state !== t.stateFilter) return false;
    if (t.commodityFilter !== 'all' && l.commodityId !== t.commodityFilter) return false;
    return true;
  });

  const pendingActionCount = (t.deals || []).filter(
    (d) => (d.status === 'proposed' && d.counterpartyId === state.user?.uid) || (d.status === 'accepted' && d.paymentStatus !== 'paid')
  ).length;

  return `
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Farmer &amp; Dealer Connect</h1>
          <p>Share fresh vegetable &amp; fruit lots, compare with live mandi rates, negotiate deals, get instant alerts &amp; settle securely.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="btn-open-post-listing">+ Post Produce / Requirement</button>
          <button class="btn btn-outline btn-sm" data-nav="mandi">${ICONS.chart}<span>Mandi Prices</span></button>
        </div>
      </div>

      <div class="tab-bar">
        <button class="tab-btn ${t.tab === 'board' ? 'active' : ''}" data-trade-tab="board">Contact Board (${t.listings.length})</button>
        <button class="tab-btn ${t.tab === 'deals' ? 'active' : ''}" data-trade-tab="deals">My Deals &amp; Payments (${(t.deals || []).length})${pendingActionCount ? ` • ${pendingActionCount} action` : ''}</button>
      </div>

      ${
        t.tab === 'board'
          ? `
            <div class="catalog-toolbar">
              <div class="filter-chips">
                <button class="chip ${t.roleFilter === 'all' ? 'active' : ''}" data-trade-role="all">All Contacts</button>
                <button class="chip ${t.roleFilter === 'farmer' ? 'active' : ''}" data-trade-role="farmer">Farmers Selling</button>
                <button class="chip ${t.roleFilter === 'dealer' ? 'active' : ''}" data-trade-role="dealer">Dealers Buying</button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <select class="sort-select" id="trade-state-filter">
                  <option value="all">All States</option>
                  ${states.map((s) => `<option value="${esc(s)}" ${t.stateFilter === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
                </select>
                <select class="sort-select" id="trade-commodity-filter">
                  <option value="all">All Produce</option>
                  ${(state.mandi.commodities || []).map((c) => `<option value="${esc(c.id)}" ${t.commodityFilter === c.id ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
                </select>
              </div>
            </div>

            ${
              t.loading
                ? `<div class="empty-state"><h3>Loading verified farmer &amp; dealer listings…</h3></div>`
                : listings.length === 0
                ? `<div class="empty-state"><h3>No listings match these filters</h3><p>Be the first farmer or dealer to post in this state!</p><button class="btn btn-primary btn-sm" id="btn-empty-post-listing">Post Listing</button></div>`
                : `<div class="trade-grid">
                    ${listings
                      .map((l) => {
                        const isMine = state.user && l.ownerId === state.user.uid;
                        const diff = l.marketModalPerKg ? Number((l.pricePerKg - l.marketModalPerKg).toFixed(2)) : 0;
                        return `
                          <article class="trader-card">
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                              <span class="role-badge ${esc(l.role)}">${l.role === 'farmer' ? 'Farmer • Selling' : 'Dealer • Buying'}</span>
                              <span class="status-pill">${esc(l.qualityGrade || 'Grade A')}</span>
                            </div>
                            <div class="trader-head">
                              <img src="${esc(l.image || '/images/hero.jpg')}" alt="${esc(l.commodityName)}" />
                              <div style="min-width:0;">
                                <strong style="display:block;font-size:1.02rem;">${esc(l.commodityName)}</strong>
                                <div style="font-size:0.8rem;color:var(--ink-secondary);">${esc(l.contactName)}</div>
                                <div style="font-size:0.74rem;color:var(--ink-muted);display:flex;align-items:center;gap:4px;">${ICONS.pin} ${esc(l.district)}, ${esc(l.state)}</div>
                              </div>
                            </div>
                            <div class="trader-stats">
                              <div><strong>${l.quantityKg} kg</strong><span>Quantity</span></div>
                              <div><strong style="color:var(--forest);">₹${l.pricePerKg}/kg</strong><span>Offer Rate</span></div>
                              <div><strong>₹${l.marketModalPerKg}/kg</strong><span>Mandi Rate</span></div>
                            </div>
                            <div style="font-size:0.78rem;color:var(--ink-secondary);display:flex;justify-content:space-between;align-items:center;gap:8px;">
                              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(l.mandi)}</span>
                              <span class="trend-pill ${diff <= 0 ? 'up' : 'down'}">${diff === 0 ? 'At Mandi' : diff < 0 ? `₹${Math.abs(diff)} below` : `₹${diff} above`}</span>
                            </div>
                            ${l.notes ? `<p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);line-height:1.45;">${esc(l.notes)}</p>` : ''}
                            <div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                              <span style="font-size:0.8rem;font-weight:700;display:inline-flex;align-items:center;gap:5px;color:var(--ink);">
                                ${ICONS.phone} ${esc(l.phone)}
                              </span>
                              ${
                                isMine
                                  ? `<button class="btn btn-danger-outline btn-sm" data-del-listing="${esc(l.id)}">Remove</button>`
                                  : `<button class="btn btn-primary btn-sm" data-open-deal="${esc(l.id)}">Make a Deal</button>`
                              }
                            </div>
                          </article>`;
                      })
                      .join('')}
                  </div>`
            }
          `
          : !state.user
          ? `<div class="empty-state"><h3>Sign in to view your deals &amp; payments</h3><p>Manage incoming offers, notifications, and secure settlement receipts.</p><button class="btn btn-primary" data-nav="login">Login with Google</button></div>`
          : (t.deals || []).length === 0
          ? `<div class="empty-state"><h3>No deals yet</h3><p>Browse the Farmer &amp; Dealer contact board and propose your first mandi-rate deal.</p><button class="btn btn-primary btn-sm" data-trade-tab="board">Open Contact Board</button></div>`
          : (t.deals || [])
              .map((d) => {
                const canRespond = d.status === 'proposed' && d.counterpartyId === state.user.uid;
                const canPay = d.status === 'accepted' && d.paymentStatus !== 'paid';
                return `
                  <article class="order-card">
                    <div class="order-card-head">
                      <div>
                        <span class="mono-id">${esc(d.id)}</span> · <strong>${esc(d.commodityName)}</strong> (${d.quantityKg} kg @ ₹${d.offeredPricePerKg}/kg)
                        <div style="font-size:0.78rem;color:var(--ink-muted);">
                          ${esc(d.initiatorName)} (${esc(d.initiatorRole)}) ⇄ ${esc(d.counterpartyName)} (${esc(d.counterpartyRole)}) · ${esc(d.mandi)}, ${esc(d.state)}
                        </div>
                      </div>
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                        <span class="status-pill ${d.status === 'settled' ? 'paid' : d.status === 'accepted' ? '' : d.status === 'rejected' ? 'err' : 'amber'}">${esc(d.status.toUpperCase())}</span>
                        <strong>${formatINR(d.totalAmount)}</strong>
                      </div>
                    </div>
                    ${d.message ? `<p style="font-size:0.84rem;color:var(--ink-secondary);margin:10px 0;">“${esc(d.message)}”</p>` : ''}
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:10px;">
                      <span style="font-size:0.76rem;color:var(--ink-muted);">
                        ${d.transactionId ? `Settled Ref: ${esc(d.transactionId)} (${esc(d.maskedPayment)})` : `Created ${esc(formatTime(d.createdAt))} · Mandi ref ₹${d.marketModalPerKg || d.offeredPricePerKg}/kg`}
                      </span>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        ${
                          canRespond
                            ? `<button class="btn btn-primary btn-sm" data-deal-respond="${esc(d.id)}" data-action="accept">Accept Deal</button>
                               <button class="btn btn-danger-outline btn-sm" data-deal-respond="${esc(d.id)}" data-action="reject">Decline</button>`
                            : ''
                        }
                        ${
                          canPay
                            ? `<button class="btn btn-accent btn-sm" data-open-pay-deal="${esc(d.id)}">Pay Securely • ${formatINR(d.totalAmount)}</button>`
                            : ''
                        }
                      </div>
                    </div>
                  </article>`;
              })
              .join('')
      }
    </section>
  `;
}

export function renderMandiModals({ state, esc, formatINR, ICONS }) {
  const m = state.mandi;
  const t = state.trade;
  const states = m.states || [];
  let html = '';

  // 1. Update Daily Mandi Price Modal
  if (m.editingRate) {
    const r = m.editingRate;
    html += `
      <div class="overlay-backdrop center" id="mandi-edit-backdrop">
        <div class="modal-card" role="dialog" aria-label="Update Daily Mandi Rate">
          <button class="modal-close" id="btn-close-mandi-edit">${ICONS.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Update Today’s Mandi Rate</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">
            <strong>${esc(r.commodityName)}</strong> · ${esc(m.mandi)}, ${esc(m.district)}, ${esc(m.state)}
          </p>
          <form id="form-update-mandi" class="form-grid">
            <div class="form-field">
              <label for="mp-min">Min Price (₹/Quintal)</label>
              <input id="mp-min" type="number" min="1" required value="${esc(r.minPrice)}" />
            </div>
            <div class="form-field">
              <label for="mp-modal">Modal Price (₹/Quintal)</label>
              <input id="mp-modal" type="number" min="1" required value="${esc(r.modalPrice)}" />
            </div>
            <div class="form-field">
              <label for="mp-max">Max Price (₹/Quintal)</label>
              <input id="mp-max" type="number" min="1" required value="${esc(r.maxPrice)}" />
            </div>
            <div class="form-field">
              <label for="mp-role">Updating As</label>
              <select id="mp-role">
                <option value="Farmer">Farmer</option>
                <option value="Dealer">Dealer</option>
                <option value="Mandi Reporter">Mandi Reporter</option>
              </select>
            </div>
            <div class="form-field full">
              <span style="font-size:0.78rem;color:var(--ink-muted);">1 Quintal = 100 kg. Rule: Min ≤ Modal ≤ Max. Updating saves live for this mandi &amp; sends a confirmation notification.</span>
            </div>
            <div class="form-field full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-cancel-mandi-edit">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">Save Today’s Price</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 2. Post Farmer / Dealer Contact Listing Modal
  if (t.postOpen) {
    const defState = m.state || states[0] || 'Maharashtra';
    const dList = Object.keys((m.locations[defState] && m.locations[defState].districts) || {});
    const defDist = dList[0] || '';
    const yList = ((m.locations[defState] && m.locations[defState].districts && m.locations[defState].districts[defDist]) || []);
    html += `
      <div class="overlay-backdrop center" id="post-listing-backdrop">
        <div class="modal-card" role="dialog" aria-label="Post Produce Listing">
          <button class="modal-close" id="btn-close-post-listing">${ICONS.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Post Farmer / Dealer Contact</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">Share your vegetable or fruit lot so dealers &amp; farmers can make fair deals based on today’s mandi price.</p>
          <form id="form-post-listing" class="form-grid">
            <div class="form-field">
              <label for="pl-role">I am a</label>
              <select id="pl-role">
                <option value="farmer">Farmer (Selling Produce)</option>
                <option value="dealer">Dealer (Buying Bulk)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="pl-commodity">Vegetable / Fruit</label>
              <select id="pl-commodity">
                ${(m.commodities || []).map((c) => `<option value="${esc(c.id)}">${esc(c.name)} (${esc(c.hindiName)})</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="pl-name">Contact Name</label>
              <input id="pl-name" type="text" required value="${esc(state.profile?.displayName || state.user?.displayName || '')}" />
            </div>
            <div class="form-field">
              <label for="pl-phone">Mobile Number</label>
              <input id="pl-phone" type="tel" required placeholder="9876543210" value="${esc(state.profile?.phone || '')}" />
            </div>
            <div class="form-field">
              <label for="pl-state">State / UT</label>
              <select id="pl-state">
                ${states.map((s) => `<option value="${esc(s)}" ${s === defState ? 'selected' : ''}>${esc(s)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="pl-district">District</label>
              <select id="pl-district">
                ${dList.map((d) => `<option value="${esc(d)}">${esc(d)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field full">
              <label for="pl-mandi">Mandi / Market Yard</label>
              <select id="pl-mandi">
                ${yList.map((y) => `<option value="${esc(y)}">${esc(y)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label for="pl-qty">Quantity (kg)</label>
              <input id="pl-qty" type="number" min="10" required value="250" />
            </div>
            <div class="form-field">
              <label for="pl-price">Expected Rate (₹/kg)</label>
              <input id="pl-price" type="number" step="0.5" min="1" required value="26" />
            </div>
            <div class="form-field">
              <label for="pl-grade">Quality Grade</label>
              <select id="pl-grade">
                <option value="Grade A">Grade A</option>
                <option value="Organic Premium">Organic Premium</option>
                <option value="Export Quality">Export Quality</option>
                <option value="Grade B">Grade B</option>
              </select>
            </div>
            <div class="form-field full">
              <label for="pl-notes">Notes (harvest date, packing, pickup)</label>
              <textarea id="pl-notes" placeholder="Fresh morning harvest, crates available at mandi gate."></textarea>
            </div>
            <div class="form-field full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-cancel-post-listing">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">Publish Listing</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 3. Make a Deal Modal
  if (t.dealListing) {
    const l = t.dealListing;
    const defaultQty = Math.min(100, l.quantityKg);
    html += `
      <div class="overlay-backdrop center" id="deal-modal-backdrop">
        <div class="modal-card" role="dialog" aria-label="Propose Deal">
          <button class="modal-close" id="btn-close-deal-modal">${ICONS.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Make a Market-Rate Deal</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 16px;">
            With <strong>${esc(l.contactName)}</strong> · ${esc(l.commodityName)} (${esc(l.mandi)})
          </p>
          <div style="background:var(--sage-soft);padding:10px 14px;border-radius:var(--radius-sm);font-size:0.82rem;color:var(--forest);margin-bottom:16px;">
            Asking: <strong>₹${l.pricePerKg}/kg</strong> · Today’s Mandi Modal Rate: <strong>₹${l.marketModalPerKg}/kg</strong> · Available: <strong>${l.quantityKg} kg</strong>
          </div>
          <form id="form-propose-deal" class="form-grid">
            <div class="form-field">
              <label for="dl-qty">Deal Quantity (kg)</label>
              <input id="dl-qty" type="number" min="5" max="${l.quantityKg}" required value="${defaultQty}" />
            </div>
            <div class="form-field">
              <label for="dl-price">Your Offer Price (₹/kg)</label>
              <input id="dl-price" type="number" step="0.5" min="1" required value="${l.pricePerKg}" />
            </div>
            <div class="form-field full">
              <label for="dl-message">Message to ${l.role === 'farmer' ? 'Farmer' : 'Dealer'}</label>
              <textarea id="dl-message" placeholder="Ready for immediate pickup at mandi with instant UPI/bank settlement."></textarea>
            </div>
            <div class="form-field full" style="background:var(--surface-soft);padding:12px;border-radius:var(--radius-sm);">
              <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
                <span>Estimated Deal Value</span>
                <strong id="dl-estimate">${formatINR(defaultQty * l.pricePerKg)}</strong>
              </div>
              <span style="font-size:0.74rem;color:var(--ink-muted);">Both parties immediately receive a notification once the deal is placed.</span>
            </div>
            <div class="form-field full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-cancel-deal-modal">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">Send Deal Offer</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 4. Secure Deal Payment Settlement Modal
  if (t.payDeal) {
    const d = t.payDeal;
    html += `
      <div class="overlay-backdrop center" id="pay-deal-backdrop">
        <div class="modal-card" role="dialog" aria-label="Secure Deal Payment">
          <button class="modal-close" id="btn-close-pay-deal">${ICONS.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Secure Deal Settlement</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 16px;">
            Deal <span class="mono-id">${esc(d.id)}</span> · ${d.quantityKg} kg ${esc(d.commodityName)} @ ₹${d.offeredPricePerKg}/kg = <strong>${formatINR(d.totalAmount)}</strong>
          </p>
          <div class="payment-methods">
            <button type="button" class="pay-option ${t.payMethod === 'upi' ? 'active' : ''}" data-deal-pay-method="upi">
              ${ICONS.smartphone}<div><strong>UPI</strong><span>Instant Settlement</span></div>
            </button>
            <button type="button" class="pay-option ${t.payMethod === 'card' ? 'active' : ''}" data-deal-pay-method="card">
              ${ICONS.card}<div><strong>Card</strong><span>Visa / RuPay</span></div>
            </button>
            <button type="button" class="pay-option ${t.payMethod === 'netbanking' ? 'active' : ''}" data-deal-pay-method="netbanking">
              ${ICONS.bank}<div><strong>Net Banking</strong><span>NEFT / IMPS</span></div>
            </button>
            <button type="button" class="pay-option ${t.payMethod === 'cod' ? 'active' : ''}" data-deal-pay-method="cod">
              ${ICONS.cash}<div><strong>Pay at Mandi</strong><span>Weighing Settlement</span></div>
            </button>
          </div>
          ${
            t.payMethod === 'upi'
              ? `<div class="form-field"><label for="dp-upi">UPI ID</label><input id="dp-upi" type="text" placeholder="dealer@okaxis" value="${esc(t.payUpi)}" /></div>`
              : t.payMethod === 'card'
              ? `<div class="form-grid">
                  <div class="form-field full"><label for="dp-card-num">Card Number (only last 4 stored)</label><input id="dp-card-num" type="text" maxlength="19" placeholder="4532 1122 3344 5566" value="${esc(t.payCardNum)}" /></div>
                  <div class="form-field"><label for="dp-card-exp">Expiry (MM/YY)</label><input id="dp-card-exp" type="text" maxlength="5" placeholder="08/29" value="${esc(t.payCardExp)}" /></div>
                  <div class="form-field"><label for="dp-card-cvv">CVV</label><input id="dp-card-cvv" type="password" maxlength="4" placeholder="123" value="${esc(t.payCardCvv)}" /></div>
                </div>`
              : t.payMethod === 'netbanking'
              ? `<div class="form-field"><label for="dp-bank">Select Bank</label><select id="dp-bank">${['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Punjab National Bank'].map((b) => `<option value="${esc(b)}" ${t.payBank === b ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select></div>`
              : `<div class="alert-banner success">Confirm weighing at ${esc(d.mandi)} before paying ${formatINR(d.totalAmount)}.</div>`
          }
          ${t.payError ? `<div class="alert-banner error">${esc(t.payError)}</div>` : ''}
          <button class="btn btn-primary btn-block" id="btn-submit-deal-pay" style="margin-top:16px;" ${t.payProcessing ? 'disabled' : ''}>
            ${t.payProcessing ? 'Verifying settlement…' : `Settle ${formatINR(d.totalAmount)} Securely`}
          </button>
        </div>
      </div>
    `;
  }

  return html;
}
