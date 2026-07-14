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
import { demoAccounts } from '../utils/accounts.js'
import { demoPets } from '../data/petData.js'
import { bookings, staff, alerts } from '../data/dashboardData.js'

const ManagerView = ({ onSettings, userName, role, onLogout, inventory, onAddInventoryItem, onAdjustInventoryStock }) => {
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
    { label: 'Dashboard', onClick: () => setActiveTab('Dashboard') },
    { label: 'Inventory', onClick: () => setActiveTab('Inventory') },
    { label: 'Accounts', onClick: () => setActiveTab('Accounts') },
    { label: 'Pet Profiles', onClick: () => { setSelectedPet(null); setActiveTab('Pet Profiles') } },
    { label: 'Promotions', onClick: () => setActiveTab('Promotions') },
    { label: 'Feedback', onClick: () => setActiveTab('Feedback') },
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
      onSettings={onSettings}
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
    </SidebarLayout>
  )
}

export default ManagerView
