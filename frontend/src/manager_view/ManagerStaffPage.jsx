import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { staffList, staffSchedule, staffAttendance } from '../data/staffData.js'

const todayDayName = () => new Date().toLocaleDateString('en-US', { weekday: 'long' })

const getLatestAttendance = (staffId) => {
  const records = staffAttendance.filter((rec) => rec.staffId === staffId)
  if (records.length === 0) return null
  return records.slice().sort((a, b) => new Date(b.date) - new Date(a.date))[0]
}

const getTodayShift = (staffId) => {
  const day = todayDayName()
  return staffSchedule.find((row) => row.staffId === staffId && row.day === day) || null
}

const ManagerStaffPage = ({ onViewStaff }) => {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')

  const roleOptions = useMemo(() => {
    const roles = new Set(staffList.map((s) => s.role))
    return Array.from(roles).sort()
  }, [])

  const filteredStaff = useMemo(() => {
    const term = search.toLowerCase().trim()
    return staffList.filter((s) => {
      const matchesTerm = !term || s.name.toLowerCase().includes(term) || s.role.toLowerCase().includes(term) || s.email.toLowerCase().includes(term)
      const matchesRole = !roleFilter || s.role === roleFilter
      return matchesTerm && matchesRole
    })
  }, [search, roleFilter])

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
              const shift = getTodayShift(member.id)
              const latestAttendance = getLatestAttendance(member.id)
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
                    {shift && !shift.dayOff ? (
                      <span className="staff-shift-cell">{shift.shiftStart} – {shift.shiftEnd}</span>
                    ) : (
                      <span className="staff-shift-cell staff-shift-cell--off">Day Off</span>
                    )}
                  </td>
                  <td>
                    {latestAttendance ? <StatusBadge status={latestAttendance.status} /> : <span className="staff-shift-cell--off">No record</span>}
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
