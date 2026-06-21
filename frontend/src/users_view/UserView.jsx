import DashboardLayout from '../dashboard/DashboardLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import { bookings } from '../data/dashboardData.js'

const UserView = ({ onSettings }) => {
  const upcomingBookings = bookings.filter((b) => b.status === 'Upcoming')
  const inProgressBookings = bookings.filter((b) => b.status === 'In Progress')

  const recentBookings = [...upcomingBookings, ...inProgressBookings].slice(0, 4)

  return (
    <DashboardLayout title="Welcome back, Pet Parent" subtitle="Manage your pets, bookings, and more" onSettings={onSettings}>
      <style>{`
        .user-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .user-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .user-actions { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
        .user-action-btn {
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--teal);
          background: var(--white);
          color: var(--teal);
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .user-action-btn:hover { background: var(--teal); color: var(--white); }
        @media (max-width: 768px) {
          .user-metrics { grid-template-columns: repeat(2, 1fr); }
          .user-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="user-metrics">
        <MetricCard label="My Pets" value={2} icon={<path d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />} />
        <MetricCard label="Upcoming Bookings" value={upcomingBookings.length} icon={<path d="M6.75 3v2.25M17.25 3v2.25M3 9.75h18M4.5 6.75h15a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-9a2.25 2.25 0 0 1 2.25-2.25Z" />} />
        <MetricCard label="Active Bookings" value={inProgressBookings.length} icon={<path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />} />
        <MetricCard label="Reward Points" value={1250} icon={<path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.312-2.733C5.099 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />} />
      </div>

      <div className="user-grid">
        <DashboardCard title="Recent Bookings">
          <DashboardTable
            columns={['Service', 'Pet', 'Time', 'Status']}
            data={recentBookings}
            renderRow={(item) => (
              <>
                <td>{item.service}</td>
                <td>{item.pet}</td>
                <td>{item.time}</td>
                <td>{item.status}</td>
              </>
            )}
          />
        </DashboardCard>

        <div>
          <DashboardCard title="Quick Actions">
            <div className="user-actions">
              <button className="user-action-btn" onClick={() => { }}>Book Service</button>
              <button className="user-action-btn" onClick={() => { }}>Shop Now</button>
              <button className="user-action-btn" onClick={() => { }}>My Pets</button>
              <button className="user-action-btn" onClick={() => { }}>View Cart</button>
            </div>
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default UserView
