import { useState, useEffect, useRef } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import ManagerInventoryPage from '../manager_view/ManagerInventoryPage.jsx'
import { getExecutiveStats } from '../services/dashboardService.js'
import { getCatalog } from '../services/inventoryService.js'
import { monthlyRevenue, revenueBreakdown, topProducts, bookings } from '../data/dashboardData.js'

const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
  const angleInRadians = (angleInDegrees - 90) * (Math.PI / 180)
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  }
}

const BussOwnerView = ({ token, userName, userEmail, userPhone, userCountry, role, onLogout, onUpdateProfile, inventory, onAddInventoryItem, onAdjustInventoryStock, onDeleteInventoryItem }) => {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [apiInventory, setApiInventory] = useState(null)
  const refreshInventory = () => {
    if (!token) return
    getCatalog({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setApiInventory(res.data.map((item) => ({
            id: item.item_id,
            name: item.name,
            category: item.type,
            stock: item.stock_quantity,
            unit: 'pcs',
            lowStockThreshold: item.low_stock_threshold,
            barcode: item.barcode_id,
            price: item.price,
            is_active: item.is_active,
          })))
        }
      })
      .catch(() => {})
  }
  useEffect(() => {
    refreshInventory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])
  const [topProductsPeriod, setTopProductsPeriod] = useState('thisMonth')
  const [periodOpen, setPeriodOpen] = useState(false)
  const periodRef = useRef(null)
  const [execStats, setExecStats] = useState(null)
  const [revenueTrendReal, setRevenueTrendReal] = useState(null)
  const [revenueBreakdownReal, setRevenueBreakdownReal] = useState(null)
  const [topProductsReal, setTopProductsReal] = useState(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (periodRef.current && !periodRef.current.contains(event.target)) setPeriodOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (!token) return
    const now = new Date()
    const month = String(now.getMonth() + 1).padStart(2, '0')
    const year = String(now.getFullYear())
    getExecutiveStats({ token, month, year })
      .then((res) => {
        if (res?.success) {
          setExecStats(res.overview)
          setRevenueTrendReal(res.monthly_revenue_trend)
          setRevenueBreakdownReal(res.revenue_breakdown)
          setTopProductsReal(res.top_products)
        }
      })
      .catch(() => {
        // Keep local demo values as fallback
      })
  }, [token])

  const totalRevenue = execStats?.total_revenue ?? monthlyRevenue.reduce((sum, m) => sum + m.amount, 0)
  const totalBookings = execStats?.total_bookings ?? (bookings.length + 124)
  const newCustomers = execStats?.new_clients_this_month ?? 18
  const avgOrder = execStats?.average_order_value ?? Math.round(totalRevenue / (totalBookings || 1))

  const breakdownPalette = ['#0b3c3f', '#164f52', '#c9a96e', '#d4b87e', '#2a6b6e', '#b08d55', '#6e9a9c']
  const formatCategoryLabel = (category) =>
    category.split('_').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')

  const chartRevenue = revenueTrendReal ?? monthlyRevenue
  const chartBreakdown = revenueBreakdownReal
    ? revenueBreakdownReal.map((item, idx) => ({
        category: formatCategoryLabel(item.category),
        value: item.percentage,
        color: breakdownPalette[idx % breakdownPalette.length],
      }))
    : revenueBreakdown
  const chartTopProducts = topProductsReal
    ? topProductsReal.map((item) => ({ id: item.item_id, name: item.name, sold: item.quantity_sold, revenue: item.revenue }))
    : topProducts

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
          label: 'Inventory',
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="M3.27 6.96 12 12.01l8.73-5.05" />
              <path d="M12 22.08V12" />
            </svg>
          ),
          onClick: () => setActiveTab('Inventory'),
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
        .owner-period-dropdown { position: relative; display: inline-block; }
        .owner-period-trigger {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.35rem 0.75rem;
          border: 1px solid var(--border, rgba(0,0,0,0.08));
          border-radius: var(--radius-md, 16px);
          background: var(--white, #ffffff);
          color: var(--text, #333333);
          font-size: 0.85rem;
          font-family: inherit;
          cursor: pointer;
          outline: none;
          transition: border-color 0.15s, box-shadow 0.15s;
        }
        .owner-period-trigger svg { flex-shrink: 0; color: var(--teal); transition: transform 0.2s ease; }
        .owner-period-dropdown.open .owner-period-trigger svg { transform: rotate(180deg); }
        .owner-period-trigger:hover { border-color: var(--teal); }
        .owner-period-dropdown.open .owner-period-trigger { border-color: var(--gold, #c9a96e); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .owner-period-menu {
          position: absolute;
          right: 0;
          top: calc(100% + 0.5rem);
          min-width: 140px;
          margin: 0;
          padding: 0.4rem;
          list-style: none;
          background: var(--white, #ffffff);
          border: 1px solid var(--border, rgba(0,0,0,0.08));
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-md);
          z-index: 100;
          animation: ownerFade 0.15s ease-out;
        }
        @keyframes ownerFade { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        .owner-period-option {
          display: block;
          width: 100%;
          text-align: left;
          padding: 0.5rem 0.7rem;
          border: none;
          border-radius: var(--radius-sm, 12px);
          background: transparent;
          color: var(--text, #333333);
          font-size: 0.85rem;
          font-family: inherit;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .owner-period-option:hover { background: rgba(11,60,63,0.06); font-weight: 700; }
        .owner-period-option.selected { background: var(--teal); color: var(--white); font-weight: 700; }
        .owner-pie { width: 160px; height: 160px; }
        .owner-pie__slice { transition: opacity 0.2s; }
        .owner-pie__slice:hover { opacity: 0.85; }


        @media (max-width: 1024px) {
          .owner-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .owner-metrics { grid-template-columns: 1fr; }
          .owner-grid { grid-template-columns: 1fr; }
          .owner-chart { height: 160px; }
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
                const maxRawY = Math.max(...chartRevenue.map((m) => m.amount), 1)
                const maxY = Math.max(Math.ceil((maxRawY * 1.25) / 1000) * 1000, 1000)
                const yTicks = 5
                const barWidth = 64
                const barGap = (innerWidth - barWidth * chartRevenue.length) / (chartRevenue.length + 1)

                const barX = (idx) => chartConfig.padding.left + barGap + idx * (barWidth + barGap)
                const pointX = (idx) => barX(idx) + barWidth / 2
                const pointY = (amount) => chartConfig.padding.top + innerHeight - (amount / maxY) * innerHeight

                const areaPoints = [
                  `${chartConfig.padding.left},${chartConfig.padding.top + innerHeight}`,
                  ...chartRevenue.map((m, idx) => `${pointX(idx)},${pointY(m.amount)}`),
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

                    {chartRevenue.map((m, idx) => {
                      const x = barX(idx)
                      const y = pointY(m.amount)
                      const barHeight = chartConfig.padding.top + innerHeight - y
                      return (
                        <g key={`${m.month}-${m.year ?? idx}`}>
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
                      points={chartRevenue.map((m, idx) => `${pointX(idx)},${pointY(m.amount)}`).join(' ')}
                    />
                  </svg>
                )
              })()}

              <div className="owner-monthly-table">
                <DashboardTable
                  centered
                  columns={['Month', 'Revenue', 'vs. Prev. Month']}
                  data={chartRevenue}
                  renderRow={(m, idx) => {
                    const prev = chartRevenue[idx - 1]
                    // prev.amount === 0 makes the percentage math produce
                    // Infinity (0 → something) or NaN (0 → 0) — neither is a
                    // meaningful "% change", so treat a zero-revenue prior
                    // month the same as having no prior month at all.
                    const change = prev && prev.amount > 0 ? Math.round(((m.amount - prev.amount) / prev.amount) * 100) : null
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
                    {chartBreakdown.reduce((slices, item, index) => {
                      const previousValue = chartBreakdown.slice(0, index).reduce((sum, i) => sum + i.value, 0)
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
                {chartBreakdown.map((item) => (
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
                    <div className={`owner-period-dropdown ${periodOpen ? 'open' : ''}`} ref={periodRef}>
                      <button type="button" className="owner-period-trigger" onClick={() => setPeriodOpen(o => !o)}>
                        {topProductsPeriod === 'thisWeek' ? 'This Week' : 'This Month'}
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                      </button>
                      {periodOpen && (
                        <ul className="owner-period-menu">
                          {[{ key: 'thisWeek', label: 'This Week' }, { key: 'thisMonth', label: 'This Month' }].map(({ key, label }) => (
                            <li key={key}>
                              <button
                                type="button"
                                className={`owner-period-option ${topProductsPeriod === key ? 'selected' : ''}`}
                                onClick={() => { setTopProductsPeriod(key); setPeriodOpen(false) }}
                              >
                                {label}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  }
                >
                  <DashboardTable
                    centered
                    columns={['Rank', 'Product', 'Sold', 'Revenue']}
                    data={chartTopProducts}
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

      {activeTab === 'Inventory' && (
        <ManagerInventoryPage
          token={token}
          userEmail={userEmail}
          inventory={apiInventory || inventory}
          onAddItem={onAddInventoryItem}
          onAdjustStock={onAdjustInventoryStock}
          onDeleteItem={onDeleteInventoryItem}
          onRefresh={refreshInventory}
        />
      )}

      {activeTab === 'Settings' && (
        <InlineSettings token={token} userName={userName} userEmail={userEmail} userPhone={userPhone} userCountry={userCountry} role={role} onUpdateProfile={onUpdateProfile} showBusinessTab />
      )}
    </SidebarLayout>
  )
}

export default BussOwnerView
