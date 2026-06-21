// Replace this with a real API call / token decode in production.
export function resolveRole(email) {
  const lower = email.toLowerCase()

  if (lower.includes('manager')) return 'manager'
  if (lower.includes('bussowner') || lower.includes('owner')) return 'bussowner'
  if (lower.includes('frontdesk') || lower.includes('reception')) return 'frontdesk'
  if (lower.includes('groomer') || lower.includes('attendant')) return 'grommer_attendant'

  // Default role for regular customers
  return 'user'
}
