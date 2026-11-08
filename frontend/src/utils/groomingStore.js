// Pet Groomer data: style reference photos clients attach when booking
// grooming, groomer recommendations per pet, and the groomer's own
// not-for-sale supplies. Saved in localStorage until the backend has
// endpoints for these.
import { isGroomingEquipment } from '../data/inventoryData.js'

const REFERENCES_KEY = 'pawsitive_grooming_references'
const RECOMMENDATIONS_KEY = 'pawsitive_grooming_recommendations'
const SUPPLIES_KEY = 'pawsitive_groomer_supply_details'
export const GROOMING_UPDATED_EVENT = 'pawsitive:grooming-updated'

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    const parsed = JSON.parse(raw)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full (large photos) or unavailable — nothing else to update
    return false
  }
  window.dispatchEvent(new Event(GROOMING_UPDATED_EVENT))
  return true
}

export const petKeyFor = (petId, petName) => (petId ? String(petId) : String(petName || '').trim().toLowerCase())

/* ─── Style reference photos ───
   Keyed by the real booking id when there is one, and also by pet + date so
   demo/offline bookings (no booking id) still find their photo. */
const refDateKey = (petName, date) => `${String(petName || '').trim().toLowerCase()}|${String(date || '').slice(0, 10)}`

export const saveGroomingReference = ({ bookingId, petName, date, image, notes }) => {
  const refs = readJson(REFERENCES_KEY, {})
  const entry = { image, notes: (notes || '').trim(), petName, date, savedAt: new Date().toISOString() }
  if (bookingId) refs[`booking:${bookingId}`] = entry
  refs[`pet:${refDateKey(petName, date)}`] = entry
  return write(REFERENCES_KEY, refs)
}

export const findGroomingReference = ({ bookingId, petName, date }) => {
  const refs = readJson(REFERENCES_KEY, {})
  return (bookingId && refs[`booking:${bookingId}`]) || refs[`pet:${refDateKey(petName, date)}`] || null
}

// Shrinks an uploaded photo so it fits in localStorage (max 900px, JPEG)
export const imageFileToDataUrl = (file, maxSize = 900) => new Promise((resolve, reject) => {
  const reader = new FileReader()
  reader.onerror = () => reject(new Error('Could not read the image.'))
  reader.onload = () => {
    const img = new Image()
    img.onerror = () => reject(new Error('Unsupported image file.'))
    img.onload = () => {
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', 0.8))
    }
    img.src = reader.result
  }
  reader.readAsDataURL(file)
})

/* ─── Groomer recommendations ─── */
const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString()

const DEMO_RECOMMENDATIONS = {
  bella: [
    { id: 'demo-grec-1', text: 'Coat is thick and sheds a lot — book a de-shedding treatment every 4–6 weeks.', nextVisit: '4–6 weeks', groomer: 'Anna', createdAt: daysAgo(30) },
  ],
}

export const getGroomingRecommendations = (petKey) => {
  const all = readJson(RECOMMENDATIONS_KEY, DEMO_RECOMMENDATIONS)
  return Array.isArray(all[petKey]) ? all[petKey] : []
}

export const addGroomingRecommendation = (petKey, { text, nextVisit, groomer }) => {
  const all = readJson(RECOMMENDATIONS_KEY, DEMO_RECOMMENDATIONS)
  const entry = {
    id: `grec-${Date.now()}`,
    text: text.trim(),
    nextVisit: (nextVisit || '').trim(),
    groomer: groomer || 'Pet Groomer',
    createdAt: new Date().toISOString(),
  }
  all[petKey] = [entry, ...(Array.isArray(all[petKey]) ? all[petKey] : [])]
  write(RECOMMENDATIONS_KEY, all)
  return entry
}

/* ─── Groomer supplies (not for sale) ───
   The items and their stock are the Grooming category of the shared inventory,
   so Manager and Front Desk see the same counts. Only what the inventory
   doesn't track is saved here: equipment condition and restock requests. */
export const getGroomerSupplyDetails = () => readJson(SUPPLIES_KEY, {})

export const buildGroomerSupplies = (inventory, details) =>
  inventory
    .filter((item) => item.category === 'Grooming' && item.is_active !== false)
    .map((item) => ({
      ...item,
      kind: isGroomingEquipment(item) ? 'equipment' : 'consumable',
      condition: 'Good',
      ...details[item.id],
    }))

export const updateGroomerSupply = (id, changes) => {
  const details = getGroomerSupplyDetails()
  write(SUPPLIES_KEY, { ...details, [id]: { ...details[id], ...changes, updatedAt: new Date().toISOString() } })
}

export const groomerSupplyStatus = (item) => {
  if (item.stock <= 0) return 'Out of Stock'
  if (item.stock <= item.lowStockThreshold) return 'Low Stock'
  return 'In Stock'
}

// Re-runs `callback` whenever grooming data changes, in this tab or another one
export const subscribeToGrooming = (callback) => {
  const keys = [REFERENCES_KEY, RECOMMENDATIONS_KEY, SUPPLIES_KEY]
  const onStorage = (e) => { if (keys.includes(e.key)) callback() }
  window.addEventListener(GROOMING_UPDATED_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(GROOMING_UPDATED_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}
