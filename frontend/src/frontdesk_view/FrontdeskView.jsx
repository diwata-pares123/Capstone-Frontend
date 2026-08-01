import { useState } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import { bookings } from '../data/dashboardData.js'
import { getLowStockItems, getOutOfStockItems } from '../data/inventoryData.js'

const FrontdeskView = ({ userName, role, onLogout, inventory }) => {
  const [activeTab, setActiveTab] = useState('Dashboard')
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

  const lowStock = getLowStockItems(inventory)
  const outOfStock = getOutOfStockItems(inventory)
  const hasInventoryAlerts = lowStock.length > 0 || outOfStock.length > 0

  return (
    <SidebarLayout
      title={activeTab}
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={() => setActiveTab('Settings')}
      activeNav={activeTab}
      navItems={[
        { label: 'Dashboard', onClick: () => setActiveTab('Dashboard') },
        { label: 'Settings', onClick: () => setActiveTab('Settings') },
      ]}
    >
      <style>{`
        .frontdesk-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .frontdesk-search { width: 100%; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 1rem; font-size: 0.95rem; }
        .frontdesk-btn { background: var(--teal); color: var(--white); border: none; border-radius: var(--radius-sm); padding: 0.35rem 0.75rem; font-size: 0.8rem; cursor: pointer; margin-right: 0.35rem; }
        .frontdesk-btn--out { background: var(--gold); color: var(--teal-dark); }
        .frontdesk-inventory-alert { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .frontdesk-inventory-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .frontdesk-inventory-alert__text { font-size: 0.9rem; color: var(--text); }
        @media (max-width: 900px) {
          .frontdesk-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .frontdesk-metrics { grid-template-columns: 1fr; }
        }
      `}</style>

      {activeTab === 'Dashboard' && (
        <>
      <div className="frontdesk-metrics">
        <MetricCard label="Checked In" value={checkIns} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
        <MetricCard label="Checked Out" value={checkOuts} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
        <MetricCard label="Upcoming" value={upcoming} icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />} />
      </div>

      {hasInventoryAlerts && (
        <div style={{ marginBottom: '1.5rem' }}>
        <DashboardCard title="Inventory Alerts">
          {lowStock.map((item) => (
            <div key={item.id} className="frontdesk-inventory-alert">
              <div className="frontdesk-inventory-alert__icon" style={{ background: '#fff3e0', color: '#ef6c00' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75" />
                </svg>
              </div>
              <span className="frontdesk-inventory-alert__text">
                Low stock: {item.name} ({item.stock} {item.unit} left)
              </span>
            </div>
          ))}
          {outOfStock.map((item) => (
            <div key={item.id} className="frontdesk-inventory-alert">
              <div className="frontdesk-inventory-alert__icon" style={{ background: '#ffebee', color: '#c62828' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75" />
                </svg>
              </div>
              <span className="frontdesk-inventory-alert__text">
                Out of stock: {item.name}
              </span>
            </div>
          ))}
        </DashboardCard>
        </div>
      )}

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
        </>
      )}

      {activeTab === 'Settings' && <InlineSettings />}
    </SidebarLayout>
  )
}

export default FrontdeskView
