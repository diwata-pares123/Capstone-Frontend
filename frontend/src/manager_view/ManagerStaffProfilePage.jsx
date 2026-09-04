import { useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { staffSchedule, staffAttendance, staffAssignments } from '../data/staffData.js'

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

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

const ManagerStaffProfilePage = ({ staff, onBack }) => {
  const schedule = useMemo(() => {
    return staffSchedule
      .filter((row) => row.staffId === staff.id)
      .slice()
      .sort((a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day))
  }, [staff.id])

  const attendance = useMemo(() => {
    return staffAttendance
      .filter((row) => row.staffId === staff.id)
      .slice()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [staff.id])

  const assignments = useMemo(() => {
    return staffAssignments.filter((row) => row.staffId === staff.id)
  }, [staff.id])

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
            <span className="staff-profile-chip">{staff.contactNo}</span>
            <span className="staff-profile-chip">Hired {staff.hireDate}</span>
          </div>
        </div>
      </div>

      <div className="staff-profile-grid">
        <DashboardCard title={<span className="staff-profile-card-title"><IconCalendar /> Weekly Schedule</span>}>
          <div className="staff-profile-table">
            <DashboardTable
              columns={['Day', 'Shift']}
              data={schedule}
              renderRow={(row) => (
                <>
                  <td>{row.day}</td>
                  <td>
                    {row.dayOff ? (
                      <span className="staff-profile-dayoff">Day Off</span>
                    ) : (
                      `${row.shiftStart} – ${row.shiftEnd}`
                    )}
                  </td>
                </>
              )}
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
                  <td>{row.clockIn || '—'}</td>
                  <td>{row.clockOut || '—'}</td>
                  <td><StatusBadge status={row.status} /></td>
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
                <td>{row.petName}</td>
                <td>{row.ownerName}</td>
                <td>{row.contactNo}</td>
                <td>{row.service}</td>
              </>
            )}
          />
        </div>
      </DashboardCard>
    </>
  )
}

export default ManagerStaffProfilePage
