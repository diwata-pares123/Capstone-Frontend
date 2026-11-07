// Shared by shopCheckout.spec.js and bookingPricing.spec.js's revenue test.
//
// GAP FIX: all three previously picked ANY real catalog item with
// stock_quantity > 0 via a raw fetch -- on this shared backend that's grown
// to 300+ items (mostly other suites' own seeded POS/behavior test rows),
// that almost always lands on something that isn't one of this FE's own 16
// real Pawvide products (REAL_ITEM_ID_BY_LOCAL_ID). Two confirmed real
// consequences of that: (1) App.jsx's cart-hydration-on-reload can only
// reconstruct a cart line into a full product object for an item that's
// also in the local demo catalog (`allProducts`) -- an unmapped item
// silently vanishes from the UI's own cart after a reload, so Checkout
// stays permanently disabled (selectedItems.length === 0), even though the
// real backend cart genuinely holds it; (2) on a long-lived shared account,
// repeatedly adding +1 to the same unlucky low-stock item across many failed
// runs (checkout never succeeds, so the line never clears) can leave the
// cart holding more of an item than it currently has in stock, so even a
// correctly-scoped checkout call gets a real, correct 409 ("Insufficient
// stock") -- confirmed live by reproducing this exact sequence.
//
// Fixed by: only ever picking from the 16 real-mapped items (the only ones
// a real user's UI could ever add, so the only ones worth testing against),
// preferring the one with the most stock headroom, and resetting any
// pre-existing cart line for it first so the line's quantity is always
// exactly what this call adds -- immune to whatever an earlier run left behind.
import { REAL_ITEM_ID_BY_LOCAL_ID } from '../../../src/data/shopData.js';

const BASE = 'http://localhost:3000/api';
const REAL_ITEM_IDS = new Set(Object.values(REAL_ITEM_ID_BY_LOCAL_ID));

// Adds exactly `quantity` of a real, FE-known Pawvide product to this
// token's real cart, resetting any stale pre-existing line for it first.
// Returns { item, cartLine } -- cartLine.cart_item_id is the real id to
// scope a checkout call to.
export async function addRealShopItemToCart(token, quantity = 1) {
  const catalogRes = await fetch(`${BASE}/shop/products?page_size=2000`).then((r) => r.json());
  const candidates = (catalogRes.data || [])
    .filter((i) => REAL_ITEM_IDS.has(i.item_id) && i.price > 0 && i.stock_quantity >= quantity)
    .sort((a, b) => b.stock_quantity - a.stock_quantity);
  const item = candidates[0];
  if (!item) throw new Error('No real Pawvide catalog item currently has enough stock for this test -- check `GET /shop/products` for the 16 REAL_ITEM_ID_BY_LOCAL_ID rows.');

  const cartBefore = await fetch(`${BASE}/shop/cart`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
  const staleLine = (cartBefore.data || []).find((l) => l.item_id === item.item_id);
  if (staleLine) {
    await fetch(`${BASE}/shop/cart/${staleLine.cart_item_id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
  }

  await fetch(`${BASE}/shop/cart`, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ item_id: item.item_id, quantity }),
  }).then((r) => r.json());

  const cartAfter = await fetch(`${BASE}/shop/cart`, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.json());
  const cartLine = cartAfter.data.find((l) => l.item_id === item.item_id);
  return { item, cartLine };
}
