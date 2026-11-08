import { createLocalStore } from './localStore.js'

export const demoAccounts = [
  { email: 'user@gmail.com', password: 'user123!', role: 'user', name: 'Irene Kim', phone: '09171234567' },
  { email: 'petatt@gmail.com', password: 'petatt123!', role: 'pet_attendant', name: 'Pet Attendant' },
  { email: 'petgroom@gmail.com', password: 'petgroom123!', role: 'pet_groomer', name: 'Pet Groomer' },
  { email: 'frontdesk@gmail.com', password: 'frontdesk123!', role: 'frontdesk', name: 'Frontdesk' },
  { email: 'manager@gmail.com', password: 'manager123!', role: 'manager', name: 'Manager' },
  { email: 'pawsitivepethotel@gmail.com', password: 'SecurePassword123!', role: 'bussowner', name: 'Business Owner' },
]

// Passwords changed from Settings while the backend is offline. Persisted so
// the new password keeps working for local sign-in after a reload.
const PASSWORD_OVERRIDES_KEY = 'pawsitive_password_overrides'

const readPasswordOverrides = () => {
  try {
    return JSON.parse(localStorage.getItem(PASSWORD_OVERRIDES_KEY) || '{}') || {}
  } catch {
    return {}
  }
}

Object.entries(readPasswordOverrides()).forEach(([email, password]) => {
  const account = demoAccounts.find((a) => a.email.toLowerCase() === email)
  if (account) account.password = password
})

export function updateLocalPassword(email, newPassword) {
  const key = (email || '').toLowerCase()
  const account = demoAccounts.find((a) => a.email.toLowerCase() === key)
  if (!account) return false
  account.password = newPassword
  try {
    localStorage.setItem(PASSWORD_OVERRIDES_KEY, JSON.stringify({ ...readPasswordOverrides(), [key]: newPassword }))
  } catch {
    // Storage unavailable — the change still holds for this session
  }
  return true
}

/* ─── Offline account list ───
   Without a backend session, Manager's Accounts and Staff pages read and write
   here instead. Records use the same shape as GET /auth/accounts. A password
   is only kept for accounts added here, so they can sign in through local auth. */
const ROLE_IDS = { bussowner: 1, frontdesk: 2, pet_attendant: 3, pet_groomer: 3, user: 4, manager: 5 }

const localAccountId = (number) => `STF-${String(number).padStart(4, '0')}`

const localAccountStore = createLocalStore('pawsitive_local_accounts', () =>
  demoAccounts.map((acc, index) => ({
    user_id: localAccountId(index + 1),
    name: acc.name,
    email: acc.email,
    role: acc.role,
    role_id: ROLE_IDS[acc.role],
    is_active: true,
    created_at: '',
  }))
)

localAccountStore.get().forEach(({ email, password, name, role }) => {
  if (password && !demoAccounts.some((a) => a.email === email)) demoAccounts.push({ email, password, name, role })
})

const withoutPassword = ({ password: _password, ...record }) => record

export const listLocalAccounts = () => localAccountStore.get().map(withoutPassword)

export const createLocalAccount = ({ email, password, name, role_id, specialization }) => {
  const role = role_id === 3 ? `pet_${specialization}` : Object.keys(ROLE_IDS).find((key) => ROLE_IDS[key] === role_id)
  const record = { user_id: localAccountId(localAccountStore.get().length + 1), name, email, password, role, role_id, is_active: true, created_at: new Date().toISOString() }
  localAccountStore.update((list) => [record, ...list])
  demoAccounts.push({ email, password, name, role })
  return withoutPassword(record)
}

export const setLocalAccountActive = (user_id, is_active) => {
  localAccountStore.update((list) => list.map((acc) => (acc.user_id === user_id ? { ...acc, is_active } : acc)))
  return withoutPassword(localAccountStore.get().find((acc) => acc.user_id === user_id))
}

export const MANAGEABLE_ROLES = ['user', 'pet_attendant', 'pet_groomer', 'frontdesk', 'manager']

export function authenticate(email, password, accounts = demoAccounts) {
  const account = accounts.find(
    (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
  )
  if (!account) return null
  const isDeactivated = localAccountStore.get().some((acc) => acc.email === account.email && !acc.is_active)
  return isDeactivated ? null : account
}
