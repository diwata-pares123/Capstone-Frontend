import { useEffect, useRef, useState } from 'react'
import {
  AirVent, Camera, Check, ChevronLeft, ChevronRight, Clock, Footprints, MapPin, Pencil, Plus, ShieldCheck, SprayCan, Trash2, TriangleAlert, UserRound, Utensils, X,
} from 'lucide-react'
import {
  AREAS, ASSIGNEES, CARE_TYPES, ROLE_ASSIGNEE, WEEKDAYS,
  careDoneEntry, completionsToMap, describeFrequency, formatClock, nextOccurrence,
  occursOn, taskFromApi, taskToApi, toISO,
} from '../utils/facilityCareStore.js'
import { listCareTasks, createCareTask, updateCareTask, deleteCareTask as deleteCareTaskApi, listCareCompletions, setCareCompletion } from '../services/facilityService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import ConfirmModal from '../components/ConfirmModal.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import TablePagination, { paginate } from '../components/TablePagination.jsx'

// Every key in CARE_TYPES needs an entry here — this map is this file's
// own, separate from GrommerAttendantView.jsx's, and nothing guards
// against the two drifting apart (confirmed the hard way: extending
// CARE_TYPES without updating this one crashes every render that looks up
// an icon for the new types).
const TYPE_ICONS = { disinfection: ShieldCheck, sanitation: SprayCan, aircon: AirVent, feeding: Utensils, potty_break: Footprints, cctv_checkin: Camera }

const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n)
const startOfWeek = (date) => addDays(date, -((date.getDay() + 6) % 7)) // Monday
const minutesOf = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

const EMPTY_TASK = {
  type: 'sanitation', title: '', area: AREAS[0], assignee: ASSIGNEES[0], time: '08:00',
  frequency: 'daily', weekdays: [1], dayOfMonth: 1, everyMonths: 1, date: toISO(new Date()), notes: '',
}

const REPEAT_OPTIONS = [
  { value: 'daily', label: 'Every day' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'once', label: 'One time only' },
]

const EVERY_MONTHS_OPTIONS = [
  { value: '1', label: '1 month' },
  { value: '2', label: '2 months' },
  { value: '3', label: '3 months (quarterly)' },
  { value: '6', label: '6 months' },
]

