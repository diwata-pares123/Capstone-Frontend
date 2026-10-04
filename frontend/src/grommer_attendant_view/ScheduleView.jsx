import { useMemo, useState } from 'react'
import {
  Bath, Bed, Camera, Check, ChevronLeft, ChevronRight, Clock, Footprints,
  HeartPulse, LogIn, LogOut, Pill, Scissors, Search, TriangleAlert, Utensils,
} from 'lucide-react'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { bookings } from '../data/dashboardData.js'
import { demoPets } from '../data/petData.js'
import { PetIcon, getPetTypeStyle } from '../utils/petIcons.jsx'

/* ─── Color coding ─── */
// Activity categories used in a pet's daily routine.
const CATEGORIES = {
  arrival:  { label: 'Check-in / Out',   color: '#a07b3a', bg: '#fbf3e4', icon: LogIn },
  feeding:  { label: 'Feeding',          color: '#d9731a', bg: '#fff0e2', icon: Utensils },
  potty:    { label: 'Potty & Hygiene',  color: '#1e7fd6', bg: '#e5f1fc', icon: Bath },
  play:     { label: 'Play & Exercise',  color: '#2e8b4a', bg: '#e5f5ea', icon: Footprints },
  rest:     { label: 'Rest',             color: '#7552c0', bg: '#f0ebfa', icon: Bed },
  grooming: { label: 'Grooming',         color: '#cc3f78', bg: '#fce8f0', icon: Scissors },
  health:   { label: 'Health & Meds',    color: '#c93a3a', bg: '#fcebeb', icon: HeartPulse },
  update:   { label: 'Owner Update',     color: '#0b7f84', bg: '#e1f3f3', icon: Camera },
}

// Service types used to color-code the pet cards.
const SERVICE_TYPES = {
  grooming: { label: 'Grooming',  color: '#cc3f78', bg: '#fce8f0' },
  daycare:  { label: 'Daycare',   color: '#d9731a', bg: '#fff0e2' },
  hotel:    { label: 'Pet Hotel', color: '#3a63c9', bg: '#e8eefb' },
}

/* ─── Time helpers ─── */
const toMinutes = (time) => {
  const match = String(time).match(/(\d+):(\d+)\s*(AM|PM)/i)
  if (!match) return 0
  let h = parseInt(match[1], 10) % 12
  if (match[3].toUpperCase() === 'PM') h += 12
  return h * 60 + parseInt(match[2], 10)
}

