import { useMemo } from 'react'
import { bookings as demoBookings } from '../data/dashboardData.js'
import { demoClientBookings } from '../frontdesk_view/FrontdeskBookingsPage.jsx'
import { useLocalStore, isoDay } from '../utils/localStore.js'
import { staffAssignmentStore, bookingProgressStore, applyBookingProgress } from '../utils/operationsStore.js'

// Frontdesk's statuses in the wording the Attendant/Groomer views use.
// Pending bookings never reach staff: Frontdesk confirms and assigns first.
const STAFF_STATUS = { Confirmed: 'Upcoming', 'In Progress': 'In Progress', Completed: 'Completed' }
export const STAFF_VISIBLE_STATUSES = ['Upcoming', 'In Progress', 'Completed']

// Demo-mode bookings for one Attendant/Groomer, following the Frontdesk
// flow: only bookings Frontdesk confirmed AND assigned to them, with
// Frontdesk's check-in/check-out applied. `staffNames` covers both the
// logged-in name and the demo staff account name (Pet Groomer / Pet Attendant).
// Also includes a few finished bookings from earlier days for history views.
// (With the backend connected, the server's own scoped list is used instead.)
export const useStaffDemoBookings = (staffNames) => {
  const assignments = useLocalStore(staffAssignmentStore)
  const progress = useLocalStore(bookingProgressStore)
  const namesKey = staffNames.filter(Boolean).join('|')

  return useMemo(() => {
    const names = namesKey.split('|')
    const today = demoClientBookings
      .map((clientBooking) => {
        const raw = demoBookings.find((b) => b.id === clientBooking.id) || {}
        const booking = applyBookingProgress(clientBooking, progress)
        const staff = canonicalStaffName(Object.prototype.hasOwnProperty.call(assignments, clientBooking.id) ? assignments[clientBooking.id] : clientBooking.staff)
        return { ...raw, ...booking, addOns: raw.addOns || [], staff, status: STAFF_STATUS[booking.status] || booking.status }
      })
      .filter((b) => b.staff && names.includes(b.staff) && STAFF_VISIBLE_STATUSES.includes(b.status))

    const past = [1, 2, 4].flatMap((daysAgo) => demoBookings
      .filter((b) => names.includes(b.staff))
      .slice(0, 2 + (daysAgo % 2))
      .map((b) => ({ ...b, id: `${b.id}-past${daysAgo}`, date: isoDay(-daysAgo), status: 'Completed' })))

    return [...today, ...past]
  }, [namesKey, assignments, progress])
}

// Grooming is the Pet Groomer's job only -- it never shows on a Pet Attendant's
// dashboard, schedule, appointments or live updates.
export const bookingsForRole = (list, isGroomer) => (isGroomer ? list : list.filter((b) => b.type !== 'grooming'))

export const demoStaffName = (isGroomer) => (isGroomer ? 'Pet Groomer' : 'Pet Attendant')

// Older demo data (and assignments saved in a browser before) used made-up
// staff names; they now use the staff account names everywhere.
const LEGACY_STAFF_NAMES = { Anna: 'Pet Groomer', Carlo: 'Pet Attendant', Jen: 'Frontdesk' }
export const canonicalStaffName = (name) => LEGACY_STAFF_NAMES[name] || name
