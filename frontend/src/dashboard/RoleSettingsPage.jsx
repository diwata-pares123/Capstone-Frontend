import { useState } from 'react'

const roleTitles = {
  manager: 'Manager Settings',
  frontdesk: 'Frontdesk Settings',
  grommer_attendant: 'Groomer & Attendant Settings',
  bussowner: 'Business Owner Settings',
}

const roleTabs = {
  manager: [
    { key: 'account', label: 'Account' },
    { key: 'staff', label: 'Staff Management' },
    { key: 'notifications', label: 'Notifications' },
  ],
  frontdesk: [
    { key: 'account', label: 'Account' },
    { key: 'appointments', label: 'Appointments' },
    { key: 'notifications', label: 'Notifications' },
  ],
  grommer_attendant: [
    { key: 'account', label: 'Account' },
    { key: 'schedule', label: 'My Schedule' },
    { key: 'notifications', label: 'Notifications' },
  ],
  bussowner: [
    { key: 'account', label: 'Account' },
    { key: 'business', label: 'Business' },
    { key: 'notifications', label: 'Notifications' },
  ],
}

const RoleSettingsPage = ({ role, onLogout, onBack }) => {
  const [activeTab, setActiveTab] = useState('account')
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [notifications, setNotifications] = useState({
    bookingReminders: true,
    promotions: false,
    smsUpdates: true,
  })

  const title = roleTitles[role] || 'Settings'
  const tabs = roleTabs[role] || roleTabs.manager

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSavePassword = (e) => {
    e.preventDefault()
    if (formData.newPassword !== formData.confirmPassword) {
      alert('New passwords do not match.')
      return
    }
    alert('Password updated successfully.')
    setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  return (
    <>
      <style>{`
        .role-settings {
          min-height: 100vh;
          background: var(--cream, #faf8f5);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text, #333333);
        }
        .role-settings__header {
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          padding: 1.25rem 2rem;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          min-height: 64px;
          box-shadow: var(--shadow-md, 0 8px 24px rgba(11,60,63,0.12));
        }
        .role-settings__title {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          justify-self: start;
          grid-column: 1;
        }
        .role-settings__title svg {
          color: var(--gold, #c9a96e);
        }
        .role-settings__back {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--white, #ffffff);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          justify-self: end;
          grid-column: 3;
        }
        .role-settings__back:hover {
          background: rgba(255,255,255,0.2);
        }
        .role-settings__container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        .role-settings__sidebar {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          overflow: hidden;
        }
        .role-settings__tab {
          width: 100%;
          text-align: left;
          padding: 0.85rem 1.25rem;
          border: none;
          background: transparent;
          color: var(--text, #333333);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border-bottom: 1px solid var(--border, rgba(0,0,0,0.06));
          border-left: 4px solid transparent;
        }
        .role-settings__tab:last-child {
          border-bottom: none;
        }
        .role-settings__tab:hover {
          background: rgba(11,60,63,0.03);
          color: var(--teal, #0b3c3f);
        }
        .role-settings__tab--active {
          background: rgba(201,169,110,0.12);
          color: var(--teal, #0b3c3f);
          font-weight: 700;
          border-left-color: var(--gold, #c9a96e);
        }
        .role-settings__main {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          padding: 2rem;
          min-height: 420px;
        }
        .role-settings__section-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          margin: 0 0 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border, rgba(0,0,0,0.06));
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .role-settings__section-title svg {
          color: var(--gold, #c9a96e);
        }
        .role-settings__form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          max-width: 500px;
        }
        .role-settings__field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .role-settings__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-light, #666666);
        }
        .role-settings__input {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm, 12px);
          font-size: 0.95rem;
          color: var(--text, #333333);
          font-family: inherit;
          width: 100%;
        }
        .role-settings__input:focus {
          outline: none;
          border-color: var(--gold, #c9a96e);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }
        .role-settings__btn {
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          border: none;
          border-radius: var(--radius-sm, 12px);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          width: fit-content;
        }
        .role-settings__btn:hover {
          background: var(--teal-light, #164f52);
        }
        .role-settings__toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 0;
          border-bottom: 1px solid var(--border, rgba(0,0,0,0.06));
        }
        .role-settings__toggle:last-child {
          border-bottom: none;
        }
        .role-settings__toggle-label {
          font-weight: 600;
          color: var(--text, #333333);
          font-size: 0.95rem;
        }
        .role-settings__toggle-desc {
          font-size: 0.85rem;
          color: var(--text-light, #666666);
        }
        .role-settings__switch {
          width: 44px;
          height: 24px;
          background: #ddd;
          border-radius: 999px;
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
          flex-shrink: 0;
        }
        .role-settings__switch--on {
          background: var(--teal, #0b3c3f);
        }
        .role-settings__switch-thumb {
          width: 20px;
          height: 20px;
          background: var(--white, #ffffff);
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: 2px;
          transition: transform 0.3s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .role-settings__switch--on .role-settings__switch-thumb {
          transform: translateX(20px);
        }
        .role-settings__logout {
          background: transparent;
          color: #c62828;
          border: 1.5px solid #c62828;
          border-radius: var(--radius-sm, 12px);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          margin-top: 2rem;
        }
        .role-settings__logout:hover {
          background: #c62828;
          color: var(--white, #ffffff);
        }
        @media (max-width: 768px) {
          .role-settings__container {
            grid-template-columns: 1fr;
            padding: 1rem;
          }
          .role-settings__sidebar {
            display: flex;
            overflow-x: auto;
          }
          .role-settings__tab {
            border-bottom: none;
            border-right: 1px solid var(--border, rgba(0,0,0,0.06));
            white-space: nowrap;
          }
          .role-settings__main {
            padding: 1.25rem;
          }
        }
      `}</style>

      <div className="role-settings">
        <header className="role-settings__header">
          <h1 className="role-settings__title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
            </svg>
            {title}
          </h1>
          <button className="role-settings__back" onClick={onBack}>Back to Dashboard</button>
        </header>

        <div className="role-settings__container">
          <aside className="role-settings__sidebar">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`role-settings__tab ${activeTab === tab.key ? 'role-settings__tab--active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </aside>

          <main className="role-settings__main">
            {activeTab === 'account' && (
              <>
                <h2 className="role-settings__section-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Change Password
                </h2>
                <form className="role-settings__form" onSubmit={handleSavePassword}>
                  <div className="role-settings__field">
                    <label className="role-settings__label">Current password</label>
                    <input
                      className="role-settings__input"
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="role-settings__field">
                    <label className="role-settings__label">New password</label>
                    <input
                      className="role-settings__input"
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="role-settings__field">
                    <label className="role-settings__label">Confirm new password</label>
                    <input
                      className="role-settings__input"
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Re-enter new password"
                    />
                  </div>
                  <button type="submit" className="role-settings__btn">Update password</button>
                </form>
              </>
            )}

            {(activeTab === 'staff' || activeTab === 'appointments' || activeTab === 'schedule' || activeTab === 'business') && (
              <>
                <h2 className="role-settings__section-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                  {tabs.find((t) => t.key === activeTab)?.label}
                </h2>
                <p style={{ color: 'var(--text-light, #666666)', lineHeight: 1.6 }}>
                  This section can be expanded with role-specific options for {title}. For now it serves as a placeholder for the {tabs.find((t) => t.key === activeTab)?.label?.toLowerCase()} controls.
                </p>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h2 className="role-settings__section-title">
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
                  <div key={key} className="role-settings__toggle">
                    <div>
                      <div className="role-settings__toggle-label">{label}</div>
                      <div className="role-settings__toggle-desc">{desc}</div>
                    </div>
                    <div
                      className={`role-settings__switch ${notifications[key] ? 'role-settings__switch--on' : ''}`}
                      onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key] }))}
                    >
                      <div className="role-settings__switch-thumb" />
                    </div>
                  </div>
                ))}
              </>
            )}

            <button className="role-settings__logout" onClick={onLogout}>Logout</button>
          </main>
        </div>
      </div>
    </>
  )
}

export default RoleSettingsPage
