import { useState, useEffect } from 'react'
import {
  ChevronLeft, ChevronRight, Droplets, Minus, PackageOpen, Plus, RotateCcw, Search, Send, TriangleAlert, Undo2, Hand,
} from 'lucide-react'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { ATTENDANT_SUPPLY_CATEGORIES, GROOMER_SUPPLY_CATEGORIES, formatStock, orderInventoryCategories } from '../data/inventoryData.js'
import { getWaterSupply, logWaterChange, listGuestItems, moveGuestItemUnit } from '../services/suppliesService.js'
import { notify } from '../utils/notificationStore.js'
import { setPurchaseRequest } from '../services/inventoryService.js'
import { createLocalStore, useLocalStore, isoDay } from '../utils/localStore.js'

// Restock / refill / replacement requests sent from this tab, saved so the
// "Requested" state survives a refresh. { [itemId]: ISO time requested }.
// A request stops showing once the item is back in stock.
const restockRequestStore = createLocalStore('pawsitive:attendantRestockRequests', {})

const PAGE_SIZE = 10
const CARD_PAGE_SIZE = 8 // guest item cards: two full rows, no lone card
export const Pager = ({ page, pages, onChange }) => (pages <= 1 ? null : (
  <div className="ai-pager">
    <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onChange(page - 1)}><ChevronLeft size={18} /></button>
    <span>{page} of {pages}</span>
    <button type="button" aria-label="Next page" disabled={page >= pages} onClick={() => onChange(page + 1)}><ChevronRight size={18} /></button>
  </div>
))

/* ─── Services ─── */
const SERVICES = {
  pawtel:  { label: 'Pet Hotel',   color: '#3a63c9', bg: '#e8eefb' },
  pawtect: { label: 'Pet Daycare', color: '#d9731a', bg: '#fff0e2' },
}

// Which service each consumable is for, so the Pet Hotel / Pet Daycare
// filters actually split the list:
// - Pet Hotel (overnight stays): meals, supplements and medicine given
//   during a stay, bath/coat care, bedding and its laundry.
// - Pet Daycare (day play): treats, play toys, potty-training sprays.
// - Both: potty and cleanup supplies every pet needs (pee pads, diapers,
//   poop/trash bags, carpet cleaner) and drinking water.
const HOTEL = ['pawtel']
const DAYCARE = ['pawtect']
const BOTH = ['pawtel', 'pawtect']
const CATEGORY_SERVICES = {
  Food: HOTEL,
  Treats: DAYCARE,
  'Pee Pads & Diapers': BOTH,
}
const ITEM_SERVICES = {
  // Pet Hotel
  'Dry Shampoo Powder': HOTEL,
  'Bioline Toothpaste w/ Beef Flavor': HOTEL,
  'Hairball Solution for Cats': HOTEL,
  'Nutr-Plus': HOTEL,
  'Furrywell Pre & Probiotic': HOTEL,
  'Arctic Salmon Oil': HOTEL,
  'Natural Cat Wash': HOTEL,
  'LC Vit Plus Multi Vitamins': HOTEL,
  'Collagen Ear Cleaner': HOTEL,
  'Pet Towel': HOTEL,
  'Groomline Premium Slicker Brush': HOTEL,
  'Bed sheet': HOTEL,
  'Spectrum Combs': HOTEL,
  Downy: HOTEL,
  Zonrox: HOTEL,
  Tide: HOTEL,
  // Pet Daycare
  'Clever Taji': DAYCARE,
  'Taji Clever Green': DAYCARE,
  'Puppy Training Spray (Bioline)': DAYCARE,
  'Puppy Training Spray (Petsu)': DAYCARE,
  'Soft Ball Salmon': DAYCARE,
  // Both
  'Spot Carpet Cleaner': BOTH,
  'Poop Bag': BOTH,
  'Trash bag': BOTH,
  Water: BOTH,
}
// Guest items: bedding and recovery gear are for overnight Pet Hotel stays,
// play gear for Pet Daycare; towels, bowls, water and walking gear for both
const GUEST_ITEM_SERVICES = {
  'Fleece Blanket': HOTEL,
  'Pet Bed (Small)': HOTEL,
  'Pet Bed (Medium)': HOTEL,
  'Pet Bed (Large)': HOTEL,
  'Crate Mat': HOTEL,
  'Slow Feeder Bowl': HOTEL,
  'Cone / E-Collar': HOTEL,
  'Cooling Mat': DAYCARE,
  'Play Toy Set': DAYCARE,
}
const servicesForItem = (item) => ITEM_SERVICES[item.name] || CATEGORY_SERVICES[item.category] || BOTH

const EMPTY_WATER = { stock: 0, capacity: 0, unit: 'gallons', lowStockThreshold: 0, log: [] }

const formatLogTime = (iso) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
}

