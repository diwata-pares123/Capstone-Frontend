import { useState } from 'react'
import DashboardCard from './DashboardCard.jsx'
import { useLocalStore, isoDay } from '../utils/localStore.js'
import { availabilityStore, closureFor } from '../utils/operationsStore.js'
import { SERVICE_COLORS } from '../utils/serviceTypes.js'
import { logAuditEvent } from '../utils/auditLog.js'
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

// Real appointment_time is "HH:MM:SS"; demo times are already "09:00 AM"
const toSlotLabel = (time) => {
  const match = /^(\d{1,2}):(\d{2})(?::\d{2})?\s*(AM|PM)?$/i.exec(String(time || '').trim())
  if (!match) return String(time || '')
  let hours = Number(match[1])
  const period = match[3] ? match[3].toUpperCase() : (hours >= 12 ? 'PM' : 'AM')
  if (!match[3]) hours = hours % 12 === 0 ? 12 : hours % 12
  return `${String(hours).padStart(2, '0')}:${match[2]} ${period}`
}

const formatDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

// Front Desk / Manager control what clients can book: block single time
// slots or close a whole day (for one service or everything). The client
// booking calendar reads the same store and greys these out.
const BookingAvailabilityPage = ({ bookings = [], userName, role }) => {
  const availability = useLocalStore(availabilityStore)
  const [service, setService] = useState('grooming')
  const [date, setDate] = useState(isoDay(0))
  const [closeForm, setCloseForm] = useState({ date: isoDay(1), service: 'all', reason: '' })

  const key = `${date}|${service}`
  const blocked = (availability.blockedSlots || {})[key] || []
  const closure = closureFor(availability, date, service)
  const booked = bookings
    .filter((b) => String(b.date || '').slice(0, 10) === date && b.type === service && b.status !== 'Cancelled')
    .reduce((acc, b) => ({ ...acc, [toSlotLabel(b.time)]: [...(acc[toSlotLabel(b.time)] || []), b] }), {})
  const openCount = closure ? 0 : TIME_SLOTS.filter((t) => !blocked.includes(t) && !booked[t]).length

  const log = (action, details) => logAuditEvent({ role, actor: userName, module: 'Booking Availability', action, details })

  const toggleSlot = (time) => {
    const isBlocked = blocked.includes(time)
    availabilityStore.update((a) => {
      const current = (a.blockedSlots || {})[key] || []
      const next = isBlocked ? current.filter((t) => t !== time) : [...current, time]
      return { ...a, blockedSlots: { ...(a.blockedSlots || {}), [key]: next } }
    })
    log(isBlocked ? 'Opened time slot' : 'Blocked time slot', `${SERVICE_COLORS[service].label} · ${date} ${time}`)
  }

  const closeDay = (e) => {
    e.preventDefault()
    if (!closeForm.date) return
    availabilityStore.update((a) => ({
      ...a,
      closedDates: [...(a.closedDates || []), { id: `cd-${Date.now()}`, ...closeForm, reason: closeForm.reason.trim() }],
    }))
    log('Closed booking day', `${closeForm.date} · ${closeForm.service === 'all' ? 'All services' : SERVICE_COLORS[closeForm.service].label}`)
    setCloseForm((f) => ({ ...f, reason: '' }))
  }

  const reopen = (c) => {
    availabilityStore.update((a) => ({ ...a, closedDates: (a.closedDates || []).filter((x) => x.id !== c.id) }))
    log('Reopened booking day', `${c.date} · ${c.service === 'all' ? 'All services' : SERVICE_COLORS[c.service]?.label}`)
  }

  const upcomingClosures = (availability.closedDates || [])
    .filter((c) => c.date >= isoDay(0))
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
                  disabled={Boolean(closure)}
                  className={`avail__slot ${isBlocked ? 'avail__slot--blocked' : 'avail__slot--open'}`}
                  onClick={() => toggleSlot(time)}
                >
                  {time}<small>{isBlocked ? 'Blocked' : 'Open'}</small>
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
