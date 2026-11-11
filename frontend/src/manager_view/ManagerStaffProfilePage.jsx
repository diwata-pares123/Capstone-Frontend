import { useState, useEffect } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import ScheduleView from '../grommer_attendant_view/ScheduleView.jsx'
import { Pencil } from 'lucide-react'
// Aliased -- this file already has its own `schedule` state setter named
// setSchedule; importing the real service function under that same name
// would silently shadow it.
import { getSchedule, getAttendance, getAssignments, setSchedule as saveScheduleDay } from '../services/staffService.js'

const IconCalendar = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <path d="M3 10h18" />
  </svg>
)

const IconClock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
)

const IconPaw = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="4" r="2" />
    <circle cx="18" cy="8" r="2" />
    <circle cx="20" cy="16" r="2" />
    <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
  </svg>
)

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const ATTENDANCE_LABEL = { on_time: 'On Time', late: 'Late', absent: 'Absent', on_leave: 'On Leave' }

const formatTime = (hhmm) => {
  if (!hhmm) return ''
  const [h, m] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

// showWorkCalendar: Frontdesk also sees an Attendant/Groomer's own Schedule
// calendar (their assigned pets + facility tasks), read-only
const ManagerStaffProfilePage = ({ staff, token, onBack, canEdit = false, showWorkCalendar = false }) => {
  const [schedule, setSchedule] = useState([])
  const [attendance, setAttendance] = useState([])
  const [assignments, setAssignments] = useState([])
  const [editingDay, setEditingDay] = useState(null)
  const [draftDayOff, setDraftDayOff] = useState(false)
  const [draftStart, setDraftStart] = useState('09:00')
  const [draftEnd, setDraftEnd] = useState('17:00')
  const [savingDay, setSavingDay] = useState(null)
  const [saveError, setSaveError] = useState('')

  const refetchSchedule = () => {
    if (!token || !staff?.id) return
    getSchedule({ token, staff_id: staff.id })
      .then((res) => {
        if (!res?.success) return
        const byDay = new Map(res.data.map((row) => [row.day_of_week, row]))
        setSchedule(DAY_NAMES.map((name, idx) => {
          const row = byDay.get(idx)
          return {
            day: name,
            dayIndex: idx,
            dayOff: !row || row.is_day_off,
            shiftStart: row ? formatTime(row.shift_start) : '',
            shiftEnd: row ? formatTime(row.shift_end) : '',
            // Raw 24h "HH:mm" -- what the real setSchedule() call and a
            // native <input type="time"> both expect directly, unlike the
            // 12-hour display strings above.
            rawStart: row?.shift_start || '',
            rawEnd: row?.shift_end || '',
          }
        }))
      })
      .catch(() => {})
  }

  useEffect(() => {
    if (!token || !staff?.id) return
    refetchSchedule()

    getAttendance({ token, staff_id: staff.id })
      .then((res) => {
        if (res?.success) setAttendance(res.data)
      })
      .catch(() => {})

    getAssignments({ token, staff_id: staff.id })
      .then((res) => {
        if (res?.success) setAssignments(res.data)
      })
      .catch(() => {})
  }, [token, staff?.id])

  const startEditingDay = (row) => {
    setEditingDay(row.dayIndex)
    setDraftDayOff(row.dayOff)
    setDraftStart(row.rawStart || '09:00')
    setDraftEnd(row.rawEnd || '17:00')
    setSaveError('')
  }

  const cancelEditingDay = () => {
    setEditingDay(null)
    setSaveError('')
  }

  const saveDay = async (dayIndex) => {
    setSavingDay(dayIndex)
    setSaveError('')
    try {
      const res = await saveScheduleDay({
        token,
        staff_id: staff.id,
        day_of_week: dayIndex,
        is_day_off: draftDayOff,
        // Omitted entirely when it's a day off -- matches the real
        // contract (SetScheduleDto: "Omit when is_day_off is true").
        ...(draftDayOff ? {} : { shift_start: draftStart, shift_end: draftEnd }),
      })
      if (!res?.success) {
        setSaveError(res?.message || 'Could not save this day. Please try again.')
        return
      }
      refetchSchedule()
      setEditingDay(null)
    } catch (err) {
      setSaveError(err?.message || 'Could not save this day. Please try again.')
    } finally {
      setSavingDay(null)
    }
  }

  if (!staff) return null

  return (
    <>
      <style>{`
        @keyframes staffProfileFadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .staff-profile-page { animation: staffProfileFadeIn 0.4s ease; }
        .staff-profile-back { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.45rem 1rem; background: transparent; border: 1.5px solid var(--teal); color: var(--teal); border-radius: 999px; font-size: 0.9rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all 0.2s; margin-bottom: 1.25rem; }
        .staff-profile-back:hover { background: var(--teal); color: #fff; }
        .staff-profile-hero { position: relative; overflow: hidden; display: flex; align-items: center; gap: 1.5rem; padding: 2.25rem 2rem; margin-bottom: 1.5rem; border-radius: var(--radius-lg); color: var(--white); background: linear-gradient(120deg, var(--teal-dark) 0%, var(--teal) 55%, var(--teal-light) 100%); box-shadow: 0 12px 32px rgba(11, 60, 63, 0.25); }
        .staff-profile-hero::before, .staff-profile-hero::after { content: ''; position: absolute; border-radius: 50%; background: rgba(255,255,255,0.06); pointer-events: none; }
        .staff-profile-hero::before { width: 220px; height: 220px; top: -60px; right: -40px; }
        .staff-profile-hero::after { width: 140px; height: 140px; bottom: -40px; right: 100px; }
        .staff-profile-hero__avatar { position: relative; z-index: 1; width: 100px; height: 100px; border-radius: 50%; background: rgba(255,255,255,0.15); border: 4px solid rgba(255,255,255,0.3); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; font-weight: 800; flex-shrink: 0; box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
        .staff-profile-hero__content { position: relative; z-index: 1; flex: 1; }
        .staff-profile-hero__name { font-size: 2.25rem; font-weight: 800; margin: 0 0 0.35rem; letter-spacing: -0.02em; }
        .staff-profile-hero__meta { margin: 0; font-size: 1rem; opacity: 0.9; }
        .staff-profile-hero__chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.9rem; }
        .staff-profile-chip { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.85rem; border-radius: 999px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); font-size: 0.85rem; font-weight: 600; backdrop-filter: blur(4px); }
        .staff-profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
        .staff-profile-card-title { display: inline-flex; align-items: center; gap: 0.5rem; }
        .staff-profile-table .dashboard-table__head th { text-align: center; }
        .staff-profile-table .dashboard-table__body td { text-align: center; }
        .staff-profile-dayoff { color: var(--text-muted); font-style: italic; }
        .staff-profile-shift-edit { display: flex; align-items: center; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }
        .staff-profile-shift-edit label { display: inline-flex; align-items: center; gap: 0.3rem; font-size: 0.85rem; white-space: nowrap; }
        .staff-profile-shift-edit input[type="time"] { padding: 0.3rem 0.5rem; border: 1px solid var(--border); border-radius: 6px; font-family: inherit; font-size: 0.85rem; }
        .staff-profile-edit-btn { display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; margin-left: 0.5rem; border: none; border-radius: 50%; background: #e8f3f3; color: var(--teal); cursor: pointer; }
        .staff-profile-edit-btn:hover { background: var(--teal); color: #fff; }
        .staff-profile-row-actions { display: flex; align-items: center; justify-content: center; gap: 0.35rem; }
        .staff-profile-action { border: 0; border-radius: 999px; padding: 0.4rem 0.75rem; font: inherit; font-size: 0.78rem; font-weight: 700; cursor: pointer; }
        .staff-profile-action:disabled { opacity: 0.5; cursor: not-allowed; }
        .staff-profile-action--save { color: #fff; background: var(--teal); }
        .staff-profile-action--cancel { color: var(--text); background: var(--cream); }
        .staff-profile-calendar { margin-top: 1.5rem; }
        .staff-profile-calendar__note { margin: 0 0 1rem; font-size: .85rem; color: var(--text-muted); }
        .staff-profile-schedule-error { color: #c62828; font-size: 0.82rem; margin: 0 0 0.5rem; text-align: center; }
        @media (max-width: 900px) {
          .staff-profile-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .staff-profile-hero { flex-direction: column; text-align: center; padding: 1.75rem; }
          .staff-profile-hero__avatar { width: 80px; height: 80px; font-size: 2rem; }
        }
      `}</style>

      <button className="staff-profile-back" onClick={onBack}>← Back to Staff</button>

      <div className="staff-profile-hero">
        <div className="staff-profile-hero__avatar">{staff.name.charAt(0)}</div>
        <div className="staff-profile-hero__content">
          <h2 className="staff-profile-hero__name">{staff.name}</h2>
          <p className="staff-profile-hero__meta">{staff.role} · ID: {staff.id}</p>
          <div className="staff-profile-hero__chips">
            <span className="staff-profile-chip">{staff.status}</span>
            <span className="staff-profile-chip">{staff.email}</span>
            {staff.hireDate && <span className="staff-profile-chip">Hired {staff.hireDate}</span>}
          </div>
        </div>
      </div>

      <div className="staff-profile-grid">
        <DashboardCard title={<span className="staff-profile-card-title"><IconCalendar /> Weekly Schedule</span>}>
          {canEdit && saveError && <p className="staff-profile-schedule-error">{saveError}</p>}
          <div className="staff-profile-table">
            <DashboardTable
              columns={canEdit ? ['Day', 'Shift', 'Actions'] : ['Day', 'Shift']}
              data={schedule}
              renderRow={(row) => {
                const isEditing = canEdit && editingDay === row.dayIndex
                return (
                  <>
                    <td>{row.day}</td>
                    <td>
                      {isEditing ? (
                        <div className="staff-profile-shift-edit">
                          <label>
                            <input type="checkbox" checked={draftDayOff} onChange={(e) => setDraftDayOff(e.target.checked)} />
                            Day Off
                          </label>
                          {!draftDayOff && (
                            <>
                              <input type="time" value={draftStart} onChange={(e) => setDraftStart(e.target.value)} />
                              <span>–</span>
                              <input type="time" value={draftEnd} onChange={(e) => setDraftEnd(e.target.value)} />
                            </>
                          )}
                        </div>
                      ) : row.dayOff ? (
                        <span className="staff-profile-dayoff">Day Off</span>
                      ) : (
                        `${row.shiftStart} – ${row.shiftEnd}`
                      )}
                    </td>
                    {canEdit && (
                      <td>
                        {isEditing ? (
                          <div className="staff-profile-row-actions">
                            <button
                              type="button"
                              className="staff-profile-action staff-profile-action--save"
                              disabled={savingDay === row.dayIndex}
                              onClick={() => saveDay(row.dayIndex)}
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              className="staff-profile-action staff-profile-action--cancel"
                              disabled={savingDay === row.dayIndex}
                              onClick={cancelEditingDay}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="staff-profile-edit-btn"
                            onClick={() => startEditingDay(row)}
                            aria-label={`Edit ${row.day}'s shift`}
                            title="Edit shift"
                          >
                            <Pencil size={14} aria-hidden="true" />
                          </button>
                        )}
                      </td>
                    )}
                  </>
                )
              }}
            />
          </div>
        </DashboardCard>

        <DashboardCard title={<span className="staff-profile-card-title"><IconClock /> Clock In / Clock Out Log</span>}>
          <div className="staff-profile-table">
            <DashboardTable
              columns={['Date', 'Clock In', 'Clock Out', 'Status']}
              data={attendance}
              renderRow={(row) => (
                <>
                  <td>{row.date}</td>
                  <td>{row.clock_in || '—'}</td>
                  <td>{row.clock_out || '—'}</td>
                  <td><StatusBadge status={ATTENDANCE_LABEL[row.status] || row.status} /></td>
                </>
              )}
            />
          </div>
        </DashboardCard>
      </div>

      <DashboardCard title={<span className="staff-profile-card-title"><IconPaw /> Designated Customers & Pets</span>}>
        <div className="staff-profile-table">
          <DashboardTable
            columns={['Pet', 'Owner', 'Contact', 'Service']}
            data={assignments}
            renderRow={(row) => (
              <>
                <td>{row.pet_name}</td>
                <td>{row.owner_name}</td>
                <td>{row.owner_contact_number || '—'}</td>
                <td>{row.service}</td>
              </>
            )}
          />
        </div>
      </DashboardCard>

      {showWorkCalendar && staff.role === 'Attendant/Groomer' && (
        <div className="staff-profile-calendar">
          <DashboardCard title={<span className="staff-profile-card-title"><IconCalendar /> {staff.name}&apos;s Schedule</span>}>
            <p className="staff-profile-calendar__note">Same calendar {staff.name} sees on their Schedule tab — assigned pets and facility tasks. View only.</p>
            <ScheduleView isGroomer={Boolean(staff.isGroomer)} userName={staff.name} viewStaffName={staff.name} token={token} readOnly />
          </DashboardCard>
        </div>
      )}
    </>
  )
}

export default ManagerStaffProfilePage
