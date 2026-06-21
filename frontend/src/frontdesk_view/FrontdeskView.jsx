import { useState } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { bookings } from '../data/dashboardData.js'

const FrontdeskView = ({ onSettings, userName, role, onLogout }) => {
  const [search, setSearch] = useState('')
  const [schedule, setSchedule] = useState(bookings)

  const checkIns = schedule.filter((b) => b.status === 'Checked In').length
  const checkOuts = schedule.filter((b) => b.status === 'Checked Out').length
  const upcoming = schedule.filter((b) => b.status === 'Upcoming').length

  const handleCheckIn = (id) => {
    setSchedule((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Checked In' } : b))
    )
  }

  const handleCheckOut = (id) => {
    setSchedule((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Checked Out' } : b))
    )
  }

  const filtered = schedule.filter(
    (b) =>
      b.customer.toLowerCase().includes(search.toLowerCase()) ||
      b.pet.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <SidebarLayout
      title="Dashboard"
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={onSettings}
      activeNav="Dashboard"
      navItems={[{ label: 'Dashboard' }]}
    >
      <style>{`
        .frontdesk-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .frontdesk-search { width: 100%; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 1rem; font-size: 0.95rem; }
        .frontdesk-btn { background: var(--teal); color: var(--white); border: none; border-radius: var(--radius-sm); padding: 0.35rem 0.75rem; font-size: 0.8rem; cursor: pointer; margin-right: 0.35rem; }
        .frontdesk-btn--out { background: var(--gold); color: var(--teal-dark); }
        @media (max-width: 768px) {
          .frontdesk-metrics { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="frontdesk-metrics">
        <MetricCard label="Checked In" value={checkIns} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
        <MetricCard label="Checked Out" value={checkOuts} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
        <MetricCard label="Upcoming" value={upcoming} icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />} />
      </div>

      <DashboardCard title="Appointments">
        <input
          className="frontdesk-search"
          type="text"
          placeholder="Search customer or pet..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <DashboardTable
          columns={['Time', 'Service', 'Pet', 'Customer', 'Status', 'Actions']}
          data={filtered}
          renderRow={(item) => (
            <>
              <td>{item.time}</td>
              <td>{item.service}</td>
              <td>{item.pet}</td>
              <td>{item.customer}</td>
              <td><StatusBadge status={item.status} /></td>
              <td>
                {item.status !== 'Checked In' && (
                  <button className="frontdesk-btn" onClick={() => handleCheckIn(item.id)}>Check In</button>
                )}
                {item.status === 'Checked In' && (
                  <button className="frontdesk-btn frontdesk-btn--out" onClick={() => handleCheckOut(item.id)}>Check Out</button>
                )}
              </td>
            </>
          )}
        />
      </DashboardCard>
    </SidebarLayout>
  )
}

export default FrontdeskView