const formatTime = (minutes) => {
  const h24 = Math.floor(minutes / 60) % 24
  const m = minutes % 60
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${String(m).padStart(2, '0')} ${period}`
}

const hasValue = (v) => v && !/^none/i.test(v.trim())

/* ─── Routine builders ─── */
const step = (start, duration, category, title, note = '') => ({ start, duration, category, title, note })

const feedingNote = (pet, base) => {
  const notes = [base]
  if (hasValue(pet?.dietaryRestrictions)) notes.push(`Diet: ${pet.dietaryRestrictions}`)
  if (hasValue(pet?.allergies)) notes.push(`Avoid: ${pet.allergies}`)
  return notes.filter(Boolean).join(' · ')
}

const medsStep = (pet, start) => {
  if (!hasValue(pet?.medications)) return null
  const asNeeded = /as needed/i.test(pet.medications)
  return step(start, 10, 'health', asNeeded ? 'Medication check' : 'Give medication',
    asNeeded ? `${pet.medications} — only if symptoms appear` : pet.medications)
}

const buildGroomingRoutine = (booking, pet) => {
  const start = toMinutes(booking.time)
  const fullCut = /full (shave|grooming)/i.test(booking.service)
  const shampooNote = hasValue(pet?.allergies)
    ? `Use hypoallergenic shampoo — allergic to ${pet.allergies}`
    : 'Use regular coat shampoo & conditioner'
  const routine = [
    step(0, 10, 'arrival', 'Check-in & handover', 'Verify QR tag and confirm owner instructions'),
    step(10, 10, 'health', 'Pre-groom assessment',
      ['Check skin, coat, ears & matting', hasValue(pet?.triggers) && `Trigger: ${pet.triggers}`].filter(Boolean).join(' · ')),
    step(20, 10, 'potty', 'Potty break', 'Short walk before bath'),
    step(30, 25, 'grooming', 'Bath & shampoo', shampooNote),
    step(55, 20, 'grooming', 'Blow-dry & brush-out', 'Low heat setting'),
  ]
  let t = 75
  if (fullCut) {
    routine.push(step(t, 30, 'grooming', 'Haircut / full shave', booking.service))
    t += 30
  }
  booking.addOns.forEach((addOn) => {
    routine.push(step(t, 10, 'grooming', addOn, 'Add-on service'))
    t += 10
  })
  routine.push(step(t, 10, 'feeding', 'Water & treat', feedingNote(pet, 'Fresh water, small reward treat')))
  routine.push(step(t + 10, 5, 'update', 'Send "after" photo to owner', 'Upload finished look'))
  routine.push(step(t + 15, 15, 'arrival', 'Ready for pick-up', 'Hand over to front desk'))
  return routine.map((s) => ({ ...s, start: start + s.start }))
}

const buildDaycareRoutine = (booking, pet) => {
  const start = toMinutes(booking.time)
  const groupPlay = booking.addOns.some((a) => /group play/i.test(a))
  const day = [
    step(start, 15, 'arrival', 'Arrival & check-in', 'Scan QR tag, receive belongings'),
    step(start + 15, 15, 'health', 'Morning health check', 'Check energy, appetite, eyes & coat'),
    step(start + 30, 15, 'potty', 'Potty break', 'Outdoor potty area'),
    step(start + 45, 45, 'play', groupPlay ? 'Group play session' : 'Free play & enrichment',
      groupPlay ? 'Add-on: supervised group play' : 'Toys & puzzle feeders'),
    medsStep(pet, 11 * 60 + 30),
    step(12 * 60, 30, 'feeding', 'Lunch', feedingNote(pet, 'Owner-provided food')),
    step(12 * 60 + 30, 15, 'potty', 'Potty break', ''),
    step(13 * 60, 90, 'rest', 'Nap time', 'Quiet room, lights dimmed'),
    step(14 * 60 + 30, 30, 'play', 'Outdoor walk', hasValue(pet?.triggers) ? `Watch out: ${pet.triggers}` : 'Leashed walk'),
    step(15 * 60, 15, 'feeding', 'Afternoon snack & water', feedingNote(pet, '')),
    step(15 * 60 + 30, 15, 'potty', 'Potty break & wipe-down', ''),
    step(16 * 60, 10, 'update', 'Photo update to owner', 'Share highlights of the day'),
    step(17 * 60, 15, 'arrival', 'Ready for pick-up', 'Return belongings, give day report'),
  ]
  return day.filter(Boolean).filter((s) => s.start >= start).sort((a, b) => a.start - b.start)
}

const buildHotelRoutine = (booking, pet) => {
  const start = toMinutes(booking.time)
  const hourly = /hourly/i.test(booking.service)
  const reheat = booking.addOns.some((a) => /reheat/i.test(a))

  if (hourly) {
    return [
      step(start, 15, 'arrival', 'Check-in', 'Scan QR tag, store owner-provided food'),
      step(start + 15, 15, 'potty', 'Potty break', ''),
      step(start + 30, 30, 'feeding', 'Breakfast', feedingNote(pet, reheat ? 'Reheat refrigerated wet food (add-on)' : 'Owner-provided food')),
      step(start + 60, 45, 'play', 'Playtime & enrichment', hasValue(pet?.triggers) ? `Watch out: ${pet.triggers}` : ''),
      step(start + 105, 60, 'rest', 'Rest in suite', 'Fresh water available'),
      step(start + 165, 15, 'potty', 'Potty break', ''),
      step(start + 180, 10, 'update', 'Photo update to owner', ''),
      step(start + 210, 15, 'arrival', 'Check-out', 'Hand over to front desk'),
    ]
  }

  const day = [
    step(start, 20, 'arrival', 'Check-in & suite setup', 'Scan QR tag, set up bed and bowls'),
    step(start + 20, 15, 'health', 'Intake health check', hasValue(pet?.disability) ? `Note: ${pet.disability}` : 'Check coat, eyes & energy'),
    step(start + 35, 15, 'potty', 'Potty break', ''),
    step(14 * 60 + 30, 30, 'play', 'Playtime & enrichment', 'Toys and socialization'),
    step(15 * 60 + 30, 30, 'potty', 'Suite sanitation', 'UV & ozone sterilization cycle'),
    step(16 * 60, 60, 'rest', 'Afternoon rest', ''),
    step(17 * 60, 10, 'update', 'Photo update to owner', ''),
    step(18 * 60, 30, 'feeding', 'Dinner', feedingNote(pet, 'Owner-provided food')),
    medsStep(pet, 18 * 60 + 30),
    step(19 * 60, 30, 'play', 'Evening walk & potty', hasValue(pet?.triggers) ? `Watch out: ${pet.triggers}` : 'Leashed walk'),
    step(20 * 60, 15, 'potty', 'Bedtime potty break', ''),
    step(21 * 60, 600, 'rest', 'Lights out', 'Night-shift attendant on duty'),
  ]
  return day.filter(Boolean).filter((s) => s.start >= start).sort((a, b) => a.start - b.start)
}

const buildRoutine = (booking, pet) => {
  if (booking.type === 'grooming') return buildGroomingRoutine(booking, pet)
  if (booking.type === 'daycare') return buildDaycareRoutine(booking, pet)
  return buildHotelRoutine(booking, pet)
}

// Initial "done" flags: finished bookings are fully done, upcoming ones haven't
// started, and active ones are marked done up to the current time of day.
const initialDone = (booking, routine) => {
  if (booking.status === 'Checked Out' || booking.status === 'Completed') return routine.map(() => true)
  if (booking.status === 'Upcoming') return routine.map(() => false)
  const now = new Date()
  const nowMin = now.getHours() * 60 + now.getMinutes()
  return routine.map((s) => s.start + s.duration <= nowMin)
}

const displayStatus = (status) => (status === 'Checked Out' ? 'Completed' : status)

/* ─── Small pieces ─── */
const PetAvatar = ({ pet, size = 48 }) => {
  const style = getPetTypeStyle(pet?.type)
  return (
    <div className="gs-avatar" style={{ width: size, height: size, background: style.background, color: style.color }}>
      <PetIcon type={pet?.type} size={size * 0.5} />
    </div>
  )
}

// Horizontal color strip showing how the pet's day is split by activity.
const DayStrip = ({ routine, done, showTicks = false }) => {
  const first = routine[0]?.start ?? 0
  const last = routine.reduce((max, s) => Math.max(max, s.start + Math.min(s.duration, 120)), first + 60)
  const span = Math.max(last - first, 1)
  const ticks = []
  if (showTicks) {
    for (let t = Math.ceil(first / 60) * 60; t <= last; t += 60) ticks.push(t)
  }
  return (
    <div className="gs-strip-wrap">
      <div className="gs-strip">
        {routine.map((s, i) => {
          const cat = CATEGORIES[s.category]
          return (
            <span
              key={i}
              title={`${formatTime(s.start)} · ${s.title}`}
              className="gs-strip-seg"
              style={{
                left: `${((s.start - first) / span) * 100}%`,
                width: `${(Math.min(s.duration, 120) / span) * 100}%`,
                background: cat.color,
                opacity: done && !done[i] ? 0.35 : 1,
              }}
            />
          )
        })}
      </div>
      {showTicks && (
        <div className="gs-strip-ticks">
          {ticks.map((t) => (
            <span key={t} style={{ left: `${((t - first) / span) * 100}%` }}>
              {formatTime(t).replace(':00', '')}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── Main view ─── */
const ScheduleView = ({ isGroomer }) => {
  const staffName = isGroomer ? 'Anna' : 'Carlo'

  const schedule = useMemo(() => (
    bookings
      .filter((b) => b.staff === staffName)
      .slice()
      .sort((a, b) => toMinutes(a.time) - toMinutes(b.time))
      .map((booking) => {
        const pet = demoPets.find((p) => p.name === booking.pet)
        const routine = buildRoutine(booking, pet)
        return { booking, pet, routine }
      })
  ), [staffName])

  const [doneMap, setDoneMap] = useState(() =>
    Object.fromEntries(schedule.map(({ booking, routine }) => [booking.id, initialDone(booking, routine)]))
  )
  const [selectedId, setSelectedId] = useState(null)
  const [serviceFilter, setServiceFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [hiddenCategories, setHiddenCategories] = useState([])

  const toggleDone = (bookingId, idx) =>
    setDoneMap((prev) => ({
      ...prev,
      [bookingId]: prev[bookingId].map((v, i) => (i === idx ? !v : v)),
    }))

  const toggleCategory = (key) =>
    setHiddenCategories((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))

  const serviceTypesPresent = [...new Set(schedule.map((s) => s.booking.type))]
  const visible = schedule.filter(({ booking, pet }) => {
    if (serviceFilter !== 'all' && booking.type !== serviceFilter) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return [booking.pet, booking.customer, booking.service, pet?.breed].some((v) => v?.toLowerCase().includes(q))
  })

  const selected = schedule.find((s) => s.booking.id === selectedId)

  return (
    <div className="gs-root">
      <style>{`
        .gs-root { display: flex; flex-direction: column; gap: 1.25rem; }
        .gs-avatar { border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }

        /* toolbar */
        .gs-toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; }
        .gs-chips { display: flex; flex-wrap: wrap; gap: .5rem; }
        .gs-chip {
          display: inline-flex; align-items: center; gap: .4rem;
          border: 1.5px solid var(--border); background: var(--white); color: var(--text);
          padding: .4rem .85rem; border-radius: 999px; font: inherit; font-size: .8rem; font-weight: 600;
          cursor: pointer; transition: all .15s ease;
        }
        .gs-chip:hover { border-color: var(--gold); }
        .gs-chip.active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .gs-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .gs-search {
          display: flex; align-items: center; gap: .4rem; background: var(--white);
          border: 1.5px solid var(--border); border-radius: 999px; padding: .4rem .85rem; min-width: 220px;
        }
        .gs-search input { border: none; outline: none; font: inherit; font-size: .85rem; width: 100%; background: transparent; }

        /* pet cards */
        .gs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 1rem; }
        .gs-card {
          position: relative; text-align: left; background: var(--white); border: 1px solid var(--border);
          border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: 1rem 1rem 1rem 1.25rem;
          cursor: pointer; font: inherit; color: inherit; display: flex; flex-direction: column; gap: .8rem;
          overflow: hidden; transition: transform .15s ease, box-shadow .15s ease;
        }
        .gs-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .gs-card::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 6px; background: var(--svc); }
        .gs-card-head { display: flex; align-items: center; gap: .75rem; }
        .gs-card-name { font-weight: 700; color: var(--teal); font-size: 1.05rem; margin: 0; }
        .gs-card-sub { font-size: .78rem; color: var(--text-muted); margin: 0; }
        .gs-card-head .gs-chev { margin-left: auto; color: var(--text-muted); }
        .gs-svc-tag {
          display: inline-flex; align-items: center; gap: .35rem; font-size: .72rem; font-weight: 700;
          padding: .25rem .6rem; border-radius: 999px; background: var(--svc-bg); color: var(--svc);
        }
        .gs-card-row { display: flex; align-items: center; justify-content: space-between; gap: .5rem; flex-wrap: wrap; }
        .gs-card-time { display: inline-flex; align-items: center; gap: .3rem; font-size: .8rem; font-weight: 600; color: var(--text); }
        .gs-card-service { font-size: .82rem; color: var(--text-light); margin: 0; }
        .gs-next { font-size: .78rem; color: var(--text-light); display: flex; align-items: center; gap: .4rem; }
        .gs-next strong { color: var(--text); }
        .gs-progress-label { display: flex; justify-content: space-between; font-size: .72rem; color: var(--text-muted); margin-bottom: .3rem; }
        .gs-alerts { display: flex; flex-wrap: wrap; gap: .35rem; }
        .gs-alert {
          display: inline-flex; align-items: center; gap: .25rem; font-size: .7rem; font-weight: 600;
          padding: .2rem .5rem; border-radius: 6px; background: #fcebeb; color: #c93a3a;
        }
        .gs-alert.meds { background: #fff0e2; color: #b45e12; }

        /* day strip */
        .gs-strip-wrap { position: relative; }
        .gs-strip { position: relative; height: 10px; background: #f0f0f0; border-radius: 999px; overflow: hidden; }
        .gs-strip-seg { position: absolute; top: 0; bottom: 0; min-width: 4px; border-right: 1.5px solid var(--white); }
        .gs-strip-ticks { position: relative; height: 1.1rem; margin-top: .3rem; }
        .gs-strip-ticks span { position: absolute; transform: translateX(-50%); font-size: .65rem; color: var(--text-muted); white-space: nowrap; }
        .gs-detail .gs-strip { height: 16px; }

        /* empty */
        .gs-empty { text-align: center; color: var(--text-muted); padding: 2.5rem 1rem; background: var(--white); border-radius: var(--radius-md); border: 1px dashed rgba(0,0,0,.12); }

        /* detail */
        .gs-detail { display: flex; flex-direction: column; gap: 1.25rem; }
        .gs-back {
          align-self: flex-start; display: inline-flex; align-items: center; gap: .3rem;
          background: var(--teal); color: var(--white); border: none; border-radius: 999px;
          padding: .5rem 1rem .5rem .75rem; font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer;
        }
        .gs-back:hover { background: var(--teal-light); }
        .gs-panel { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: 1.25rem; }
        .gs-panel h3 { margin: 0 0 .9rem; font-size: 1rem; color: var(--teal); }
        .gs-hero { display: grid; grid-template-columns: auto 1fr auto; gap: 1rem; align-items: center; }
        .gs-hero h2 { margin: 0; color: var(--teal); font-size: 1.4rem; }
        .gs-hero p { margin: .15rem 0 0; font-size: .85rem; color: var(--text-light); }
        .gs-hero-right { display: flex; flex-direction: column; align-items: flex-end; gap: .45rem; }
        .gs-care { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: .75rem; margin-top: 1rem; }
        .gs-care-item { background: var(--cream); border-radius: var(--radius-sm); padding: .65rem .8rem; }
        .gs-care-item.warn { background: #fcebeb; }
        .gs-care-item label { display: block; font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; color: var(--text-muted); margin-bottom: .2rem; }
        .gs-care-item.warn label { color: #c93a3a; }
        .gs-care-item span { font-size: .85rem; color: var(--text); }

        .gs-summary { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: .5rem; margin-bottom: .9rem; }
        .gs-summary h3 { margin: 0; }
        .gs-summary-count { font-size: .82rem; color: var(--text-light); font-weight: 600; }
        .gs-legend { display: flex; flex-wrap: wrap; gap: .45rem; margin-top: .9rem; }
        .gs-legend .gs-chip { font-size: .74rem; padding: .3rem .7rem; }
        .gs-legend .gs-chip.off { opacity: .4; text-decoration: line-through; }

        /* timeline */
        .gs-timeline { display: flex; flex-direction: column; }
        .gs-tl-row { display: grid; grid-template-columns: 82px 28px 1fr; gap: .5rem; }
        .gs-tl-time { text-align: right; padding-top: .85rem; font-size: .78rem; font-weight: 700; color: var(--text); white-space: nowrap; }
        .gs-tl-time small { display: block; font-weight: 500; color: var(--text-muted); font-size: .68rem; }
        .gs-tl-rail { position: relative; display: flex; justify-content: center; }
        .gs-tl-rail::before { content: ''; position: absolute; top: 0; bottom: 0; width: 2px; background: #e6e6e6; }
        .gs-tl-row:first-child .gs-tl-rail::before { top: 1.1rem; }
        .gs-tl-row:last-child .gs-tl-rail::before { bottom: calc(100% - 1.1rem); }
        .gs-tl-node {
          position: relative; z-index: 1; margin-top: .75rem; width: 22px; height: 22px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center; border: 2.5px solid var(--cat); background: var(--white); color: var(--white);
        }
        .gs-tl-node.done { background: var(--cat); }
        .gs-tl-node.now { box-shadow: 0 0 0 4px var(--cat-bg); }
        .gs-tl-card {
          margin: .3rem 0; display: flex; align-items: flex-start; gap: .75rem;
          background: var(--cat-bg); border-left: 4px solid var(--cat); border-radius: 10px; padding: .7rem .85rem;
        }
        .gs-tl-card.done { opacity: .6; }
        .gs-tl-card.done .gs-tl-title { text-decoration: line-through; }
        .gs-tl-card.now { box-shadow: 0 0 0 2px var(--cat); }
        .gs-tl-icon { width: 34px; height: 34px; border-radius: 9px; background: var(--white); color: var(--cat); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .gs-tl-body { flex: 1; min-width: 0; }
        .gs-tl-title { margin: 0; font-weight: 700; font-size: .9rem; color: var(--text); display: flex; align-items: center; gap: .5rem; flex-wrap: wrap; }
        .gs-now-tag { font-size: .62rem; font-weight: 800; letter-spacing: .5px; color: var(--white); background: var(--cat); padding: .12rem .45rem; border-radius: 999px; }
        .gs-tl-note { margin: .2rem 0 0; font-size: .78rem; color: var(--text-light); }
        .gs-tl-cat { margin-top: .35rem; font-size: .66rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; color: var(--cat); }
        .gs-done-btn {
          flex-shrink: 0; align-self: center; display: inline-flex; align-items: center; gap: .3rem;
          border: 1.5px solid var(--cat); background: var(--white); color: var(--cat);
          border-radius: 999px; padding: .32rem .7rem; font: inherit; font-size: .72rem; font-weight: 700; cursor: pointer;
        }
        .gs-done-btn.done { background: var(--cat); color: var(--white); }

        @media (max-width: 640px) {
          .gs-search { min-width: 0; width: 100%; }
          .gs-hero { grid-template-columns: auto 1fr; }
          .gs-hero-right { grid-column: 1 / -1; flex-direction: row; align-items: center; justify-content: space-between; }
          .gs-tl-row { grid-template-columns: 58px 22px 1fr; gap: .35rem; }
          .gs-tl-time { font-size: .7rem; }
          .gs-tl-card { flex-wrap: wrap; }
          .gs-done-btn { margin-left: auto; }
        }
      `}</style>

      {selected ? (
        <PetScheduleDetail
          entry={selected}
          done={doneMap[selected.booking.id]}
          onToggle={(idx) => toggleDone(selected.booking.id, idx)}
          onBack={() => setSelectedId(null)}
          hiddenCategories={hiddenCategories}
          onToggleCategory={toggleCategory}
        />
      ) : (
        <>
          <div className="gs-toolbar">
            <div className="gs-chips">
              <button type="button" className={`gs-chip ${serviceFilter === 'all' ? 'active' : ''}`} onClick={() => setServiceFilter('all')}>
                All pets ({schedule.length})
              </button>
              {serviceTypesPresent.map((type) => {
                const svc = SERVICE_TYPES[type] || SERVICE_TYPES.hotel
                const count = schedule.filter((s) => s.booking.type === type).length
                return (
                  <button key={type} type="button" className={`gs-chip ${serviceFilter === type ? 'active' : ''}`} onClick={() => setServiceFilter(type)}>
                    <span className="gs-dot" style={{ background: svc.color }} />
                    {svc.label} ({count})
                  </button>
                )
              })}
            </div>
            <label className="gs-search">
              <Search size={16} color="var(--text-muted)" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search pet, owner or service" />
            </label>
          </div>

          {visible.length === 0 ? (
            <div className="gs-empty">No scheduled pets match your filter.</div>
          ) : (
            <div className="gs-grid">
              {visible.map(({ booking, pet, routine }) => {
                const svc = SERVICE_TYPES[booking.type] || SERVICE_TYPES.hotel
                const done = doneMap[booking.id]
                const doneCount = done.filter(Boolean).length
                const nextIdx = done.findIndex((d) => !d)
                const next = nextIdx >= 0 ? routine[nextIdx] : null
                return (
                  <button
                    key={booking.id}
                    type="button"
                    className="gs-card"
                    style={{ '--svc': svc.color, '--svc-bg': svc.bg }}
                    onClick={() => setSelectedId(booking.id)}
                  >
                    <div className="gs-card-head">
                      <PetAvatar pet={pet} size={46} />
                      <div>
                        <p className="gs-card-name">{booking.pet}</p>
                        <p className="gs-card-sub">{pet?.breed || 'Pet'} · {booking.customer}</p>
                      </div>
                      <ChevronRight className="gs-chev" size={20} />
                    </div>

                    <div className="gs-card-row">
                      <span className="gs-svc-tag"><span className="gs-dot" style={{ background: svc.color }} />{svc.label}</span>
                      <StatusBadge status={displayStatus(booking.status)} />
                    </div>
                    <div className="gs-card-row">
                      <p className="gs-card-service">{booking.service}</p>
                      <span className="gs-card-time"><Clock size={14} />{booking.time}</span>
                    </div>

                    <div>
                      <div className="gs-progress-label">
                        <span>Today&apos;s routine</span>
                        <span>{doneCount}/{routine.length} done</span>
                      </div>
                      <DayStrip routine={routine} done={done} />
                    </div>

                    <div className="gs-next">
                      {next ? (
                        <>
                          <span className="gs-dot" style={{ background: CATEGORIES[next.category].color }} />
                          Next: <strong>{next.title}</strong> · {formatTime(next.start)}
                        </>
                      ) : (
                        <>
                          <Check size={14} color="#2e8b4a" /> All activities completed
                        </>
                      )}
                    </div>

                    {(hasValue(pet?.allergies) || hasValue(pet?.medications)) && (
                      <div className="gs-alerts">
                        {hasValue(pet?.allergies) && (
                          <span className="gs-alert"><TriangleAlert size={12} /> Allergy: {pet.allergies}</span>
                        )}
                        {hasValue(pet?.medications) && (
                          <span className="gs-alert meds"><Pill size={12} /> Meds</span>
                        )}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          )}
        </>
      )}
    </div>
  )
}

/* ─── Detail: whole-day routine of one pet ─── */
const PetScheduleDetail = ({ entry, done, onToggle, onBack, hiddenCategories, onToggleCategory }) => {
  const { booking, pet, routine } = entry
  const svc = SERVICE_TYPES[booking.type] || SERVICE_TYPES.hotel
  const doneCount = done.filter(Boolean).length
  const currentIdx = booking.status === 'Upcoming' ? -1 : done.findIndex((d) => !d)
  const categoriesUsed = Object.keys(CATEGORIES).filter((key) => routine.some((s) => s.category === key))

  const careItems = [
    { label: 'Allergies', value: pet?.allergies, warn: hasValue(pet?.allergies) },
    { label: 'Diet', value: pet?.dietaryRestrictions, warn: false },
    { label: 'Medications', value: pet?.medications, warn: hasValue(pet?.medications) },
    { label: 'Condition', value: pet?.disability, warn: hasValue(pet?.disability) },
    { label: 'Temperament', value: pet?.temperament, warn: false },
    { label: 'Triggers', value: pet?.triggers, warn: hasValue(pet?.triggers) && !/none known/i.test(pet.triggers) },
  ].filter((c) => c.value)

  return (
    <div className="gs-detail">
      <button type="button" className="gs-back" onClick={onBack}>
        <ChevronLeft size={18} /> Back to schedule
      </button>

      <div className="gs-panel">
        <div className="gs-hero">
          <PetAvatar pet={pet} size={64} />
          <div>
            <h2>{booking.pet}</h2>
            <p>{pet?.id ? `${pet.id} · ` : ''}{pet?.breed} · {pet?.sex} · {pet?.age}</p>
            <p>Owner: {booking.customer}{pet?.contactNo ? ` · ${pet.contactNo}` : ''}</p>
          </div>
          <div className="gs-hero-right">
            <span className="gs-svc-tag" style={{ '--svc': svc.color, '--svc-bg': svc.bg }}>
              <span className="gs-dot" style={{ background: svc.color }} />{booking.service}
            </span>
            <StatusBadge status={displayStatus(booking.status)} />
          </div>
        </div>
        {careItems.length > 0 && (
          <div className="gs-care">
            {careItems.map((c) => (
              <div key={c.label} className={`gs-care-item ${c.warn ? 'warn' : ''}`}>
                <label>{c.label}</label>
                <span>{c.value}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="gs-panel">
        <div className="gs-summary">
          <h3>Day at a glance</h3>
          <span className="gs-summary-count">
            {formatTime(routine[0].start)} – {formatTime(routine[routine.length - 1].start + Math.min(routine[routine.length - 1].duration, 120))}
            {' · '}{doneCount}/{routine.length} done
          </span>
        </div>
        <DayStrip routine={routine} done={done} showTicks />
        <div className="gs-legend">
          {categoriesUsed.map((key) => {
            const cat = CATEGORIES[key]
            const count = routine.filter((s) => s.category === key).length
            const off = hiddenCategories.includes(key)
            return (
              <button
                key={key}
                type="button"
                className={`gs-chip ${off ? 'off' : ''}`}
                style={{ background: cat.bg, borderColor: cat.bg, color: cat.color }}
                onClick={() => onToggleCategory(key)}
                title={off ? 'Show in timeline' : 'Hide from timeline'}
              >
                <span className="gs-dot" style={{ background: cat.color }} />
                {cat.label} ({count})
              </button>
            )
          })}
        </div>
      </div>

      <div className="gs-panel">
        <h3>Daily routine</h3>
        <div className="gs-timeline">
          {routine.map((s, i) => {
            if (hiddenCategories.includes(s.category)) return null
            const cat = CATEGORIES[s.category]
            const Icon = s.title === 'Check-out' || s.title === 'Ready for pick-up' ? LogOut : s.category === 'health' && /medic/i.test(s.title) ? Pill : cat.icon
            const isDone = done[i]
            const isNow = i === currentIdx
            const state = isDone ? 'done' : isNow ? 'now' : ''
            return (
              <div key={i} className="gs-tl-row" style={{ '--cat': cat.color, '--cat-bg': cat.bg }}>
                <div className="gs-tl-time">
                  {formatTime(s.start)}
                  <small>{s.duration >= 60 ? `${Math.round(s.duration / 6) / 10} hr` : `${s.duration} min`}</small>
                </div>
                <div className="gs-tl-rail">
                  <div className={`gs-tl-node ${state}`}>{isDone && <Check size={12} strokeWidth={3} />}</div>
                </div>
                <div className={`gs-tl-card ${state}`}>
                  <div className="gs-tl-icon"><Icon size={18} /></div>
                  <div className="gs-tl-body">
                    <p className="gs-tl-title">
                      {s.title}
                      {isNow && <span className="gs-now-tag">NOW</span>}
                    </p>
                    {s.note && <p className="gs-tl-note">{s.note}</p>}
                    <div className="gs-tl-cat">{cat.label}</div>
                  </div>
                  <button type="button" className={`gs-done-btn ${isDone ? 'done' : ''}`} onClick={() => onToggle(i)}>
                    <Check size={13} strokeWidth={3} /> {isDone ? 'Done' : 'Mark done'}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default ScheduleView
