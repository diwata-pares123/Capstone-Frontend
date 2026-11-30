import { useEffect, useMemo, useState } from 'react'
import {
  AirVent, Bath, Bed, Camera, Check, ChevronLeft, ChevronRight, Clock, Footprints,
  HeartPulse, LogIn, LogOut, MapPin, MessageSquareText, Pill, Scissors, Search, ShieldCheck, ShoppingBasket, SprayCan, UserRound, Utensils, X,
} from 'lucide-react'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { useStaffDemoBookings, demoStaffName, bookingsForRole } from '../hooks/useStaffBookings.js'
import { demoPets } from '../data/petData.js'
import { PetIcon, getPetTypeStyle, getPetAge } from '../utils/petIcons.jsx'
import {
  CARE_TYPES, careDoneEntry, completionsToMap, describeFrequency, formatClock, occursOn, taskFromApi,
} from '../utils/facilityCareStore.js'
import { getBelongings, listCareTasks, listCareCompletions, setCareCompletion, listRoutineCompletions, setRoutineCompletion } from '../services/facilityService.js'
import { listAllBookings } from '../services/bookingService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

const API_SERVICE_TYPE_LABEL = { grooming: 'Pet Grooming', boarding: 'Pet Hotel', training: 'Pet Training', vet_consultations: 'Vet Consultation', daycare: 'Pet Daycare' }
const API_SERVICE_TYPE_KEY = { grooming: 'grooming', boarding: 'hotel', training: 'training', vet_consultations: 'vet', daycare: 'daycare' }
const API_STATUS_LABEL = { pending: 'Upcoming', checked_in: 'In Progress', 'Under Care': 'In Progress', Closed: 'Completed', completed: 'Completed' }
const formatApiTime = (time) => {
  const match = /^(\d{1,2}):(\d{2})/.exec(String(time || ''))
  if (!match) return time || ''
  const h24 = Number.parseInt(match[1], 10)
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${match[2]} ${period}`
}

const REAL_ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// Same gap as FacilityCarePage.jsx's TYPE_ICONS — every CARE_TYPES key
// needs an entry here too, confirmed the hard way.
const CARE_ICONS = { disinfection: ShieldCheck, sanitation: SprayCan, aircon: AirVent, feeding: Utensils, potty_break: Footprints, cctv_checkin: Camera }
const CARE_MINUTES = 30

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
  grooming: { label: 'Pet Grooming', color: '#cc3f78', bg: '#fce8f0' },
  daycare:  { label: 'Pet Daycare',  color: '#d9731a', bg: '#fff0e2' },
  hotel:    { label: 'Pet Hotel',    color: '#3a63c9', bg: '#e8eefb' },
  training: { label: 'Pet Training', color: '#2e8b4a', bg: '#e5f5ea' },
  vet:      { label: 'Vet Consultation', color: '#c93a3a', bg: '#fcebeb' },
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

/* ─── Date helpers ─── */
const parseDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}
const toISO = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n)
// Weeks start on Monday.
const startOfWeek = (date) => addDays(date, -((date.getDay() + 6) % 7))
const sameDay = (a, b) => toISO(a) === toISO(b)
const weekLabel = (start) => {
  const end = addDays(start, 6)
  const startStr = start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const endStr = end.toLocaleDateString('en-US', start.getMonth() === end.getMonth() ? { day: 'numeric' } : { month: 'short', day: 'numeric' })
  return `${startStr} – ${endStr}, ${end.getFullYear()}`
}

const HOUR_PX = 64

// A booking's span on the calendar: first activity to the end of the last
// one (long overnight steps are capped, matching the day strip).
const entrySpan = (routine) => {
  const start = routine[0]?.start ?? 0
  const end = routine.reduce((max, s) => Math.max(max, s.start + Math.min(s.duration, 120)), start + 30)
  return { start, end }
}

// Side-by-side lanes for bookings that overlap on the same day.
const layoutDay = (entries) => {
  const sorted = entries.slice().sort((a, b) => a.span.start - b.span.start)
  const laneEnds = []
  const placed = sorted.map((entry) => {
    let lane = laneEnds.findIndex((end) => end <= entry.span.start)
    if (lane === -1) lane = laneEnds.length
    laneEnds[lane] = entry.span.end
    return { entry, lane }
  })
  return placed.map((p) => ({ ...p, lanes: laneEnds.length }))
}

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
  const raw = booking.type === 'grooming' ? buildGroomingRoutine(booking, pet)
    : booking.type === 'daycare' ? buildDaycareRoutine(booking, pet)
    : buildHotelRoutine(booking, pet)
  // Stable, content-derived completion key -- the real backend keys
  // completions by this string, not array position, so adding/reordering a
  // step elsewhere in the routine never silently remaps an already-completed
  // step onto a different one.
  const seen = {}
  return raw.map((s) => {
    seen[s.category] = (seen[s.category] || 0) + 1
    return { ...s, stepKey: `${s.category}-${seen[s.category]}` }
  })
}

// Checked-out/completed bookings always show fully done -- the service
// already happened in full, regardless of whether every step got an
// explicit completion logged (true for any booking finished before this
// feature existed). Anything still upcoming/in progress is driven entirely
// by the real backend record now that one exists -- no more guessing from
// the clock.
const computeDone = (booking, routine, completions) => {
  if (booking.status === 'Checked Out' || booking.status === 'Completed') return routine.map(() => true)
  return routine.map((s) => Boolean(completions[`${booking.id}@${s.stepKey}`]))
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
// viewStaffName + readOnly: Frontdesk opening a staff member's profile sees
// exactly what that person sees on their own Schedule tab, without the
// Mark done / Send update actions (those stay the staff member's job).
const ScheduleView = ({
  isGroomer, userName, token, bookings, bookingsLoading = false, bookingsError = '',
  onRetryBookings, onOpenLiveUpdates, viewStaffName, readOnly = false,
}) => {
  const role = isGroomer ? 'pet_groomer' : 'pet_attendant'
  const myAssignee = isGroomer ? 'Pet Groomer' : 'Pet Attendant'
  const [careTasks, setCareTasks] = useState([])
  const [careDone, setCareDoneMap] = useState({})
  const [selectedCare, setSelectedCare] = useState(null) // { taskId, iso }

  useEffect(() => {
    listCareTasks({ token })
      .then((res) => { if (res?.success) setCareTasks(res.data.map(taskFromApi)) })
      .catch(() => {})
  }, [token])

  const myCareTasks = careTasks.filter((t) => t.assignee === myAssignee || t.assignee === 'All Staff')
  const staffDemoBookings = useStaffDemoBookings([viewStaffName || userName, demoStaffName(isGroomer)])
  const [profileBookings, setProfileBookings] = useState([])
  const [profileBookingsLoading, setProfileBookingsLoading] = useState(Boolean(token && viewStaffName && bookings === undefined))
  const [profileBookingsError, setProfileBookingsError] = useState('')

  // The Manager/Frontdesk staff profile opens a read-only Schedule outside
  // the staff dashboard. It still fetches the same assigned booking list;
  // the staff dashboard itself passes its already-loaded shared list here.
  const refetchProfileBookings = () => {
    if (!token || !viewStaffName || bookings !== undefined) return
    setProfileBookingsLoading(true)
    setProfileBookingsError('')
    listAllBookings({ token })
      .then((response) => {
        if (!response?.success || !Array.isArray(response.bookings)) {
          setProfileBookingsError('Could not load this staff schedule. Please try again.')
          return
        }
        const staffBookings = response.bookings
          .filter((booking) => (booking.assigned_staff_name || '') === viewStaffName)
          .map((booking) => ({
            id: booking.booking_id,
            time: formatApiTime(booking.appointment_time),
            date: booking.booking_date,
            type: API_SERVICE_TYPE_KEY[booking.service_type] || 'hotel',
            service: API_SERVICE_TYPE_LABEL[booking.service_type] || booking.service_type,
            pet: booking.pet_name,
            customer: booking.owner_name || 'Customer',
            status: booking.status === 'cancelled'
              ? 'Cancelled'
              : API_STATUS_LABEL[booking.service_request_status] || (booking.status === 'confirmed' ? 'Upcoming' : 'Pending'),
            addOns: [],
          }))
        setProfileBookings(staffBookings)
      })
      .catch(() => setProfileBookingsError('Could not load this staff schedule. Please try again.'))
      .finally(() => setProfileBookingsLoading(false))
  }
  useEffect(() => {
    if (bookings !== undefined || !viewStaffName) return undefined
    refetchProfileBookings()
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchProfileBookings)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchProfileBookings)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, viewStaffName, bookings])
  const effectiveBookings = bookings === undefined ? profileBookings : bookings
  const effectiveBookingsLoading = bookings === undefined ? profileBookingsLoading : bookingsLoading
  const effectiveBookingsError = bookings === undefined ? profileBookingsError : bookingsError

  // Real per-step routine completions (see buildRoutine's stepKey above).
  // GAP FIX: this used to be entirely local (doneMap, pure React state,
  // lost on reload) -- real GET/POST /facility/routine-completions now
  // exist, same pattern as the facility-care completions just above.
  const [routineCompletions, setRoutineCompletions] = useState({})
  const [routineError, setRoutineError] = useState('')

  const schedule = useMemo(() => (
    bookingsForRole(token
      ? (effectiveBookingsLoading ? [] : effectiveBookings.filter((b) => b.status !== 'Pending'))
      : staffDemoBookings, isGroomer)
      .slice()
      .sort((a, b) => toMinutes(a.time) - toMinutes(b.time))
      .map((booking) => {
        const pet = demoPets.find((p) => p.name === booking.pet)
        const routine = buildRoutine(booking, pet)
        return { booking, pet, routine, span: entrySpan(routine), done: computeDone(booking, routine, routineCompletions) }
      })
  ), [effectiveBookings, effectiveBookingsLoading, token, staffDemoBookings, routineCompletions, isGroomer])

  // Demo/local bookings (numeric ids) skip the real backend entirely,
  // matching how getBelongings already guards on REAL_ID_RE elsewhere in
  // this file -- only real bookings' completions are ever fetched.
  const realBookingIdsKey = schedule.map(({ booking }) => booking.id).filter((id) => REAL_ID_RE.test(String(id))).join(',')
  const refetchRoutineCompletions = () => {
    if (!token || !realBookingIdsKey) { setRoutineCompletions({}); return }
    listRoutineCompletions({ token, booking_ids: realBookingIdsKey.split(',') })
      .then((res) => {
        if (!res?.success || !Array.isArray(res.data)) return
        setRoutineCompletions(Object.fromEntries(res.data.map((r) => [`${r.booking_id}@${r.step_key}`, { by: r.by, at: r.at }])))
      })
      .catch(() => {})
  }
  useEffect(() => {
    refetchRoutineCompletions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, realBookingIdsKey])

  // Open on today, or on the latest booking's date if this week is empty.
  const [anchorDate, setAnchorDate] = useState(() => {
    const now = new Date()
    const thisWeek = startOfWeek(now)
    const thisWeekEnd = addDays(thisWeek, 7)
    const hasThisWeek = schedule.some(({ booking }) => {
      const d = parseDate(booking.date)
      return d >= thisWeek && d < thisWeekEnd
    })
    if (hasThisWeek || schedule.length === 0) return now
    const latest = schedule.reduce((max, { booking }) => (booking.date > max ? booking.date : max), schedule[0].booking.date)
    return parseDate(latest)
  })
  // Real finding: this initial guess above runs synchronously at mount,
  // before the real booking fetch resolves -- so it's always computed
  // The initial anchor is calculated before real bookings finish loading.
  // Re-evaluate it once the shared booking list arrives so the calendar
  // opens on the same week represented by the staff booking views.
  const [hasAutoAnchored, setHasAutoAnchored] = useState(false)
  useEffect(() => {
    if (!token || effectiveBookingsLoading || hasAutoAnchored) return
    setHasAutoAnchored(true)
    const now = new Date()
    const thisWeek = startOfWeek(now)
    const thisWeekEnd = addDays(thisWeek, 7)
    const hasThisWeek = schedule.some(({ booking }) => {
      const d = parseDate(booking.date)
      return d >= thisWeek && d < thisWeekEnd
    })
    // Always re-anchor to the correct value, even when that value is `now`:
    // the initial guess above may have already wandered off to a local-demo
    // date (no real bookings existed yet to check against), so skipping the
    // update here when hasThisWeek is true would leave it stuck there.
    if (hasThisWeek || schedule.length === 0) {
      setAnchorDate(now)
      return
    }
    const latest = schedule.reduce((max, { booking }) => (booking.date > max ? booking.date : max), schedule[0].booking.date)
    setAnchorDate(parseDate(latest))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveBookingsLoading, hasAutoAnchored, schedule, token])

  // Covers the full week around whatever's on screen, regardless of
  // day-vs-week view mode, so completions are always ready without needing
  // to reorder this fetch around the later calMode/days computation.
  const refetchCareCompletions = () => {
    const rangeStart = startOfWeek(anchorDate)
    const rangeEnd = addDays(rangeStart, 6)
    listCareCompletions({ token, from: toISO(rangeStart), to: toISO(rangeEnd) })
      .then((res) => { if (res?.success) setCareDoneMap(completionsToMap(res.data)) })
      .catch(() => {})
  }
  useEffect(() => {
    refetchCareCompletions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, anchorDate])
  // Phones open on the Day view (a week of columns doesn't fit)
  const [calMode, setCalMode] = useState(() => (typeof window !== 'undefined' && window.innerWidth <= 640 ? 'day' : 'week'))
  const openDay = (date) => {
    setAnchorDate(date)
    setCalMode('day')
  }

  const [selectedId, setSelectedId] = useState(null)
  const [serviceFilter, setServiceFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [hiddenCategories, setHiddenCategories] = useState([])

  const toggleDone = (bookingId, stepKey, currentlyDone) => {
    if (readOnly) return
    const next = !currentlyDone
    const key = `${bookingId}@${stepKey}`
    setRoutineError('')
    // Optimistic -- `by` is resolved server-side from the authenticated
    // user, same pattern as toggleCareDone below.
    setRoutineCompletions((prev) => {
      const copy = { ...prev }
      if (next) copy[key] = { by: userName || myAssignee, at: new Date().toISOString() }
      else delete copy[key]
      return copy
    })
    // Demo/local bookings have no real backend row to write to.
    if (!token || !REAL_ID_RE.test(String(bookingId))) return
    setRoutineCompletion({ token, booking_id: bookingId, step_key: stepKey, done: next })
      .then((res) => {
        refetchRoutineCompletions()
        if (!res?.success) { setRoutineError(res?.message || 'Could not update this step. Please try again.'); return }
        logAuditEvent({
          role, actor: userName || myAssignee, module: 'Pet Schedule',
          action: next ? 'Completed routine step' : 'Unmarked routine step',
          details: `${stepKey} (booking ${bookingId})`,
        })
      })
      .catch((err) => {
        refetchRoutineCompletions()
        setRoutineError(err?.message || 'Could not update this step. Please try again.')
      })
  }

  const toggleCategory = (key) =>
    setHiddenCategories((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))

  const serviceTypesPresent = [...new Set(schedule.map((s) => s.booking.type))]
  // 'care' = the Facility tasks chip: show only facility tasks, no pets
  const showCare = serviceFilter === 'all' || serviceFilter === 'care'
  const visible = schedule.filter(({ booking, pet }) => {
    if (serviceFilter === 'care') return false
    if (serviceFilter !== 'all' && booking.type !== serviceFilter) return false
    const q = search.trim().toLowerCase()
    if (!q) return true
    return [booking.pet, booking.customer, booking.service, pet?.breed].some((v) => v?.toLowerCase().includes(q))
  })

  const selected = schedule.find((s) => s.booking.id === selectedId)

  const isWeek = calMode === 'week'
  const weekStart = startOfWeek(anchorDate)
  const days = isWeek ? Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)) : [anchorDate]
  const stepDays = isWeek ? 7 : 1
  const weekEntries = visible.filter(({ booking }) => days.some((d) => toISO(d) === booking.date))
  // Facility care tasks (disinfection, sanitation, aircon) assigned to this role.
  const careEntries = showCare
    ? days.flatMap((d) => myCareTasks.filter((t) => occursOn(t, d)).map((task) => {
      const [h, m] = task.time.split(':').map(Number)
      const start = h * 60 + m
      return { kind: 'care', task, iso: toISO(d), span: { start, end: start + CARE_MINUTES } }
    }))
    : []
  const allEntries = [...weekEntries, ...careEntries]
  const firstHour = Math.min(8, ...allEntries.map((e) => Math.floor(e.span.start / 60)))
  const lastHour = Math.min(24, Math.max(18, ...allEntries.map((e) => Math.ceil(e.span.end / 60))))
  const hours = Array.from({ length: lastHour - firstHour }, (_, i) => firstHour + i)
  const today = new Date()
  // Overlapping bookings sit side by side, so busier days get wider columns.
  const dayLayouts = days.map((d) => {
    const iso = toISO(d)
    return layoutDay([...weekEntries.filter((e) => e.booking.date === iso), ...careEntries.filter((e) => e.iso === iso)])
  })
  const todayISO = toISO(new Date())
  const toggleCareDone = (task, iso) => {
    const isDone = !!careDoneEntry(careDone, task.id, iso)
    const next = !isDone
    const actor = userName || myAssignee
    // Optimistic — `by` is resolved server-side from the authenticated user,
    // the local actor name here is only a placeholder until the next refetch.
    setCareDoneMap((prev) => {
      const copy = { ...prev }
      const key = `${task.id}@${iso}`
      if (next) copy[key] = { by: actor, at: new Date().toISOString() }
      else delete copy[key]
      return copy
    })
    setCareCompletion({ token, task_id: task.id, date: iso, done: next, by: actor })
      .then((res) => {
        // Always refetch — the backend resolves `by` to a generic label
        // ("Staff Member"), not the real logged-in user's name, so the
        // optimistic update above is only a placeholder until this corrects it.
        refetchCareCompletions()
        if (res?.success) {
          logAuditEvent({
            role, actor, module: 'Facility Care',
            action: isDone ? 'Unmarked facility task' : 'Completed facility task',
            details: `${task.title} — ${task.area} (${iso})`,
          })
        }
      })
      .catch(() => refetchCareCompletions())
  }
  const colTemplate = `64px ${dayLayouts
    .map((placed) => {
      const lanes = Math.max(1, placed[0]?.lanes ?? 1)
      return isWeek ? `minmax(${lanes * 104}px, ${lanes}fr)` : 'minmax(0, 1fr)'
    })
    .join(' ')}`
  const nowMin = today.getHours() * 60 + today.getMinutes()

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
        /* Service pills: tinted in the service's color (no bullet dot, so they read as filters, not a checklist) */
        .gs-chip--svc { background: var(--chip-bg); border-color: var(--chip-bg); color: var(--chip); }
        .gs-chip--svc:hover { border-color: var(--chip); }
        .gs-chip--svc.active { background: var(--chip); border-color: var(--chip); color: var(--white); }
        .gs-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .gs-search {
          display: flex; align-items: center; gap: .4rem; background: var(--white);
          border: 1.5px solid var(--border); border-radius: 999px; padding: .4rem .85rem; min-width: 220px;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .gs-search input { border: none; outline: none; font: inherit; font-size: .85rem; width: 100%; background: transparent; }
        .gs-search:focus-within { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }

        .gs-svc-tag {
          display: inline-flex; align-items: center; gap: .35rem; font-size: .72rem; font-weight: 700;
          padding: .25rem .6rem; border-radius: 999px; background: var(--svc-bg); color: var(--svc);
        }

        /* week navigation */
        .gs-weeknav { display: flex; align-items: center; gap: .5rem; flex-wrap: wrap; }
        .gs-weeknav h3 { margin: 0 0 0 .35rem; font-size: 1.05rem; color: var(--teal); }
        .gs-nav-btn {
          display: inline-flex; align-items: center; justify-content: center; height: 34px; min-width: 34px;
          border: 1.5px solid var(--border); background: var(--white); color: var(--teal); border-radius: 8px;
          font: inherit; font-size: .8rem; font-weight: 700; padding: 0 .6rem; cursor: pointer;
        }
        .gs-nav-btn:hover { border-color: var(--teal); }

        /* calendar */
        .gs-cal { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); overflow-x: auto; }
        .gs-cal-row { display: grid; }
        .gs-mode { display: inline-flex; margin-left: auto; border: 1.5px solid var(--border); border-radius: 8px; overflow: hidden; }
        .gs-mode button { border: none; background: var(--white); color: var(--text); font: inherit; font-size: .8rem; font-weight: 700; padding: .45rem .9rem; cursor: pointer; }
        .gs-mode button.active { background: var(--teal); color: var(--white); }
        button.gs-cal-day { background: none; border-top: none; border-right: none; border-bottom: none; font: inherit; cursor: pointer; }
        button.gs-cal-day:hover span { background: var(--cream); }
        button.gs-cal-day.today:hover span { background: var(--teal-light); }
        .gs-cal-head { border-bottom: 1px solid var(--border); }
        .gs-cal-day { text-align: center; padding: .6rem .25rem; border-left: 1px solid #eee; }
        .gs-cal-day small { display: block; font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; color: var(--text-muted); }
        .gs-cal-day span {
          display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; margin-top: .15rem;
          border-radius: 50%; font-size: 1rem; font-weight: 700; color: var(--text);
        }
        .gs-cal-day.today span { background: var(--teal); color: var(--white); }
        .gs-cal-day em { display: block; font-style: normal; font-size: .66rem; color: var(--text-muted); min-height: .9rem; }
        .gs-cal-hours { position: relative; }
        .gs-cal-hour { height: ${HOUR_PX}px; position: relative; }
        .gs-cal-hour span { position: absolute; top: -.5rem; right: .5rem; font-size: .68rem; color: var(--text-muted); white-space: nowrap; }
        .gs-cal-hour:first-child span { top: .15rem; }
        .gs-cal-col {
          position: relative; border-left: 1px solid #eee;
          background-image: repeating-linear-gradient(to bottom, #eee 0, #eee 1px, transparent 1px, transparent ${HOUR_PX}px);
        }
        .gs-cal-col.today { background-color: #f6fbfb; }
        .gs-now-line { position: absolute; left: 0; right: 0; height: 2px; background: #c93a3a; z-index: 2; pointer-events: none; }
        .gs-now-line::before { content: ''; position: absolute; left: -4px; top: -4px; width: 10px; height: 10px; border-radius: 50%; background: #c93a3a; }
        .gs-event {
          position: absolute; z-index: 1; overflow: hidden; text-align: left; cursor: pointer;
          background: var(--svc-bg); border: none; border-left: 4px solid var(--svc); border-radius: 8px;
          padding: .3rem .45rem; font: inherit; color: var(--text); display: flex; flex-direction: column; gap: .1rem;
          transition: box-shadow .15s ease, transform .15s ease;
        }
        .gs-event:hover { box-shadow: var(--shadow-md); transform: translateY(-1px); z-index: 3; }
        .gs-event.finished > * { opacity: .55; }
        .gs-event-name { font-weight: 700; font-size: .8rem; color: var(--svc); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .gs-event-meta { font-size: .68rem; line-height: 1.3; color: var(--text-light); overflow: hidden; }
        .gs-nowrap { white-space: nowrap; }
        .gs-ftask {
          position: absolute; z-index: 1; overflow: hidden; text-align: left; cursor: pointer; font: inherit;
          background: repeating-linear-gradient(135deg, var(--care-bg) 0 6px, var(--white) 6px 12px);
          border: 1.5px dashed var(--care); border-radius: 8px; padding: .2rem .4rem;
          display: flex; align-items: center; gap: .3rem; color: var(--care);
        }
        .gs-ftask:hover { box-shadow: var(--shadow-md); z-index: 3; }
        .gs-ftask.done { border-style: solid; background: var(--care-bg); opacity: .65; }
        .gs-ftask-title { font-size: .7rem; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
        .gs-ftask svg { flex-shrink: 0; }
        .gs-chip.care.active { background: #5b3fa0; border-color: #5b3fa0; }
        .gs-care-pop { position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,.35); display: flex; align-items: center; justify-content: center; padding: 16px; }
        .gs-care-card { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-md); width: 100%; max-width: 420px; padding: 1.25rem; display: flex; flex-direction: column; gap: .8rem; border-top: 5px solid var(--care); box-sizing: border-box; }
        .gs-care-card-head { display: flex; gap: .7rem; align-items: flex-start; }
        .gs-care-card-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; background: var(--care-bg); color: var(--care); }
        .gs-care-card h3 { margin: 0; font-size: 1.05rem; color: var(--text); }
        .gs-care-card-type { font-size: .72rem; font-weight: 700; color: var(--care); text-transform: uppercase; letter-spacing: .4px; }
        .gs-care-close { margin-left: auto; border: none; background: none; color: var(--text-muted); cursor: pointer; padding: .2rem; }
        .gs-care-rows { display: flex; flex-direction: column; gap: .4rem; font-size: .84rem; color: var(--text-light); }
        .gs-care-rows span { display: flex; align-items: center; gap: .45rem; }
        .gs-care-notes { margin: 0; font-size: .84rem; color: var(--text); background: var(--cream); border-radius: 8px; padding: .6rem .75rem; }
        .gs-care-action { display: flex; justify-content: space-between; align-items: center; gap: .5rem; flex-wrap: wrap; }
        .gs-care-action small { font-size: .74rem; color: var(--text-muted); }
        .gs-care-btn { display: inline-flex; align-items: center; gap: .35rem; border: 1.5px solid #2e7d32; background: #2e7d32; color: var(--white); border-radius: 999px; padding: .45rem 1rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; margin-left: auto; }
        .gs-care-btn.done { background: #e6f6e8; color: #2e7d32; }
        .gs-care-btn:disabled { opacity: .45; cursor: not-allowed; }
        .gs-event-tasks { margin-top: auto; display: inline-flex; align-items: center; gap: .25rem; font-size: .66rem; font-weight: 700; color: var(--svc); }
        .gs-cal-note { font-size: .78rem; color: var(--text-muted); margin: -.5rem 0 0; }

        /* day strip */
        .gs-strip-wrap { position: relative; }
        .gs-strip { position: relative; height: 10px; background: #f0f0f0; border-radius: 999px; overflow: hidden; }
        .gs-strip-seg { position: absolute; top: 0; bottom: 0; min-width: 4px; border-right: 1.5px solid var(--white); }
        .gs-strip-ticks { position: relative; height: 1.1rem; margin-top: .3rem; }
        .gs-strip-ticks span { position: absolute; transform: translateX(-50%); font-size: .65rem; color: var(--text-muted); white-space: nowrap; }
        .gs-detail .gs-strip { height: 16px; }


        /* detail */
        .gs-detail { display: flex; flex-direction: column; gap: 1.25rem; }
        .gs-back {
          align-self: flex-start; display: inline-flex; align-items: center; gap: .3rem;
          background: var(--teal); color: var(--white); border: none; border-radius: 999px;
          padding: .5rem 1rem .5rem .75rem; font: inherit; font-size: .85rem; font-weight: 600; cursor: pointer;
        }
        .gs-back:hover { background: var(--teal-light); }
        .gs-error { background: #fdecea; color: #b3261e; border-radius: var(--radius-sm); padding: .7rem .9rem; font-size: .85rem; font-weight: 600; margin: 0; }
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

        /* belongings from front desk */
        .gs-belong { display: grid; grid-template-columns: auto 1fr; gap: 1rem; margin-top: .75rem; border: 1.5px dashed #b5dcdc; background: #f3fafa; border-radius: var(--radius-sm); padding: .9rem 1rem; }
        .gs-basket { width: 76px; border-radius: 12px; background: var(--teal); color: var(--white); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: .55rem .4rem; text-align: center; }
        .gs-basket small { font-size: .62rem; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; opacity: .8; }
        .gs-basket strong { font-size: 1.9rem; line-height: 1.1; }
        .gs-basket.none { background: #e6e6e6; color: var(--text-muted); }
        .gs-belong-body { min-width: 0; display: flex; flex-direction: column; gap: .5rem; }
        .gs-belong-title { display: flex; align-items: center; gap: .4rem; font-size: .68rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; color: var(--teal); margin: 0; }
        .gs-belong-items { display: flex; flex-wrap: wrap; gap: .35rem; }
        .gs-belong-items span { font-size: .76rem; font-weight: 600; background: var(--white); border: 1px solid #cfe6e6; color: var(--text); border-radius: 999px; padding: .2rem .6rem; }
        .gs-belong-note { margin: 0; font-size: .85rem; color: var(--text); display: flex; gap: .45rem; align-items: flex-start; }
        .gs-belong-note svg { flex-shrink: 0; margin-top: .15rem; color: var(--teal); }
        .gs-belong-meta { font-size: .72rem; color: var(--text-muted); margin: 0; }

        .gs-summary { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: .5rem; margin-bottom: .9rem; }
        .gs-summary h3 { margin: 0; }
        .gs-summary-count { font-size: .82rem; color: var(--text-light); font-weight: 600; }
        .gs-send-btn { margin-right: .4rem; }
        .gs-legend { display: flex; flex-wrap: wrap; gap: .45rem; margin-top: .9rem; }
        .gs-legend .gs-chip { font-size: .74rem; padding: .3rem .7rem; }
        .gs-legend .gs-chip.off { opacity: .4; }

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
          .gs-chips { flex-wrap: wrap; min-width: 0; }
          .gs-chips .gs-chip { flex-shrink: 0; }
          .gs-weeknav { flex-wrap: wrap; gap: .5rem; }
          .gs-weeknav h3 { flex: 1 1 100%; order: -1; font-size: 1rem; margin: 0; }
          .gs-mode { margin-left: auto; }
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
          isGroomer={isGroomer}
          entry={selected}
          done={selected.done}
          onToggle={(idx) => toggleDone(selected.booking.id, selected.routine[idx].stepKey, selected.done[idx])}
          onBack={() => setSelectedId(null)}
          hiddenCategories={hiddenCategories}
          onToggleCategory={toggleCategory}
          error={routineError}
          token={token}
          onOpenLiveUpdates={readOnly ? undefined : onOpenLiveUpdates}
          readOnly={readOnly}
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
                  <button key={type} type="button" className={`gs-chip gs-chip--svc ${serviceFilter === type ? 'active' : ''}`} style={{ '--chip': svc.color, '--chip-bg': svc.bg }} onClick={() => setServiceFilter(type)}>
                    {svc.label} ({count})
                  </button>
                )
              })}
              <button
                type="button"
                className={`gs-chip care ${serviceFilter === 'care' ? 'active' : ''}`}
                onClick={() => setServiceFilter('care')}
                title="Only the disinfection, sanitation and aircon cleaning assigned to you"
              >
                <SprayCan size={14} /> Facility tasks
              </button>
            </div>
            <label className="gs-search">
              <Search size={16} color="var(--text-muted)" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
            </label>
          </div>

          <div className="gs-weeknav">
            <button type="button" className="gs-nav-btn" onClick={() => setAnchorDate((d) => addDays(d, -stepDays))} aria-label={isWeek ? 'Previous week' : 'Previous day'}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="gs-nav-btn" onClick={() => setAnchorDate(new Date())}>Today</button>
            <button type="button" className="gs-nav-btn" onClick={() => setAnchorDate((d) => addDays(d, stepDays))} aria-label={isWeek ? 'Next week' : 'Next day'}>
              <ChevronRight size={18} />
            </button>
            <h3>
              {isWeek
                ? weekLabel(weekStart)
                : anchorDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
            </h3>
            <div className="gs-mode">
              <button type="button" className={!isWeek ? 'active' : ''} onClick={() => setCalMode('day')}>Day</button>
              <button type="button" className={isWeek ? 'active' : ''} onClick={() => setCalMode('week')}>Week</button>
            </div>
          </div>

          <div className="gs-cal">
            <div className="gs-cal-inner">
              <div className="gs-cal-row gs-cal-head" style={{ gridTemplateColumns: colTemplate }}>
                <div />
                {days.map((d) => {
                  const count = weekEntries.filter((e) => e.booking.date === toISO(d)).length
                  const careCount = careEntries.filter((e) => e.iso === toISO(d)).length
                  const label = [
                    count > 0 && `${count} pet${count > 1 ? 's' : ''}`,
                    careCount > 0 && `${careCount} task${careCount > 1 ? 's' : ''}`,
                  ].filter(Boolean).join(' · ')
                  return (
                    <button
                      key={toISO(d)}
                      type="button"
                      className={`gs-cal-day ${sameDay(d, today) ? 'today' : ''}`}
                      onClick={() => (isWeek ? openDay(d) : setCalMode('week'))}
                      title={isWeek ? 'Open this day' : 'Back to week'}
                    >
                      <small>{d.toLocaleDateString('en-US', { weekday: 'short' })}</small>
                      <span>{d.getDate()}</span>
                      <em>{label}</em>
                    </button>
                  )
                })}
              </div>

              <div className="gs-cal-row" style={{ gridTemplateColumns: colTemplate }}>
                <div className="gs-cal-hours">
                  {hours.map((h) => (
                    <div key={h} className="gs-cal-hour"><span>{formatTime(h * 60).replace(':00', '')}</span></div>
                  ))}
                </div>
                {days.map((d, dayIdx) => {
                  const iso = toISO(d)
                  const isToday = sameDay(d, today)
                  const placed = dayLayouts[dayIdx]
                  return (
                    <div key={iso} className={`gs-cal-col ${isToday ? 'today' : ''}`} style={{ height: hours.length * HOUR_PX }}>
                      {isToday && nowMin >= firstHour * 60 && nowMin <= lastHour * 60 && (
                        <div className="gs-now-line" style={{ top: ((nowMin - firstHour * 60) / 60) * HOUR_PX }} />
                      )}
                      {placed.map(({ entry, lane, lanes }) => {
                        if (entry.kind === 'care') {
                          const { task, span } = entry
                          const type = CARE_TYPES[task.type]
                          const Icon = CARE_ICONS[task.type]
                          const isDone = !!careDoneEntry(careDone, task.id, iso)
                          return (
                            <button
                              key={`${task.id}@${iso}`}
                              type="button"
                              className={`gs-ftask ${isDone ? 'done' : ''}`}
                              style={{
                                '--care': type.color, '--care-bg': type.bg,
                                top: ((span.start - firstHour * 60) / 60) * HOUR_PX,
                                height: (CARE_MINUTES / 60) * HOUR_PX - 2,
                                left: `calc(${(lane / lanes) * 100}% + 3px)`,
                                width: `calc(${100 / lanes}% - 6px)`,
                              }}
                              title={`${formatClock(task.time)} · ${task.title} · ${task.area}`}
                              onClick={() => setSelectedCare({ taskId: task.id, iso })}
                            >
                              {isDone ? <Check size={12} strokeWidth={3} /> : <Icon size={12} />}
                              <span className="gs-ftask-title">{task.title}</span>
                            </button>
                          )
                        }
                        const { booking, routine, span, done } = entry
                        const svc = SERVICE_TYPES[booking.type] || SERVICE_TYPES.hotel
                        const pending = done.filter((v) => !v).length
                        const top = ((span.start - firstHour * 60) / 60) * HOUR_PX
                        const height = Math.max(((Math.min(span.end, lastHour * 60) - span.start) / 60) * HOUR_PX - 2, 30)
                        return (
                          <button
                            key={booking.id}
                            type="button"
                            className={`gs-event ${pending === 0 ? 'finished' : ''}`}
                            style={{
                              '--svc': svc.color, '--svc-bg': svc.bg,
                              top, height,
                              left: `calc(${(lane / lanes) * 100}% + 3px)`,
                              width: `calc(${100 / lanes}% - 6px)`,
                            }}
                            title={`${booking.pet} · ${svc.label} · ${formatTime(span.start)} – ${formatTime(span.end)}`}
                            onClick={() => setSelectedId(booking.id)}
                          >
                            <span className="gs-event-name">{booking.pet}</span>
                            <span className="gs-event-meta"><span className="gs-nowrap">{formatTime(span.start)} –</span> <span className="gs-nowrap">{formatTime(span.end)}</span></span>
                            <span className="gs-event-meta">{svc.label}</span>
                            <span className="gs-event-tasks">
                              {pending === 0 ? <><Check size={11} strokeWidth={3} /> All done</> : `${pending}/${routine.length} tasks left`}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
          {effectiveBookingsLoading ? (
            <p className="gs-cal-note">Loading schedule…</p>
          ) : effectiveBookingsError ? (
            <p className="gs-cal-note" role="alert">
              {effectiveBookingsError}{' '}
              {(onRetryBookings || refetchProfileBookings) && (
                <button type="button" className="gs-nav-btn" onClick={onRetryBookings || refetchProfileBookings}>Retry</button>
              )}
            </p>
          ) : serviceFilter === 'care' ? (
            careEntries.length === 0 && <p className="gs-cal-note">No facility tasks {isWeek ? 'this week' : 'on this day'}.</p>
          ) : visible.length === 0 ? (
            <p className="gs-cal-note">No scheduled pets match your filter.</p>
          ) : weekEntries.length === 0 && (
            <p className="gs-cal-note">No pets scheduled {isWeek ? 'this week' : 'on this day'}.</p>
          )}
        </>
      )}

      {selectedCare && (() => {
        const task = careTasks.find((t) => t.id === selectedCare.taskId)
        if (!task) return null
        const type = CARE_TYPES[task.type]
        const Icon = CARE_ICONS[task.type]
        const done = careDoneEntry(careDone, task.id, selectedCare.iso)
        const isFuture = selectedCare.iso > todayISO
        const [y, m, d] = selectedCare.iso.split('-').map(Number)
        return (
          <div className="gs-care-pop" onMouseDown={(e) => { if (e.target === e.currentTarget) setSelectedCare(null) }}>
            <div className="gs-care-card" role="dialog" aria-modal="true" aria-label={task.title} style={{ '--care': type.color, '--care-bg': type.bg }}>
              <div className="gs-care-card-head">
                <div className="gs-care-card-icon"><Icon size={20} /></div>
                <div>
                  <div className="gs-care-card-type">{type.label}</div>
                  <h3>{task.title}</h3>
                </div>
                <button type="button" className="gs-care-close" onClick={() => setSelectedCare(null)} aria-label="Close"><X size={18} /></button>
              </div>
              <div className="gs-care-rows">
                <span><Clock size={14} />{new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })} · {formatClock(task.time)}</span>
                <span><MapPin size={14} />{task.area}</span>
                <span><UserRound size={14} />{task.assignee} · {describeFrequency(task)}</span>
              </div>
              {task.notes && <p className="gs-care-notes">{task.notes}</p>}
              <div className="gs-care-action">
                {done && <small>Done by {done.by} · {new Date(done.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</small>}
                {!readOnly && <button
                  type="button"
                  className={`gs-care-btn ${done ? 'done' : ''}`}
                  disabled={isFuture}
                  title={isFuture ? 'Can be marked on the day' : undefined}
                  onClick={() => toggleCareDone(task, selectedCare.iso)}
                >
                  <Check size={14} strokeWidth={3} /> {done ? 'Done — undo' : 'Mark done'}
                </button>}
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}

/* ─── Belongings note left by the front desk at check-in ─── */
const BelongingsNote = ({ belongings, upcoming }) => {
  if (!belongings) {
    return (
      <div className="gs-belong">
        <div className="gs-basket none"><small>Basket</small><strong>–</strong></div>
        <div className="gs-belong-body">
          <p className="gs-belong-title"><ShoppingBasket size={14} /> Belongings</p>
          <p className="gs-belong-meta">
            {upcoming ? 'Front desk will note the basket at check-in.' : 'No belongings recorded by the front desk.'}
          </p>
        </div>
      </div>
    )
  }
  const at = belongings.recorded_at ? new Date(belongings.recorded_at) : null
  return (
    <div className="gs-belong">
      <div className={`gs-basket ${belongings.basket ? '' : 'none'}`}>
        <small>Basket</small>
        <strong>{belongings.basket || '–'}</strong>
      </div>
      <div className="gs-belong-body">
        <p className="gs-belong-title"><ShoppingBasket size={14} /> {belongings.basket ? `Belongings in Basket ${belongings.basket}` : 'No belongings left'}</p>
        {belongings.items?.length > 0 && (
          <div className="gs-belong-items">
            {belongings.items.map((item) => <span key={item}>{item}</span>)}
          </div>
        )}
        {belongings.note && (
          <p className="gs-belong-note"><MessageSquareText size={15} /> {belongings.note}</p>
        )}
        <p className="gs-belong-meta">
          Noted by {belongings.recorded_by || 'Frontdesk'}
          {at && !Number.isNaN(at.getTime()) ? ` · ${at.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}` : ''}
        </p>
      </div>
    </div>
  )
}

/* ─── Detail: whole-day routine of one pet ─── */
const PetScheduleDetail = ({ entry, done, onToggle, onBack, hiddenCategories, onToggleCategory, error, token, onOpenLiveUpdates, readOnly = false, isGroomer = false }) => {
  const { booking, pet, routine } = entry
  const svc = SERVICE_TYPES[booking.type] || SERVICE_TYPES.hotel
  const doneCount = done.filter(Boolean).length
  const currentIdx = booking.status === 'Upcoming' ? -1 : done.findIndex((d) => !d)
  const categoriesUsed = Object.keys(CATEGORIES).filter((key) => routine.some((s) => s.category === key))
  const [belongings, setBelongings] = useState(null)
  useEffect(() => {
    // Bookings here are real when the fetch succeeds, local demo data
    // (numeric ids) as fallback otherwise — guard on the real UUID shape
    // so this only calls the real endpoint for an id it can actually match.
    if (!token || !REAL_ID_RE.test(String(booking.id))) { setBelongings(null); return }
    let cancelled = false
    getBelongings({ token, booking_id: booking.id })
      .then((res) => { if (!cancelled && res?.success) setBelongings(res.data) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [token, booking.id])

  const careItems = [
    { label: 'Allergies', value: pet?.allergies, warn: hasValue(pet?.allergies) },
    { label: 'Diet', value: isGroomer ? null : pet?.dietaryRestrictions, warn: false },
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

      {error && <p className="gs-error">{error}</p>}

      <div className="gs-panel">
        <div className="gs-hero">
          <PetAvatar pet={pet} size={64} />
          <div>
            <h2>{booking.pet}</h2>
            <p>{pet?.id ? `${pet.id} · ` : ''}{pet?.breed} · {pet?.sex} · {pet ? getPetAge(pet) : ''}</p>
            <p>Owner: {booking.customer}{pet?.contactNo ? ` · ${pet.contactNo}` : ''}</p>
          </div>
          <div className="gs-hero-right">
            <span className="gs-svc-tag" style={{ '--svc': svc.color, '--svc-bg': svc.bg }}>
              <span className="gs-dot" style={{ background: svc.color }} />{svc.label}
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
        <BelongingsNote belongings={belongings} upcoming={booking.status === 'Upcoming'} />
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
            const count = routine.filter((s, i) => s.category === key && !done[i]).length
            const off = hiddenCategories.includes(key)
            return (
              <button
                key={key}
                type="button"
                className={`gs-chip ${off ? 'off' : ''}`}
                style={{ background: cat.bg, borderColor: cat.bg, color: cat.color }}
                onClick={() => onToggleCategory(key)}
                title={`${count} left to do · ${off ? 'Show in timeline' : 'Hide from timeline'}`}
              >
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
                  {readOnly ? (
                    isDone && <span className="gs-done-btn done" style={{ cursor: 'default' }}><Check size={13} strokeWidth={3} /> Done</span>
                  ) : (
                    <button type="button" className={`gs-done-btn ${isDone ? 'done' : ''}`} onClick={() => onToggle(i)}>
                      <Check size={13} strokeWidth={3} /> {isDone ? 'Done' : 'Mark done'}
                    </button>
                  )}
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
