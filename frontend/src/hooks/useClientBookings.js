import { useState, useEffect } from 'react'
import { listAllBookings } from '../services/bookingService.js'
import { toClientBooking, demoClientBookings } from '../frontdesk_view/FrontdeskBookingsPage.jsx'
import { useLocalStore } from '../utils/localStore.js'
import { bookingProgressStore, applyBookingProgress } from '../utils/operationsStore.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

// Every client booking (past + upcoming) in Client Bookings' shape — for
// the Manager / Business Owner views. Falls back to demo bookings until the
// backend responds. Frontdesk's recorded confirm/check-in/check-out steps
// are applied so these views follow the same flow.
// Returns [bookings, refetch] -- refetch lets a caller catch up with server
// truth right after a mutation (e.g. reassigning staff) instead of waiting
// for a remount.
export const useClientBookings = (token) => {
  // GAP FIX: this used to always start as demoClientBookings, even for a
  // real logged-in session -- every consumer (Manager/BO's Client Bookings,
  // Summary Reports, Waivers' join) saw fake demo bookings flash for
  // however long the real fetch took, then jump to the real list. null
  // (loading) when a real session exists; the final return below guards it
  // back to [] so this hook's external contract (always a real array) is
  // unchanged for every consumer.
  const [bookings, setBookings] = useState(token ? null : demoClientBookings)
  const [loadError, setLoadError] = useState('')
  const progress = useLocalStore(bookingProgressStore)

  // GAP FIX: this used to just no-op on a failed/partial fetch (any single
  // page of listAllBookings' loop failing), silently leaving `bookings` on
  // the demo seed or a stale previous fetch with nothing shown to the user.
  // Same root cause as FrontdeskView's own separate clientBookings fetch —
  // fixed there too, this is the second of the two independent copies of
  // that pattern.
  const refetch = () => {
    if (!token) return
    setLoadError('')
    listAllBookings({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.bookings)) {
          setBookings(res.bookings.map(toClientBooking))
        } else {
          setLoadError('Could not load the full bookings list — showing the last data loaded, which may be incomplete or out of date.')
        }
      })
      .catch(() => setLoadError('Could not load the full bookings list — showing the last data loaded, which may be incomplete or out of date.'))
  }

  useEffect(() => {
    refetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // GAP FIX: shared by FrontdeskView's and ManagerView's/BO's own Client
  // Bookings tables -- a chat-confirmed/cancelled/rescheduled/reassigned
  // booking left whichever of those was already open reading its own stale
  // fetch from mount. One listener here covers every consumer of this hook.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  return [(bookings || []).map((b) => applyBookingProgress(b, progress)), refetch, loadError]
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
