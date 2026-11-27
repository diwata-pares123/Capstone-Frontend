import { isoDay } from '../utils/localStore.js'

const dayOf = (booking) => String(booking.date || '').slice(0, 10)

const formatDay = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

// Bookings on one day (YYYY-MM-DD)
export const bookingsOnDay = (bookings, day) => bookings.filter((b) => dayOf(b) === day)

// Human label for the day being viewed, e.g. "today" / "Wed, Oct 22, 2026"
export const dayLabel = (day) => (day === isoDay(0) ? 'today' : formatDay(day))

// Today by default; the calendar picks any previous day.
const AppointmentDayFilter = ({ bookings = [], value, onChange }) => {
  const today = isoDay(0)
  const countOn = (day) => bookings.filter((b) => dayOf(b) === day).length
  const viewingPast = value !== today

  return (
    <div className="appt-day-filter">
      <style>{`
        .appt-day-filter { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; min-width: 0; max-width: 100%; margin-bottom: 1.1rem; }
        .appt-day-filter__btn { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .45rem 1rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .appt-day-filter__btn--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .appt-day-filter input { min-width: 0; max-width: 100%; box-sizing: border-box; border: 1.5px solid var(--border); border-radius: 999px; padding: .42rem .85rem; font: inherit; font-size: .85rem; background: #fff; color: var(--text); }
        .appt-day-filter input.is-active { border-color: var(--teal); }
        .appt-day-filter__note { font-size: .8rem; color: var(--text-muted); }
      `}</style>
      <button type="button" className={`appt-day-filter__btn ${!viewingPast ? 'appt-day-filter__btn--active' : ''}`} onClick={() => onChange(today)}>
        Today ({countOn(today)})
      </button>
      <input
        type="date"
        className={viewingPast ? 'is-active' : ''}
        value={value}
        max={today}
        onChange={(e) => e.target.value && onChange(e.target.value)}
        aria-label="Pick a date"
      />
      {viewingPast && (
        <span className="appt-day-filter__note">
          Viewing {formatDay(value)} · {countOn(value)} appointment{countOn(value) === 1 ? '' : 's'}
        </span>
      )}
    </div>
  )
}

export default AppointmentDayFilter
