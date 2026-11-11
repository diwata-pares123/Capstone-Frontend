// Shared by the Cart and Checkout pages so a line item looks the same on both.

export const SERVICE_IMAGES = {
  'Pet Hotel': '/pethotel.png',
  'Pet Daycare': '/petdaycare.png',
  'Pet Grooming': '/petgrooming.png',
  'Pet Training': '/pettraining.png',
  'Vet Consultation': '/vetconsultation.png',
}

export const isServiceItem = (item) => item.category === 'Service'

// Service lines show just the official name ("Pet Hotel Booking"), without
// the size/package details in parentheses. (Bookings no longer go through the
// cart, so these only appear in carts saved before that change.)
export const cartItemDisplayName = (item) =>
  (isServiceItem(item) ? item.name.replace(/\s*\([^)]*\)/g, '').trim() : item.name)

export const getCartItemImage = (item) => {
  if (item.images && item.images.length > 0) return item.images[0]
  if (isServiceItem(item)) {
    const match = Object.keys(SERVICE_IMAGES).find((name) => item.name.startsWith(name))
    return match ? SERVICE_IMAGES[match] : null
  }
  return null
}
