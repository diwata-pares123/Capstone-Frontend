export const demoAccounts = [
  { email: 'user@gmail.com', password: 'user123!', role: 'user', name: 'User' },
  { email: 'petatt@gmail.com', password: 'petatt123!', role: 'grommer_attendant', name: 'Pet Attendant' },
  { email: 'petgroom@gmail.com', password: 'petgroom123!', role: 'grommer_attendant', name: 'Pet Groomer' },
  { email: 'frontdesk@gmail.com', password: 'frontdesk123!', role: 'frontdesk', name: 'Frontdesk' },
  { email: 'manager@gmail.com', password: 'manager123!', role: 'manager', name: 'Manager' },
  { email: 'pawsitivepethotel@gmail.com', password: 'SecurePassword123!', role: 'bussowner', name: 'Business Owner' },
]

export function authenticate(email, password) {
  const account = demoAccounts.find(
    (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
  )
  return account || null
}