/* ─── Helpers ─── */
const stockStatus = (item) => {
  if (item.stock <= 0) return 'Out of Stock'
  if (item.stock <= item.lowStockThreshold) return 'Low Stock'
  return 'In Stock'
}
const STATUS_COLOR = { 'In Stock': '#2e7d32', 'Low Stock': '#ef6c00', 'Out of Stock': '#c62828' }
const WATER_FILL_CLASS = { 'Low Stock': 'low', 'Out of Stock': 'out' }
const available = (item) => item.total - item.inUse - item.toClean - item.damaged
const nowLabel = () => new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })

const ServiceTags = ({ services }) => (
  <span className="ai-tags">
    {services.map((key) => (
      <span key={key} className="ai-tag" style={{ color: SERVICES[key].color, background: SERVICES[key].bg }}>
        {SERVICES[key].label}
      </span>
    ))}
  </span>
)

// Shared with the Groomer's Inventory tab, so both look the same
export const AI_INVENTORY_CSS = `
        .ai-root { display: flex; flex-direction: column; gap: 1.25rem; }
        .ai-panel { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: 1.25rem; }
        .ai-panel h3 { margin: 0; font-size: 1rem; color: var(--teal); }
        .ai-panel-head { display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .ai-muted { font-size: .8rem; color: var(--text-muted); margin: .2rem 0 0; }

        /* summary */
        .ai-summary { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
        .ai-stat {
          text-align: left; background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm); padding: 1rem; display: flex; gap: .8rem; align-items: center; font: inherit; color: inherit; cursor: pointer;
          transition: border-color .15s ease, transform .15s ease;
        }
        .ai-stat:hover { transform: translateY(-1px); border-color: var(--gold); }
        .ai-stat-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ai-stat strong { display: block; font-size: 1.35rem; color: var(--teal); line-height: 1.1; }
        .ai-stat span { font-size: .78rem; color: var(--text-light); }

        /* toolbar */
        .ai-toolbar { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; justify-content: space-between; }
        .ai-seg { display: inline-flex; background: var(--white); border: 1.5px solid var(--border); border-radius: 10px; padding: 3px; gap: 3px; flex-wrap: wrap; }
        .ai-seg button {
          display: inline-flex; align-items: center; gap: .4rem; border: none; background: none; border-radius: 7px;
          padding: .45rem .85rem; font: inherit; font-size: .82rem; font-weight: 700; color: var(--text-light); cursor: pointer;
        }
        .ai-seg button.active { background: var(--teal); color: var(--white); }
        .ai-filters { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
        .ai-chip {
          display: inline-flex; align-items: center; gap: .4rem; border: 1.5px solid var(--border); background: var(--white); color: var(--text);
          padding: .35rem .8rem; border-radius: 999px; font: inherit; font-size: .78rem; font-weight: 600; cursor: pointer;
        }
        .ai-chip.active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .ai-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
        .ai-search { display: flex; align-items: center; gap: .4rem; background: var(--white); border: 1.5px solid var(--border); border-radius: 999px; padding: .35rem .8rem; min-width: 200px; transition: border-color 0.2s, box-shadow 0.2s; }
        .ai-search input { border: none; outline: none; font: inherit; font-size: .82rem; width: 100%; background: transparent; }
        .ai-search:focus-within { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }

        /* water */
        .ai-water { display: grid; grid-template-columns: 200px 1fr; gap: 1.5rem; align-items: center; }
        .ai-jug { position: relative; height: 220px; border: 3px solid #b9d7ea; border-radius: 26px 26px 18px 18px; overflow: hidden; background: #f4f9fd; }
        .ai-jug-fill { position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(180deg, #7cc0ea, #3d8fd1); transition: height .4s ease; }
        .ai-jug-fill.low { background: linear-gradient(180deg, #f6b26b, #ef6c00); }
        .ai-jug-fill.out { background: #c62828; }
        .ai-jug-label { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
        .ai-jug-label strong { font-size: 2.2rem; color: var(--teal); line-height: 1; text-shadow: 0 1px 0 rgba(255,255,255,.7); }
        .ai-jug-label span { font-size: .78rem; font-weight: 600; color: var(--teal); }
        .ai-water-info { display: flex; flex-direction: column; gap: 1rem; }
        .ai-water-row { display: flex; flex-wrap: wrap; gap: .6rem; align-items: center; }
        .ai-water-select { min-width: 190px; }
        .ai-select, .ai-input {
          border: 1.5px solid var(--border); border-radius: 8px; padding: .5rem .65rem; font: inherit; font-size: .85rem; background: var(--white); color: var(--text); outline: none; transition: border-color 0.2s, box-shadow 0.2s;
        }
        .ai-select:focus, .ai-input:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .ai-input { width: 90px; }
        .ai-btn {
          display: inline-flex; align-items: center; gap: .35rem; border: 1.5px solid var(--teal); background: var(--teal); color: var(--white);
          border-radius: 8px; padding: .5rem .85rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer;
        }
        .ai-btn.ghost { background: var(--white); color: var(--teal); }
        .ai-btn:disabled { opacity: .45; cursor: not-allowed; }
        .ai-btn.warn { border-color: #ef6c00; background: #fff3e0; color: #b45e12; }
        .ai-btn.done { border-color: #c5d9c8; background: #e6f6e8; color: #2e7d32; cursor: default; }
        .ai-alert { display: flex; gap: .5rem; align-items: center; background: #fff3e0; color: #b45e12; border-radius: 10px; padding: .65rem .85rem; font-size: .82rem; font-weight: 600; }
        .ai-alert.out { background: #ffebee; color: #c62828; }
        .ai-log { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
        .ai-log li { display: grid; grid-template-columns: 80px 1fr auto; gap: .75rem; padding: .6rem 0; border-bottom: 1px solid var(--border); font-size: .82rem; align-items: center; }
        .ai-log li:last-child { border-bottom: none; }
        .ai-log time { color: var(--text-muted); font-weight: 600; }
        .ai-log b.minus { color: #c62828; }
        .ai-log b.plus { color: #2e7d32; }

        /* consumables */
        .ai-group + .ai-group { margin-top: 1.25rem; }
        .ai-group h4 { margin: 0 0 .5rem; font-size: .72rem; text-transform: uppercase; letter-spacing: .5px; color: var(--text-muted); }
        .ai-row {
          display: grid; grid-template-columns: minmax(0, 1.4fr) 170px minmax(0, 1.4fr) 140px; gap: 1rem; align-items: center;
          padding: .75rem 0; border-top: 1px solid var(--border);
        }
        .ai-name { font-weight: 700; font-size: .9rem; color: var(--text); margin: 0; }
        .ai-row--head { padding: .35rem 0; border-top: none; font-size: .68rem; font-weight: 800; text-transform: uppercase; letter-spacing: .4px; color: var(--teal); }
        .ai-row--head span:last-child { text-align: center; }
        .ai-row .ai-req.ai-btn { white-space: nowrap; padding: .4rem .7rem; font-size: .74rem; justify-self: center; }
        .ai-tags { display: inline-flex; gap: .3rem; flex-wrap: wrap; }
        .ai-tag { font-size: .66rem; font-weight: 700; padding: .15rem .5rem; border-radius: 999px; }
        .ai-level { display: flex; flex-direction: column; gap: .35rem; }
        .ai-level-top { display: flex; justify-content: space-between; align-items: center; gap: .5rem; font-size: .8rem; }
        .ai-level-top strong { color: var(--text); }
        .ai-bar { height: 7px; background: #eee; border-radius: 999px; overflow: hidden; }
        .ai-bar span { display: block; height: 100%; border-radius: 999px; transition: width .3s ease; }
        .ai-stepper { display: inline-flex; align-items: center; border: 1.5px solid var(--border); border-radius: 8px; overflow: hidden; }
        .ai-stepper button { border: none; background: var(--white); color: var(--teal); width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; cursor: pointer; }
        .ai-stepper button:hover { background: var(--cream); }
        .ai-stepper button:disabled { opacity: .35; cursor: not-allowed; }
        .ai-stepper span { min-width: 2.2rem; text-align: center; font-size: .72rem; font-weight: 700; color: var(--text-muted); border-left: 1px solid var(--border); border-right: 1px solid var(--border); line-height: 32px; }
        .ai-req { justify-content: center; }

        /* guest items */
        .ai-note { font-size: .8rem; color: var(--text-light); background: var(--cream); border-radius: 10px; padding: .65rem .85rem; margin: 0 0 1rem; line-height: 1.5; }
        .ai-note strong { color: var(--text); }
        .ai-steps { margin: .4rem 0 0; padding-left: 1.2rem; display: flex; flex-direction: column; gap: .2rem; }
        /* 4 across on wide screens, 2 on mid-size, 1 on phones -- with 8 cards a
           page, every row is full */
        .ai-cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1rem; }
        @media (max-width: 1200px) { .ai-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 640px) { .ai-cards { grid-template-columns: 1fr; } }
        .ai-card { border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1rem; display: flex; flex-direction: column; gap: .75rem; background: var(--white); }
        .ai-card-head { display: flex; justify-content: space-between; gap: .5rem; align-items: flex-start; }
        .ai-card-head small { font-size: .72rem; color: var(--text-muted); white-space: nowrap; }
        .ai-split { display: flex; height: 8px; border-radius: 999px; overflow: hidden; background: #eee; }
        .ai-counts { display: grid; grid-template-columns: repeat(3, 1fr); gap: .35rem; }
        .ai-count { text-align: center; border-radius: 8px; padding: .4rem .2rem; background: var(--cream); }
        .ai-count strong { display: block; font-size: 1.05rem; line-height: 1.2; }
        .ai-count span { font-size: .64rem; font-weight: 700; text-transform: uppercase; letter-spacing: .3px; color: var(--text-muted); }
        .ai-actions { display: grid; grid-template-columns: 1fr 1fr; gap: .4rem; }
        .ai-actions .ai-btn.warn { grid-column: 1 / -1; }
        .ai-actions .ai-btn { justify-content: center; padding: .45rem .5rem; font-size: .74rem; }
        .ai-empty { text-align: center; color: var(--text-muted); padding: 2rem 1rem; font-size: .9rem; }

        .ai-pager { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1.25rem; }
        .ai-pager span { font-weight: 700; color: var(--teal); min-width: 4.5rem; text-align: center; }
        .ai-pager button { width: 40px; height: 40px; border-radius: 12px; border: 1px solid var(--border); background: var(--white); color: var(--teal); display: inline-flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: var(--shadow-sm); }
        .ai-pager button:hover:not(:disabled) { border-color: var(--gold); }
        .ai-pager button:disabled { opacity: .4; cursor: not-allowed; }

        @media (max-width: 900px) {
          .ai-summary { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .ai-row { grid-template-columns: 1fr auto; }
          .ai-row--head { display: none; }
          .ai-row .ai-level { grid-column: 1 / -1; grid-row: 2; }
          .ai-row .ai-req { grid-column: 1 / -1; }
        }
        @media (max-width: 640px) {
          .ai-water { grid-template-columns: 1fr; }
          .ai-jug { height: 160px; max-width: 220px; margin: 0 auto; width: 100%; }
          .ai-search { min-width: 0; width: 100%; }
          .ai-log li { grid-template-columns: 64px 1fr auto; }
        }
      `

