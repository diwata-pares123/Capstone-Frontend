// Pet Groomer data: style reference photos clients attach when booking
// grooming, groomer recommendations per pet, and the groomer's own
// not-for-sale supplies. Saved in localStorage until the backend has
// endpoints for these.
const REFERENCES_KEY = 'pawsitive_grooming_references'
const RECOMMENDATIONS_KEY = 'pawsitive_grooming_recommendations'
const SUPPLIES_KEY = 'pawsitive_groomer_supplies'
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
    { id: 'demo-grec-1', text: 'Coat is thick and sheds a lot — book a de-shedding treatment every 4–6 weeks.', nextVisit: '4–6 weeks', groomer: 'Pet Groomer', createdAt: daysAgo(30) },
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

/* ─── Groomer supplies (not for sale) ─── */
const DEMO_SUPPLIES = [
  { id: 'gs-1', kind: 'consumable', name: 'Hypoallergenic Shampoo', unit: 'bottles', stock: 6, lowStockThreshold: 3 },
  { id: 'gs-2', kind: 'consumable', name: 'Oatmeal Conditioner', unit: 'bottles', stock: 2, lowStockThreshold: 3 },
  { id: 'gs-3', kind: 'consumable', name: 'Ear Cleaning Solution', unit: 'bottles', stock: 4, lowStockThreshold: 2 },
  { id: 'gs-4', kind: 'consumable', name: 'Cotton Balls', unit: 'packs', stock: 8, lowStockThreshold: 3 },
  { id: 'gs-5', kind: 'consumable', name: 'Grooming Wipes', unit: 'packs', stock: 0, lowStockThreshold: 2 },
  { id: 'gs-6', kind: 'consumable', name: 'Styptic Powder', unit: 'jars', stock: 1, lowStockThreshold: 1 },
  { id: 'gs-7', kind: 'consumable', name: 'Pet Cologne', unit: 'bottles', stock: 5, lowStockThreshold: 2 },
  { id: 'gs-8', kind: 'equipment', name: 'Electric Clippers', unit: 'units', stock: 3, condition: 'Good' },
  { id: 'gs-9', kind: 'equipment', name: 'Clipper Blades (#10)', unit: 'pcs', stock: 6, condition: 'Needs Maintenance' },
  { id: 'gs-10', kind: 'equipment', name: 'Grooming Scissors', unit: 'pairs', stock: 4, condition: 'Good' },
  { id: 'gs-11', kind: 'equipment', name: 'Slicker Brushes', unit: 'pcs', stock: 5, condition: 'Good' },
  { id: 'gs-12', kind: 'equipment', name: 'Nail Clippers', unit: 'pcs', stock: 3, condition: 'Good' },
  { id: 'gs-13', kind: 'equipment', name: 'High-Velocity Dryer', unit: 'units', stock: 2, condition: 'Damaged' },
  { id: 'gs-14', kind: 'equipment', name: 'Grooming Table', unit: 'units', stock: 2, condition: 'Good' },
]

export const getGroomerSupplies = () => {
  const list = readJson(SUPPLIES_KEY, DEMO_SUPPLIES)
  return Array.isArray(list) ? list : DEMO_SUPPLIES
}

export const updateGroomerSupply = (id, changes) => {
  write(SUPPLIES_KEY, getGroomerSupplies().map((item) => (item.id === id ? { ...item, ...changes, updatedAt: new Date().toISOString() } : item)))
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
