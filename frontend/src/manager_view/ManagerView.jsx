import { useState, useEffect } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import ManagerInventoryPage from './ManagerInventoryPage.jsx'
import ManagerAccountsPage from './ManagerAccountsPage.jsx'
import ManagerStaffPage from './ManagerStaffPage.jsx'
import ManagerStaffProfilePage from './ManagerStaffProfilePage.jsx'
import ManagerPetProfilesPage from './ManagerPetProfilesPage.jsx'
import ManagerPetProfilePage from './ManagerPetProfilePage.jsx'
import PetTrackingPage from '../users_view/PetTrackingPage.jsx'
import ManagerPromotionsPage from './ManagerPromotionsPage.jsx'
import ManagerFeedbackPage from './ManagerFeedbackPage.jsx'
import AuditTrailPage from '../dashboard/AuditTrailPage.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import { demoAccounts } from '../utils/accounts.js'
import { demoPets } from '../data/petData.js'
import { bookings, staff, alerts } from '../data/dashboardData.js'
import { getCatalog } from '../services/inventoryService.js'

const MANAGER_TAB_ICONS = {
  Dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Inventory: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="M3.27 6.96 12 12.01l8.73-5.05" />
      <path d="M12 22.08V12" />
    </svg>
  ),
  Accounts: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Staff: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  ),
  'Pet Profiles': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="4" r="2" />
      <circle cx="18" cy="8" r="2" />
      <circle cx="20" cy="16" r="2" />
      <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
    </svg>
  ),
  Promotions: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  Feedback: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  'Audit Trail': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6M9 17h6M9 9h1" />
    </svg>
  ),
  Settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  ),
}

