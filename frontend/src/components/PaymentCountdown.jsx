import { useEffect, useState } from 'react'

// Same tick-every-second mechanism as ServiceBookingPage's existing
// post-booking redirect timer (secondsLeft), just driven by a real
// backend-issued deadline (payment_deadline, ISO 8601) instead of a fixed
// local count -- shared here so the confirmation popup and My Bookings
// render it identically instead of duplicating the timer logic twice.
const formatRemaining = (ms) => {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

// Renders nothing once the deadline is null (proof already uploaded, or a
// pre-feature historical booking -- never treated as "already expired") or
// has passed (the real "expired" status/banner takes over at that point,
// this is only the reassuring "time remaining" view beforehand).
const PaymentCountdown = ({ deadline, className, style }) => {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!deadline) return undefined
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [deadline])

  if (!deadline) return null
  const msLeft = new Date(deadline).getTime() - now
  if (!Number.isFinite(msLeft) || msLeft <= 0) return null

  return (
    <span className={className} style={style} data-testid="payment-countdown">
      Upload payment proof within <strong>{formatRemaining(msLeft)}</strong> to keep this reservation
    </span>
  )
}

export default PaymentCountdown
