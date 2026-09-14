const statusStyles = {
  Upcoming: { bg: 'rgba(147,112,219,0.12)', color: '#8462c9', label: 'Upcoming' },
  Completed: { bg: 'rgba(76,175,127,0.12)', color: '#4caf7f', label: 'Completed' },
  Cancelled: { bg: 'rgba(220,53,53,0.12)', color: '#dc3535', label: 'Cancelled' },
  'In Progress': { bg: 'rgba(74,144,217,0.12)', color: '#4a90d9', label: 'In Progress' },
}

export const normalizeStatus = (status) => {
  if (status === 'Checked In') return 'In Progress'
  if (status === 'Checked Out') return 'Completed'
  if (status === 'Pending') return 'Upcoming'
  return status
}

export const getStatusStyle = (status) => {
  const normalizedStatus = normalizeStatus(status)
  return statusStyles[normalizedStatus] || { bg: 'rgba(102,102,102,0.1)', color: '#666', label: normalizedStatus }
}

// Finds the booking that should drive a pet's "Live tracking" status: an
// in-progress service takes priority, then the most recently completed one,
// then the soonest upcoming one. Cancelled bookings are ignored.
export const findPetBooking = (petName, bookings = []) => {
  const petBookings = bookings
    .filter((b) => b.pet === petName)
    .map((b) => ({ booking: b, status: normalizeStatus(b.status) }))
    .filter((b) => b.status !== 'Cancelled')

  const inProgress = petBookings.find((b) => b.status === 'In Progress')
  if (inProgress) return inProgress

  const completed = petBookings
    .filter((b) => b.status === 'Completed')
    .sort((a, b) => new Date(b.booking.date) - new Date(a.booking.date))
  if (completed.length > 0) return completed[0]

  const upcoming = petBookings
    .filter((b) => b.status === 'Upcoming')
    .sort((a, b) => new Date(a.booking.date) - new Date(b.booking.date))
  if (upcoming.length > 0) return upcoming[0]

  return null
}
