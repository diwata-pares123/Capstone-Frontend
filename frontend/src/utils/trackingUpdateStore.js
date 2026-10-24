// Photo/video updates Pet Attendants and Groomers send from the Live Updates
// tab, shown on the owner's live Pet Tracking page. The backend activity log
// has no media field yet, so they're saved in localStorage (photos shrunk
// first, videos size-limited) until it does.
import { createLocalStore } from './localStore.js'
import { notify, userAudience } from './notificationStore.js'

export const trackingUpdateStore = createLocalStore('pawsitive_tracking_updates', [])

// localStorage holds ~5 MB total, so keep videos short
export const MAX_VIDEO_BYTES = 2 * 1024 * 1024
const MAX_UPDATES = 40

export const UPDATE_TYPES = ['Arrival', 'Meal Time', 'Playtime', 'Walk', 'Grooming — Before', 'Grooming — After', 'Rest / Nap', 'Health Check', 'Ready for Pick-up', 'Other']

const nameKey = (name) => String(name || '').trim().toLowerCase()

// Updates for one pet: matched by real pet id when both sides have it,
// otherwise by pet name (demo bookings don't carry a pet id)
export const updatesForPet = (updates, pet) => updates
  .filter((u) => (u.petId && pet?.id && String(u.petId) === String(pet.id)) || (nameKey(u.petName) && nameKey(u.petName) === nameKey(pet?.name)))
  .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))

export const updatesForBooking = (updates, bookingId) => updates
  .filter((u) => String(u.bookingId) === String(bookingId))
  .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))

// Returns false if the browser couldn't store it even after dropping the
// oldest updates (e.g. a long video)
export const addTrackingUpdate = ({ booking, title, caption, mediaUrl, mediaType, mime, sentBy }) => {
  const entry = {
    id: `tu-${Date.now()}`,
    bookingId: booking.id,
    petId: booking.petId || null,
    petName: booking.pet,
    ownerName: booking.customer,
    service: booking.service,
    title,
    caption: (caption || '').trim(),
    mediaUrl,
    mediaType,
    mime: mime || '',
    sentBy: sentBy || 'Pawsitive staff',
    createdAt: new Date().toISOString(),
  }
  const current = trackingUpdateStore.get()
  let saved = trackingUpdateStore.set([entry, ...current].slice(0, MAX_UPDATES))
  // Storage full: drop the oldest updates and try again
  for (let keep = Math.min(current.length, MAX_UPDATES) - 5; !saved && keep >= 0; keep -= 5) {
    saved = trackingUpdateStore.set([entry, ...current.slice(0, keep)])
  }
  if (!saved) {
    trackingUpdateStore.set(current)
    return false
  }
  notify({
    audience: userAudience(booking.customer),
    title: `New ${mediaType === 'video' ? 'video' : 'photo'} of ${booking.pet}`,
    body: `${title}${entry.caption ? ` — ${entry.caption}` : ''}. Open your pet's Live Tracking to see it.`,
    link: 'mypet',
  })
  return true
}

export const removeTrackingUpdate = (id) => {
  trackingUpdateStore.update((all) => all.filter((u) => u.id !== id))
}
