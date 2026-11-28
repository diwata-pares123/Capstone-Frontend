// Client inquiries PawBot couldn't answer on its own (its "A staff member will
// assist you soon" fallback). Saved in localStorage until a real inquiries
// endpoint exists, so Frontdesk's Client Inquiries page can track which ones
// are still unanswered and PawBot can show the staff reply back to the client.
import { notify } from './notificationStore.js'

const STORAGE_KEY = 'pawsitive_client_inquiries'
export const INQUIRIES_UPDATED_EVENT = 'pawsitive:inquiries-updated'

const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()

// Seeded once (only when nothing has been stored yet) so the page isn't empty
// before any real client has used PawBot.
const DEMO_INQUIRIES = [
  { id: 'demo-inq-1', clientKey: 'taylor cruz', name: 'Taylor Cruz', text: 'Can I bring my own dog food for a 3-night Pawtel stay?', createdAt: hoursAgo(2), status: 'unanswered', source: 'PawBot' },
  { id: 'demo-inq-2', clientKey: 'jordan reyes', name: 'Jordan Reyes', text: 'Is there a discount if I book daycare for 2 dogs at the same time?', createdAt: hoursAgo(5), status: 'unanswered', source: 'PawBot' },
  { id: 'demo-inq-3', clientKey: 'sam dela cruz', name: 'Sam Dela Cruz', text: 'Do you groom senior cats with arthritis?', createdAt: hoursAgo(26), status: 'answered', reply: 'Yes! Our groomers handle senior cats gently and can do shorter sessions with breaks. Just mention it in your booking notes.', answeredBy: 'Frontdesk', answeredAt: hoursAgo(24), clientNotified: true, source: 'PawBot' },
  { id: 'demo-inq-4', clientKey: 'casey tan', name: 'Casey Tan', text: 'What vaccines are required before training classes?', createdAt: hoursAgo(50), status: 'answered', reply: 'We require updated anti-rabies and 5-in-1 (DHPPiL) vaccines. Please bring the vaccine card on the first session.', answeredBy: 'Frontdesk', answeredAt: hoursAgo(47), clientNotified: true, source: 'PawBot' },
]

const write = (entries) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // Storage unavailable — nothing else to update
  }
  window.dispatchEvent(new Event(INQUIRIES_UPDATED_EVENT))
}

// Newest first
export const getInquiries = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw === null) return DEMO_INQUIRIES
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return DEMO_INQUIRIES
  }
}

// Same client across sessions without an account id on the widget
export const inquiryClientKey = (name, email) => (email || name || 'pawrent').trim().toLowerCase()

export const addInquiry = ({ name, email, text }) => {
  const entry = {
    id: `inq-${Date.now()}`,
    clientKey: inquiryClientKey(name, email),
    name: (name || '').trim() || 'Pawrent',
    email: email || null,
    text: (text || '').trim(),
    createdAt: new Date().toISOString(),
    status: 'unanswered',
    source: 'PawBot',
  }
  write([entry, ...getInquiries()])
  notify({ audience: 'frontdesk', title: 'New client inquiry', body: `${entry.name} asked: "${entry.text.slice(0, 80)}"`, link: 'Client Inquiries', targetId: entry.id })
  return entry
}

export const answerInquiry = (id, { reply, answeredBy }) => {
  const inquiry = getInquiries().find((inq) => inq.id === id)
  if (inquiry) {
    notify({ audience: `user:${inquiry.clientKey}`, title: 'Frontdesk replied to your question', body: reply.trim(), link: 'pawbot' })
  }
  write(getInquiries().map((inq) => (inq.id === id ? {
    ...inq,
    status: 'answered',
    reply: reply.trim(),
    answeredBy: answeredBy || 'Frontdesk',
    answeredAt: new Date().toISOString(),
    clientNotified: false,
  } : inq)))
}

export const markInquiriesNotified = (ids) => {
  if (!ids.length) return
  write(getInquiries().map((inq) => (ids.includes(inq.id) ? { ...inq, clientNotified: true } : inq)))
}

// Re-runs `callback` whenever inquiries change, in this tab or another one
export const subscribeToInquiries = (callback) => {
  const onStorage = (e) => { if (e.key === STORAGE_KEY) callback() }
  window.addEventListener(INQUIRIES_UPDATED_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(INQUIRIES_UPDATED_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}
