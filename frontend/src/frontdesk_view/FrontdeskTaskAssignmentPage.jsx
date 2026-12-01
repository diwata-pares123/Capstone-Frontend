import { canonicalStaffName } from '../hooks/useStaffBookings.js'
import { useState, useEffect } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { getServiceInfo } from '../utils/serviceTypes.js'
import { listAccounts } from '../services/accountsService.js'
import { Pencil } from 'lucide-react'
import SearchInput from '../components/SearchInput.jsx'
import TablePagination, { paginate } from '../components/TablePagination.jsx'

const dateOffset = (days) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

// Shown until the real staff directory loads (or when the backend isn't
// connected yet). Real list = Attendant/Groomer accounts (role_id 3).
// Attendants / Groomers come from the same account list as the Staff page
// (local accounts without a backend session), so both always match
const DEMO_STAFF = ['Pet Attendant', 'Pet Groomer']

// Only bookings Frontdesk has already confirmed can be assigned — Pending
// ones are confirmed first in Client Bookings.
const ASSIGNABLE_STATUSES = ['Confirmed', 'In Progress', 'Completed']

const formatDate = (date) => {
  if (!date) return '—'
  const parsed = new Date(`${date.slice(0, 10)}T00:00:00`)
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Accepts both '09:00 AM' (demo) and '09:00' (real appointment_time)
const timeToMinutes = (time) => {
  const [clock, period] = String(time || '').split(' ')
  const [hours = 0, minutes = 0] = (clock || '').split(':').map(Number)
  if (!period) return hours * 60 + minutes
  return ((hours % 12) + (period.toUpperCase() === 'PM' ? 12 : 0)) * 60 + minutes
}

const DATE_FILTERS = ['All Dates', 'Upcoming', 'Past 7 days', 'Past 30 days']

// readOnly: Manager / Business Owner oversight — assignments are Frontdesk's job
const FrontdeskTaskAssignmentPage = ({ token, bookings, assignments, onAssign, focusBookingId, onClearFocus, onReviewPending, readOnly = false }) => {
  const [staffOptions, setStaffOptions] = useState(DEMO_STAFF)
  // GAP FIX: this used to only track staff NAMES -- fine for pure display,
  // but the real assign-staff endpoint needs a real staff_id (a UUID), which
  // the name alone can't give it. Kept alongside staffOptions (unchanged)
  // instead of changing CustomSelect, which only ever works with plain
  // string options/values.
  const [staffIdByName, setStaffIdByName] = useState({})
  const [dateFilter, setDateFilter] = useState('All Dates')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [draftStaff, setDraftStaff] = useState('')
  const [focusDraft, setFocusDraft] = useState('')

  useEffect(() => {
    let cancelled = false
    listAccounts({ token })
      .then((res) => {
        if (cancelled || !res?.success || !Array.isArray(res.data)) return
        const staff = res.data.filter((acc) => acc.role_id === 3 && acc.is_active)
        if (staff.length) {
          setStaffOptions(staff.map((acc) => acc.name))
          setStaffIdByName(Object.fromEntries(staff.map((acc) => [acc.name, acc.user_id])))
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [token])

  const assign = (task, name) => onAssign(task, name, staffIdByName[name] ?? null)

  const staffFor = (task) => canonicalStaffName(assignments[task.id] || task.staff || '')
  const pendingCount = bookings.filter((b) => b.status === 'Pending').length
  const focusBooking = bookings.find((b) => b.id === focusBookingId && b.status === 'Confirmed')

  useEffect(() => {
    setFocusDraft(focusBooking ? staffFor(focusBooking) : '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusBookingId])

  const today = dateOffset(0)
  const cutoff7 = dateOffset(-7)
  const cutoff30 = dateOffset(-30)
  const searchTerm = search.toLowerCase().trim()
  const visibleTasks = bookings
    .filter((task) => ASSIGNABLE_STATUSES.includes(task.status))
    .filter((task) => {
      const date = (task.date || '').slice(0, 10)
      if (dateFilter === 'Upcoming') return date >= today
      if (dateFilter === 'Past 7 days') return date < today && date >= cutoff7
      if (dateFilter === 'Past 30 days') return date < today && date >= cutoff30
      return true
    })
    .filter((task) =>
      !searchTerm ||
      (task.pet || '').toLowerCase().includes(searchTerm) ||
      (task.customer || '').toLowerCase().includes(searchTerm) ||
      staffFor(task).toLowerCase().includes(searchTerm)
    )
    // Most recent appointment first (latest date, then latest time)
    .sort((a, b) => {
      const dateOrder = String(b.date).localeCompare(String(a.date))
      if (dateOrder !== 0) return dateOrder
      return timeToMinutes(b.time) - timeToMinutes(a.time)
    })
  const { totalPages, current, pageItems } = paginate(visibleTasks, page)

  const startEditing = (task) => {
    setEditingTaskId(task.id)
    setDraftStaff(staffFor(task))
  }
  const saveEditing = (task) => {
    assign(task, draftStaff)
    setEditingTaskId(null)
  }

  return (
    <>
      <style>{`
        .task-assignment-intro { color: var(--text-muted); margin: 0 0 1rem; line-height: 1.6; }
        .task-assignment-pending { display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap; padding: .75rem 1rem; border-radius: var(--radius-sm); margin-bottom: 1.25rem; font-size: .9rem; font-weight: 600; background: #fff4d6; color: #8a5d00; }
        .task-assignment-focus { display: flex; align-items: center; gap: .75rem; flex-wrap: wrap; }
        .task-assignment-focus__text { flex: 1; min-width: 220px; color: var(--text); line-height: 1.5; }
        .task-assignment-focus__text strong { color: var(--teal); }
        .task-assignment-controls { display: flex; justify-content: flex-start; align-items: center; gap: .75rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .task-assignment-search { width: min(100%, 680px); flex: 1 1 560px; }
        .task-assignment-filter { width: min(100%, 230px); }
        .task-assignment-table .dashboard-table-wrapper { max-height: 500px; overflow: auto; }
        .task-assignment-table .dashboard-table__head th { position: sticky; top: 0; z-index: 1; background: var(--white); }
        .task-assignment-select-wrap { width: 220px; max-width: 100%; }
        .task-assignment-assign-wrap { width: 158px; }
        .task-assignment-assign-wrap .custom-select__trigger { border-radius: 9px; padding: .45rem .65rem .45rem .75rem; font-size: .85rem; }
        .task-assignment-service { display: inline-flex; align-items: center; border-radius: 999px; padding: .3rem .7rem; font-size: .78rem; font-weight: 700; white-space: nowrap; }
        .task-assignment-person { display: flex; align-items: center; gap: .4rem; width: 100%; min-width: 0; }
        .task-assignment-person > span { min-width: 0; max-width: 130px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .task-assignment-person--editing { width: 280px; min-width: 280px; }
        .task-assignment-person .task-assignment-select-wrap { width: 160px; }
        .task-assignment-edit-actions { display: flex; align-items: center; gap: .35rem; }
        .task-assignment-action { border: 0; border-radius: 999px; padding: .45rem .65rem; font: inherit; font-size: .75rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .task-assignment-action:disabled { opacity: .45; cursor: not-allowed; }
        .task-assignment-action--edit { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 34px; width: 34px; height: 34px; margin-left: auto; padding: 0; color: var(--teal); background: #e8f3f3; }
        .task-assignment-action--save { color: #fff; background: var(--teal); }
        .task-assignment-action--cancel { color: var(--text); background: var(--cream); }
        .task-assignment-action--review { color: #8a5d00; background: #fff; border: 1.5px solid #e6a817; }
        .task-assignment-completed { color: var(--text-muted); font-size: .85rem; font-weight: 600; }
        @media (max-width: 640px) {
          .task-assignment-controls { justify-content: stretch; }
          .task-assignment-search { width: 100%; flex: 1 1 100%; }
          .task-assignment-filter { width: 100%; }
          .task-assignment-assign-wrap { width: 158px; }
          .task-assignment-person { width: 100%; min-width: 0; }
          .task-assignment-person--editing { width: 260px; min-width: 260px; }
          .task-assignment-person > span { max-width: 120px; }
          .task-assignment-person .task-assignment-select-wrap { width: 140px; }
        }
      `}</style>

      {pendingCount > 0 && (
        <div className="task-assignment-pending">
          <span>{pendingCount} booking{pendingCount === 1 ? ' is' : 's are'} still pending — {readOnly ? 'waiting for Frontdesk to confirm' : `confirm ${pendingCount === 1 ? 'it' : 'them'} first`} before assigning staff.</span>
          {onReviewPending && <button type="button" className="task-assignment-action task-assignment-action--review" onClick={onReviewPending}>Review in Client Bookings</button>}
        </div>
      )}

      {focusBooking && !readOnly && (
        <div style={{ marginBottom: '1.25rem' }}>
          <DashboardCard title="Assign Staff to Confirmed Booking">
            <div className="task-assignment-focus">
              <div className="task-assignment-focus__text">
                <strong>{focusBooking.pet}</strong> ({focusBooking.customer}) · {getServiceInfo(focusBooking.type, focusBooking.service).label} · {formatDate(focusBooking.date)} {focusBooking.time}
              </div>
              <div className="task-assignment-select-wrap">
                <CustomSelect value={focusDraft} options={staffOptions} onChange={setFocusDraft} placeholder="Select staff" hidePlaceholderOption />
              </div>
              <button
                type="button"
                className="task-assignment-action task-assignment-action--save"
                disabled={!focusDraft}
                onClick={() => { assign(focusBooking, focusDraft); onClearFocus() }}
              >
                Assign
              </button>
              <button type="button" className="task-assignment-action task-assignment-action--cancel" onClick={onClearFocus}>Later</button>
            </div>
          </DashboardCard>
        </div>
      )}

      <DashboardCard title="Staff Task Assignments">
        <p className="task-assignment-intro">
          {readOnly ? 'Staff assigned by Frontdesk to confirmed bookings.' : 'Assign staff to confirmed bookings and review assignments from previous days.'}
        </p>
        <div className="task-assignment-controls">
          <div className="task-assignment-search">
            <SearchInput
              placeholder="Search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            />
          </div>
          <div className="task-assignment-filter">
            <CustomSelect
              value={dateFilter}
              options={DATE_FILTERS}
              onChange={(value) => { setDateFilter(value); setPage(1) }}
              placeholder="Select date range"
              hidePlaceholderOption
            />
          </div>
        </div>
        <div className="task-assignment-table">
          <DashboardTable
            columns={['Appointment', 'Service', 'Pet', 'Customer', 'Status', 'Assigned Staff']}
            data={pageItems}
            renderRow={(task) => {
              const staff = staffFor(task)
              const isLocked = readOnly || task.status === 'Completed'
              return (
                <>
                  <td>{formatDate(task.date)} · {task.time}</td>
                  <td>
                    {(() => {
                      const service = getServiceInfo(task.type, task.service)
                      return (
                        <span
                          className="task-assignment-service"
                          style={{ color: service.color, backgroundColor: `${service.color}20` }}
                        >
                          {service.label}
                        </span>
                      )
                    })()}
                  </td>
                  <td>{task.pet}</td>
                  <td>{task.customer}</td>
                  <td><StatusBadge status={task.status} /></td>
                  <td>
                    {isLocked ? (
                      <span className="task-assignment-completed">{staff || 'Unassigned'}</span>
                    ) : editingTaskId === task.id ? (
                      <div className="task-assignment-person task-assignment-person--editing">
                        <div className="task-assignment-select-wrap">
                          <CustomSelect
                            value={draftStaff}
                            options={staffOptions}
                            onChange={setDraftStaff}
                            placeholder="Unassign"
                            hidePlaceholderOption={false}
                          />
                        </div>
                        <div className="task-assignment-edit-actions">
                          <button className="task-assignment-action task-assignment-action--save" type="button" onClick={() => saveEditing(task)}>Save</button>
                          <button className="task-assignment-action task-assignment-action--cancel" type="button" onClick={() => setEditingTaskId(null)}>Cancel</button>
                        </div>
                      </div>
                    ) : staff ? (
                      <div className="task-assignment-person">
                        <span>{staff}</span>
                        <button
                          className="task-assignment-action task-assignment-action--edit"
                          type="button"
                          onClick={() => startEditing(task)}
                          aria-label={`Edit assignment for ${task.pet}`}
                          title="Edit assignment"
                        >
                          <Pencil size={15} aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <div className="task-assignment-select-wrap task-assignment-assign-wrap">
                        <CustomSelect
                          value=""
                          options={staffOptions}
                          onChange={(name) => assign(task, name)}
                          placeholder="Assign staff"
                          hidePlaceholderOption
                        />
                      </div>
                    )}
                  </td>
                </>
              )
            }}
          />
        </div>
        <TablePagination page={current} totalPages={totalPages} onChange={setPage} />
      </DashboardCard>
    </>
  )
}

export default FrontdeskTaskAssignmentPage
