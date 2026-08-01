import { useState } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import ManagerInventoryPage from './ManagerInventoryPage.jsx'
import ManagerAccountsPage from './ManagerAccountsPage.jsx'
import ManagerPetProfilesPage from './ManagerPetProfilesPage.jsx'
import ManagerPetProfilePage from './ManagerPetProfilePage.jsx'
import PetTrackingPage from '../users_view/PetTrackingPage.jsx'
import ManagerPromotionsPage from './ManagerPromotionsPage.jsx'
import ManagerFeedbackPage from './ManagerFeedbackPage.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import { demoAccounts } from '../utils/accounts.js'
import { demoPets } from '../data/petData.js'
import { bookings, staff, alerts } from '../data/dashboardData.js'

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
  'Pet Profiles': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 10c-1.5-2-3.5-3-6-3a6 6 0 0 0-6 6c0 1.5.5 3 1 4.5 1 2.5 2.5 3 3.5 3.5 1.5.5 3 0 4.5-1.5 1.5 1.5 3 2 4.5 1.5 1-.5 2.5-1 3.5-3.5.5-1.5 1-3 1-4.5a6 6 0 0 0-6-6c-2.5 0-4.5 1-6 3z" />
      <path d="M12 10V7a4 4 0 0 0-4-4" />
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
  Settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  ),
}

const ManagerView = ({ userName, role, onLogout, inventory, onAddInventoryItem, onAdjustInventoryStock }) => {
  const [activeAlerts] = useState(alerts)
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [accounts, setAccounts] = useState(demoAccounts)
  const [pets] = useState(demoPets)
  const [selectedPet, setSelectedPet] = useState(null)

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
    { label: 'Pet Profiles', icon: MANAGER_TAB_ICONS['Pet Profiles'], onClick: () => { setSelectedPet(null); setActiveTab('Pet Profiles') } },
    { label: 'Promotions', icon: MANAGER_TAB_ICONS.Promotions, onClick: () => setActiveTab('Promotions') },
    { label: 'Feedback', icon: MANAGER_TAB_ICONS.Feedback, onClick: () => setActiveTab('Feedback') },
    { label: 'Settings', icon: MANAGER_TAB_ICONS.Settings, onClick: () => setActiveTab('Settings') },
  ]

  const activeNav = activeTab === 'Pet Profile' || activeTab === 'Pet Tracking' ? 'Pet Profiles' : activeTab

  const todayBookings = bookings.length
  const activePets = bookings.filter((b) => b.status === 'Checked In').length
  const activeStaff = staff.filter((s) => s.status === 'Active').length
  const todayRevenue = bookings.length * 1250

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
        .manager-alert { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .manager-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .manager-alert__text { font-size: 0.9rem; color: var(--text); }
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
            <MetricCard label="Active Pets" value={activePets} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
            <MetricCard label="Staff on Duty" value={activeStaff} icon={<path d="M15 19.128a9.38 9.38 0 0 0 2.496.463c.5.027.876-.126.97-.32a.91.91 0 0 0 .053-.224M15.19 16.89c-1.03-1.03-2.69-1.03-3.72 0m3.72-7.69c-1.03-1.03-2.69-1.03-3.72 0m3.72 3.69a2.25 2.25 0 1 1-3.72 0M6 12.75l6 6m0-6l-6-6" />} />
            <MetricCard label="Today's Revenue" value={`₱${todayRevenue.toLocaleString()}`} icon={<path d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.171-.879 1.171-2.303 0-3.182C13.536 12.219 12 11 12 11s-1.536 1.219-2.121 1.607c-1.171.879-1.171 2.303 0 3.182.586.439 1.35.439 2.121 0z" />} />
          </div>

          <div className="manager-grid">
            <DashboardCard title="Today's Schedule">
              <DashboardTable
                columns={['Time', 'Service', 'Pet', 'Customer', 'Staff', 'Status']}
                data={bookings}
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
            </DashboardCard>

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
                        <path d="M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75" />
                      </svg>
                    </div>
                    <span className="manager-alert__text">{alert.message}</span>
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
          inventory={inventory}
          onAddItem={onAddInventoryItem}
          onAdjustStock={onAdjustInventoryStock}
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
          pet={selectedPet}
          onBack={() => setActiveTab('Pet Profile')}
        />
      )}

      {activeTab === 'Promotions' && <ManagerPromotionsPage />}

      {activeTab === 'Feedback' && <ManagerFeedbackPage />}

      {activeTab === 'Settings' && <InlineSettings />}
    </SidebarLayout>
  )
}

export default ManagerView