/* ─── Add / edit form ─── */
const TaskForm = ({ initial, onCancel, onSave }) => {
  const [task, setTask] = useState(() => ({ ...EMPTY_TASK, ...initial }))
  const set = (field, value) => setTask((t) => ({ ...t, [field]: value }))
  const toggleWeekday = (d) =>
    set('weekdays', task.weekdays?.includes(d) ? task.weekdays.filter((x) => x !== d) : [...(task.weekdays || []), d])

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  const valid = task.title.trim() && task.time
    && (task.frequency !== 'weekly' || task.weekdays?.length > 0)
    && (task.frequency !== 'monthly' || (task.dayOfMonth >= 1 && task.dayOfMonth <= 31))
    && (task.frequency !== 'once' || task.date)

  const submit = (e) => {
    e.preventDefault()
    if (!valid) return
    const clean = {
      id: task.id, type: task.type, title: task.title.trim(), area: task.area, assignee: task.assignee,
      time: task.time, frequency: task.frequency, notes: task.notes.trim(),
    }
    if (task.frequency === 'weekly') clean.weekdays = task.weekdays.slice().sort()
    if (task.frequency === 'monthly') {
      clean.dayOfMonth = Number(task.dayOfMonth)
      clean.everyMonths = Number(task.everyMonths) || 1
      // Count the "every N months" cycle from the month the task was set up.
      clean.startDate = task.startDate || toISO(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
    }
    if (task.frequency === 'once') clean.date = task.date
    onSave(clean)
  }

  return (
    <div className="fc-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel() }}>
      <form className="fc-modal" role="dialog" aria-modal="true" aria-labelledby="fc-form-title" onSubmit={submit}>
        <div className="fc-modal-head">
          <h2 id="fc-form-title">{task.id ? 'Edit scheduled task' : 'Add scheduled task'}</h2>
          <button type="button" className="fc-icon-btn" onClick={onCancel} aria-label="Close"><X size={18} /></button>
        </div>

        <div className="fc-field">
          <span className="fc-label">Type</span>
          <div className="fc-types">
            {Object.entries(CARE_TYPES).map(([key, t]) => {
              const Icon = TYPE_ICONS[key]
              return (
                <button
                  key={key}
                  type="button"
                  className={`fc-type-opt ${task.type === key ? 'active' : ''}`}
                  style={{ '--c': t.color, '--bg': t.bg }}
                  onClick={() => {
                    // Preset, not forced — picking Aircon Cleaning suggests
                    // "Aircon Technician" as a sensible default assignee
                    // since that's the typical outside-vendor case, but the
                    // Assigned To dropdown right below stays fully editable.
                    // Switching back away from Aircon resets it too, since
                    // "Aircon Technician" isn't a real option for the others.
                    setTask((prev) => {
                      if (key === 'aircon') return { ...prev, type: key, assignee: 'Aircon Technician' }
                      return { ...prev, type: key, assignee: prev.assignee === 'Aircon Technician' ? ASSIGNEES[0] : prev.assignee }
                    })
                  }}
                >
                  <Icon size={16} /> {t.label}
                </button>
              )
            })}
          </div>
        </div>

        <label className="fc-field">
          <span className="fc-label">Task</span>
          <input className="fc-input" value={task.title} onChange={(e) => set('title', e.target.value)} placeholder="e.g. Disinfect kennel doors" autoFocus />
        </label>

        <div className="fc-grid2">
          <label className="fc-field">
            <span className="fc-label">Area</span>
            <CustomSelect variant="compact" value={task.area} options={[...new Set([...AREAS, task.area])]} onChange={(a) => set('area', a)} hidePlaceholderOption />
          </label>
          <label className="fc-field">
            <span className="fc-label">Assigned to</span>
            {/* "Aircon Technician" only makes sense for an aircon task — keep it
                out of the list for Sanitation/Disinfection. Still included if an
                existing task already has it assigned, so editing one never
                silently drops its current value from the dropdown. */}
            <CustomSelect
              variant="compact"
              value={task.assignee}
              options={[...new Set([...ASSIGNEES.filter((a) => a !== 'Aircon Technician' || task.type === 'aircon'), task.assignee])]}
              onChange={(a) => set('assignee', a)}
              hidePlaceholderOption
            />
          </label>
        </div>

        <div className="fc-grid2">
          <label className="fc-field">
            <span className="fc-label">Repeats</span>
            <CustomSelect variant="compact" value={task.frequency} options={REPEAT_OPTIONS} onChange={(f) => set('frequency', f)} hidePlaceholderOption />
          </label>
          <label className="fc-field">
            <span className="fc-label">Time</span>
            <input className="fc-input" type="time" value={task.time} onChange={(e) => set('time', e.target.value)} />
          </label>
        </div>

        {task.frequency === 'weekly' && (
          <div className="fc-field">
            <span className="fc-label">On these days</span>
            <div className="fc-weekdays">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => (
                <button key={d} type="button" className={`fc-day-opt ${task.weekdays?.includes(d) ? 'active' : ''}`} onClick={() => toggleWeekday(d)}>
                  {WEEKDAYS[d]}
                </button>
              ))}
            </div>
          </div>
        )}

        {task.frequency === 'monthly' && (
          <div className="fc-grid2">
            <label className="fc-field">
              <span className="fc-label">Day of the month</span>
              <input className="fc-input" type="number" min="1" max="31" value={task.dayOfMonth} onChange={(e) => set('dayOfMonth', e.target.value)} />
            </label>
            <label className="fc-field">
              <span className="fc-label">Every</span>
              <CustomSelect variant="compact" value={String(task.everyMonths)} options={EVERY_MONTHS_OPTIONS} onChange={(n) => set('everyMonths', Number(n))} hidePlaceholderOption />
            </label>
          </div>
        )}

        {task.frequency === 'once' && (
          <label className="fc-field">
            <span className="fc-label">Date</span>
            <input className="fc-input" type="date" value={task.date} onChange={(e) => set('date', e.target.value)} />
          </label>
        )}

        <label className="fc-field">
          <span className="fc-label">Instructions (optional)</span>
          <textarea className="fc-input fc-textarea" value={task.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Products to use, safety reminders, etc." />
        </label>

        <div className="fc-modal-actions">
          <button type="button" className="fc-btn ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" className="fc-btn" disabled={!valid}>{task.id ? 'Save changes' : 'Add task'}</button>
        </div>
      </form>
    </div>
  )
}

