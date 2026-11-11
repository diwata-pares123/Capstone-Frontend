import { useState, useEffect, useCallback } from 'react'
import DashboardCard from './DashboardCard.jsx'
import { isoDay } from '../utils/localStore.js'
import { SERVICE_COLORS } from '../utils/serviceTypes.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { createAvailabilityBlock, listAvailabilityBlocks, removeAvailabilityBlock } from '../services/bookingService.js'
import { CustomSelect } from '../components/PetFormFields.jsx'

// Same slots the client booking calendar offers (ServiceBookingPage.jsx)
const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM',
]
// Bookable services (Pet Essentials is the shop, not a booking)
const SERVICES = ['grooming', 'hotel', 'daycare', 'training', 'vet']

// The FE's internal service keys ('hotel', 'vet', ...) are used everywhere
// locally (same convention as ServiceBookingPage.jsx) -- the backend's
// CreateAvailabilityBlockDto only accepts a fixed lowercase enum, so
// translate only at the API call boundary.
const BACKEND_SERVICE_TYPE = {
  hotel: 'boarding',
  vet: 'vet_consultations',
}

// GET /booking/availability/blocks returns a numeric service_type_id, not
// the enum string -- there's no lookup endpoint for it, so this mapping was
// confirmed live by creating one probe block per service and reading back
// what id each one got (1=grooming, 2=boarding, 3=daycare, 4=training,
// 5=vet_consultations -- matches the enum's declared order exactly).
const SERVICE_ID_TO_LOCAL = { 1: 'grooming', 2: 'hotel', 3: 'daycare', 4: 'training', 5: 'vet' }

// Real appointment_time is "HH:MM:SS"; demo times are already "09:00 AM"
const toSlotLabel = (time) => {
  const match = /^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i.exec(String(time || '').trim())
  if (!match) return String(time || '')
  let hours = Number(match[1])
  const period = match[3] ? match[3].toUpperCase() : (hours >= 12 ? 'PM' : 'AM')
  if (!match[3]) hours = hours % 12 === 0 ? 12 : hours % 12
  return `${String(hours).padStart(2, '0')}:${match[2]} ${period}`
}

// Inverse of toSlotLabel -- "09:00 AM" -> "09:00" for the backend's "HH:MM"
const toBackendTime = (label) => {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(label || '').trim())
  if (!match) return label
  let hours = Number(match[1]) % 12
  if (match[3].toUpperCase() === 'PM') hours += 12
  return `${String(hours).padStart(2, '0')}:${match[2]}`
}

const formatDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

// Same pattern as ServiceBookingPage.jsx's own past-time cutoff for the
// client booking calendar, ported here so Front Desk/Manager can't leave a
// same-day slot that's already passed showing as clickable "Open".
const parseSlotTime = (dateStr, time) => {
  const match = /^(\d{1,2}):(\d{2})\s?(AM|PM)$/i.exec(time)
  if (!match) return new Date(`${dateStr}T00:00:00`)
  let hours = parseInt(match[1], 10)
  const meridiem = match[3].toUpperCase()
  if (meridiem === 'PM' && hours !== 12) hours += 12
  if (meridiem === 'AM' && hours === 12) hours = 0
  const result = new Date(`${dateStr}T00:00:00`)
  result.setHours(hours, parseInt(match[2], 10), 0, 0)
  return result
}

const isSameDay = (d1, d2) =>
  d1.getFullYear() === d2.getFullYear() &&
  d1.getMonth() === d2.getMonth() &&
  d1.getDate() === d2.getDate()

