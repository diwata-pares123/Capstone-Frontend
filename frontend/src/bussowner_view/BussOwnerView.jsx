import { useState, useEffect } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import { getExecutiveStats } from '../services/dashboardService.js'
import { monthlyRevenue, revenueBreakdown, topProducts, bookings } from '../data/dashboardData.js'

const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
  const angleInRadians = (angleInDegrees - 90) * (Math.PI / 180)
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  }
}

const BussOwnerView = ({ token, userName, role, onLogout }) => {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [settingsTab, setSettingsTab] = useState('account')
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [notifications, setNotifications] = useState({
    bookingReminders: true,
    promotions: false,
    smsUpdates: true,
  })
  const [topProductsPeriod, setTopProductsPeriod] = useState('thisMonth')
  const [execStats, setExecStats] = useState(null)

  useEffect(() => {
    if (!token) return
    const now = new Date()
    getExecutiveStats({ token, month: now.getMonth() + 1, year: now.getFullYear() })
      .then((res) => {
        if (res?.success) setExecStats(res.data || res)
      })
      .catch(() => {
        // Keep local demo values as fallback
      })
  }, [token])

  const totalRevenue = execStats?.total_revenue ?? monthlyRevenue.reduce((sum, m) => sum + m.amount, 0)
  const totalBookings = execStats?.total_bookings ?? (bookings.length + 124)
  const newCustomers = execStats?.new_customers ?? 18
  const avgOrder = execStats?.average_order_value ?? Math.round(totalRevenue / (totalBookings || 1))

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSavePassword = (e) => {
    e.preventDefault()
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match.')
      return
    }
    alert('Password updated successfully.')
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  const dashboardIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )

  const settingsIcon = (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  )

  const settingsTabs = [
    { key: 'account', label: 'Account' },
    { key: 'business', label: 'Business' },
    { key: 'notifications', label: 'Notifications' },
  ]

  return (
    <SidebarLayout
      title={activeTab}
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={() => setActiveTab('Settings')}
      activeNav={activeTab}
      navItems={[
        {
          label: 'Dashboard',
          icon: dashboardIcon,
          onClick: () => setActiveTab('Dashboard'),
        },
        {
          label: 'Settings',
          icon: settingsIcon,
          onClick: () => setActiveTab('Settings'),
        },
      ]}
    >
      <style>{`
        .owner-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .owner-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .owner-chart { width: 100%; }
        .owner-chart__bar { fill: var(--teal); opacity: 0.85; transition: opacity 0.2s; }
        .owner-chart__bar:hover { opacity: 1; }
        .owner-chart__line { fill: none; stroke: var(--gold); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
        .owner-chart__grid { stroke: var(--border, rgba(0,0,0,0.06)); stroke-width: 1; }
        .owner-chart__axis { font-size: 11px; fill: var(--text-light, #666666); }
        .owner-chart__value { font-size: 11px; font-weight: 700; fill: var(--teal, #0b3c3f); }
        .owner-chart__area { fill: var(--gold); fill-opacity: 0.08; stroke: none; }
        .owner-chart-legend { display: flex; align-items: center; gap: 1.25rem; }
        .owner-chart-legend__item { display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; color: var(--text-light, #666666); font-weight: 600; }
        .owner-chart-legend__swatch { width: 12px; height: 12px; border-radius: 3px; background: var(--teal, #0b3c3f); opacity: 0.85; flex-shrink: 0; }
        .owner-chart-legend__swatch--line { width: 14px; height: 3px; border-radius: 2px; background: var(--gold, #c9a96e); }
        .owner-monthly-table { margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border, rgba(0,0,0,0.06)); }
        .owner-chart-summary__value--up { color: #28a745; }
        .owner-chart-summary__value--down { color: #c62828; }
        .owner-breakdown { margin-top: 1.5rem; }
        .owner-breakdown-item { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
        .owner-breakdown-color { width: 16px; height: 16px; border-radius: 4px; }
        .owner-breakdown-label { flex: 1; font-size: 0.9rem; color: var(--text); }
        .owner-breakdown-value { font-weight: 700; color: var(--teal); }
        .owner-breakdown-chart { display: flex; justify-content: center; margin-bottom: 1.5rem; }
        .owner-period-select {
          padding: 0.35rem 2rem 0.35rem 0.75rem;
          border: 1px solid var(--border, rgba(0,0,0,0.08));
          border-radius: var(--radius-sm, 8px);
          background: var(--white, #ffffff);
          color: var(--text, #333333);
          font-size: 0.85rem;
          font-family: inherit;
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230b3c3f' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 0.5rem center;
          background-size: 12px;
          cursor: pointer;
          outline: none;
        }
        .owner-period-select:focus { border-color: var(--gold, #c9a96e); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .owner-pie { width: 160px; height: 160px; }
        .owner-pie__slice { transition: opacity 0.2s; }
        .owner-pie__slice:hover { opacity: 0.85; }

        .owner-settings { display: grid; grid-template-columns: 220px 1fr; gap: 1.5rem; align-items: start; }
        .owner-settings__sidebar { background: var(--white, #ffffff); border-radius: var(--radius-md, 16px); box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08)); border: 1px solid var(--border, rgba(0,0,0,0.06)); overflow: hidden; }
        .owner-settings__tab { width: 100%; text-align: left; padding: 0.85rem 1.25rem; border: none; background: transparent; color: var(--text, #333333); font-size: 0.9rem; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: inherit; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); border-left: 4px solid transparent; }
        .owner-settings__tab:last-child { border-bottom: none; }
        .owner-settings__tab:hover { background: rgba(11,60,63,0.03); color: var(--teal, #0b3c3f); }
        .owner-settings__tab--active { background: rgba(201,169,110,0.12); color: var(--teal, #0b3c3f); font-weight: 700; border-left-color: var(--gold, #c9a96e); }
        .owner-settings__main { background: var(--white, #ffffff); border-radius: var(--radius-md, 16px); box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08)); border: 1px solid var(--border, rgba(0,0,0,0.06)); padding: 2rem; min-height: 420px; }
        .owner-settings__title { font-size: 1.25rem; font-weight: 700; color: var(--teal, #0b3c3f); margin: 0 0 1.5rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); display: flex; align-items: center; gap: 0.5rem; }
        .owner-settings__title svg { color: var(--gold, #c9a96e); }
        .owner-settings__form { display: flex; flex-direction: column; gap: 1.25rem; max-width: 500px; }
        .owner-settings__field { display: flex; flex-direction: column; gap: 0.4rem; }
        .owner-settings__label { font-size: 0.85rem; font-weight: 600; color: var(--text-light, #666666); }
        .owner-settings__input { padding: 0.65rem 0.9rem; border: 1px solid #d0d0d0; border-radius: var(--radius-sm, 12px); font-size: 0.95rem; color: var(--text, #333333); font-family: inherit; width: 100%; outline: none; }
        .owner-settings__input:focus { border-color: var(--gold, #c9a96e); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .owner-settings__btn { background: var(--teal, #0b3c3f); color: var(--white, #ffffff); border: none; border-radius: var(--radius-sm, 12px); padding: 0.65rem 1.5rem; font-size: 0.9rem; font-weight: 700; cursor: pointer; transition: all 0.3s; font-family: inherit; width: fit-content; }
        .owner-settings__btn:hover { background: var(--teal-light, #164f52); }
        .owner-settings__toggle { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 0; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); }
        .owner-settings__toggle:last-child { border-bottom: none; }
        .owner-settings__toggle-label { font-weight: 600; color: var(--text, #333333); font-size: 0.95rem; }
        .owner-settings__toggle-desc { font-size: 0.85rem; color: var(--text-light, #666666); }
        .owner-settings__switch { width: 44px; height: 24px; background: #ddd; border-radius: 999px; position: relative; cursor: pointer; transition: background 0.3s; flex-shrink: 0; }
        .owner-settings__switch--on { background: var(--teal, #0b3c3f); }
        .owner-settings__switch-thumb { width: 20px; height: 20px; background: var(--white, #ffffff); border-radius: 50%; position: absolute; top: 2px; left: 2px; transition: transform 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .owner-settings__switch--on .owner-settings__switch-thumb { transform: translateX(20px); }
        .owner-settings__placeholder { color: var(--text-light, #666666); line-height: 1.6; }

        @media (max-width: 1024px) {
          .owner-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .owner-metrics { grid-template-columns: 1fr; }
          .owner-grid { grid-template-columns: 1fr; }
          .owner-chart { height: 160px; }
          .owner-settings { grid-template-columns: 1fr; }
          .owner-settings__sidebar { display: flex; overflow-x: auto; }
          .owner-settings__tab { border-bottom: none; border-right: 1px solid var(--border, rgba(0,0,0,0.06)); white-space: nowrap; }
          .owner-settings__main { padding: 1.25rem; }
        }
      `}</style>

      {activeTab === 'Dashboard' && (
        <>
          <div className="owner-metrics">
            <MetricCard
              label="Monthly Revenue"
              value={`₱${totalRevenue.toLocaleString()}`}
              iconColor="green"
              icon={
                <>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <circle cx="17" cy="17" r="4" fill="currentColor" fillOpacity="0.15" stroke="none" />
                  <text x="17" y="17" textAnchor="middle" dominantBaseline="central" fontSize="5" fontWeight="700" fill="currentColor" stroke="none">₱</text>
                </>
              }
            />
            <MetricCard
              label="Total Bookings"
              value={totalBookings}
              iconColor="blue"
              icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />}
            />
            <MetricCard
              label="New Customers"
              value={newCustomers}
              iconColor="purple"
              icon={
                <>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8" />
                  <circle cx="18" cy="18" r="4" fill="currentColor" fillOpacity="0.15" stroke="none" />
                  <line x1="18" y1="16" x2="18" y2="20" strokeWidth="1.5" />
                  <line x1="16" y1="18" x2="20" y2="18" strokeWidth="1.5" />
                </>
              }
            />
            <MetricCard
              label="Avg. Order Value"
              value={`₱${avgOrder.toLocaleString()}`}
              iconColor="gold"
              icon={
                <>
                  <rect x="4" y="15" width="4" height="7" rx="1" />
                  <rect x="10" y="11" width="4" height="11" rx="1" />
                  <rect x="16" y="7" width="4" height="15" rx="1" />
                  <path d="M18 2.5c-1.66 0-3 1.34-3 3 0 2.25 3 5.5 3 5.5s3-3.25 3-5.5c0-1.66-1.34-3-3-3z" fill="currentColor" fillOpacity="0.9" stroke="none" />
                  <circle cx="18" cy="5.5" r="1" fill="var(--white, #fff)" stroke="none" />
                </>
              }
            />
          </div>

          <div className="owner-grid">
            <DashboardCard
              title="Revenue Trend"
              headerRight={
                <div className="owner-chart-legend">
                  <span className="owner-chart-legend__item">
                    <span className="owner-chart-legend__swatch" />
                    Monthly Revenue
                  </span>
                  <span className="owner-chart-legend__item">
                    <span className="owner-chart-legend__swatch owner-chart-legend__swatch--line" />
                    Trend
                  </span>
                </div>
              }
            >
              {(() => {
                const chartConfig = { width: 760, height: 340, padding: { top: 40, right: 24, bottom: 40, left: 76 } }
                const innerWidth = chartConfig.width - chartConfig.padding.left - chartConfig.padding.right
                const innerHeight = chartConfig.height - chartConfig.padding.top - chartConfig.padding.bottom
                const maxY = 200000
                const yTicks = 5
                const barWidth = 64
                const barGap = (innerWidth - barWidth * monthlyRevenue.length) / (monthlyRevenue.length + 1)

                const barX = (idx) => chartConfig.padding.left + barGap + idx * (barWidth + barGap)
                const pointX = (idx) => barX(idx) + barWidth / 2
                const pointY = (amount) => chartConfig.padding.top + innerHeight - (amount / maxY) * innerHeight

                const areaPoints = [
                  `${chartConfig.padding.left},${chartConfig.padding.top + innerHeight}`,
                  ...monthlyRevenue.map((m, idx) => `${pointX(idx)},${pointY(m.amount)}`),
                  `${chartConfig.padding.left + innerWidth},${chartConfig.padding.top + innerHeight}`,
                ].join(' ')

                return (
                  <svg viewBox={`0 0 ${chartConfig.width} ${chartConfig.height}`} className="owner-chart">
                    {Array.from({ length: yTicks }).map((_, i) => {
                      const value = (maxY / (yTicks - 1)) * i
                      const y = chartConfig.padding.top + innerHeight - (value / maxY) * innerHeight
                      return (
                        <g key={i}>
                          <line className="owner-chart__grid" x1={chartConfig.padding.left} y1={y} x2={chartConfig.width - chartConfig.padding.right} y2={y} />
                          <text className="owner-chart__axis" x={chartConfig.padding.left - 10} y={y + 4} textAnchor="end">
                            ₱{(value / 1000).toFixed(0)}k
                          </text>
                        </g>
                      )
                    })}

                    <polygon className="owner-chart__area" points={areaPoints} />

                    {monthlyRevenue.map((m, idx) => {
                      const x = barX(idx)
                      const y = pointY(m.amount)
                      const barHeight = chartConfig.padding.top + innerHeight - y
                      return (
                        <g key={m.month}>
                          <rect className="owner-chart__bar" x={x} y={y} width={barWidth} height={barHeight} rx={6} />
                          <text className="owner-chart__value" x={x + barWidth / 2} y={y - 8} textAnchor="middle">
                            ₱{(m.amount / 1000).toFixed(0)}k
                          </text>
                          <text className="owner-chart__axis" x={x + barWidth / 2} y={chartConfig.padding.top + innerHeight + 20} textAnchor="middle">
                            {m.month}
                          </text>
                        </g>
                      )
                    })}

                    <polyline
                      className="owner-chart__line"
                      points={monthlyRevenue.map((m, idx) => `${pointX(idx)},${pointY(m.amount)}`).join(' ')}
                    />
                  </svg>
                )
              })()}

              <div className="owner-monthly-table">
                <DashboardTable
                  centered
                  columns={['Month', 'Revenue', 'vs. Prev. Month']}
                  data={monthlyRevenue}
                  renderRow={(m, idx) => {
                    const prev = monthlyRevenue[idx - 1]
                    const change = prev ? Math.round(((m.amount - prev.amount) / prev.amount) * 100) : null
                    return (
                      <>
                        <td>{m.month}</td>
                        <td>₱{m.amount.toLocaleString()}</td>
                        <td>
                          {change === null ? (
                            '—'
                          ) : (
                            <span className={change >= 0 ? 'owner-chart-summary__value--up' : 'owner-chart-summary__value--down'}>
                              {change >= 0 ? '+' : ''}{change}%
                            </span>
                          )}
                        </td>
                      </>
                    )
                  }}
                />
              </div>
            </DashboardCard>

            <div>
              <DashboardCard title="Revenue Breakdown">
                <div className="owner-breakdown-chart">
                  <svg viewBox="0 0 200 200" className="owner-pie">
                    {revenueBreakdown.reduce((slices, item, index) => {
                      const previousValue = revenueBreakdown.slice(0, index).reduce((sum, i) => sum + i.value, 0)
                      const startAngle = (previousValue / 100) * 360
                      const endAngle = startAngle + (item.value / 100) * 360
                      const start = polarToCartesian(100, 100, 80, endAngle)
                      const end = polarToCartesian(100, 100, 80, startAngle)
                      const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1
                      const pathData = `M 100 100 L ${start.x} ${start.y} A 80 80 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`
                      slices.push(
                        <path
                          key={item.category}
                          d={pathData}
                          fill={item.color}
                          stroke="var(--white)"
                          strokeWidth="2"
                          className="owner-pie__slice"
                        />
                      )
                      return slices
                    }, [])}
                  </svg>
                </div>
                {revenueBreakdown.map((item) => (
                  <div key={item.category} className="owner-breakdown-item">
                    <div className="owner-breakdown-color" style={{ background: item.color }} />
                    <span className="owner-breakdown-label">{item.category}</span>
                    <span className="owner-breakdown-value">{item.value}%</span>
                  </div>
                ))}
              </DashboardCard>

              <div className="owner-breakdown">
                <DashboardCard
                  title="Top Products"
                  headerRight={
                    <select
                      className="owner-period-select"
                      value={topProductsPeriod}
                      onChange={(e) => setTopProductsPeriod(e.target.value)}
                    >
                      <option value="thisWeek">This Week</option>
                      <option value="thisMonth">This Month</option>
                    </select>
                  }
                >
                  <DashboardTable
                    centered
                    columns={['Rank', 'Product', 'Sold', 'Revenue']}
                    data={topProducts}
                    renderRow={(item, idx) => (
                      <>
                        <td>#{idx + 1}</td>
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
        </>
      )}

      {activeTab === 'Settings' && (
        <div className="owner-settings">
          <aside className="owner-settings__sidebar">
            {settingsTabs.map((tab) => (
              <button
                key={tab.key}
                className={`owner-settings__tab ${settingsTab === tab.key ? 'owner-settings__tab--active' : ''}`}
                onClick={() => setSettingsTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </aside>

          <main className="owner-settings__main">
            {settingsTab === 'account' && (
              <>
                <h2 className="owner-settings__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Change Password
                </h2>
                <form className="owner-settings__form" onSubmit={handleSavePassword}>
                  <div className="owner-settings__field">
                    <label className="owner-settings__label">Current password</label>
                    <input
                      className="owner-settings__input"
                      type="password"
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="owner-settings__field">
                    <label className="owner-settings__label">New password</label>
                    <input
                      className="owner-settings__input"
                      type="password"
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="owner-settings__field">
                    <label className="owner-settings__label">Confirm new password</label>
                    <input
                      className="owner-settings__input"
                      type="password"
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Re-enter new password"
                    />
                  </div>
                  <button type="submit" className="owner-settings__btn">Update password</button>
                </form>
              </>
            )}

            {settingsTab === 'business' && (
              <>
                <h2 className="owner-settings__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                  Business
                </h2>
                <p className="owner-settings__placeholder">
                  Business-specific settings such as branch details, operating hours, and tax information can be configured here.
                </p>
              </>
            )}

            {settingsTab === 'notifications' && (
              <>
                <h2 className="owner-settings__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  Notifications
                </h2>
                {Object.entries({
                  bookingReminders: { label: 'Booking reminders', desc: 'Get notified before appointments.' },
                  promotions: { label: 'Promotions & offers', desc: 'Receive deals and pawrent perks.' },
                  smsUpdates: { label: 'SMS updates', desc: 'Get text updates when your pet is ready.' },
                }).map(([key, { label, desc }]) => (
                  <div key={key} className="owner-settings__toggle">
                    <div>
                      <div className="owner-settings__toggle-label">{label}</div>
                      <div className="owner-settings__toggle-desc">{desc}</div>
                    </div>
                    <div
                      className={`owner-settings__switch ${notifications[key] ? 'owner-settings__switch--on' : ''}`}
                      onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key] }))}
                      role="switch"
                      aria-checked={!!notifications[key]}
                    >
                      <div className="owner-settings__switch-thumb" />
                    </div>
                  </div>
                ))}
              </>
            )}
          </main>
        </div>
      )}
    </SidebarLayout>
  )
}

export default BussOwnerView
