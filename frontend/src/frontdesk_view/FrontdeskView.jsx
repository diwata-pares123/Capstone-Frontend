import { useState, useEffect } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import AuditTrailPage from '../dashboard/AuditTrailPage.jsx'
import { bookings } from '../data/dashboardData.js'
import { getLowStockItems, getOutOfStockItems, getInStockItems } from '../data/inventoryData.js'
import { listBookings, confirmBooking } from '../services/bookingService.js'
import { logAuditEvent } from '../utils/auditLog.js'

const TAB_ICONS = {
  Dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  ),
  'Audit Trail': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6M9 17h6M9 9h1" />
    </svg>
  ),
}

// Service type display config
const SERVICE_COLORS = {
  grooming: { color: '#0b3c3f', bg: 'rgba(11,60,63,0.1)', label: 'Grooming' },
  daycare:  { color: '#1565c0', bg: 'rgba(21,101,192,0.1)', label: 'Daycare' },
  vet:      { color: '#6a1b9a', bg: 'rgba(106,27,154,0.1)', label: 'Vet' },
  boarding: { color: '#e6a817', bg: 'rgba(230,168,23,0.1)', label: 'Boarding' },
}

const FrontdeskView = ({ token, userName, role, onLogout, inventory }) => {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [search, setSearch] = useState('')
  const [appointmentPage, setAppointmentPage] = useState(1)
  const [confirmingId, setConfirmingId] = useState(null)
  const [schedule, setSchedule] = useState(() =>
    bookings.map((booking) => (
      booking.status === 'Checked In' ? { ...booking, status: 'In Progress' } : booking
    ))
  )

  useEffect(() => {
    if (!token) return
    let cancelled = false
    listBookings({ token })
      .then((res) => {
        if (cancelled) return
        if (res?.success && Array.isArray(res.data)) {
          const mapped = res.data.map((b) => ({
            id: b.booking_id || b.id,
            service: b.service_type,
            pet: b.pet_name || b.pet_id,
            customer: b.owner_name || b.customer || 'Customer',
            date: b.booking_date,
            time: b.time_slot,
            status: b.status || 'Upcoming',
            staff: b.staff_name || 'TBD',
            type: b.service_type,
          }))
          setSchedule(mapped)
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [token])

  const checkIns  = schedule.filter((b) => b.status === 'In Progress').length
  const checkOuts = schedule.filter((b) => b.status === 'Checked Out').length
  const upcoming  = schedule.filter((b) => b.status === 'Upcoming').length
  const total     = schedule.length

  // Mini stats derived data
  const completionRate = total > 0 ? Math.round(((checkIns + checkOuts) / total) * 100) : 0

  const statusSegments = [
    { label: 'Checked Out', count: checkOuts, color: '#6c757d' },
    { label: 'In Progress', count: checkIns,  color: '#1565c0' },
    { label: 'Upcoming',    count: upcoming,   color: '#e6a817' },
    { label: 'Other',       count: schedule.filter(b => !['In Progress','Checked Out','Upcoming'].includes(b.status)).length, color: '#1565c0' },
  ].filter(s => s.count > 0)

  const serviceBreakdown = Object.entries(
    schedule.reduce((acc, b) => {
      const key = b.type || 'other'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})
  ).map(([type, count]) => ({ type, count }))
    .sort((a, b) => b.count - a.count)

  const recentActivity = [...schedule]
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 5)

  const handleCheckIn = (id) => {
    const booking = schedule.find((b) => b.id === id)
    setSchedule((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'In Progress' } : b))
    )
    if (booking) {
      logAuditEvent({
        role: 'frontdesk',
        actor: userName,
        module: 'Appointments',
        action: 'Checked in booking',
        details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
      })
    }
  }

  const handleCheckOut = (id) => {
    const booking = schedule.find((b) => b.id === id)
    setSchedule((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Checked Out' } : b))
    )
    if (booking) {
      logAuditEvent({
        role: 'frontdesk',
        actor: userName,
        module: 'Appointments',
        action: 'Checked out booking',
        details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
      })
    }
  }

  const handleConfirm = async (id) => {
    if (!token) return
    setConfirmingId(id)
    try {
      const response = await confirmBooking({ token, booking_id: id })
      if (response?.success) {
        const booking = schedule.find((b) => b.id === id)
        setSchedule((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: 'Confirmed' } : b))
        )
        if (booking) {
          logAuditEvent({
            role: 'frontdesk',
            actor: userName,
            module: 'Appointments',
            action: 'Confirmed booking',
            details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
          })
        }
      }
    } catch (err) {
      alert(err.message || 'Failed to confirm booking.')
    } finally {
      setConfirmingId(null)
    }
  }

  const filtered = schedule.filter(
    (b) =>
      b.customer.toLowerCase().includes(search.toLowerCase()) ||
      b.pet.toLowerCase().includes(search.toLowerCase())
  )
  const appointmentsPerPage = 5
  const totalAppointmentPages = Math.max(1, Math.ceil(filtered.length / appointmentsPerPage))
  const paginatedAppointments = filtered.slice(
    (appointmentPage - 1) * appointmentsPerPage,
    appointmentPage * appointmentsPerPage
  )

  const lowStock   = getLowStockItems(inventory)
  const outOfStock = getOutOfStockItems(inventory)
  const inStock    = getInStockItems(inventory)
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
        { label: 'Dashboard', icon: TAB_ICONS.Dashboard, onClick: () => setActiveTab('Dashboard') },
        { label: 'Audit Trail', icon: TAB_ICONS['Audit Trail'], onClick: () => setActiveTab('Audit Trail') },
        { label: 'Settings', icon: TAB_ICONS.Settings, onClick: () => setActiveTab('Settings') },
      ]}
    >
      <style>{`
        .frontdesk-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .frontdesk-search-wrap { display: flex; align-items: center; gap: .5rem; background: var(--white); border: 1px solid var(--border); border-radius: 999px; padding: .45rem .9rem; margin-bottom: 1rem; }
        .frontdesk-search-wrap svg { color: var(--text-muted); flex-shrink: 0; }
        .frontdesk-search { flex: 1; border: none; outline: none; font-size: .88rem; font-family: inherit; background: transparent; color: var(--text); }
        .frontdesk-pagination { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 1rem; }
        .frontdesk-pagination__info { font-size: .78rem; color: var(--text-muted); }
        .frontdesk-pagination__actions { display: flex; align-items: center; gap: .4rem; }
        .frontdesk-pagination__input { width: 2.6rem; text-align: center; border: 1px solid var(--border); border-radius: 6px; padding: .3rem .25rem; font-size: .82rem; font-family: inherit; color: var(--text); background: var(--white); -moz-appearance: textfield; }
        .frontdesk-pagination__input::-webkit-outer-spin-button, .frontdesk-pagination__input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .frontdesk-pagination__of { font-size: .82rem; color: var(--text-muted); white-space: nowrap; }
        .frontdesk-pagination__chevron { display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background: var(--bg, #f4f6f8); border: 1px solid var(--border); border-radius: 6px; cursor: pointer; color: var(--text-light); transition: background .15s, color .15s; }
        .frontdesk-pagination__chevron:hover:not(:disabled) { background: var(--white); color: var(--teal); }
        .frontdesk-pagination__chevron:disabled { opacity: .45; cursor: not-allowed; }
        .frontdesk-btn { background: var(--teal); color: var(--white); border: 2px solid transparent; border-radius: 999px; padding: 0.3rem 0.75rem; font-size: 0.75rem; font-weight: 700; text-transform: capitalize; letter-spacing: 0.3px; cursor: pointer; margin-right: 0.35rem; transition: opacity 0.15s; }
        .frontdesk-btn--out { background: #fff; color: #1a6b3c; border: 2px solid #1a6b3c; }
        .frontdesk-btn--done { background: #f0f0f0; color: #aaa; border: 2px solid #ddd; cursor: not-allowed; opacity: 0.65; }

        /* Inventory alert styles */
        .inv-alert-list { display: flex; flex-direction: column; gap: 0.5rem; }
        .inv-alert-row { display: flex; align-items: center; gap: 0.85rem; padding: 0.6rem 0.75rem; border-radius: var(--radius-sm); background: var(--bg); border: 1px solid var(--border); }
        .inv-alert-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .inv-alert-name { flex: 1; font-size: 0.875rem; color: var(--text); font-weight: 500; }
        .inv-alert-stock { font-size: 0.8rem; color: var(--text-light); margin-left: auto; white-space: nowrap; }
        .inv-alert-badge { font-size: 0.72rem; font-weight: 700; padding: 0.2rem 0.6rem; border-radius: 999px; letter-spacing: 0.3px; white-space: nowrap; }
        .inv-alert-section-label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: var(--text-muted); margin: 0.75rem 0 0.35rem; padding-left: 0.25rem; }
        .inv-alert-section-label:first-child { margin-top: 0; }

        /* Mini stats grid */
        .fd-stats-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; }

        /* Today's overview */
        .fd-overview-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.85rem; }
        .fd-overview-title { font-size: 0.8rem; color: var(--text-light); font-weight: 500; }
        .fd-overview-rate { font-size: 1.4rem; font-weight: 800; color: var(--teal); }
        .fd-overview-sub { font-size: 0.72rem; color: var(--text-muted); }
        .fd-progress-bar { display: flex; height: 10px; border-radius: 999px; overflow: hidden; gap: 2px; margin-bottom: 0.85rem; }
        .fd-progress-seg { height: 100%; border-radius: 999px; transition: width 0.4s ease; }
        .fd-legend { display: flex; flex-direction: column; gap: 0.4rem; }
        .fd-legend-row { display: flex; align-items: center; gap: 0.5rem; }
        .fd-legend-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .fd-legend-label { font-size: 0.78rem; color: var(--text-light); flex: 1; }
        .fd-legend-count { font-size: 0.78rem; font-weight: 700; color: var(--text); }

        /* Services breakdown */
        .fd-svc-list { display: flex; flex-direction: column; gap: 0.65rem; }
        .fd-svc-row { display: flex; flex-direction: column; gap: 0.25rem; }
        .fd-svc-top { display: flex; justify-content: space-between; align-items: center; }
        .fd-svc-label { font-size: 0.8rem; font-weight: 600; color: var(--text); }
        .fd-svc-count { font-size: 0.78rem; color: var(--text-light); }
        .fd-svc-bar-track { height: 6px; background: var(--border); border-radius: 999px; overflow: hidden; }
        .fd-svc-bar-fill { height: 100%; border-radius: 999px; transition: width 0.4s ease; }

        /* Recent activity */
        .fd-activity-list { display: flex; flex-direction: column; }
        .fd-activity-item { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.55rem 0; border-bottom: 1px solid var(--border); }
        .fd-activity-item:last-child { border-bottom: none; }
        .fd-activity-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
        .fd-activity-info { flex: 1; }
        .fd-activity-name { font-size: 0.82rem; font-weight: 600; color: var(--text); }
        .fd-activity-sub { font-size: 0.75rem; color: var(--text-light); }
        .fd-activity-time { font-size: 0.72rem; color: var(--text-muted); white-space: nowrap; }


        @media (max-width: 1024px) {
          .fd-stats-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 900px) {
          .frontdesk-metrics { grid-template-columns: repeat(2, 1fr); }
          .fd-stats-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .frontdesk-metrics { grid-template-columns: 1fr; }
        }
      `}</style>

      {activeTab === 'Dashboard' && (
        <>
          {/* ── Metric cards ── */}
          <div className="frontdesk-metrics">
            {/* Checked In – checkbox check icon, green */}
            <MetricCard
              label="Checked In"
              value={checkIns}
              iconColor="green"
              icon={
                <>
                  <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                  <path d="M7 13l3.5 3.5L17 9" strokeLinecap="round" strokeLinejoin="round" />
                </>
              }
            />
            {/* Checked Out – arrow-right icon, gray */}
            <MetricCard
              label="Checked Out"
              value={checkOuts}
              iconColor="gray"
              icon={
                <>
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </>
              }
            />
            {/* Upcoming – calendar icon, yellow */}
            <MetricCard
              label="Upcoming"
              value={upcoming}
              iconColor="yellow"
              icon={
                <>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <rect x="7" y="13" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="11" y="13" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="15" y="13" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="7" y="17" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="11" y="17" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="15" y="17" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                </>
              }
            />
          </div>

          {/* ── Mini statistics ── */}
          <div className="fd-stats-grid">

            {/* Today's Overview */}
            <DashboardCard title="Today's Overview">
              <div className="fd-overview-header">
                <div>
                  <div className="fd-overview-title">Completion Rate</div>
                  <div className="fd-overview-sub">{total} appointments today</div>
                </div>
                <div className="fd-overview-rate">{completionRate}%</div>
              </div>
              <div className="fd-progress-bar">
                {statusSegments.map((seg) => (
                  <div
                    key={seg.label}
                    className="fd-progress-seg"
                    style={{ width: `${(seg.count / total) * 100}%`, background: seg.color }}
                    title={`${seg.label}: ${seg.count}`}
                  />
                ))}
              </div>
              <div className="fd-legend">
                {statusSegments.map((seg) => (
                  <div key={seg.label} className="fd-legend-row">
                    <span className="fd-legend-dot" style={{ background: seg.color }} />
                    <span className="fd-legend-label">{seg.label}</span>
                    <span className="fd-legend-count">{seg.count}</span>
                  </div>
                ))}
              </div>
            </DashboardCard>

            {/* Services Breakdown */}
            <DashboardCard title="Services Breakdown">
              <div className="fd-svc-list">
                {serviceBreakdown.map(({ type, count }) => {
                  const cfg = SERVICE_COLORS[type] || { color: '#888', bg: '#f5f5f5', label: type }
                  const pct = Math.round((count / total) * 100)
                  return (
                    <div key={type} className="fd-svc-row">
                      <div className="fd-svc-top">
                        <span className="fd-svc-label">{cfg.label}</span>
                        <span className="fd-svc-count">{count} · {pct}%</span>
                      </div>
                      <div className="fd-svc-bar-track">
                        <div className="fd-svc-bar-fill" style={{ width: `${pct}%`, background: cfg.color }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </DashboardCard>

            {/* Recent Activity */}
            <DashboardCard title="Recent Activity">
              <div className="fd-activity-list">
                {recentActivity.map((b) => {
                  const statusColors = {
                    'Checked In':  '#28a745',
                    'Checked Out': '#6c757d',
                    'Upcoming':    '#e6a817',
                  }
                  const dot = statusColors[b.status] || '#1565c0'
                  return (
                    <div key={b.id} className="fd-activity-item">
                      <span className="fd-activity-dot" style={{ background: dot }} />
                      <div className="fd-activity-info">
                        <div className="fd-activity-name">{b.pet} — {b.service}</div>
                        <div className="fd-activity-sub">{b.customer}</div>
                      </div>
                      <span className="fd-activity-time">{b.time}</span>
                    </div>
                  )
                })}
              </div>
            </DashboardCard>

          </div>

          {/* ── Inventory Alerts ── */}
          {hasInventoryAlerts && (
            <div style={{ marginBottom: '1.5rem' }}>
              <DashboardCard title="Inventory Alerts">
                <div className="inv-alert-list">
                  {outOfStock.length > 0 && (
                    <>
                      <div className="inv-alert-section-label">Out of Stock</div>
                      {outOfStock.map((item) => (
                        <div key={item.id} className="inv-alert-row">
                          <span className="inv-alert-dot" style={{ background: '#dc3545' }} />
                          <span className="inv-alert-name">{item.name}</span>
                          <span className="inv-alert-stock">{item.unit}</span>
                          <span className="inv-alert-badge" style={{ background: 'rgba(220,53,69,0.12)', color: '#dc3545' }}>No Stock</span>
                        </div>
                      ))}
                    </>
                  )}
                  {lowStock.length > 0 && (
                    <>
                      <div className="inv-alert-section-label">Low Stock</div>
                      {lowStock.map((item) => (
                        <div key={item.id} className="inv-alert-row">
                          <span className="inv-alert-dot" style={{ background: '#fd7e14' }} />
                          <span className="inv-alert-name">{item.name}</span>
                          <span className="inv-alert-stock">{item.stock} {item.unit} left</span>
                          <span className="inv-alert-badge" style={{ background: 'rgba(253,126,20,0.12)', color: '#fd7e14' }}>Low Stock</span>
                        </div>
                      ))}
                    </>
                  )}
                  {inStock.length > 0 && (
                    <>
                      <div className="inv-alert-section-label">In Stock</div>
                      {inStock.map((item) => (
                        <div key={item.id} className="inv-alert-row">
                          <span className="inv-alert-dot" style={{ background: '#28a745' }} />
                          <span className="inv-alert-name">{item.name}</span>
                          <span className="inv-alert-stock">{item.stock} {item.unit}</span>
                          <span className="inv-alert-badge" style={{ background: 'rgba(40,167,69,0.12)', color: '#28a745' }}>In Stock</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </DashboardCard>
            </div>
          )}

          {/* ── Appointments table ── */}
          <DashboardCard title="Appointments">
            <div className="frontdesk-search-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                className="frontdesk-search"
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setAppointmentPage(1)
                }}
              />
            </div>
            <DashboardTable
              columns={['Time', 'Service', 'Pet', 'Customer', 'Status', 'Actions']}
              data={paginatedAppointments}
              renderRow={(item) => (
                <>
                  <td>{item.time}</td>
                  <td>{item.service}</td>
                  <td>{item.pet}</td>
                  <td>{item.customer}</td>
                  <td><StatusBadge status={item.status} /></td>
                  <td>
                    {/* Upcoming / Pending → Confirm + Check In */}
                    {(item.status === 'Upcoming' || item.status === 'Pending') && (
                      <>
                        <button
                          className="frontdesk-btn"
                          onClick={() => handleConfirm(item.id)}
                          disabled={confirmingId === item.id}
                        >
                          {confirmingId === item.id ? 'Confirming…' : 'Confirm'}
                        </button>
                        <button className="frontdesk-btn" onClick={() => handleCheckIn(item.id)}>Check In</button>
                      </>
                    )}
                    {/* Checked In / In Progress → Check Out */}
                    {item.status === 'In Progress' && (
                      <button className="frontdesk-btn frontdesk-btn--out" onClick={() => handleCheckOut(item.id)}>Check Out</button>
                    )}
                    {/* Checked Out → disabled, no action */}
                    {item.status === 'Checked Out' && (
                      <button className="frontdesk-btn frontdesk-btn--done" disabled>Checked Out</button>
                    )}
                  </td>
                </>
              )}
            />
            <div className="frontdesk-pagination" aria-label="Appointment pages">
              <div className="frontdesk-pagination__actions">
                <input
                  id="appt-page-input"
                  type="number"
                  min={1}
                  max={totalAppointmentPages}
                  value={appointmentPage}
                  className="frontdesk-pagination__input"
                  onChange={(e) => {
                    const v = parseInt(e.target.value, 10)
                    if (!isNaN(v)) setAppointmentPage(Math.min(totalAppointmentPages, Math.max(1, v)))
                  }}
                  aria-label="Current page"
                />
                <span className="frontdesk-pagination__of">of {totalAppointmentPages}</span>
                <button
                  className="frontdesk-pagination__chevron"
                  type="button"
                  disabled={appointmentPage === 1}
                  onClick={() => setAppointmentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <button
                  className="frontdesk-pagination__chevron"
                  type="button"
                  disabled={appointmentPage >= totalAppointmentPages}
                  onClick={() => setAppointmentPage((p) => Math.min(totalAppointmentPages, p + 1))}
                  aria-label="Next page"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              </div>
              <span className="frontdesk-pagination__info">
                {filtered.length === 0
                  ? 'No appointments'
                  : `Showing ${(appointmentPage - 1) * appointmentsPerPage + 1}–${Math.min(appointmentPage * appointmentsPerPage, filtered.length)} of ${filtered.length}`}
              </span>
            </div>
          </DashboardCard>
        </>
      )}

      {activeTab === 'Audit Trail' && <AuditTrailPage canClear={false} />}

      {activeTab === 'Settings' && <InlineSettings />}
    </SidebarLayout>
  )
}

export default FrontdeskView
