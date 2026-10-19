import { useState, useEffect, useRef } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import ManagerInventoryPage from '../manager_view/ManagerInventoryPage.jsx'
import ManagerPaymentsPage from '../manager_view/ManagerPaymentsPage.jsx'
import { getExecutiveStats } from '../services/dashboardService.js'
import { getCatalog } from '../services/inventoryService.js'
import { monthlyRevenue, revenueBreakdown, topProductsByPeriod, bookings } from '../data/dashboardData.js'
import { products as shopProducts } from '../data/shopData.js'
import { getServiceInfo } from '../utils/serviceTypes.js'

// Small rounded dropdown shared by the Revenue Trend and Top Products headers
const PeriodDropdown = ({ value, options, onChange }) => {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const current = options.find((o) => o.key === value)
  return (
    <div className={`owner-period-dropdown ${open ? 'open' : ''}`} ref={ref}>
      <button type="button" className="owner-period-trigger" onClick={() => setOpen((o) => !o)}>
        {current?.label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>
      {open && (
        <ul className="owner-period-menu">
          {options.map(({ key, label }) => (
            <li key={key}>
              <button
                type="button"
                className={`owner-period-option ${value === key ? 'selected' : ''}`}
                onClick={() => { onChange(key); setOpen(false) }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const BussOwnerView = ({ token, userName, userEmail, userPhone, userCountry, role, onLogout, onUpdateProfile, inventory, onAddInventoryItem, onAdjustInventoryStock, onUpdateInventoryItem }) => {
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
  const [revenueRange, setRevenueRange] = useState('last6')
  const [execStats, setExecStats] = useState(null)
  const [revenueTrendReal, setRevenueTrendReal] = useState(null)
  const [revenueBreakdownReal, setRevenueBreakdownReal] = useState(null)
  const [topProductsReal, setTopProductsReal] = useState(null)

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

  const allRevenue = revenueTrendReal ?? monthlyRevenue
  // "Monthly Revenue" is this month's figure, not the sum of every month on the chart.
  // GAP FIX: this used to fall back to the local demo chart's last entry
  // whenever execStats hadn't loaded (still fetching, or a real failure --
  // e.g. an expired token, confirmed live) -- showing a stale, unrelated
  // demo figure as if it were real. Manager's own equivalent metric falls
  // back to a DIFFERENT unrelated demo formula, so the two dashboards could
  // show two different "revenue" numbers for the same month, neither real.
  // null here (rendered as "—" below) is honest about not having loaded yet
  // instead of answering with a number that was never real.
  const totalRevenue = execStats?.total_revenue ?? null
  const totalBookings = execStats?.total_bookings ?? (bookings.length + 124)
  const newCustomers = execStats?.new_clients_this_month ?? 18
  const avgOrder = execStats?.average_order_value ?? (totalRevenue == null ? null : Math.round(totalRevenue / (totalBookings || 1)))

  // Backend categories -> official service types (names/colors in serviceTypes.js)
  const CATEGORY_TO_SERVICE = {
    grooming: 'grooming', pawlor: 'grooming',
    hotel: 'hotel', boarding: 'hotel', pawtel: 'hotel',
    daycare: 'daycare',
    training: 'training', pawcademy: 'training',
    vet: 'vet', veterinary: 'vet', vet_consultation: 'vet', pawtect: 'vet',
    essentials: 'essentials', shop: 'essentials', retail: 'essentials', products: 'essentials', pet_essentials: 'essentials',
  }
  const formatCategoryLabel = (category) =>
    category.split('_').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ')

  const revenueRangeMonths = revenueRange === 'last12' ? 12 : 6
  const chartRevenue = allRevenue.slice(-revenueRangeMonths)
  const chartBreakdown = (revenueBreakdownReal
    ? revenueBreakdownReal.map((item) => {
        const type = CATEGORY_TO_SERVICE[String(item.category).toLowerCase()]
        return { ...getServiceInfo(type, formatCategoryLabel(String(item.category))), value: item.percentage }
      })
    : revenueBreakdown.map((item) => ({ ...getServiceInfo(item.type), value: item.value }))
  ).filter((item) => item.value > 0)

  // Top Products only ever lists items the shop actually sells
  const shopByName = new Map(shopProducts.map((p) => [p.name.toLowerCase(), p]))
  const realTopProducts = (topProductsReal || [])
    .filter((item) => shopByName.has(String(item.name).toLowerCase()))
    .map((item) => ({ id: item.item_id, name: item.name, sold: item.quantity_sold, revenue: item.revenue }))
  const chartTopProducts = realTopProducts.length > 0
    ? realTopProducts
    : (topProductsByPeriod[topProductsPeriod] || []).map(({ productId, sold }) => {
        const product = shopProducts.find((p) => p.id === productId)
        return { id: productId, name: product.name, sold, revenue: sold * product.price }
      })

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
          label: 'Payments',
          icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="2" />
              <line x1="2" y1="10" x2="22" y2="10" />
              <circle cx="12" cy="15" r="2" />
            </svg>
          ),
          onClick: () => setActiveTab('Payments'),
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
        .owner-chart__axis--year { font-size: 10px; fill: var(--text-muted, #999999); }
        .owner-chart__axis-title { font-size: 12px; font-weight: 700; fill: var(--teal, #0b3c3f); letter-spacing: 0.3px; }
        .owner-chart-header { display: flex; align-items: center; gap: 1.25rem; flex-wrap: wrap; justify-content: flex-end; }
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
          border-radius: 12px;
          background: var(--white, #ffffff);
          color: var(--text, #333333);
          font-size: 0.85rem;
          font-family: inherit;
          cursor: pointer;
          outline: none;
          white-space: nowrap;
          transition: border-color 0.15s;
        }
        .owner-period-trigger svg { flex-shrink: 0; color: var(--teal); transition: transform 0.2s ease; }
        .owner-period-dropdown.open .owner-period-trigger svg { transform: rotate(180deg); }
        .owner-period-trigger:hover,
        .owner-period-trigger:focus-visible,
        .owner-period-dropdown.open .owner-period-trigger { border-color: var(--teal); box-shadow: none; }
        .owner-period-menu {
          position: absolute;
          right: 0;
          top: calc(100% + 0.4rem);
          min-width: 100%;
          margin: 0;
          padding: 0.35rem;
          list-style: none;
          background: var(--white, #ffffff);
          border: 1px solid var(--border, rgba(0,0,0,0.08));
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(11, 60, 63, 0.12);
          overflow: hidden;
          z-index: 100;
          animation: ownerFade 0.15s ease-out;
        }
        @keyframes ownerFade { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: translateY(0); } }
        .owner-period-option {
          display: block;
          width: 100%;
          text-align: left;
          white-space: nowrap;
          padding: 0.5rem 0.7rem;
          border: none;
          outline: none;
          border-radius: 8px;
          background: transparent;
          color: var(--text, #333333);
          font-size: 0.85rem;
          font-family: inherit;
          cursor: pointer;
          transition: background 0.15s ease;
        }
        .owner-period-option:hover { background: rgba(11,60,63,0.06); font-weight: 700; }
        .owner-period-option.selected { background: var(--teal); color: var(--white); font-weight: 700; }
        .owner-donut { width: 180px; height: 180px; }
        .owner-donut__slice { transition: opacity 0.2s; cursor: default; }
        .owner-donut__slice:hover { opacity: 0.8; }
        .owner-donut__total { font-size: 22px; font-weight: 800; fill: var(--teal, #0b3c3f); }
        .owner-donut__caption { font-size: 11px; font-weight: 600; fill: var(--text-light, #666666); }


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
              label="This Month's Revenue"
              value={totalRevenue == null ? '—' : <><span className="metric-card__currency">₱</span>{totalRevenue.toLocaleString()}</>}
              iconColor="green"
              icon={
                <>
                  <rect x="2" y="4" width="16" height="15" rx="2" ry="2" />
                  <line x1="14" y1="2" x2="14" y2="6" />
                  <line x1="6" y1="2" x2="6" y2="6" />
                  <line x1="2" y1="9" x2="18" y2="9" />
                  {/* Solid badge breaking out of the lower-right corner */}
                  <circle cx="19.5" cy="19.5" r="7" fill="currentColor" stroke="var(--white, #fff)" strokeWidth="1.5" />
                  <text x="19.5" y="20" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fontFamily="Poppins, sans-serif" fill="var(--white, #fff)" stroke="none">₱</text>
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
                  <circle cx="10" cy="7" r="4" />
                  <path d="M2 20c0-4.418 3.582-8 8-8 1.6 0 3.1.47 4.35 1.28" />
                  {/* Solid badge breaking out of the lower-right corner */}
                  <circle cx="19.5" cy="19.5" r="7" fill="currentColor" stroke="var(--white, #fff)" strokeWidth="1.5" />
                  <line x1="19.5" y1="16" x2="19.5" y2="23" stroke="var(--white, #fff)" strokeWidth="2.2" />
                  <line x1="16" y1="19.5" x2="23" y2="19.5" stroke="var(--white, #fff)" strokeWidth="2.2" />
                </>
              }
            />
            <MetricCard
              label="Avg. Order Value"
              value={avgOrder == null ? '—' : <><span className="metric-card__currency">₱</span>{avgOrder.toLocaleString()}</>}
              iconColor="gold"
              icon={
                <>
                  {/* Receipt: one order, with its line items */}
                  <path d="M4 2h12v19l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L4 21Z" />
                  <line x1="7" y1="7" x2="13" y2="7" />
                  <line x1="7" y1="11" x2="13" y2="11" />
                  <line x1="7" y1="15" x2="10" y2="15" />
                  <circle cx="19.5" cy="19.5" r="7" fill="currentColor" stroke="var(--white, #fff)" strokeWidth="1.5" />
                  <text x="19.5" y="20" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="700" fontFamily="Poppins, sans-serif" fill="var(--white, #fff)" stroke="none">₱</text>
                </>
              }
            />
          </div>

          <div className="owner-grid">
            <DashboardCard
              title="Revenue Trend"
              headerRight={
                <div className="owner-chart-header">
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
                  <PeriodDropdown
                    value={revenueRange}
                    options={[{ key: 'last6', label: 'Last 6 Months' }, { key: 'last12', label: 'Last 12 Months' }]}
                    onChange={setRevenueRange}
                  />
                </div>
              }
            >
              {(() => {
                const chartConfig = { width: 760, height: 340, padding: { top: 24, right: 24, bottom: 56, left: 96 } }
                const innerWidth = chartConfig.width - chartConfig.padding.left - chartConfig.padding.right
                const innerHeight = chartConfig.height - chartConfig.padding.top - chartConfig.padding.bottom
                const maxRawY = Math.max(...chartRevenue.map((m) => m.amount), 1)
                const yTicks = 5
                // Round the step to a clean ₱10k/₱25k/₱50k... so ticks read nicely
                const rawStep = (maxRawY * 1.1) / (yTicks - 1)
                const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep || 1)))
                const step = [1, 2, 2.5, 5, 10].map((n) => n * magnitude).find((s) => s >= rawStep) || rawStep
                const maxY = Math.max(step * (yTicks - 1), 1000)
                const slot = innerWidth / chartRevenue.length
                const barWidth = Math.min(64, slot * 0.6)
                // Show the year under a month when it starts a new year (or is the first bar)
                const showYear = (m, idx) => m.year && (idx === 0 || chartRevenue[idx - 1].year !== m.year)

                const barX = (idx) => chartConfig.padding.left + slot * idx + (slot - barWidth) / 2
                const pointX = (idx) => barX(idx) + barWidth / 2
                const pointY = (amount) => chartConfig.padding.top + innerHeight - (amount / maxY) * innerHeight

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

                    {chartRevenue.map((m, idx) => {
                      const x = barX(idx)
                      const y = pointY(m.amount)
                      const barHeight = chartConfig.padding.top + innerHeight - y
                      return (
                        <g key={`${m.month}-${m.year ?? idx}`}>
                          <rect className="owner-chart__bar" x={x} y={y} width={barWidth} height={barHeight} rx={6}>
                            <title>{`${m.month}${m.year ? ` ${m.year}` : ''}: ₱${m.amount.toLocaleString()}`}</title>
                          </rect>
                          <text className="owner-chart__axis" x={x + barWidth / 2} y={chartConfig.padding.top + innerHeight + 18} textAnchor="middle">
                            {m.month}
                          </text>
                          {showYear(m, idx) && (
                            <text className="owner-chart__axis owner-chart__axis--year" x={x + barWidth / 2} y={chartConfig.padding.top + innerHeight + 31} textAnchor="middle">
                              {m.year}
                            </text>
                          )}
                        </g>
                      )
                    })}

                    {/* Axis titles */}
                    <text className="owner-chart__axis-title" x={chartConfig.padding.left + innerWidth / 2} y={chartConfig.height - 6} textAnchor="middle">
                      Month
                    </text>
                    <text
                      className="owner-chart__axis-title"
                      x={0}
                      y={0}
                      textAnchor="middle"
                      transform={`translate(18 ${chartConfig.padding.top + innerHeight / 2}) rotate(-90)`}
                    >
                      Revenue (₱)
                    </text>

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
                    // Compare against the real previous month, even for the first row shown
                    const prev = allRevenue[allRevenue.length - chartRevenue.length + idx - 1]
                    // prev.amount === 0 makes the percentage math produce
                    // Infinity (0 → something) or NaN (0 → 0) — neither is a
                    // meaningful "% change", so treat a zero-revenue prior
                    // month the same as having no prior month at all.
                    const change = prev && prev.amount > 0 ? Math.round(((m.amount - prev.amount) / prev.amount) * 100) : null
                    return (
                      <>
                        <td>{m.month}{m.year ? ` ${m.year}` : ''}</td>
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
                  {(() => {
                    const radius = 70
                    const circumference = 2 * Math.PI * radius
                    const total = chartBreakdown.reduce((sum, i) => sum + i.value, 0) || 1
                    const gap = chartBreakdown.length > 1 ? 2 : 0
                    let offset = 0
                    return (
                      <svg viewBox="0 0 200 200" className="owner-donut">
                        <circle cx="100" cy="100" r={radius} fill="none" stroke="rgba(0,0,0,0.04)" strokeWidth="28" />
                        {chartBreakdown.map((item) => {
                          const length = (item.value / total) * circumference
                          const segment = (
                            <circle
                              key={item.label}
                              className="owner-donut__slice"
                              cx="100"
                              cy="100"
                              r={radius}
                              fill="none"
                              stroke={item.color}
                              strokeWidth="28"
                              strokeDasharray={`${Math.max(length - gap, 0)} ${circumference}`}
                              strokeDashoffset={-offset}
                              transform="rotate(-90 100 100)"
                            >
                              <title>{`${item.label}: ${item.value}%`}</title>
                            </circle>
                          )
                          offset += length
                          return segment
                        })}
                        <text x="100" y="94" textAnchor="middle" className="owner-donut__total">
                          ₱{totalRevenue >= 1000 ? `${Math.round(totalRevenue / 1000)}k` : totalRevenue}
                        </text>
                        <text x="100" y="114" textAnchor="middle" className="owner-donut__caption">This month</text>
                      </svg>
                    )
                  })()}
                </div>
                {chartBreakdown.map((item) => (
                  <div key={item.label} className="owner-breakdown-item">
                    <div className="owner-breakdown-color" style={{ background: item.color }} />
                    <span className="owner-breakdown-label">{item.label}</span>
                    <span className="owner-breakdown-value">{item.value}%</span>
                  </div>
                ))}
              </DashboardCard>

              <div className="owner-breakdown">
                <DashboardCard
                  title="Top Products"
                  headerRight={
                    <PeriodDropdown
                      value={topProductsPeriod}
                      options={[{ key: 'thisWeek', label: 'This Week' }, { key: 'thisMonth', label: 'This Month' }]}
                      onChange={setTopProductsPeriod}
                    />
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
                        <td>₱{Number(item.revenue).toLocaleString()}</td>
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
          onUpdateItem={onUpdateInventoryItem}
          onRefresh={refreshInventory}
        />
      )}

      {activeTab === 'Payments' && <ManagerPaymentsPage token={token} />}

      {activeTab === 'Settings' && (
        <InlineSettings token={token} userName={userName} userEmail={userEmail} userPhone={userPhone} userCountry={userCountry} role={role} onUpdateProfile={onUpdateProfile} showBusinessTab />
      )}
    </SidebarLayout>
  )
}

export default BussOwnerView
