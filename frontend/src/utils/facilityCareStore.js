// Facility care schedule: disinfection, sanitation and aircon cleaning.
// Front desk and manager add / edit / delete tasks; every staff view reads
// them and can mark an occurrence done. Backed by the real /api/facility
// endpoints — this file now only holds the shared constants and pure
// date/recurrence helpers, the API<->local field-name mappers, and the stores
// facilityService falls back to when there's no backend session.
import { createLocalStore } from './localStore.js'

export const localCareTaskStore = createLocalStore('pawsitive_facility_tasks', [])
export const localCareCompletionStore = createLocalStore('pawsitive_facility_completions', [])

export const CARE_TYPES = {
  disinfection: { label: 'Disinfection', color: '#7552c0', bg: '#f0ebfa' },
  sanitation:   { label: 'Sanitation',   color: '#1e7fd6', bg: '#e5f1fc' },
  aircon:       { label: 'Aircon Cleaning', color: '#0b7f84', bg: '#e1f3f3' },
  feeding:      { label: 'Feeding', color: '#d9731a', bg: '#fff0e2' },
  potty_break:  { label: 'Potty Break', color: '#1e7fd6', bg: '#e5f1fc' },
  cctv_checkin: { label: 'CCTV Check-in', color: '#0b7f84', bg: '#e1f3f3' },
}

export const ASSIGNEES = ['Pet Attendant', 'Pet Groomer', 'Frontdesk', 'All Staff', 'Aircon Technician']

export const AREAS = [
  'Pawtel Suites', 'Pawtect Play Area', 'Grooming Room', 'Reception & Waiting Area', 'Kennels', 'Feeding Station', 'Whole Facility',
]

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Which staff role sees a task as "theirs".
export const ROLE_ASSIGNEE = {
  pet_attendant: 'Pet Attendant',
  pet_groomer: 'Pet Groomer',
  frontdesk: 'Frontdesk',
}

/* ─── Date helpers ─── */
export const toISO = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

export const parseISO = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export const formatClock = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, '0')} ${period}`
}

export const occursOn = (task, date) => {
  if (task.startDate && toISO(date) < task.startDate) return false
  switch (task.frequency) {
    case 'daily':
      return true
    case 'weekly':
      return (task.weekdays || []).includes(date.getDay())
    case 'monthly': {
      if (date.getDate() !== task.dayOfMonth) return false
      if (!task.startDate || !task.everyMonths || task.everyMonths <= 1) return true
      const start = parseISO(task.startDate)
      const months = (date.getFullYear() - start.getFullYear()) * 12 + date.getMonth() - start.getMonth()
      return months % task.everyMonths === 0
    }
    case 'once':
      return task.date === toISO(date)
    default:
      return false
  }
}

export const describeFrequency = (task) => {
  switch (task.frequency) {
    case 'daily':
      return 'Every day'
    case 'weekly':
      return `Weekly · ${(task.weekdays || []).slice().sort().map((d) => WEEKDAYS[d]).join(', ')}`
    case 'monthly': {
      const every = task.everyMonths > 1 ? `Every ${task.everyMonths} months` : 'Monthly'
      return `${every} · day ${task.dayOfMonth}`
    }
    case 'once':
      return `Once · ${parseISO(task.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`
    default:
      return ''
  }
}

// Next date (from `from`, inclusive) the task is due, searching up to a year ahead.
export const nextOccurrence = (task, from = new Date()) => {
  for (let i = 0; i < 366; i += 1) {
    const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i)
    if (occursOn(task, d)) return d
  }
  return null
}

/* ─── API <-> local shape mapping ───
   The real backend uses snake_case field names (day_of_month, every_months,
   start_date, once_date) that don't match this file's existing camelCase
   local shape (dayOfMonth, everyMonths, startDate, date for the "once"
   case). Mapping at this boundary keeps every component/helper above
   unchanged instead of threading two naming conventions through the UI. */
export const taskFromApi = (t) => ({
  id: t.task_id,
  type: t.type,
  title: t.title,
  area: t.area,
  // Tasks saved before the "Front Desk" -> "Frontdesk" rename still match
  assignee: t.assignee === 'Front Desk' ? 'Frontdesk' : t.assignee,
  time: t.time,
  frequency: t.frequency,
  weekdays: t.weekdays || [],
  dayOfMonth: t.day_of_month ?? undefined,
  everyMonths: t.every_months ?? undefined,
  startDate: t.start_date ?? undefined,
  date: t.once_date ?? undefined,
  notes: t.notes || '',
})

export const taskToApi = (t) => {
  const body = {
    type: t.type,
    title: t.title,
    area: t.area,
    assignee: t.assignee,
    time: t.time,
    frequency: t.frequency,
    notes: t.notes,
  }
  if (t.frequency === 'weekly') body.weekdays = t.weekdays
  if (t.frequency === 'monthly') {
    body.day_of_month = t.dayOfMonth
    body.every_months = t.everyMonths
    body.start_date = t.startDate
  }
  if (t.frequency === 'once') body.once_date = t.date
  return body
}

// Completions come back from the API as a flat array ({task_id, date, by,
// at}[]); converting to a `${task_id}@${date}` map here keeps the lookup
// shape (and every call site) the same as when this was localStorage-backed.
export const completionsToMap = (list) => {
  const map = {}
  for (const c of list || []) map[`${c.task_id}@${c.date}`] = { by: c.by, at: c.at }
  return map
}

export const careDoneEntry = (doneMap, taskId, iso) => doneMap[`${taskId}@${iso}`] || null