const ManagerView = ({ token, userName, role, onLogout, inventory, onAddInventoryItem, onAdjustInventoryStock }) => {
  const [activeAlerts] = useState(alerts)
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [accounts, setAccounts] = useState(demoAccounts)
  const [pets] = useState(demoPets)
  const [selectedPet, setSelectedPet] = useState(null)
  const [selectedStaff, setSelectedStaff] = useState(null)
  const [schedulePage, setSchedulePage] = useState(1)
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
    if (!token || activeTab !== 'Inventory') return
    let cancelled = false
    getCatalog({ token })
      .then((res) => {
        if (cancelled) return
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
    return () => { cancelled = true }
  }, [token, activeTab])

  const handleAddAccount = (account) => {
    setAccounts((prev) => [...prev, account])
  }

  const handleDeleteAccount = (email) => {
    setAccounts((prev) => prev.filter((acc) => acc.email !== email))
  }

  const navItems = [
    { label: 'Dashboard', icon: MANAGER_TAB_ICONS.Dashboard, onClick: () => setActiveTab('Dashboard') },
    { label: 'Inventory', icon: MANAGER_TAB_ICONS.Inventory, onClick: () => setActiveTab('Inventory') },
    { label: 'Accounts', icon: MANAGER_TAB_ICONS.Accounts, onClick: () => setActiveTab('Accounts') },
    { label: 'Staff', icon: MANAGER_TAB_ICONS.Staff, onClick: () => { setSelectedStaff(null); setActiveTab('Staff') } },
    { label: 'Pet Profiles', icon: MANAGER_TAB_ICONS['Pet Profiles'], onClick: () => { setSelectedPet(null); setActiveTab('Pet Profiles') } },
    { label: 'Promotions', icon: MANAGER_TAB_ICONS.Promotions, onClick: () => setActiveTab('Promotions') },
    { label: 'Feedback', icon: MANAGER_TAB_ICONS.Feedback, onClick: () => setActiveTab('Feedback') },
    { label: 'Audit Trail', icon: MANAGER_TAB_ICONS['Audit Trail'], onClick: () => setActiveTab('Audit Trail') },
    { label: 'Settings', icon: MANAGER_TAB_ICONS.Settings, onClick: () => setActiveTab('Settings') },
  ]

  const activeNav = activeTab === 'Pet Profile' || activeTab === 'Pet Tracking'
    ? 'Pet Profiles'
    : activeTab === 'Staff Profile'
      ? 'Staff'
      : activeTab

  const todayBookings = bookings.length
  const activePets = bookings.filter((b) => b.status === 'Checked In').length
  const activeStaff = staff.filter((s) => s.status === 'Active').length
  const todayRevenue = bookings.length * 1250

  const bookingsPerPage = 10
  const totalSchedulePages = Math.max(1, Math.ceil(bookings.length / bookingsPerPage))
  const clampedSchedulePage = Math.min(schedulePage, totalSchedulePages)
  const paginatedBookings = bookings.slice(
    (clampedSchedulePage - 1) * bookingsPerPage,
    clampedSchedulePage * bookingsPerPage
  )

  return (
    <SidebarLayout
      title={activeTab}
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={() => setActiveTab('Settings')}
      activeNav={activeNav}
      navItems={navItems}
    >
      <style>{`
        .manager-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .manager-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .manager-staff { margin-top: 1.5rem; }
        .manager-alert { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .manager-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .manager-alert__text { min-width: 0; }
        .manager-alert__title { font-size: 0.9rem; font-weight: 700; color: var(--text); }
        .manager-alert__detail { font-size: 0.82rem; color: var(--text-light); margin-top: 0.15rem; }
        .manager-pagination { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 1rem; }
        .manager-pagination__info { font-size: .78rem; color: var(--text-muted); }
        .manager-pagination__actions { display: flex; align-items: center; gap: .4rem; }
        .manager-pagination__input { width: 2.6rem; text-align: center; border: 1px solid var(--border); border-radius: 6px; padding: .3rem .25rem; font-size: .82rem; font-family: inherit; color: var(--text); background: var(--white); -moz-appearance: textfield; }
        .manager-pagination__input::-webkit-outer-spin-button, .manager-pagination__input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .manager-pagination__of { font-size: .82rem; color: var(--text-muted); white-space: nowrap; }
        .manager-pagination__chevron { display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background: var(--bg, #f4f6f8); border: 1px solid var(--border); border-radius: 6px; cursor: pointer; color: var(--text-light); transition: background .15s, color .15s; }
        .manager-pagination__chevron:hover:not(:disabled) { background: var(--white); color: var(--teal); }
        .manager-pagination__chevron:disabled { opacity: .45; cursor: not-allowed; }
        @media (max-width: 1024px) {
          .manager-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .manager-metrics { grid-template-columns: 1fr; }
          .manager-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {activeTab === 'Dashboard' && (
        <>
          <div className="manager-metrics">
            <MetricCard label="Today's Bookings" value={todayBookings} icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />} />
            <MetricCard
              label="Active Pets"
              value={activePets}
              icon={
                <>
                  <circle cx="11" cy="4" r="2" />
                  <circle cx="18" cy="8" r="2" />
                  <circle cx="20" cy="16" r="2" />
                  <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
                </>
              }
            />
            <MetricCard
              label="Staff on Duty"
              value={activeStaff}
              icon={
                <>
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </>
              }
            />
            <MetricCard
              label="Today's Revenue"
              value={`₱${todayRevenue.toLocaleString()}`}
              icon={
                <>
                  <line x1="12" y1="2" x2="12" y2="22" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </>
              }
            />
          </div>

          <div className="manager-grid">
            <div>
              <DashboardCard title="Today's Schedule">
                <DashboardTable
                  columns={['Time', 'Service', 'Pet', 'Customer', 'Staff', 'Status']}
                  data={paginatedBookings}
                  renderRow={(item) => (
                    <>
                      <td>{item.time}</td>
                      <td>{item.service}</td>
                      <td>{item.pet}</td>
                      <td>{item.customer}</td>
                      <td>{item.staff}</td>
                      <td><StatusBadge status={item.status} /></td>
                    </>
                  )}
                />
                <div className="manager-pagination" aria-label="Schedule pages">
                  <div className="manager-pagination__actions">
                    <input
                      id="schedule-page-input"
                      type="number"
                      min={1}
                      max={totalSchedulePages}
                      value={clampedSchedulePage}
                      className="manager-pagination__input"
                      onChange={(e) => {
                        const v = parseInt(e.target.value, 10)
                        if (!isNaN(v)) setSchedulePage(Math.min(totalSchedulePages, Math.max(1, v)))
                      }}
                      aria-label="Current page"
                    />
                    <span className="manager-pagination__of">of {totalSchedulePages}</span>
                    <button
                      className="manager-pagination__chevron"
                      type="button"
                      disabled={clampedSchedulePage === 1}
                      onClick={() => setSchedulePage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                    </button>
                    <button
                      className="manager-pagination__chevron"
                      type="button"
                      disabled={clampedSchedulePage >= totalSchedulePages}
                      onClick={() => setSchedulePage((p) => Math.min(totalSchedulePages, p + 1))}
                      aria-label="Next page"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                    </button>
                  </div>
                  <span className="manager-pagination__info">
                    {bookings.length === 0
                      ? 'No bookings'
                      : `Showing ${(clampedSchedulePage - 1) * bookingsPerPage + 1}–${Math.min(clampedSchedulePage * bookingsPerPage, bookings.length)} of ${bookings.length}`}
                  </span>
                </div>
              </DashboardCard>
            </div>

            <div>
              <DashboardCard title="Alerts">
                {activeAlerts.map((alert) => (
                  <div key={alert.id} className="manager-alert">
                    <div
                      className="manager-alert__icon"
                      style={{
                        background: alert.type === 'critical' ? '#ffebee' : alert.type === 'warning' ? '#fff3e0' : '#e3f2fd',
                        color: alert.type === 'critical' ? '#c62828' : alert.type === 'warning' ? '#ef6c00' : '#1565c0',
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {alert.type === 'warning' && (
                          <>
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                            <path d="M12 9v4" />
                            <path d="M12 17h.01" />
                          </>
                        )}
                        {alert.type === 'critical' && (
                          <>
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                          </>
                        )}
                        {alert.type !== 'warning' && alert.type !== 'critical' && (
                          <>
                            <path d="M8 2v4" />
                            <path d="M16 2v4" />
                            <rect width="18" height="18" x="3" y="4" rx="2" />
                            <path d="M3 10h18" />
                          </>
                        )}
                      </svg>
                    </div>
                    <div className="manager-alert__text">
                      <div className="manager-alert__title">{alert.title}</div>
                      <div className="manager-alert__detail">{alert.detail}</div>
                    </div>
                  </div>
                ))}
              </DashboardCard>

              <div className="manager-staff">
                <DashboardCard title="Staff on Duty">
                  <DashboardTable
                    columns={['Name', 'Role', 'Status']}
                    data={staff}
                    renderRow={(item) => (
                      <>
                        <td>{item.name}</td>
                        <td>{item.role}</td>
                        <td><StatusBadge status={item.status} /></td>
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
          inventory={apiInventory || inventory}
          onAddItem={onAddInventoryItem}
          onAdjustStock={onAdjustInventoryStock}
          onRefresh={refreshInventory}
        />
      )}

      {activeTab === 'Accounts' && (
        <ManagerAccountsPage
          accounts={accounts}
          onAddAccount={handleAddAccount}
          onDeleteAccount={handleDeleteAccount}
          managerEmail="manager@gmail.com"
        />
      )}

      {activeTab === 'Staff' && (
        <ManagerStaffPage
          onViewStaff={(member) => {
            setSelectedStaff(member)
            setActiveTab('Staff Profile')
          }}
        />
      )}

      {activeTab === 'Staff Profile' && selectedStaff && (
        <ManagerStaffProfilePage
          staff={selectedStaff}
          onBack={() => {
            setSelectedStaff(null)
            setActiveTab('Staff')
          }}
        />
      )}

      {activeTab === 'Pet Profiles' && (
        <ManagerPetProfilesPage
          pets={pets}
          onViewPet={(pet) => {
            setSelectedPet(pet)
            setActiveTab('Pet Profile')
          }}
        />
      )}

      {activeTab === 'Pet Profile' && selectedPet && (
        <ManagerPetProfilePage
          pet={selectedPet}
          onBack={() => {
            setSelectedPet(null)
            setActiveTab('Pet Profiles')
          }}
          onTrackPet={() => setActiveTab('Pet Tracking')}
        />
      )}

      {activeTab === 'Pet Tracking' && selectedPet && (
        <PetTrackingPage
          token={token}
          pet={selectedPet}
          onBack={() => setActiveTab('Pet Profile')}
        />
      )}

      {activeTab === 'Promotions' && <ManagerPromotionsPage />}

      {activeTab === 'Feedback' && <ManagerFeedbackPage />}

      {activeTab === 'Audit Trail' && <AuditTrailPage canClear />}

      {activeTab === 'Settings' && <InlineSettings />}
    </SidebarLayout>
  )
}

export default ManagerView
