import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import { monthlyRevenue, revenueBreakdown, topProducts, bookings } from '../data/dashboardData.js'

const BussOwnerView = ({ onSettings, userName, role, onLogout }) => {
  const totalRevenue = monthlyRevenue.reduce((sum, m) => sum + m.amount, 0)
  const totalBookings = bookings.length + 124
  const newCustomers = 18
  const avgOrder = Math.round(totalRevenue / (totalBookings || 1))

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
        .owner-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .owner-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .owner-chart { display: flex; align-items: flex-end; gap: 0.75rem; height: 200px; padding-top: 1rem; }
        .owner-bar { flex: 1; background: var(--teal); border-radius: var(--radius-sm); min-height: 20px; opacity: 0.85; transition: opacity 0.2s; }
        .owner-bar:hover { opacity: 1; }
        .owner-breakdown { margin-top: 1.5rem; }
        .owner-breakdown-item { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
        .owner-breakdown-color { width: 16px; height: 16px; border-radius: 4px; }
        .owner-breakdown-label { flex: 1; font-size: 0.9rem; color: var(--text); }
        .owner-breakdown-value { font-weight: 700; color: var(--teal); }
        @media (max-width: 1024px) {
          .owner-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .owner-metrics { grid-template-columns: 1fr; }
          .owner-grid { grid-template-columns: 1fr; }
          .owner-chart { height: 160px; }
        }
      `}</style>

      <div className="owner-metrics">
        <MetricCard label="Monthly Revenue" value={`₱${totalRevenue.toLocaleString()}`} icon={<path d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.171-.879 1.171-2.303 0-3.182C13.536 12.219 12 11 12 11s-1.536 1.219-2.121 1.607c-1.171.879-1.171 2.303 0 3.182.586.439 1.35.439 2.121 0z" />} />
        <MetricCard label="Total Bookings" value={totalBookings} icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />} />
        <MetricCard label="New Customers" value={newCustomers} icon={<path d="M15 19.128a9.38 9.38 0 0 0 2.496.463c.5.027.876-.126.97-.32a.91.91 0 0 0 .053-.224M15.19 16.89c-1.03-1.03-2.69-1.03-3.72 0m3.72-7.69c-1.03-1.03-2.69-1.03-3.72 0m3.72 3.69a2.25 2.25 0 1 1-3.72 0M6 12.75l6 6m0-6l-6-6" />} />
        <MetricCard label="Avg. Order Value" value={`₱${avgOrder.toLocaleString()}`} icon={<path d="M2.25 3h1.5c.621 0 1.125.504 1.125 1.125v17.25c0 .621-.504 1.125-1.125 1.125h-1.5a.75.75 0 0 1-.75-.75V3.75a.75.75 0 0 1 .75-.75zM7.5 9.75h13.5a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1-1.5 1.5H7.5a1.5 1.5 0 0 1-1.5-1.5v-1.5a1.5 1.5 0 0 1 1.5-1.5z" />} />
      </div>

      <div className="owner-grid">
        <DashboardCard title="Revenue Trend">
          <div className="owner-chart">
            {monthlyRevenue.map((m, idx) => {
              const max = Math.max(...monthlyRevenue.map((x) => x.amount))
              return (
                <div
                  key={idx}
                  className="owner-bar"
                  style={{ height: `${(m.amount / max) * 100}%` }}
                  title={`${m.month}: ₱${m.amount.toLocaleString()}`}
                />
              )
            })}
          </div>
        </DashboardCard>

        <div>
          <DashboardCard title="Revenue Breakdown">
            {revenueBreakdown.map((item) => (
              <div key={item.category} className="owner-breakdown-item">
                <div className="owner-breakdown-color" style={{ background: item.color }} />
                <span className="owner-breakdown-label">{item.category}</span>
                <span className="owner-breakdown-value">{item.value}%</span>
              </div>
            ))}
          </DashboardCard>

          <div className="owner-breakdown">
            <DashboardCard title="Top Products">
              <DashboardTable
                columns={['Product', 'Sold', 'Revenue']}
                data={topProducts}
                renderRow={(item) => (
                  <>
                    <td>{item.name}</td>
                    <td>{item.sold}</td>
                    <td>₱{item.revenue}</td>
                  </>
                )}
              />
            </DashboardCard>
          </div>
        </div>
      </div>
    </SidebarLayout>
  )
}

export default BussOwnerView
