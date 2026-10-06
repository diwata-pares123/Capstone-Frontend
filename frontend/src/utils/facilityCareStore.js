// Facility care schedule: disinfection, sanitation and aircon cleaning.
// Front desk and manager add / edit / delete tasks; every staff view reads
// them and can mark an occurrence done. Kept in localStorage until the
// backend has an endpoint for it.

const TASKS_KEY = 'facilityCareTasks'
const DONE_KEY = 'facilityCareDone'
const CHANGE_EVENT = 'facility-care-change'

export const CARE_TYPES = {
  disinfection: { label: 'Disinfection', color: '#7552c0', bg: '#f0ebfa' },
  sanitation:   { label: 'Sanitation',   color: '#1e7fd6', bg: '#e5f1fc' },
  aircon:       { label: 'Aircon Cleaning', color: '#0b7f84', bg: '#e1f3f3' },
}

export const ASSIGNEES = ['Pet Attendant', 'Pet Groomer', 'Front Desk', 'All Staff', 'Aircon Technician']

export const AREAS = [
  'Pawtel Suites', 'Pawtect Play Area', 'Grooming Room', 'Reception & Waiting Area', 'Kennels', 'Feeding Station', 'Whole Facility',
]

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

// Which staff role sees a task as "theirs".
export const ROLE_ASSIGNEE = {
  pet_attendant: 'Pet Attendant',
  pet_groomer: 'Pet Groomer',
  frontdesk: 'Front Desk',
}

const DEFAULT_TASKS = [
  { id: 'fc-1',  type: 'disinfection', title: 'UV & ozone sterilization cycle', area: 'Pawtel Suites',            assignee: 'Pet Attendant', time: '15:30', frequency: 'daily', notes: 'Move pets to the play area before starting the cycle.' },
  { id: 'fc-2',  type: 'disinfection', title: 'Disinfect grooming tables & tools', area: 'Grooming Room',          assignee: 'Pet Groomer',   time: '18:00', frequency: 'daily', notes: 'Clippers, combs, scissors and tub — use pet-safe disinfectant.' },
  { id: 'fc-3',  type: 'disinfection', title: 'Sterilize feeding bowls',        area: 'Feeding Station',          assignee: 'Pet Attendant', time: '20:00', frequency: 'daily', notes: '' },
  { id: 'fc-4',  type: 'sanitation',   title: 'Mop & sanitize floors',          area: 'Pawtect Play Area',        assignee: 'Pet Attendant', time: '07:00', frequency: 'daily', notes: 'Before daycare drop-offs start.' },
  { id: 'fc-5',  type: 'sanitation',   title: 'Wipe down counters & chairs',    area: 'Reception & Waiting Area', assignee: 'Front Desk',    time: '08:00', frequency: 'daily', notes: '' },
  { id: 'fc-6',  type: 'sanitation',   title: 'Deep clean kennels',             area: 'Kennels',                  assignee: 'Pet Attendant', time: '14:00', frequency: 'weekly', weekdays: [6], notes: 'Wash bedding, scrub walls and floor drains.' },
  { id: 'fc-7',  type: 'sanitation',   title: 'Drain & scrub bathing tubs',     area: 'Grooming Room',            assignee: 'Pet Groomer',   time: '17:30', frequency: 'weekly', weekdays: [3, 6], notes: '' },
  { id: 'fc-8',  type: 'aircon',       title: 'Wash aircon filters',            area: 'Pawtel Suites',            assignee: 'Pet Attendant', time: '09:00', frequency: 'weekly', weekdays: [1], notes: 'Let filters dry fully before putting them back.' },
  { id: 'fc-9',  type: 'aircon',       title: 'General aircon cleaning',        area: 'Whole Facility',           assignee: 'Aircon Technician', time: '10:00', frequency: 'monthly', dayOfMonth: 15, everyMonths: 3, startDate: '2026-07-15', notes: 'Front desk to confirm the technician visit a day before.' },
  { id: 'fc-10', type: 'aircon',       title: 'General aircon cleaning',        area: 'Grooming Room',            assignee: 'Aircon Technician', time: '10:00', frequency: 'monthly', dayOfMonth: 8, everyMonths: 1, startDate: '2026-01-08', notes: 'Hair build-up — needs monthly service.' },
]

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

/* ─── Storage ─── */
const read = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage unavailable — changes last until reload.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT))
}

export const getCareTasks = () => read(TASKS_KEY, DEFAULT_TASKS)

export const saveCareTask = (task) => {
  const tasks = getCareTasks()
  const exists = tasks.some((t) => t.id === task.id)
  write(TASKS_KEY, exists ? tasks.map((t) => (t.id === task.id ? task : t)) : [...tasks, { ...task, id: `fc-${Date.now()}` }])
}

export const deleteCareTask = (id) => write(TASKS_KEY, getCareTasks().filter((t) => t.id !== id))

const doneKey = (taskId, iso) => `${taskId}@${iso}`

export const getCareDone = () => read(DONE_KEY, {})

export const setCareDone = (taskId, iso, done, by) => {
  const all = getCareDone()
  if (done) all[doneKey(taskId, iso)] = { by, at: new Date().toISOString() }
  else delete all[doneKey(taskId, iso)]
  write(DONE_KEY, all)
}

export const careDoneEntry = (doneMap, taskId, iso) => doneMap[doneKey(taskId, iso)] || null

export const subscribeCare = (callback) => {
  const onStorage = (e) => { if (e.key === TASKS_KEY || e.key === DONE_KEY) callback() }
  window.addEventListener(CHANGE_EVENT, callback)
  window.addEventListener('storage', onStorage)
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback)
    window.removeEventListener('storage', onStorage)
  }
}