// Front Desk / Manager control what clients can book: block single time
// slots or close a whole day (for one service or everything). The client
// booking calendar reads the same real backend blocks and greys these out.
const BookingAvailabilityPage = ({ bookings = [], userName, role, token }) => {
  const [blocks, setBlocks] = useState([])
  const [error, setError] = useState('')
  const [service, setService] = useState('grooming')
  const [date, setDate] = useState(isoDay(0))
  const [closeForm, setCloseForm] = useState({ date: isoDay(1), service: 'all', reason: '' })

  const refetchBlocks = useCallback(async () => {
    if (!token) return
    try {
      const res = await listAvailabilityBlocks({ token })
      setBlocks(res?.data || [])
    } catch (err) {
      setError(err?.message || 'Could not load booking availability.')
    }
  }, [token])

  useEffect(() => { refetchBlocks() }, [refetchBlocks])

  const log = (action, details) => logAuditEvent({ role, actor: userName, module: 'Booking Availability', action, details })

  const dayBlocksForService = blocks.filter((b) => b.block_date === date && (b.service_type_id == null || SERVICE_ID_TO_LOCAL[b.service_type_id] === service))
  const closureBlock = dayBlocksForService.find((b) => b.time_slot == null)
  const closure = closureBlock ? { service: closureBlock.service_type_id == null ? 'all' : service, reason: closureBlock.reason } : null
  const blockedMap = new Map(dayBlocksForService.filter((b) => b.time_slot != null).map((b) => [toSlotLabel(b.time_slot), b.block_id]))
  const blocked = [...blockedMap.keys()]
  const booked = bookings
    .filter((b) => String(b.date || '').slice(0, 10) === date && b.type === service && b.status !== 'Cancelled')
    .reduce((acc, b) => ({ ...acc, [toSlotLabel(b.time)]: [...(acc[toSlotLabel(b.time)] || []), b] }), {})
  const today = new Date()
  const selectedDateObj = new Date(`${date}T00:00:00`)
  const isPastSlot = (time) => isSameDay(selectedDateObj, today) && parseSlotTime(date, time) < today
  const openCount = closure ? 0 : TIME_SLOTS.filter((t) => !blocked.includes(t) && !booked[t] && !isPastSlot(t)).length

  const toggleSlot = async (time) => {
    const existingId = blockedMap.get(time)
    try {
      if (existingId) {
        await removeAvailabilityBlock({ token, block_id: existingId })
        log('Opened time slot', `${SERVICE_COLORS[service].label} · ${date} ${time}`)
      } else {
        await createAvailabilityBlock({ token, date, service: BACKEND_SERVICE_TYPE[service] || service, time: toBackendTime(time), reason: 'Blocked by staff' })
        log('Blocked time slot', `${SERVICE_COLORS[service].label} · ${date} ${time}`)
      }
      await refetchBlocks()
    } catch (err) {
      setError(err?.message || 'Could not update that time slot.')
    }
  }

  const closeDay = async (e) => {
    e.preventDefault()
    if (!closeForm.date) return
    const backendService = closeForm.service === 'all' ? undefined : (BACKEND_SERVICE_TYPE[closeForm.service] || closeForm.service)
    try {
      await createAvailabilityBlock({ token, date: closeForm.date, service: backendService, reason: closeForm.reason.trim() || undefined })
      log('Closed booking day', `${closeForm.date} · ${closeForm.service === 'all' ? 'All services' : SERVICE_COLORS[closeForm.service].label}`)
      setCloseForm((f) => ({ ...f, reason: '' }))
      await refetchBlocks()
    } catch (err) {
      setError(err?.message || 'Could not close that day.')
    }
  }

  const reopen = async (c) => {
    try {
      await removeAvailabilityBlock({ token, block_id: c.id })
      log('Reopened booking day', `${c.date} · ${c.service === 'all' ? 'All services' : SERVICE_COLORS[c.service]?.label}`)
      await refetchBlocks()
    } catch (err) {
      setError(err?.message || 'Could not reopen that day.')
    }
  }

  const upcomingClosures = blocks
    .filter((b) => b.time_slot == null && b.block_date >= isoDay(0))
    .map((b) => ({ id: b.block_id, date: b.block_date, service: b.service_type_id == null ? 'all' : (SERVICE_ID_TO_LOCAL[b.service_type_id] || 'all'), reason: b.reason }))
    .sort((a, b) => a.date.localeCompare(b.date))

  return (
    <>
      <style>{`
        .avail__layout { display: grid; grid-template-columns: 1.6fr 1fr; gap: 1.25rem; align-items: start; }
        .avail__controls { display: flex; gap: .6rem; flex-wrap: wrap; margin-bottom: 1rem; align-items: center; }
        .avail__select { min-width: 200px; }
        .avail__controls input, .avail__form input { border: 1px solid var(--border); border-radius: 10px; padding: .5rem .65rem; font: inherit; font-size: .88rem; background: #fff; color: var(--text); }
        .avail__summary { font-size: .85rem; color: var(--text-light); margin: 0 0 .85rem; }
        .avail__closed { padding: .7rem .9rem; border-radius: var(--radius-sm); background: #fff3e0; color: #8a4a00; font-weight: 600; font-size: .88rem; margin-bottom: .85rem; }
        .avail__error { padding: .7rem .9rem; border-radius: var(--radius-sm); background: #fdecea; color: #b3261e; font-weight: 600; font-size: .85rem; margin-bottom: .85rem; }
        .avail__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: .5rem; }
        .avail__slot { border-radius: 10px; padding: .55rem .5rem; text-align: center; font: inherit; font-size: .84rem; font-weight: 700; border: 1.5px solid; cursor: pointer; }
        .avail__slot small { display: block; font-size: .68rem; font-weight: 600; margin-top: .1rem; }
        .avail__slot--open { background: #e6f6e8; border-color: #b7dfbb; color: #2e7d32; }
        .avail__slot--blocked { background: #f1f1f1; border-color: #d0d0d0; color: #777; text-decoration: line-through; }
        .avail__slot--booked { background: #e3f2fd; border-color: #b7d4f1; color: #1565c0; cursor: default; }
        .avail__slot:disabled { opacity: .55; cursor: not-allowed; }
        .avail__legend { display: flex; gap: 1rem; flex-wrap: wrap; font-size: .76rem; color: var(--text-muted); margin-top: .85rem; }
        .avail__legend span::before { content: ''; display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: .35rem; vertical-align: -1px; }
        .avail__legend .l-open::before { background: #b7dfbb; }
        .avail__legend .l-booked::before { background: #b7d4f1; }
        .avail__legend .l-blocked::before { background: #d0d0d0; }
        .avail__form { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; margin-bottom: 1rem; }
        .avail__form input[type="text"] { grid-column: 1 / -1; }
        .avail__btn { grid-column: 1 / -1; border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .55rem 1rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .avail__closure { display: flex; justify-content: space-between; align-items: center; gap: .5rem; padding: .6rem 0; border-bottom: 1px solid var(--border); font-size: .86rem; }
        .avail__closure:last-child { border-bottom: none; }
        .avail__closure span { display: block; font-size: .75rem; color: var(--text-muted); }
        .avail__reopen { border: 0; border-radius: 999px; background: #e8f3f3; color: var(--teal); padding: .3rem .75rem; font: inherit; font-size: .75rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .avail__empty { color: var(--text-muted); font-size: .85rem; margin: 0; }
        @media (max-width: 1000px) { .avail__layout { grid-template-columns: 1fr; } }
      `}</style>

      {error && <div className="avail__error">{error}</div>}

      <div className="avail__layout">
        <DashboardCard title="Time Slots">
          <div className="avail__controls">
            <CustomSelect variant="compact" className="avail__select" ariaLabel="Service" value={service} options={SERVICES.map((s) => ({ value: s, label: SERVICE_COLORS[s].label }))} onChange={setService} hidePlaceholderOption />
            <input type="date" value={date} min={isoDay(0)} onChange={(e) => e.target.value && setDate(e.target.value)} aria-label="Date" />
          </div>
          <p className="avail__summary">{formatDate(date)} · {openCount} of {TIME_SLOTS.length} slots open for clients. Click an open slot to block it, or a blocked one to open it again.</p>
          {closure && <div className="avail__closed">Closed{closure.service === 'all' ? '' : ` for ${SERVICE_COLORS[closure.service].label}`}{closure.reason ? ` — ${closure.reason}` : ''}. Reopen the day on the right to manage slots.</div>}
          <div className="avail__grid">
            {TIME_SLOTS.map((time) => {
              const bookedHere = booked[time]
              const isBlocked = blocked.includes(time)
              const isPast = isPastSlot(time)
              if (bookedHere) {
                return (
                  <div key={time} className="avail__slot avail__slot--booked" title={bookedHere.map((b) => `${b.pet} (${b.customer})`).join(', ')}>
                    {time}<small>Booked · {bookedHere[0].pet}</small>
                  </div>
                )
              }
              return (
                <button
                  key={time}
                  type="button"
                  disabled={Boolean(closure) || isPast}
                  className={`avail__slot ${isBlocked || isPast ? 'avail__slot--blocked' : 'avail__slot--open'}`}
                  onClick={() => toggleSlot(time)}
                >
                  {time}<small>{isBlocked ? 'Blocked' : isPast ? 'Past' : 'Open'}</small>
                </button>
              )
            })}
          </div>
          <div className="avail__legend">
            <span className="l-open">Open to clients</span>
            <span className="l-booked">Already booked</span>
            <span className="l-blocked">Blocked</span>
          </div>
        </DashboardCard>

        <DashboardCard title="Closed Days">
          <form className="avail__form" onSubmit={closeDay}>
            <input type="date" value={closeForm.date} min={isoDay(0)} onChange={(e) => setCloseForm((f) => ({ ...f, date: e.target.value }))} aria-label="Date to close" />
            <CustomSelect
              variant="compact"
              ariaLabel="Service to close"
              value={closeForm.service}
              options={[{ value: 'all', label: 'All services' }, ...SERVICES.map((s) => ({ value: s, label: SERVICE_COLORS[s].label }))]}
              onChange={(value) => setCloseForm((f) => ({ ...f, service: value }))}
              hidePlaceholderOption
            />
            <input type="text" placeholder="Reason shown to clients (e.g. Holiday)" value={closeForm.reason} onChange={(e) => setCloseForm((f) => ({ ...f, reason: e.target.value }))} />
            <button type="submit" className="avail__btn">Close This Day</button>
          </form>
          {upcomingClosures.length === 0 ? (
            <p className="avail__empty">No upcoming closed days.</p>
          ) : upcomingClosures.map((c) => (
            <div key={c.id} className="avail__closure">
              <div>
                {formatDate(c.date)}
                <span>{c.service === 'all' ? 'All services' : SERVICE_COLORS[c.service]?.label}{c.reason ? ` · ${c.reason}` : ''}</span>
              </div>
              <button type="button" className="avail__reopen" onClick={() => reopen(c)}>Reopen</button>
            </div>
          ))}
        </DashboardCard>
      </div>
    </>
  )
}

export default BookingAvailabilityPage
