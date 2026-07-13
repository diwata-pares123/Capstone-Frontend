import DashboardLayout from '../dashboard/DashboardLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import { bookings } from '../data/dashboardData.js'
import { getLowStockItems, getOutOfStockItems } from '../data/inventoryData.js'

const UserView = ({ onSettings, inventory }) => {
  const upcomingBookings = bookings.filter((b) => b.status === 'Upcoming')
  const inProgressBookings = bookings.filter((b) => b.status === 'In Progress')

  const recentBookings = [...upcomingBookings, ...inProgressBookings].slice(0, 4)

  const lowStock = getLowStockItems(inventory).filter(i => i.category === 'Pet foods' || i.category === 'Other essentials')
  const outOfStock = getOutOfStockItems(inventory).filter(i => i.category === 'Pet foods' || i.category === 'Other essentials')
  const hasStockAlerts = lowStock.length > 0 || outOfStock.length > 0

  return (
    <DashboardLayout title="Welcome back, Pet Parent" subtitle="Manage your pets, bookings, and more">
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
        .user-stock-alert { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .user-stock-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .user-stock-alert__text { font-size: 0.9rem; color: var(--text); }
        .user-no-alert { text-align: center; color: var(--text-muted); padding: 1rem; font-size: 0.9rem; }
        @media (max-width: 1024px) {
          .user-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .user-metrics { grid-template-columns: 1fr; }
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

          <DashboardCard title="Stock Alerts" className="user-stock-alerts">
            {hasStockAlerts ? (
              <>
                {lowStock.map((item) => (
                  <div key={item.id} className="user-stock-alert">
                    <div className="user-stock-alert__icon" style={{ background: '#fff3e0', color: '#ef6c00' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75" />
                      </svg>
                    </div>
                    <span className="user-stock-alert__text">
                      Low stock: {item.name} ({item.stock} {item.unit} left)
                    </span>
                  </div>
                ))}
                {outOfStock.map((item) => (
                  <div key={item.id} className="user-stock-alert">
                    <div className="user-stock-alert__icon" style={{ background: '#ffebee', color: '#c62828' }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75" />
                      </svg>
                    </div>
                    <span className="user-stock-alert__text">
                      Out of stock: {item.name}
                    </span>
                  </div>
                ))}
              </>
            ) : (
              <p className="user-no-alert">All stocked items are available.</p>
            )}
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default UserView
