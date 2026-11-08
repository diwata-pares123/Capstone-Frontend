// Shared audit trail utility.
// Frontdesk, Pet Attendant, and Pet Groomer views call logAuditEvent() whenever
// they perform a transaction/activity. The Manager view reads it back via
// getAuditTrail() to render the audit trail page.

const STORAGE_KEY = 'pawsitive_audit_trail'
const MAX_ENTRIES = 500
const UPDATE_EVENT = 'pawsitive-audit-updated'

export const AUDIT_ROLES = {
  frontdesk: 'Frontdesk',
  pet_attendant: 'Pet Attendant',
  pet_groomer: 'Pet Groomer',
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
    actor: actor || AUDIT_ROLES[role],
    module,
    action,
    details,
    timestamp: new Date().toISOString(),
  }
  write([entry, ...entries])
}

export const getAuditTrail = () => {
  const entries = read()
  if (entries === null) return []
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
