// Shared audit trail utility.
// Frontdesk, Pet Attendant, and Pet Groomer views call logAuditEvent() whenever
// they perform a transaction/activity. The Manager view reads it back via
// getAuditTrail() to render the audit trail page.

const STORAGE_KEY = 'pawsitive_audit_trail'
const MAX_ENTRIES = 500
const UPDATE_EVENT = 'pawsitive-audit-updated'

export const AUDIT_ROLES = {
  frontdesk: 'Front Desk',
  pet_attendant: 'Pet Attendant',
  pet_groomer: 'Pet Groomer',
}

const demoSeed = [
  { role: 'frontdesk', actor: 'Jen', module: 'Appointments', action: 'Checked in booking', details: 'Bella (Maria Santos) — Pet Grooming, 09:00 AM', minutesAgo: 340 },
  { role: 'pet_groomer', actor: 'Anna', module: 'Scanner', action: 'Scanned pet QR code', details: 'Viewed pet profile — Bella', minutesAgo: 335 },
  { role: 'pet_attendant', actor: 'Carlo', module: 'Scanner', action: 'Scanned kennel QR code', details: 'Kennel K-12 — Max', minutesAgo: 300 },
  { role: 'pet_attendant', actor: 'Carlo', module: 'Activity Log', action: 'Logged pet activity: Feeding', details: 'Max — given morning meal, notes: ate well', minutesAgo: 295 },
  { role: 'frontdesk', actor: 'Jen', module: 'Appointments', action: 'Confirmed booking', details: 'Luna (Sarah Lee) — Vet Consultation, 11:00 AM', minutesAgo: 260 },
  { role: 'pet_groomer', actor: 'Anna', module: 'Scanner', action: 'Scanned product barcode', details: 'Deducted 1 pcs of Oatmeal Shampoo (remaining: 14)', minutesAgo: 210 },
  { role: 'pet_groomer', actor: 'Anna', module: 'Records', action: 'Updated service status to Completed', details: 'PG-350 — Choco', minutesAgo: 150 },
  { role: 'frontdesk', actor: 'Jen', module: 'Appointments', action: 'Checked out booking', details: 'Bella (Maria Santos) — Pet Grooming, 09:00 AM', minutesAgo: 90 },
  { role: 'pet_attendant', actor: 'Carlo', module: 'Activity Log', action: 'Logged pet activity: Walk', details: 'Bruno — 20 minute walk, notes: high energy', minutesAgo: 45 },
  { role: 'frontdesk', actor: 'Jen', module: 'Appointments', action: 'Checked in booking', details: 'Coco (Ana Reyes) — Pet Grooming, 11:30 AM', minutesAgo: 20 },
]

const buildSeed = () => {
  const now = Date.now()
  return demoSeed.map((entry, idx) => ({
    id: `seed-${idx}`,
    role: entry.role,
    actor: entry.actor,
    module: entry.module,
    action: entry.action,
    details: entry.details,
    timestamp: new Date(now - entry.minutesAgo * 60 * 1000).toISOString(),
  }))
}

const read = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : null
  } catch {
    return null
  }
}

const write = (entries) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, MAX_ENTRIES)))
  } catch {
    // ignore quota errors
  }
  window.dispatchEvent(new Event(UPDATE_EVENT))
}

// Only relevant to Front Desk, Pet Attendant, and Pet Groomer views.
export const logAuditEvent = ({ role, actor, module, action, details = '' }) => {
  if (!Object.keys(AUDIT_ROLES).includes(role)) return
  const entries = read() || []
  const entry = {
    id: `audit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role,
    actor: actor || 'Unknown Staff',
    module,
    action,
    details,
    timestamp: new Date().toISOString(),
  }
  write([entry, ...entries])
}

export const getAuditTrail = () => {
  const entries = read()
  if (entries === null) {
    const seeded = buildSeed()
    write(seeded)
    return seeded
  }
  return [...entries].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
}

export const clearAuditTrail = () => {
  write([])
}

export const subscribeAuditTrail = (callback) => {
  const handler = () => callback()
  window.addEventListener(UPDATE_EVENT, handler)
  window.addEventListener('storage', handler)
  return () => {
    window.removeEventListener(UPDATE_EVENT, handler)
    window.removeEventListener('storage', handler)
  }
}
