import { useState, useEffect } from 'react'
import { listBookings } from '../services/bookingService.js'
import { toClientBooking, demoClientBookings } from '../frontdesk_view/FrontdeskBookingsPage.jsx'

// Every client booking (past + upcoming) in Client Bookings' shape — for
// the Manager / Business Owner views. Falls back to demo bookings until the
// backend responds.
export const useClientBookings = (token) => {
  const [bookings, setBookings] = useState(demoClientBookings)

  useEffect(() => {
    if (!token) return
    let cancelled = false
    listBookings({ token, page_size: 5000 })
      .then((res) => {
        if (!cancelled && res?.success && Array.isArray(res.bookings)) setBookings(res.bookings.map(toClientBooking))
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [token])

  return bookings
}

// Customers whose first-ever booking falls in the given month (YYYY-MM)
export const newCustomersInMonth = (bookings, monthKey) => {
  const firstBooking = {}
  bookings.forEach((b) => {
    if (!b.customer || b.status === 'Cancelled') return
    const date = String(b.date || '').slice(0, 10)
    if (!firstBooking[b.customer] || date < firstBooking[b.customer].date) {
      firstBooking[b.customer] = { customer: b.customer, date, pet: b.pet, service: b.service, type: b.type }
    }
  })
  return Object.values(firstBooking)
    .filter((c) => c.date.slice(0, 7) === monthKey)
    .sort((a, b) => b.date.localeCompare(a.date))
}
