// In-app notifications (no backend push yet). Each notification targets an
// audience: a staff role ('frontdesk', 'pet_attendant', 'pet_groomer') or one
// pet owner ('user:<name or email, lowercased>'). Read state is per audience.
import { createLocalStore } from './localStore.js'

const minutesAgo = (m) => new Date(Date.now() - m * 60 * 1000).toISOString()

const DEMO_NOTIFICATIONS = () => [
  { id: 'n-1', audience: 'frontdesk', title: 'New booking request', body: 'Pedro Lim booked Pet Hotel for Bruno — waiting for confirmation.', createdAt: minutesAgo(12), read: false, link: 'Client Bookings' },
  { id: 'n-2', audience: 'frontdesk', title: 'New client inquiry', body: 'Taylor Cruz asked PawBot a question it could not answer.', createdAt: minutesAgo(95), read: false, link: 'Client Inquiries' },
  { id: 'n-3', audience: 'pet_attendant', title: 'New assignment', body: 'You were assigned to Luna (Pet Hotel) today at 11:00 AM.', createdAt: minutesAgo(40), read: false, link: 'Schedule' },
  { id: 'n-4', audience: 'pet_groomer', title: 'New assignment', body: 'You were assigned to Bella (Pet Grooming) today at 9:00 AM.', createdAt: minutesAgo(70), read: false, link: 'Schedule' },
  { id: 'n-5', audience: 'pet_groomer', title: 'Style reference uploaded', body: 'Irene Kim attached a style photo for Bella’s grooming.', createdAt: minutesAgo(65), read: true, link: 'Dashboard' },
]

export const notificationStore = createLocalStore('pawsitive_notifications', DEMO_NOTIFICATIONS)

export const userAudience = (nameOrEmail) => `user:${String(nameOrEmail || '').trim().toLowerCase()}`

// Staff roles that share a combined account resolve to their specialization
export const staffAudience = (role, isGroomer) => {
  if (role === 'frontdesk') return 'frontdesk'
  if (['pet_attendant', 'pet_groomer', 'grommer_attendant'].includes(role)) return isGroomer ? 'pet_groomer' : 'pet_attendant'
  return role
}

// Grooming bookings go to groomers, everything else to attendants
export const audienceForService = (serviceType) => (String(serviceType || '').toLowerCase().includes('groom') ? 'pet_groomer' : 'pet_attendant')

// GAP FIX: clicking a notification used to only ever switch tabs
// (setActiveTab(link)) -- a no-op, with no visible effect at all, whenever
// the user was already on that tab, even though the notification still got
// marked read. targetId is the specific record this notification is about
// (an item id, inquiry id, booking id, etc. -- whatever id the destination
// page already keys its own rows by). It's optional and purely additive:
// every existing call site that doesn't pass one behaves exactly as before.
// See hooks/useFocusHighlight.js for how a page consumes it.
export const notify = ({ audience, title, body, link, targetId }) => {
  if (!audience) return
  notificationStore.update((all) => [
    { id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, audience, title, body, link: link || null, targetId: targetId != null ? String(targetId) : null, createdAt: new Date().toISOString(), read: false },
    ...all,
  ].slice(0, 300))
}

export const markNotificationsRead = (audiences, ids) => {
  notificationStore.update((all) => all.map((n) => (audiences.includes(n.audience) && (!ids || ids.includes(n.id)) ? { ...n, read: true } : n)))
}