/* ─── Page ─── */
const FacilityCarePage = ({ canEdit = false, role, userName, token }) => {
  const [tasks, setTasks] = useState([])
  const [doneMap, setDoneMap] = useState({})
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()))
  const [selectedDayIndex, setSelectedDayIndex] = useState(() => (new Date().getDay() + 6) % 7)
  const [taskPage, setTaskPage] = useState(1)
  const [typeFilter, setTypeFilter] = useState('all')
  const myAssignee = ROLE_ASSIGNEE[role]
  const [editing, setEditing] = useState(null) // task object, or {} for new
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [pendingDone, setPendingDone] = useState(null) // { task, iso }
  const [completionError, setCompletionError] = useState('')
  const [savingCompletions, setSavingCompletions] = useState({})
  const completionRequestId = useRef(0)
  const completionMutationCount = useRef(0)

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i))
  const weekEnd = days[6]

  const refetchTasks = () => {
    listCareTasks({ token })
      .then((res) => { if (res?.success) setTasks(res.data.map(taskFromApi)) })
      .catch(() => {})
  }

  useEffect(() => {
    refetchTasks()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // The week view only needs completions for the days on screen, but the
  // summary cards (today's done/overdue count) need today's regardless of
  // which week is being browsed — widen the query range to always cover both.
  const today = new Date()
  const refetchCompletions = () => {
    const rangeStart = weekStart < today ? weekStart : today
    const rangeEnd = weekEnd > today ? weekEnd : today
    const requestId = ++completionRequestId.current
    listCareCompletions({ token, from: toISO(rangeStart), to: toISO(rangeEnd) })
      .then((res) => {
        if (res?.success && requestId === completionRequestId.current && completionMutationCount.current === 0) {
          setDoneMap(completionsToMap(res.data))
        }
      })
      .catch(() => {})
  }

  useEffect(() => {
    refetchCompletions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, weekStart])

  const actor = userName || ROLE_ASSIGNEE[role] || 'Manager'
  const audit = (action, details) => logAuditEvent({ role, actor, module: 'Facility Care', action, details })

  const todayISO = toISO(today)
  const nowMin = today.getHours() * 60 + today.getMinutes()

  const isMine = (t) => t.assignee === myAssignee || t.assignee === 'All Staff'
  const visibleTasks = tasks.filter((t) =>
    typeFilter === 'all' || t.type === typeFilter)

  const occurrencesOn = (date) =>
    visibleTasks.filter((t) => occursOn(t, date)).sort((a, b) => minutesOf(a.time) - minutesOf(b.time))

  // Summary uses every task, regardless of filters.
  const todayAll = tasks.filter((t) => occursOn(t, today))
  const todayDone = todayAll.filter((t) => careDoneEntry(doneMap, t.id, todayISO)).length
  const overdue = todayAll.filter((t) => !careDoneEntry(doneMap, t.id, todayISO) && minutesOf(t.time) < nowMin).length
  // Specifically the next outside aircon-technician visit, not just any
  // aircon-type task — in-house staff aircon tasks already show on the
  // daily schedule below, this card is for the thing that needs advance
  // coordination with an outside vendor.
  const technicianVisits = tasks
    .filter((t) => t.type === 'aircon' && t.assignee === 'Aircon Technician')
    .map((t) => ({ task: t, date: nextOccurrence(t, today) }))
    .filter((x) => x.date)
    .sort((a, b) => a.date - b.date)
  const nextAircon = technicianVisits[0]

  const toggleDone = async (task, iso) => {
    const key = `${task.id}@${iso}`
    if (savingCompletions[key]) return
    const previous = careDoneEntry(doneMap, task.id, iso)
    const isDone = !!previous
    const next = !isDone
    setCompletionError('')
    completionMutationCount.current += 1
    completionRequestId.current += 1
    // Optimistic — the backend resolves `by` from the authenticated user,
    // so the local display name is only a placeholder until the refetch.
    setDoneMap((prev) => {
      const copy = { ...prev }
      if (next) copy[key] = { by: actor, at: new Date().toISOString() }
      else delete copy[key]
      return copy
    })
    setSavingCompletions((prev) => ({ ...prev, [key]: true }))
    let saved = false
    try {
      const res = await setCareCompletion({ token, task_id: task.id, date: iso, done: next, by: actor })
      if (!res?.success) throw new Error(res?.message || 'Could not update this task. Please try again.')
      saved = true
      audit(isDone ? 'Unmarked facility task' : 'Completed facility task', `${task.title} — ${task.area} (${iso})`)
    } catch (err) {
      setDoneMap((prev) => {
        const copy = { ...prev }
        if (previous) copy[key] = previous
        else delete copy[key]
        return copy
      })
      setCompletionError(err?.message || 'Could not update this task. Please try again.')
    } finally {
      completionMutationCount.current -= 1
      setSavingCompletions((prev) => {
        const copy = { ...prev }
        delete copy[key]
        return copy
      })
      if (completionMutationCount.current === 0 && !saved) refetchCompletions()
    }
  }

  const handleSave = (task) => {
    const body = taskToApi(task)
    const request = task.id
      ? updateCareTask({ token, task_id: task.id, ...body })
      : createCareTask({ token, ...body })
    request
      .then((res) => {
        if (!res?.success) {
          alert(res?.message || 'Could not save this task. Please try again.')
          return
        }
        audit(task.id ? 'Edited facility task' : 'Added facility task', `${task.title} — ${task.area}, ${describeFrequency(task)} at ${formatClock(task.time)}`)
        setEditing(null)
        refetchTasks()
      })
      .catch((err) => alert(err?.message || 'Could not save this task. Please try again.'))
  }

  const handleDelete = (task) => {
    deleteCareTaskApi({ token, task_id: task.id })
      .then((res) => {
        if (!res?.success) {
          alert(res?.message || 'Could not delete this task. Please try again.')
          return
        }
        audit('Deleted facility task', `${task.title} — ${task.area}`)
        setConfirmDelete(null)
        refetchTasks()
      })
      .catch((err) => alert(err?.message || 'Could not delete this task. Please try again.'))
  }

  // Weeks away from the current one: 0 = this week, 1 = next week, -1 = last week
  const weekOffset = Math.round((weekStart - startOfWeek(new Date())) / (7 * 24 * 60 * 60 * 1000))
  const weekRelative = weekOffset === 0 ? 'This week'
    : weekOffset === 1 ? 'Next week'
      : weekOffset === -1 ? 'Last week'
        : weekOffset > 1 ? `In ${weekOffset} weeks` : `${-weekOffset} weeks ago`
  const weekLabel = `${weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${weekEnd.toLocaleDateString('en-US', weekStart.getMonth() === weekEnd.getMonth() ? { day: 'numeric' } : { month: 'short', day: 'numeric' })}, ${weekEnd.getFullYear()}`

  const sortedTasks = visibleTasks.slice().sort((a, b) =>
    Object.keys(CARE_TYPES).indexOf(a.type) - Object.keys(CARE_TYPES).indexOf(b.type) || minutesOf(a.time) - minutesOf(b.time))
  const taskPagination = paginate(sortedTasks, taskPage)

  return (
    <div className="fc-root">
      <style>{`
        .fc-root { display: flex; flex-direction: column; gap: 1.25rem; }
        .fc-panel { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: 1.25rem; }
        .fc-panel-head { display: flex; justify-content: space-between; align-items: flex-start; gap: .75rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .fc-panel h3 { margin: 0; font-size: 1rem; color: var(--teal); }
        .fc-muted { margin: .2rem 0 0; font-size: .8rem; color: var(--text-muted); }

        .fc-summary { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
        .fc-stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: 1rem; display: flex; gap: .8rem; align-items: center; }
        .fc-stat-icon { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .fc-stat strong { display: block; font-size: 1.3rem; color: var(--teal); line-height: 1.15; }
        .fc-stat span { font-size: .78rem; color: var(--text-light); }

        .fc-toolbar { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; justify-content: space-between; }
        .fc-weeknav { display: flex; align-items: center; gap: .5rem; flex-wrap: wrap; }
        .fc-weeknav { gap: .65rem; }
        .fc-week-stepper { display: inline-flex; align-items: center; gap: .5rem; }
        .fc-weeknav h3 { margin: 0; min-width: 150px; text-align: center; font-size: 1.05rem; color: var(--teal); }
        .fc-day-nav { display: flex; gap: .45rem; overflow-x: auto; padding: 0 0 .4rem; }
        .fc-day-nav-btn { flex: 0 0 auto; border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 10px; padding: .5rem .75rem; font: inherit; font-size: .78rem; font-weight: 700; cursor: pointer; }
        .fc-day-nav-btn.active { border-color: var(--teal); background: var(--teal); color: var(--white); }
        .fc-week-tag { font-size: .74rem; font-weight: 700; padding: .25rem .65rem; border-radius: 999px; background: #eef2f2; color: var(--text-light); }
        .fc-week-tag--now { background: var(--teal); color: var(--white); }
        .fc-back-btn { border: 0; background: none; color: var(--teal); font: inherit; font-size: .8rem; font-weight: 700; text-decoration: underline; cursor: pointer; padding: 0; }
        .fc-nav-btn { display: inline-flex; align-items: center; justify-content: center; height: 34px; min-width: 34px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); border-radius: 8px; font: inherit; font-size: .8rem; font-weight: 700; padding: 0 .6rem; cursor: pointer; }
        .fc-nav-btn:hover { border-color: var(--teal); }
        .fc-filters { flex: 1 1 100%; display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
        .fc-add-btn { margin-left: auto; }
        .fc-chip { display: inline-flex; align-items: center; gap: .4rem; border: 1.5px solid var(--border); background: var(--white); color: var(--text); padding: .35rem .8rem; border-radius: 999px; font: inherit; font-size: .78rem; font-weight: 600; cursor: pointer; }
        .fc-chip.active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .fc-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
        .fc-btn { display: inline-flex; align-items: center; gap: .35rem; border: 1.5px solid var(--teal); background: var(--teal); color: var(--white); border-radius: 8px; padding: .5rem .9rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .fc-btn.ghost { background: var(--white); color: var(--teal); }
        .fc-btn.danger { border-color: #c62828; background: #c62828; }
        .fc-btn:disabled { opacity: .45; cursor: not-allowed; }
        .fc-icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--text-light); cursor: pointer; }
        .fc-icon-btn:hover { color: var(--teal); border-color: var(--teal); }
        .fc-icon-btn.danger:hover { color: #c62828; border-color: #c62828; }

        /* agenda */
        .fc-day + .fc-day { margin-top: 1rem; }
        .fc-day-head { display: flex; align-items: baseline; gap: .5rem; padding-bottom: .4rem; border-bottom: 2px solid var(--border); }
        .fc-day-head strong { font-size: .9rem; color: var(--text); }
        .fc-day-head span { font-size: .78rem; color: var(--text-muted); }
        .fc-day-head em { margin-left: auto; font-style: normal; font-size: .72rem; font-weight: 700; color: var(--text-muted); }
        .fc-day.today .fc-day-head { border-color: var(--teal); }
        .fc-day-head .fc-today-tag { font-size: .62rem; font-weight: 800; letter-spacing: .5px; color: var(--teal); background: var(--white); border: 1.5px solid var(--teal); padding: .1rem .45rem; border-radius: 999px; }
        .fc-none { font-size: .8rem; color: var(--text-muted); padding: .6rem 0; margin: 0; }
        .fc-item { display: grid; grid-template-columns: 74px minmax(0, 1fr) auto; gap: .75rem; align-items: center; padding: .6rem .25rem; border-bottom: 1px solid #f0f0f0; }
        .fc-item:last-child { border-bottom: none; }
        .fc-time { font-size: .8rem; font-weight: 700; color: var(--text); white-space: nowrap; }
        .fc-time.late { color: #c62828; }
        .fc-body { display: flex; gap: .65rem; align-items: flex-start; min-width: 0; }
        .fc-type-icon { width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .fc-title { margin: 0; font-size: .88rem; font-weight: 700; color: var(--text); }
        .fc-item.done .fc-title { text-decoration: line-through; color: var(--text-muted); }
        .fc-meta { display: flex; flex-wrap: wrap; gap: .25rem .75rem; margin-top: .2rem; font-size: .74rem; color: var(--text-light); }
        .fc-meta span { display: inline-flex; align-items: center; gap: .25rem; }
        .fc-meta .mine { color: var(--teal); font-weight: 700; }
        .fc-external-badge { display: inline-flex; align-items: center; font-size: .66rem; font-weight: 800; letter-spacing: .03em; text-transform: uppercase; color: #9a6b00; background: rgba(201,169,110,.18); border-radius: 999px; padding: .12rem .5rem; }
        .fc-notes { margin: .25rem 0 0; font-size: .74rem; color: var(--text-muted); }
        .fc-done-btn { display: inline-flex; align-items: center; gap: .3rem; border: 1.5px solid var(--border); background: var(--white); color: var(--text-light); border-radius: 999px; padding: .32rem .75rem; font: inherit; font-size: .74rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .fc-done-btn:hover { border-color: #2e7d32; color: #2e7d32; }
        .fc-done-btn.done { background: #e6f6e8; border-color: #c5e3c9; color: #2e7d32; }
        .fc-done-btn:disabled { opacity: .45; cursor: not-allowed; }
        .fc-done-by { display: block; font-size: .66rem; color: var(--text-muted); text-align: right; margin-top: .2rem; }
        .fc-completion-error { margin: 0; padding: .7rem .9rem; border-radius: var(--radius-sm); background: #fdecea; color: #b3261e; font-size: .85rem; font-weight: 600; }

        /* manage */
        .fc-table { width: 100%; border-collapse: collapse; font-size: .82rem; }
        .fc-table th { text-align: left; font-size: .68rem; text-transform: uppercase; letter-spacing: .4px; color: var(--text-muted); padding: .5rem; border-bottom: 2px solid var(--border); white-space: nowrap; }
        .fc-table td { padding: .65rem .5rem; border-bottom: 1px solid #f0f0f0; vertical-align: middle; }
        .fc-table-wrap { max-height: 500px; overflow: auto; }
        .fc-table thead th { position: sticky; top: 0; z-index: 1; background: var(--white); }
        .fc-type-pill { display: inline-flex; align-items: center; gap: .3rem; font-size: .7rem; font-weight: 700; padding: .2rem .55rem; border-radius: 999px; white-space: nowrap; }
        .fc-row-actions { display: flex; gap: .35rem; justify-content: flex-end; align-items: center; white-space: nowrap; }
        .fc-confirm { font-size: .74rem; color: #c62828; font-weight: 600; }

        /* modal */
        .fc-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.4); display: flex; align-items: center; justify-content: center; padding: 16px; z-index: 1000; }
        .fc-modal { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-md); width: 100%; max-width: 540px; max-height: calc(100vh - 32px); overflow-y: auto; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; box-sizing: border-box; }
        .fc-modal-head { display: flex; justify-content: space-between; align-items: center; }
        .fc-modal h2 { margin: 0; font-size: 1.2rem; color: var(--teal); }
        .fc-field { display: flex; flex-direction: column; gap: .4rem; min-width: 0; }
        .fc-label { font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; color: var(--text-muted); }
        .fc-input { width: 100%; box-sizing: border-box; border: 1.5px solid var(--border); border-radius: 8px; padding: .55rem .7rem; font: inherit; font-size: .85rem; color: var(--text); background: var(--white); outline: none; transition: border-color 0.2s, box-shadow 0.2s; }
        .fc-input:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .fc-input[type="date"]::-webkit-calendar-picker-indicator {
          cursor: pointer;
          border-radius: 6px;
          padding: 2px;
          filter: invert(20%) sepia(28%) saturate(1000%) hue-rotate(140deg) brightness(90%);
        }
        .fc-input[type="date"]::-webkit-calendar-picker-indicator:hover { background: rgba(11,60,63,0.08); }
        .fc-textarea { min-height: 70px; resize: vertical; }
        .fc-modal .custom-select__trigger { border-width: 1.5px; border-radius: 8px; font-size: .85rem; }
        .fc-grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: .75rem; }
        .fc-types { display: grid; grid-template-columns: repeat(3, 1fr); gap: .4rem; }
        .fc-type-opt { display: inline-flex; align-items: center; justify-content: center; gap: .35rem; border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 10px; padding: .55rem .4rem; font: inherit; font-size: .78rem; font-weight: 700; cursor: pointer; }
        .fc-type-opt.active { border-color: var(--c); background: var(--bg); color: var(--c); }
        .fc-weekdays { display: flex; flex-wrap: wrap; gap: .35rem; }
        .fc-day-opt { border: 1.5px solid var(--border); background: var(--white); border-radius: 8px; padding: .4rem .65rem; font: inherit; font-size: .78rem; font-weight: 700; color: var(--text); cursor: pointer; }
        .fc-day-opt.active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .fc-modal-actions { display: flex; justify-content: flex-end; gap: .5rem; }

        @media (max-width: 760px) {
          .fc-summary { grid-template-columns: 1fr; }
          .fc-item { grid-template-columns: minmax(0, 1fr); gap: .55rem; margin-top: .65rem; padding: .85rem; border: 1px solid var(--border); border-radius: 12px; }
          .fc-time { grid-column: auto; }
          .fc-item__actions { display: flex; flex-direction: column; align-items: flex-start; gap: .3rem; }
          .fc-done-btn { min-height: 40px; padding: .5rem .85rem; }
          .fc-grid2, .fc-types { grid-template-columns: 1fr; }
        }
      `}</style>

      {completionError && <p className="fc-completion-error" role="alert">{completionError}</p>}

      <div className="fc-summary">
        <div className="fc-stat">
          <div className="fc-stat-icon" style={{ background: '#e6f6e8', color: '#2e7d32' }}><Check size={22} /></div>
          <div><strong>{todayDone}/{todayAll.length}</strong><span>Done today</span></div>
        </div>
        <div className="fc-stat">
          <div className="fc-stat-icon" style={{ background: '#ffebee', color: '#c62828' }}><TriangleAlert size={22} /></div>
          <div><strong style={{ color: overdue ? '#c62828' : undefined }}>{overdue}</strong><span>Past due today</span></div>
        </div>
        <div className="fc-stat">
          <div className="fc-stat-icon" style={{ background: CARE_TYPES.aircon.bg, color: CARE_TYPES.aircon.color }}><AirVent size={22} /></div>
          <div>
            <strong>{technicianVisits.length}</strong>
            <span>Technician visit scheduled{nextAircon ? ` · Next ${nextAircon.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, ${nextAircon.task.area}` : ''}</span>
          </div>
        </div>
      </div>

      <div className="fc-toolbar">
        <div className="fc-weeknav">
          {/* Arrows around the range; the tag says where you are relative to
              today, and "Back to this week" only shows once you've moved away */}
          <div className="fc-week-stepper">
            <button type="button" className="fc-nav-btn" onClick={() => setWeekStart((w) => addDays(w, -7))} aria-label="Previous week"><ChevronLeft size={18} /></button>
            <h3>{weekLabel}</h3>
            <button type="button" className="fc-nav-btn" onClick={() => setWeekStart((w) => addDays(w, 7))} aria-label="Next week"><ChevronRight size={18} /></button>
          </div>
          <span className={`fc-week-tag ${weekOffset === 0 ? 'fc-week-tag--now' : ''}`}>{weekRelative}</span>
          {weekOffset !== 0 && (
            <button type="button" className="fc-back-btn" onClick={() => setWeekStart(startOfWeek(new Date()))}>Back to this week</button>
          )}
        </div>
        <div className="fc-filters">
          <button type="button" className={`fc-chip ${typeFilter === 'all' ? 'active' : ''}`} onClick={() => setTypeFilter('all')}>All</button>
          {Object.entries(CARE_TYPES).map(([key, t]) => (
            <button key={key} type="button" className={`fc-chip ${typeFilter === key ? 'active' : ''}`} onClick={() => setTypeFilter(key)}>
              <span className="fc-dot" style={{ background: t.color }} />{t.label}
            </button>
          ))}
          {canEdit && (
            <button type="button" className="fc-btn fc-add-btn" onClick={() => setEditing({})}><Plus size={16} /> Add task</button>
          )}
        </div>
      </div>

      <div className="fc-panel">
        <div className="fc-day-nav" aria-label="Select a day">
          {days.map((day, index) => (
            <button
              key={toISO(day)}
              type="button"
              className={`fc-day-nav-btn ${selectedDayIndex === index ? 'active' : ''}`}
              aria-pressed={selectedDayIndex === index}
              onClick={() => setSelectedDayIndex(index)}
            >
              {day.toLocaleDateString('en-US', { weekday: 'short' })} · {day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </button>
          ))}
        </div>
        {[days[selectedDayIndex]].map((d) => {
          const iso = toISO(d)
          const isToday = iso === todayISO
          const isFuture = iso > todayISO
          const items = occurrencesOn(d)
          const doneCount = items.filter((t) => careDoneEntry(doneMap, t.id, iso)).length
          return (
            <div key={iso} className={`fc-day ${isToday ? 'today' : ''}`}>
              <div className="fc-day-head">
                <strong>{d.toLocaleDateString('en-US', { weekday: 'long' })}</strong>
                <span>{d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                {isToday && <span className="fc-today-tag">TODAY</span>}
                {items.length > 0 && <em>{doneCount}/{items.length} done</em>}
              </div>
              {items.length === 0 ? (
                <p className="fc-none">Nothing scheduled.</p>
              ) : items.map((t) => {
                const type = CARE_TYPES[t.type]
                const Icon = TYPE_ICONS[t.type]
                const done = careDoneEntry(doneMap, t.id, iso)
                const late = !done && (iso < todayISO || (isToday && minutesOf(t.time) < nowMin))
                return (
                  <div key={t.id} className={`fc-item ${done ? 'done' : ''}`}>
                    <span className={`fc-time ${late ? 'late' : ''}`}>{formatClock(t.time)}</span>
                    <div className="fc-body">
                      <div className="fc-type-icon" style={{ background: type.bg, color: type.color }}><Icon size={17} /></div>
                      <div style={{ minWidth: 0 }}>
                        <p className="fc-title">{t.title}</p>
                        <div className="fc-meta">
                          <span><MapPin size={12} />{t.area}</span>
                          <span className={myAssignee && isMine(t) ? 'mine' : ''}><UserRound size={12} />{t.assignee}{myAssignee && isMine(t) ? ' (you)' : ''}</span>
                          <span style={{ color: type.color, fontWeight: 700 }}>{type.label}</span>
                          {t.assignee === 'Aircon Technician' && <span className="fc-external-badge">External</span>}
                        </div>
                        {t.notes && <p className="fc-notes">{t.notes}</p>}
                      </div>
                    </div>
                    <div className="fc-item__actions">
                      <button
                        type="button"
                        className={`fc-done-btn ${done ? 'done' : ''}`}
                        disabled={isFuture || !!savingCompletions[`${t.id}@${iso}`]}
                        title={isFuture ? 'Can be marked on the day' : undefined}
                        onClick={() => setPendingDone({ task: t, iso })}
                      >
                        <Check size={13} strokeWidth={3} /> {savingCompletions[`${t.id}@${iso}`] ? 'Saving…' : done ? 'Done' : late ? 'Mark done (late)' : 'Mark done'}
                      </button>
                      {done && (
                        <span className="fc-done-by">
                          {done.by} · {new Date(done.at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>

      {canEdit && (
        <div className="fc-panel">
          <div className="fc-panel-head">
            <div>
              <h3>All scheduled tasks</h3>
              <p className="fc-muted">Changes show up right away for the pet attendant, groomer and front desk.</p>
            </div>
          </div>
          <div className="fc-table-wrap">
            <table className="fc-table">
              <thead>
                <tr><th>Type</th><th>Task</th><th>Area</th><th>Schedule</th><th>Time</th><th>Assigned to</th><th /></tr>
              </thead>
              <tbody>
                {taskPagination.pageItems.map((t) => {
                  const type = CARE_TYPES[t.type]
                  const Icon = TYPE_ICONS[t.type]
                  return (
                    <tr key={t.id}>
                      <td><span className="fc-type-pill" style={{ background: type.bg, color: type.color }}><Icon size={12} />{type.label}</span></td>
                      <td style={{ fontWeight: 600 }}>{t.title}</td>
                      <td>{t.area}</td>
                      <td>{describeFrequency(t)}</td>
                      <td style={{ whiteSpace: 'nowrap' }}><Clock size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />{formatClock(t.time)}</td>
                      <td>{t.assignee}{t.assignee === 'Aircon Technician' && <span className="fc-external-badge" style={{ marginLeft: 6 }}>External</span>}</td>
                      <td>
                        <div className="fc-row-actions">
                          {confirmDelete === t.id ? (
                            <>
                              <span className="fc-confirm">Delete?</span>
                              <button type="button" className="fc-btn danger" onClick={() => handleDelete(t)}>Delete</button>
                              <button type="button" className="fc-btn ghost" onClick={() => setConfirmDelete(null)}>Keep</button>
                            </>
                          ) : (
                            <>
                              <button type="button" className="fc-icon-btn" onClick={() => setEditing(t)} aria-label={`Edit ${t.title}`}><Pencil size={15} /></button>
                              <button type="button" className="fc-icon-btn danger" onClick={() => setConfirmDelete(t.id)} aria-label={`Delete ${t.title}`}><Trash2 size={15} /></button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <TablePagination page={taskPagination.current} totalPages={taskPagination.totalPages} onChange={setTaskPage} />
        </div>
      )}

      {editing && <TaskForm initial={editing} onCancel={() => setEditing(null)} onSave={handleSave} />}

      <ConfirmModal
        isOpen={Boolean(pendingDone)}
        onClose={() => setPendingDone(null)}
        title={pendingDone && careDoneEntry(doneMap, pendingDone.task.id, pendingDone.iso) ? 'Unmark Task' : 'Mark Task Done'}
        message={pendingDone ? `${careDoneEntry(doneMap, pendingDone.task.id, pendingDone.iso) ? 'Unmark' : 'Mark'} "${pendingDone.task.title}" (${pendingDone.task.area}) as done for ${pendingDone.iso}?` : ''}
        confirmText={pendingDone && careDoneEntry(doneMap, pendingDone.task.id, pendingDone.iso) ? 'Unmark' : 'Mark Done'}
        onConfirm={() => {
          if (!pendingDone) return
          const { task, iso } = pendingDone
          setPendingDone(null)
          toggleDone(task, iso)
        }}
      />
    </div>
  )
}

export default FacilityCarePage
