// Feedback left by pet owners that hasn't reached the backend (offline, or a
// local demo booking with no service request). Saved in localStorage so the
// landing page testimonials, its average rating and the Manager's Feedback
// page all update as soon as someone submits a review.
const STORAGE_KEY = 'pawsitive_local_feedback'
export const FEEDBACK_UPDATED_EVENT = 'pawsitive:feedback-updated'

export const getLocalFeedbacks = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export const hasLocalFeedbackFor = (bookingId) =>
  bookingId != null && getLocalFeedbacks().some((fb) => String(fb.bookingId) === String(bookingId))

// Newest first, so the latest review shows up first on the landing page
export const addLocalFeedback = ({ bookingId, name, stars, text }) => {
  const entry = {
    id: `local-${Date.now()}`,
    bookingId: bookingId ?? null,
    name: (name || '').trim() || 'Pawrent',
    stars,
    text: (text || '').trim(),
    createdAt: new Date().toISOString(),
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([entry, ...getLocalFeedbacks()]))
  } catch {
    // Storage unavailable — nothing else to update
  }
  window.dispatchEvent(new Event(FEEDBACK_UPDATED_EVENT))
  return entry
}

// For reviews that went to the backend instead of local storage — tells the
// landing page and feedback pages to refetch right away
export const notifyFeedbackChanged = () => window.dispatchEvent(new Event(FEEDBACK_UPDATED_EVENT))

// Re-runs `callback` whenever feedback changes, in this tab or another one
export const subscribeToFeedback = (callback) => {
  const onStorage = (e) => { if (e.key === STORAGE_KEY) callback() }
  window.addEventListener(FEEDBACK_UPDATED_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(FEEDBACK_UPDATED_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}

// Client recommendations/suggestions (e.g. "add weekend training slots"),
// logged by Front Desk from walk-ins, calls or messages. Same localStorage
// approach as reviews until a real endpoint exists.
const RECOMMENDATIONS_KEY = 'pawsitive_client_recommendations'
export const RECOMMENDATIONS_UPDATED_EVENT = 'pawsitive:recommendations-updated'

const daysAgo = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString()

const DEMO_RECOMMENDATIONS = [
  { id: 'demo-rec-1', name: 'Vic Aquino', category: 'Services', text: 'Please add weekend slots for dog training classes.', createdAt: daysAgo(1), status: 'new', loggedBy: 'Front Desk' },
  { id: 'demo-rec-2', name: 'Sally Tsui', category: 'Facility', text: 'A small waiting area for cats, away from the dogs, would help nervous pets.', createdAt: daysAgo(3), status: 'forwarded', loggedBy: 'Front Desk' },
  { id: 'demo-rec-3', name: 'Patrick Guzman', category: 'Shop', text: 'Stock grain-free cat food in bigger bags.', createdAt: daysAgo(6), status: 'new', loggedBy: 'Front Desk' },
]

const writeRecommendations = (entries) => {
  try {
    localStorage.setItem(RECOMMENDATIONS_KEY, JSON.stringify(entries))
  } catch {
    // Storage unavailable — nothing else to update
  }
  window.dispatchEvent(new Event(RECOMMENDATIONS_UPDATED_EVENT))
}

export const getRecommendations = () => {
  try {
    const raw = localStorage.getItem(RECOMMENDATIONS_KEY)
    if (raw === null) return DEMO_RECOMMENDATIONS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return DEMO_RECOMMENDATIONS
  }
}

export const addRecommendation = ({ name, category, text, loggedBy }) => {
  const entry = {
    id: `rec-${Date.now()}`,
    name: (name || '').trim() || 'Walk-in client',
    category,
    text: (text || '').trim(),
    createdAt: new Date().toISOString(),
    status: 'new',
    loggedBy: loggedBy || 'Front Desk',
  }
  writeRecommendations([entry, ...getRecommendations()])
  return entry
}

export const setRecommendationStatus = (id, status) => {
  writeRecommendations(getRecommendations().map((rec) => (rec.id === id ? { ...rec, status } : rec)))
}

export const subscribeToRecommendations = (callback) => {
  const onStorage = (e) => { if (e.key === RECOMMENDATIONS_KEY) callback() }
  window.addEventListener(RECOMMENDATIONS_UPDATED_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(RECOMMENDATIONS_UPDATED_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}
