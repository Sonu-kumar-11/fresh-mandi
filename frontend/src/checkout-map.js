// Interactive Delivery Map helper using Leaflet + OpenStreetMap + Nominatim
let activeMap = null;
let activeMarker = null;
let mountedContainer = null;

export function destroyCheckoutMap() {
  if (activeMap) {
    try { activeMap.remove(); } catch {}
    activeMap = null;
    activeMarker = null;
    mountedContainer = null;
  }
}

export async function reverseGeocode(lat, lng) {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}`;
    const resp = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!resp.ok) return null;
    const data = await resp.json();
    const a = data.address || {};
    const streetParts = [
      a.house_number,
      a.building,
      a.road || a.pedestrian || a.neighbourhood || a.suburb,
      a.suburb && a.suburb !== a.road ? a.suburb : '',
    ].filter(Boolean);
    const city = a.city || a.town || a.village || a.county || a.state_district || '';
    const pincode = String(a.postcode || '').replace(/\D/g, '').slice(0, 6);
    return {
      label: data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
      street: streetParts.join(', ') || (data.display_name ? data.display_name.split(',').slice(0, 3).join(', ') : ''),
      city,
      pincode,
    };
  } catch {
    return null;
  }
}

export async function searchLocations(query) {
  const q = String(query || '').trim();
  if (q.length < 2) return [];
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=5&countrycodes=in&q=${encodeURIComponent(q)}`;
    const resp = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!resp.ok) return [];
    const list = await resp.json();
    return Array.isArray(list)
      ? list.map((item) => {
          const a = item.address || {};
          const streetParts = [
            a.house_number,
            a.road || a.neighbourhood || a.suburb,
          ].filter(Boolean);
          return {
            lat: Number(item.lat),
            lng: Number(item.lon),
            label: item.display_name || q,
            street: streetParts.join(', ') || String(item.display_name || '').split(',').slice(0, 3).join(', '),
            city: a.city || a.town || a.village || a.county || a.state_district || '',
            pincode: String(a.postcode || '').replace(/\D/g, '').slice(0, 6),
          };
        })
      : [];
  } catch {
    return [];
  }
}

export function mountCheckoutMap({ containerId, location, onPinChange }) {
  const el = document.getElementById(containerId);
  if (!el) {
    destroyCheckoutMap();
    return;
  }
  if (!window.L) {
    el.innerHTML = `<div style="display:grid;place-items:center;height:100%;padding:16px;text-align:center;color:var(--ink-muted);font-size:0.84rem;">Map preview is loading… You can also enter your manual delivery address &amp; PIN code above.</div>`;
    return;
  }

  // Since render() recreates DOM nodes, always re-init cleanly if element changed
  if (mountedContainer !== el) {
    destroyCheckoutMap();
  }

  const hasCoords =
    location &&
    Number.isFinite(Number(location.lat)) &&
    Number.isFinite(Number(location.lng));
  const startLat = hasCoords ? Number(location.lat) : 22.9734; // India center fallback
  const startLng = hasCoords ? Number(location.lng) : 78.6569;
  const startZoom = hasCoords ? 15 : 5;

  if (!activeMap) {
    activeMap = window.L.map(el, { scrollWheelZoom: false }).setView([startLat, startLng], startZoom);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(activeMap);

    activeMarker = window.L.marker([startLat, startLng], { draggable: true }).addTo(activeMap);
    activeMarker.on('dragend', () => {
      const pos = activeMarker.getLatLng();
      onPinChange?.(pos.lat, pos.lng, 'pin');
    });
    activeMap.on('click', (e) => {
      const { lat, lng } = e.latlng;
      activeMarker.setLatLng([lat, lng]);
      onPinChange?.(lat, lng, 'pin');
    });
    mountedContainer = el;
    setTimeout(() => {
      try { activeMap?.invalidateSize(); } catch {}
    }, 120);
  } else {
    activeMarker.setLatLng([startLat, startLng]);
    activeMap.setView([startLat, startLng], startZoom);
    setTimeout(() => {
      try { activeMap?.invalidateSize(); } catch {}
    }, 60);
  }
}
