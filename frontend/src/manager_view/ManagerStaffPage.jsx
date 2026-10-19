import { useState, useEffect, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { listAccounts } from '../services/accountsService.js'
import { getScheduleBulk, getAttendanceBulk } from '../services/staffService.js'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'

const POLL_INTERVAL_MS = 30000

// Real staff directory is Front Desk, Attendant/Groomer, Manager only —
// no Veterinarian/Trainer role_id exists in the real system.
const ROLE_LABEL = { 2: 'Front Desk', 3: 'Attendant/Groomer', 5: 'Manager' }

const ATTENDANCE_LABEL = { on_time: 'On Time', late: 'Late', absent: 'Absent', on_leave: 'On Leave' }

const todayDayOfWeek = () => new Date().getDay() // 0=Sun..6=Sat

const formatTime = (hhmm) => {
  if (!hhmm) return ''
  const [h, m] = hhmm.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`
}

const ManagerStaffPage = ({ token, onViewStaff }) => {
  const [staffList, setStaffList] = useState([])
  const [shiftById, setShiftById] = useState({})
  const [attendanceById, setAttendanceById] = useState({})
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')

  const refetch = () => {
    if (!token) return
    listAccounts({ token })
      .then((res) => {
        if (!res?.success || !Array.isArray(res.data)) return
        const staff = res.data
          .filter((acc) => [2, 3, 5].includes(acc.role_id))
          .map((acc) => ({
            id: acc.user_id,
            name: acc.name,
            role: ROLE_LABEL[acc.role_id] || `Role ${acc.role_id}`,
            status: acc.is_active ? 'Active' : 'Inactive',
            email: acc.email,
            hireDate: (acc.created_at || '').slice(0, 10),
          }))
        setStaffList(staff)

        // GAP FIX (backend): this used to fire getSchedule+getAttendance for
        // EVERY staff member individually (2 requests x N staff, batched as
        // a stopgap) -- now uses the real bulk endpoints (one request each,
        // for the whole roster), which is what the backend added this gap
        // fix specifically for. Same shiftById/attendanceById output shape
        // as before, nothing downstream needed to change.
        const today = todayDayOfWeek()
        const staffIds = staff.map((s) => s.id)
        Promise.all([
          getScheduleBulk({ token, staff_ids: staffIds }).catch(() => null),
          getAttendanceBulk({ token, staff_ids: staffIds }).catch(() => null),
        ]).then(([scheduleRes, attendanceRes]) => {
          const shifts = {}
          const attendances = {}
          staffIds.forEach((id) => {
            const scheduleRows = scheduleRes?.success ? scheduleRes.data[id] || [] : []
            shifts[id] = scheduleRows.find((row) => row.day_of_week === today) || null
            const attendanceRows = attendanceRes?.success ? attendanceRes.data[id] || [] : []
            attendances[id] = attendanceRows[0] || null
          })
          setShiftById(shifts)
          setAttendanceById(attendances)
        })
      })
      .catch(() => {})
  }

  useEffect(() => {
    refetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])
  useVisiblePolling(refetch, POLL_INTERVAL_MS)

  const roleOptions = useMemo(() => {
    const roles = new Set(staffList.map((s) => s.role))
    return Array.from(roles).sort()
  }, [staffList])

  const filteredStaff = useMemo(() => {
    const term = search.toLowerCase().trim()
    return staffList.filter((s) => {
      const matchesTerm = !term || s.name.toLowerCase().includes(term) || s.role.toLowerCase().includes(term) || s.email.toLowerCase().includes(term)
      const matchesRole = !roleFilter || s.role === roleFilter
      return matchesTerm && matchesRole
    })
  }, [search, roleFilter, staffList])

  return (
    <>
      <style>{`
        .staff-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .staff-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .staff-search:focus { border-color: var(--gold); }
        .staff-role-select { padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.9rem; font-family: inherit; color: var(--text); background: var(--white); outline: none; }
        .staff-role-select:focus { border-color: var(--gold); }
        .staff-view-btn { padding: 0.5rem 1rem; background: var(--teal); color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background 0.2s, transform 0.15s; }
        .staff-view-btn:hover { background: var(--teal-light); transform: translateY(-1px); }
        .staff-name-cell { display: flex; align-items: center; gap: 0.6rem; justify-content: center; }
        .staff-table .dashboard-table__head th { text-align: center; }
        .staff-table .dashboard-table__body td { text-align: center; }
        .staff-shift-cell { font-size: 0.85rem; color: var(--text); }
        .staff-shift-cell--off { color: var(--text-muted); font-style: italic; }
        @media (max-width: 768px) {
          .staff-controls { flex-direction: column; align-items: stretch; }
        }
        .staff-card .dashboard-card__header { justify-content: center; }
      `}</style>

      <DashboardCard title="Staff" className="staff-card">
        <div className="staff-controls">
          <input
            className="staff-search"
            type="text"
            placeholder="Search name, role, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="staff-role-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">All roles</option>
            {roleOptions.map((role) => (
              <option key={role} value={role}>{role}</option>
            ))}
          </select>
        </div>

        <div className="staff-table">
          <DashboardTable
            columns={['Staff', 'Role', 'Status', "Today's Shift", 'Clock Status', 'Actions']}
            data={filteredStaff}
            renderRow={(member) => {
              const shift = shiftById[member.id]
              const latestAttendance = attendanceById[member.id]
              return (
                <>
                  <td>
                    <div className="staff-name-cell">
                      <span>{member.name}</span>
                    </div>
                  </td>
                  <td>{member.role}</td>
                  <td><StatusBadge status={member.status} /></td>
                  <td>
                    {shift && !shift.is_day_off ? (
                      <span className="staff-shift-cell">{formatTime(shift.shift_start)} – {formatTime(shift.shift_end)}</span>
                    ) : (
                      <span className="staff-shift-cell staff-shift-cell--off">Day Off</span>
                    )}
                  </td>
                  <td>
                    {latestAttendance ? <StatusBadge status={ATTENDANCE_LABEL[latestAttendance.status] || latestAttendance.status} /> : <span className="staff-shift-cell--off">No record</span>}
                  </td>
                  <td>
                    <button className="staff-view-btn" onClick={() => onViewStaff(member)}>
                      View Details
                    </button>
                  </td>
                </>
              )
            }}
          />
        </div>
      </DashboardCard>
    </>
  )
}

export default ManagerStaffPage