/* ─── Main view ─── */
const AttendantInventoryView = ({ token, isGroomer, inventory = [], userName, onUpdateInventoryItem }) => {
  const [section, setSection] = useState('water')
  const [serviceFilter, setServiceFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [water, setWater] = useState(EMPTY_WATER)
  const [waterLogging, setWaterLogging] = useState(false)
  const [deliveryQty, setDeliveryQty] = useState('')
  const [waterNote, setWaterNote] = useState('pawtel')
  const [guestItems, setGuestItems] = useState([])
  const requestLog = useLocalStore(restockRequestStore)
  const [consumablesPage, setConsumablesPage] = useState(1)
  const [guestPage, setGuestPage] = useState(1)
  useEffect(() => { setConsumablesPage(1); setGuestPage(1) }, [serviceFilter, search, section])
  // Real moves now take a network round-trip — without this, nothing
  // stopped a fast double-click (or tapping the same button twice while
  // waiting) from firing two real moves instead of one.
  const [movingId, setMovingId] = useState(null)
  const [moveError, setMoveError] = useState(null) // { id, message }

  const mapWater = (data) => ({
    stock: data.current_gallons,
    capacity: data.capacity_gallons,
    unit: 'gallons',
    lowStockThreshold: data.low_stock_threshold,
    log: data.log.map((e) => ({ id: e.log_id, time: formatLogTime(e.logged_at), change: e.change, note: `${e.note || ''}${e.note ? ' — ' : ''}${e.logged_by}`.trim() })),
  })

  const refetchWater = () => {
    if (!token) return
    getWaterSupply({ token })
      .then((res) => { if (res?.success) setWater(mapWater(res.data)) })
      .catch(() => {})
  }
  useEffect(refetchWater, [token])

  const mapGuestItem = (g) => ({
    id: g.item_id,
    name: g.name,
    category: g.category || 'Guest Items',
    // Items with no assignment below show under both filters
    services: GUEST_ITEM_SERVICES[g.name] || BOTH,
    total: g.total,
    inUse: g.in_use,
    toClean: g.to_clean,
    damaged: g.damaged,
  })

  const refetchGuestItems = () => {
    listGuestItems({ token })
      .then((res) => { if (res?.success) setGuestItems(res.data.map(mapGuestItem)) })
      .catch(() => {})
  }
  useEffect(refetchGuestItems, [token])

  // Real consumables equivalent: the shared inventory catalog, filtered to
  // this role's categories (same split the Dashboard's supplies card
  // already uses). No real endpoint lets this role deduct catalog stock
  // (POST /inventory/restock is Business Owner/Manager + password-gated),
  // so this section is view-only — no stepper, just real levels.
  const consumables = inventory
    .filter((i) => (isGroomer ? GROOMER_SUPPLY_CATEGORIES : ATTENDANT_SUPPLY_CATEGORIES).includes(i.category))
    .map((i) => ({ id: i.id, name: i.name, category: i.category, services: servicesForItem(i), stock: i.stock, unit: i.unit, lowStockThreshold: i.lowStockThreshold, purchaseRequest: i.purchaseRequest || null }))
  const orderedCategories = orderInventoryCategories(consumables)

  // Requested = asked from this tab (saved) or an open purchase request on
  // the inventory item -- until the item is back in stock / replaced.
  const openRequest = (pr) => Boolean(pr) && !['Fulfilled', 'Received', 'Cancelled'].includes(pr.status)
  const isRequested = (id) => {
    if (id === 'water') return Boolean(requestLog.water) && stockStatus(water) !== 'In Stock'
    const consumable = consumables.find((c) => c.id === id)
    if (consumable) return stockStatus(consumable) !== 'In Stock' && (Boolean(requestLog[id]) || openRequest(consumable.purchaseRequest))
    const guest = guestItems.find((g) => g.id === id)
    return Boolean(guest && guest.damaged > 0 && requestLog[id])
  }

  const matches = (item) => {
    if (serviceFilter !== 'all' && !item.services.includes(serviceFilter)) return false
    const q = search.trim().toLowerCase()
    return !q || item.name.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
  }

  const logWater = (change, note) => {
    if (!token || waterLogging) return
    setWaterLogging(true)
    // Optimistic, reconciled with the real resolved log (actor name, real
    // clamped total) once the refetch below lands — same pattern used
    // everywhere else real data gets mutated in this app.
    setWater((w) => ({ ...w, stock: Math.max(0, Math.min(w.capacity, w.stock + change)) }))
    const settle = () => { refetchWater(); setWaterLogging(false) }
    logWaterChange({ token, change, note }).then(settle).catch(settle)
  }

  const moveGuestItem = (id, from, to) => {
    // No token is fine: the service keeps demo guest items locally
    if (movingId === id) return
    setMovingId(id)
    setMoveError(null)
    setGuestItems((list) => list.map((g) => {
      if (g.id !== id) return g
      const fromCount = from === 'available' ? available(g) : g[from]
      if (fromCount <= 0) return g
      const next = { ...g }
      if (from !== 'available') next[from] -= 1
      if (to !== 'available') next[to] += 1
      return next
    }))
    // Local state uses camelCase (inUse/toClean); the real API validates
    // against snake_case (in_use/to_clean) — sending the local spelling was
    // getting rejected by the backend's 400 check, which the optimistic
    // update then silently masked until the refetch reverted it.
    const apiState = { available: 'available', inUse: 'in_use', damaged: 'damaged' }
    moveGuestItemUnit({ token, item_id: id, from: apiState[from], to: apiState[to], quantity: 1 })
      .then(() => { refetchGuestItems(); setMovingId(null) })
      .catch((err) => {
        // Surface the real reason instead of silently reverting — a failed
        // move used to look identical to a succeeded one that got
        // immediately undone, with no way to tell why.
        refetchGuestItems()
        setMovingId(null)
        setMoveError({ id, message: err?.message || 'Could not complete that action. Please try again.' })
      })
  }

  // Only the water case has a real backend action to fire (PATCH
  // /supplies/water, a positive change). Consumables/guest-item "request"
  // buttons below stay local-only -- no equivalent restock-request endpoint
  // exists for those yet. GAP FIX: a prior pass dropped the real logWater()
  // call in favor of the notify()-only path below -- restored so the real
  // backend write still happens, with the notification as an addition, not
  // a replacement.
  const requestRestock = (id) => {
    if (isRequested(id)) return
    restockRequestStore.update((log) => ({ ...log, [id]: new Date().toISOString() }))
    const consumable = consumables.find((c) => c.id === id)
    const guest = guestItems.find((g) => g.id === id)
    const item = id === 'water' ? null : consumable || guest
    // Also files it as a purchase request on the inventory item, so Frontdesk,
    // Manager and Business Owner see it on their Inventory pages too.
    const inventoryId = consumable ? id : (guest && !token ? `guest:${id}` : null)
    if (inventoryId && onUpdateInventoryItem) {
      const quantity = consumable
        ? Math.max(1, consumable.lowStockThreshold * 2 - consumable.stock)
        : guest.damaged
      setPurchaseRequest({
        token,
        item_id: id,
        quantity_requested: quantity,
        requested_by: userName || (isGroomer ? 'Pet Groomer' : 'Pet Attendant'),
        date_requested: isoDay(0),
        notes: consumable ? 'Restock requested from the staff Inventory tab' : 'Replacement for damaged units',
        status: 'Pending',
      })
        .then((res) => {
          if (!res?.success || !res.data) return
          const r = res.data
          onUpdateInventoryItem(inventoryId, { purchaseRequest: { id: r.request_id, quantityRequested: r.quantity_requested, requestedBy: r.requested_by, dateRequested: r.date_requested, status: r.status || 'Pending', notes: r.notes || '' } })
        })
        // GAP FIX: the real backend already fires its own new-purchase-request
        // notification to Manager/Business Owner for this case (consumable, or
        // a demo guest item with no token) -- no local notify() needed here
        // any more.
        .catch(() => {})
    }
    if (id === 'water') {
      const change = water.capacity - water.stock
      if (change > 0) logWater(change, 'Refill requested')
      // No real backend notification exists yet for a water refill request
      // (logWaterChange above is a plain stock update, not a purchase
      // request) -- this stays the only notification for this case.
      ;['frontdesk', 'manager', 'bussowner'].forEach((audience) => notify({
        audience,
        title: 'Distilled water refill requested',
        body: `${userName || 'Pet Attendant'} asked for a distilled water delivery (${water.stock} of ${water.capacity} gallons left).`,
        link: 'Inventory',
      }))
    } else if (!inventoryId) {
      // A damaged guest item requested with a real token: no setPurchaseRequest
      // call fires above (guest items aren't in the inventory catalog, so
      // there's no real item_id to file it against), so this is still the
      // only notification for this specific case.
      ;['frontdesk', 'manager', 'bussowner'].forEach((audience) => notify({
        audience,
        title: 'Restock requested',
        body: `${userName || 'Pet Attendant'} asked for a restock of ${item?.name || 'an item'}${
          consumable ? ` (${formatStock(consumable.stock, consumable.unit)} left)`
          // Guest items track units in use/damaged, not a stock count
          : guest ? ` (${available(guest)} of ${guest.total} available, ${guest.damaged} damaged)`
          : ''}.`,
        link: 'Inventory',
      }))
    }
  }

  const lowConsumables = consumables.filter((c) => stockStatus(c) !== 'In Stock')
  const guestAvailable = guestItems.reduce((sum, g) => sum + available(g), 0)
  const guestDamaged = guestItems.reduce((sum, g) => sum + g.damaged, 0)
  const waterStatus = stockStatus(water)

  const sections = [
    { key: 'water',       label: 'Distilled Water', icon: Droplets },
    { key: 'consumables', label: 'Consumables',     icon: PackageOpen },
    { key: 'guest',       label: 'Guest Items',     icon: Hand },
  ]

  // Grouped by category, then split into pages (the pager sits under the list)
  const visibleConsumables = consumables.filter(matches)
    .sort((a, b) => orderedCategories.indexOf(a.category) - orderedCategories.indexOf(b.category))
  const consumablePages = Math.max(1, Math.ceil(visibleConsumables.length / PAGE_SIZE))
  const consumablePageNow = Math.min(consumablesPage, consumablePages)
  const pagedConsumables = visibleConsumables.slice((consumablePageNow - 1) * PAGE_SIZE, consumablePageNow * PAGE_SIZE)
  const visibleGuest = guestItems.filter(matches)
  const guestPages = Math.max(1, Math.ceil(visibleGuest.length / CARD_PAGE_SIZE))
  const guestPageNow = Math.min(guestPage, guestPages)
  const pagedGuest = visibleGuest.slice((guestPageNow - 1) * CARD_PAGE_SIZE, guestPageNow * CARD_PAGE_SIZE)
  const groupBy = (items) => items.reduce((acc, item) => {
    const list = acc[item.category] ||= []
    list.push(item)
    return acc
  }, {})

  return (
    <div className="ai-root">
      <style>{AI_INVENTORY_CSS}</style>

      {/* Summary */}
      <div className="ai-summary">
        <button type="button" className="ai-stat" onClick={() => setSection('water')}>
          <div className="ai-stat-icon" style={{ background: '#e5f1fc', color: '#1e7fd6' }}><Droplets size={22} /></div>
          <div><strong style={{ color: STATUS_COLOR[waterStatus] }}>{water.stock} gal</strong><span>Distilled water left</span></div>
        </button>
        <button type="button" className="ai-stat" onClick={() => setSection('consumables')}>
          <div className="ai-stat-icon" style={{ background: '#fff3e0', color: '#ef6c00' }}><TriangleAlert size={22} /></div>
          <div><strong>{lowConsumables.length}</strong><span>Consumables low / out</span></div>
        </button>
        <button type="button" className="ai-stat" onClick={() => setSection('guest')}>
          <div className="ai-stat-icon" style={{ background: '#e6f6e8', color: '#2e7d32' }}><Hand size={22} /></div>
          <div><strong>{guestAvailable}</strong><span>Guest items available</span></div>
        </button>
        <button type="button" className="ai-stat" onClick={() => setSection('guest')}>
          <div className="ai-stat-icon" style={{ background: '#fce8f0', color: '#cc3f78' }}><TriangleAlert size={22} /></div>
          <div><strong>{guestDamaged}</strong><span>Guest items damaged</span></div>
        </button>
      </div>

      {/* Toolbar */}
      <div className="ai-toolbar">
        <div className="ai-seg" role="tablist">
          {sections.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" role="tab" aria-selected={section === key} className={section === key ? 'active' : ''} onClick={() => { setSection(key); setServiceFilter('all') }}>
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
        {section !== 'water' && (
          <div className="ai-filters">
            <button type="button" className={`ai-chip ${serviceFilter === 'all' ? 'active' : ''}`} onClick={() => setServiceFilter('all')}>All</button>
            {Object.entries(SERVICES).map(([key, svc]) => (
              <button
                key={key}
                type="button"
                className={`ai-chip ${serviceFilter === key ? 'active' : ''}`}
                style={serviceFilter === key ? { background: svc.color, borderColor: svc.color } : undefined}
                onClick={() => setServiceFilter(key)}
              >
                <span className="ai-dot" style={{ background: serviceFilter === key ? '#fff' : svc.color }} />{svc.label}
              </button>
            ))}
            <label className="ai-search">
              <Search size={15} color="var(--text-muted)" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search items" />
            </label>
          </div>
        )}
      </div>

      {/* Distilled water */}
      {section === 'water' && (
        <>
          <div className="ai-panel">
            <div className="ai-panel-head">
              <div>
                <h3>Distilled Water</h3>
                <p className="ai-muted">Shared supply for the Pawtel Suites and the Pawtect Play Area. Log each gallon you open.</p>
              </div>
              <StatusBadge status={waterStatus} />
            </div>
            <div className="ai-water">
              <div className="ai-jug" aria-label={`${water.stock} of ${water.capacity} gallons`}>
                <div
                  className={`ai-jug-fill ${WATER_FILL_CLASS[waterStatus] || ''}`}
                  style={{ height: `${water.capacity > 0 ? Math.min(100, (water.stock / water.capacity) * 100) : 0}%` }}
                />
                <div className="ai-jug-label">
                  <strong>{water.stock}</strong>
                  <span>of {water.capacity} gallons</span>
                </div>
              </div>
              <div className="ai-water-info">
                {waterStatus !== 'In Stock' && (
                  <div className={`ai-alert ${waterStatus === 'Out of Stock' ? 'out' : ''}`}>
                    <TriangleAlert size={16} />
                    {waterStatus === 'Out of Stock'
                      ? 'No distilled water left — request a delivery now.'
                      : `Running low (reorder at ${water.lowStockThreshold} gallons).`}
                  </div>
                )}
                <div className="ai-water-row">
                  <CustomSelect
                    variant="compact"
                    className="ai-water-select"
                    ariaLabel="Used for"
                    value={waterNote}
                    options={[{ value: 'pawtel', label: 'Pawtel Suites' }, { value: 'pawtect', label: 'Pawtect Play Area' }]}
                    onChange={setWaterNote}
                    hidePlaceholderOption
                  />
                  <button
                    type="button"
                    className="ai-btn"
                    disabled={water.stock <= 0 || waterLogging}
                    onClick={() => logWater(-1, waterNote === 'pawtel' ? 'Pawtel Suites' : 'Pawtect Play Area')}
                  >
                    <Minus size={15} /> Use 1 gallon
                  </button>
                </div>
                <div className="ai-water-row">
                  <input
                    className="ai-input"
                    type="number"
                    min="1"
                    placeholder="Qty"
                    value={deliveryQty}
                    onChange={(e) => setDeliveryQty(e.target.value)}
                    aria-label="Gallons received"
                  />
                  <button
                    type="button"
                    className="ai-btn ghost"
                    disabled={!(Number(deliveryQty) > 0) || waterLogging}
                    onClick={() => {
                      logWater(Math.min(Number(deliveryQty), water.capacity - water.stock), 'Delivery received')
                      setDeliveryQty('')
                    }}
                  >
                    <Plus size={15} /> Receive delivery
                  </button>
                  <button
                    type="button"
                    className={`ai-btn ${isRequested('water') ? 'done' : 'warn'}`}
                    onClick={() => requestRestock('water')}
                  >
                    <Send size={14} /> {isRequested('water') ? 'Refill requested' : 'Request refill'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="ai-panel">
            <div className="ai-panel-head"><h3>Today&apos;s water log</h3></div>
            {water.log.length === 0 ? (
              <p className="ai-empty">No water logged yet today.</p>
            ) : (
              <ul className="ai-log">
                {water.log.map((entry) => (
                  <li key={entry.id}>
                    <time>{entry.time}</time>
                    <span>{entry.note}</span>
                    <b className={entry.change < 0 ? 'minus' : 'plus'}>
                      {entry.change > 0 ? '+' : ''}{entry.change} gal
                    </b>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}

      {/* Consumables */}
      {section === 'consumables' && (
        <div className="ai-panel">
          <div className="ai-panel-head">
            <div>
              <h3>Consumables</h3>
              <p className="ai-muted">{isGroomer ? 'Grooming supplies' : 'Pet Hotel and Pet Daycare supplies'} from the shared inventory. Running low? Request a restock and Frontdesk, the Manager and the Business Owner are notified.</p>
            </div>
          </div>
          {visibleConsumables.length === 0 ? (
            <p className="ai-empty">No consumables match your filter.</p>
          ) : (
            Object.entries(groupBy(pagedConsumables)).map(([category, items]) => (
              <div key={category} className="ai-group">
                <h4>{category}</h4>
                <div className="ai-row ai-row--head" aria-hidden="true">
                  <span>Item</span><span>Type</span><span>Stock</span><span>Actions</span>
                </div>
                {items.map((item) => {
                  const status = stockStatus(item)
                  const pct = Math.min(100, (item.stock / (item.lowStockThreshold * 2.5)) * 100)
                  return (
                    <div key={item.id} className="ai-row">
                      <p className="ai-name">{item.name}</p>
                      <ServiceTags services={item.services} />
                      <div className="ai-level">
                        <div className="ai-level-top">
                          <strong>{formatStock(item.stock, item.unit)}</strong>
                          <StatusBadge status={status} />
                        </div>
                        <div className="ai-bar"><span style={{ width: `${pct}%`, background: STATUS_COLOR[status] }} /></div>
                      </div>
                      {status === 'In Stock' ? (
                        <span className="ai-req" />
                      ) : (
                        <button type="button" className={`ai-btn ai-req ${isRequested(item.id) ? 'done' : 'warn'}`} onClick={() => requestRestock(item.id)}>
                          <Send size={13} /> {isRequested(item.id) ? 'Requested' : 'Request restock'}
                        </button>
                      )}
                    </div>
                  )
                })}
              </div>
            ))
          )}
          <Pager page={consumablePageNow} pages={consumablePages} onChange={setConsumablesPage} />
        </div>
      )}

      {/* Guest items (non-consumables) */}
      {section === 'guest' && (
        <div className="ai-panel">
          <div className="ai-panel-head">
            <div>
              <h3>Guest Items</h3>
              <p className="ai-muted">Reusable items lent to pets during their stay.</p>
            </div>
          </div>
          <div className="ai-note">
            <strong>How guest items work</strong> — towels, blankets, beds and bowls the hotel lends to pets during their stay (not for sale).
            <ol className="ai-steps">
              <li><strong>Lend out</strong> when a pet starts using one → it moves to <em>In use</em>.</li>
              <li><strong>Return</strong> once the pet is done and the item is washed → it&apos;s back in <em>Available</em>.</li>
              <li><strong>Report damage</strong> for anything torn or broken → it&apos;s set aside, and you can request a replacement.</li>
            </ol>
            The Available count is the stock shown for these items on the Inventory page.
          </div>
          {visibleGuest.length === 0 ? (
            <p className="ai-empty">No guest items match your filter.</p>
          ) : (
            <div className="ai-cards">
              {pagedGuest.map((item) => {
                const free = available(item)
                const parts = [
                  { key: 'free', value: free, color: '#2e7d32', label: 'Available' },
                  { key: 'inUse', value: item.inUse, color: '#3a63c9', label: 'In use' },
                  { key: 'damaged', value: item.damaged, color: '#c62828', label: 'Damaged' },
                ]
                return (
                  <div key={item.id} className="ai-card">
                    <div className="ai-card-head">
                      <div>
                        <p className="ai-name">{item.name}</p>
                        <ServiceTags services={item.services} />
                      </div>
                      <small>{item.category} · {item.total} total</small>
                    </div>
                    <div className="ai-split" aria-hidden="true">
                      {parts.map((p) => p.value > 0 && (
                        <span key={p.key} style={{ width: `${(p.value / item.total) * 100}%`, background: p.color }} />
                      ))}
                    </div>
                    <div className="ai-counts">
                      {parts.map((p) => (
                        <div key={p.key} className="ai-count">
                          <strong style={{ color: p.color }}>{p.value}</strong>
                          <span>{p.label}</span>
                        </div>
                      ))}
                    </div>
                    {moveError?.id === item.id && (
                      <p style={{ color: '#c62828', fontSize: '0.78rem', margin: 0 }}>{moveError.message}</p>
                    )}
                    <div className="ai-actions">
                      <button type="button" className="ai-btn" disabled={free <= 0 || movingId === item.id} onClick={() => moveGuestItem(item.id, 'available', 'inUse')}>
                        <Hand size={13} /> Lend out
                      </button>
                      <button type="button" className="ai-btn ghost" disabled={item.inUse <= 0 || movingId === item.id} onClick={() => moveGuestItem(item.id, 'inUse', 'available')}>
                        <Undo2 size={13} /> Return
                      </button>
                      <button type="button" className="ai-btn warn" disabled={(free <= 0 && item.inUse <= 0) || movingId === item.id} onClick={() => moveGuestItem(item.id, free > 0 ? 'available' : 'inUse', 'damaged')}>
                        <TriangleAlert size={13} /> Report damage
                      </button>
                    </div>
                    {item.damaged > 0 && (
                      <button
                        type="button"
                        className={`ai-btn ${isRequested(item.id) ? 'done' : 'ghost'}`}
                        style={{ justifyContent: 'center' }}
                        onClick={() => requestRestock(item.id)}
                      >
                        {isRequested(item.id) ? <><Send size={13} /> Replacement requested</> : <><RotateCcw size={13} /> Request {item.damaged} replacement{item.damaged > 1 ? 's' : ''}</>}
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
          <Pager page={guestPageNow} pages={guestPages} onChange={setGuestPage} />
        </div>
      )}
    </div>
  )
}

export default AttendantInventoryView
