// Pet belongings handed over at check-in (which basket they're stored in,
// what's inside, and a note from the front desk). Front desk writes it;
// the groomer / pet attendant views read it. Kept in localStorage until the
// backend has an endpoint for it.

const STORAGE_KEY = 'petBelongings'
const CHANGE_EVENT = 'pet-belongings-change'

export const BASKETS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']

export const COMMON_BELONGINGS = [
  'Food', 'Treats', 'Leash', 'Harness', 'Collar', 'Bowl', 'Toy', 'Blanket', 'Bed', 'Medication', 'Clothes', 'Diapers',
]

// Demo notes for bookings already checked in (ids from data/dashboardData.js).
const DEMO_BELONGINGS = {
  2: { basket: 'B', items: ['Food', 'Leash', 'Toy'], note: 'Food is pre-portioned in 2 ziplocks — lunch and snack.', by: 'Front Desk', at: '2026-08-21T10:32:00' },
  4: { basket: 'C', items: ['Collar', 'Treats'], note: 'Owner asked to keep the blue collar on after grooming.', by: 'Front Desk', at: '2026-08-21T11:31:00' },
  9: { basket: 'A', items: ['Food', 'Bowl', 'Blanket', 'Toy'], note: 'Blanket helps him settle in the suite. Wet food in the fridge, labeled "Scout".', by: 'Front Desk', at: '2026-08-21T07:32:00' },
}

const readSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

export const getBelongings = (bookingId) => {
  const saved = readSaved()
  return saved[bookingId] ?? DEMO_BELONGINGS[bookingId] ?? null
}

export const saveBelongings = (bookingId, belongings) => {
  const saved = readSaved()
  saved[bookingId] = { ...belongings, at: new Date().toISOString() }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  } catch {
    // Storage unavailable — the note just won't persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

// Calls `callback` whenever belongings change in this tab or another one.
export const subscribeBelongings = (callback) => {
  const onStorage = (e) => { if (e.key === STORAGE_KEY) callback() }
  window.addEventListener(CHANGE_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}
