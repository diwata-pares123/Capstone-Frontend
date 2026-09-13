export const demoAccounts = [
  { email: 'user@gmail.com', password: 'user123!', role: 'user', name: 'Irene Kim', phone: '09171234567' },
  { email: 'petatt@gmail.com', password: 'petatt123!', role: 'pet_attendant', name: 'Pet Attendant' },
  { email: 'petgroom@gmail.com', password: 'petgroom123!', role: 'pet_groomer', name: 'Pet Groomer' },
  { email: 'frontdesk@gmail.com', password: 'frontdesk123!', role: 'frontdesk', name: 'Frontdesk' },
  { email: 'manager@gmail.com', password: 'manager123!', role: 'manager', name: 'Manager' },
  { email: 'pawsitivepethotel@gmail.com', password: 'SecurePassword123!', role: 'bussowner', name: 'Business Owner' },
]

export const MANAGEABLE_ROLES = ['user', 'pet_attendant', 'pet_groomer', 'frontdesk', 'manager']

export function authenticate(email, password, accounts = demoAccounts) {
  const account = accounts.find(
    (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
  )
  return account || null
}
