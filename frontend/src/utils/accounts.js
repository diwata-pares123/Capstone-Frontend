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

export const MANAGEABLE_ROLES = ['user', 'pet_attendant', 'pet_groomer', 'frontdesk', 'manager']

export function authenticate(email, password, accounts = demoAccounts) {
  const account = accounts.find(
    (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
  )
  return account || null
}
