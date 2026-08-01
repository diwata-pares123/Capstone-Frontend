import { useState } from 'react'

const InlineSettings = ({ showBusinessTab = false }) => {
  const [activeTab, setActiveTab] = useState('account')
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

  const tabs = [
    { key: 'account', label: 'Account' },
    ...(showBusinessTab ? [{ key: 'business', label: 'Business' }] : []),
    { key: 'notifications', label: 'Notifications' },
  ]

  return (
    <>
      <style>{`
        .inline-settings { display: grid; grid-template-columns: 220px 1fr; gap: 1.5rem; align-items: start; }
        .inline-settings__sidebar { background: var(--white, #ffffff); border-radius: var(--radius-md, 16px); box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08)); border: 1px solid var(--border, rgba(0,0,0,0.06)); overflow: hidden; }
        .inline-settings__tab { width: 100%; text-align: left; padding: 0.85rem 1.25rem; border: none; background: transparent; color: var(--text, #333333); font-size: 0.9rem; font-weight: 500; cursor: pointer; transition: all 0.2s; font-family: inherit; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); border-left: 4px solid transparent; }
        .inline-settings__tab:last-child { border-bottom: none; }
        .inline-settings__tab:hover { background: rgba(11,60,63,0.03); color: var(--teal, #0b3c3f); }
        .inline-settings__tab--active { background: rgba(201,169,110,0.12); color: var(--teal, #0b3c3f); font-weight: 700; border-left-color: var(--gold, #c9a96e); }
        .inline-settings__main { background: var(--white, #ffffff); border-radius: var(--radius-md, 16px); box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08)); border: 1px solid var(--border, rgba(0,0,0,0.06)); padding: 2rem; min-height: 420px; }
        .inline-settings__title { font-size: 1.25rem; font-weight: 700; color: var(--teal, #0b3c3f); margin: 0 0 1.5rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); display: flex; align-items: center; gap: 0.5rem; }
        .inline-settings__title svg { color: var(--gold, #c9a96e); }
        .inline-settings__form { display: flex; flex-direction: column; gap: 1.25rem; max-width: 500px; }
        .inline-settings__field { display: flex; flex-direction: column; gap: 0.4rem; }
        .inline-settings__label { font-size: 0.85rem; font-weight: 600; color: var(--text-light, #666666); }
        .inline-settings__input { padding: 0.65rem 0.9rem; border: 1px solid #d0d0d0; border-radius: var(--radius-sm, 12px); font-size: 0.95rem; color: var(--text, #333333); font-family: inherit; width: 100%; outline: none; }
        .inline-settings__input:focus { border-color: var(--gold, #c9a96e); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .inline-settings__btn { background: var(--teal, #0b3c3f); color: var(--white, #ffffff); border: none; border-radius: var(--radius-sm, 12px); padding: 0.65rem 1.5rem; font-size: 0.9rem; font-weight: 700; cursor: pointer; transition: all 0.3s; font-family: inherit; width: fit-content; }
        .inline-settings__btn:hover { background: var(--teal-light, #164f52); }
        .inline-settings__toggle { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 0; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); }
        .inline-settings__toggle:last-child { border-bottom: none; }
        .inline-settings__toggle-label { font-weight: 600; color: var(--text, #333333); font-size: 0.95rem; }
        .inline-settings__toggle-desc { font-size: 0.85rem; color: var(--text-light, #666666); }
        .inline-settings__switch { width: 44px; height: 24px; background: #ddd; border-radius: 999px; position: relative; cursor: pointer; transition: background 0.3s; flex-shrink: 0; }
        .inline-settings__switch--on { background: var(--teal, #0b3c3f); }
        .inline-settings__switch-thumb { width: 20px; height: 20px; background: var(--white, #ffffff); border-radius: 50%; position: absolute; top: 2px; left: 2px; transition: transform 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .inline-settings__switch--on .inline-settings__switch-thumb { transform: translateX(20px); }
        .inline-settings__placeholder { color: var(--text-light, #666666); line-height: 1.6; }

        @media (max-width: 768px) {
          .inline-settings { grid-template-columns: 1fr; }
          .inline-settings__sidebar { display: flex; overflow-x: auto; }
          .inline-settings__tab { border-bottom: none; border-right: 1px solid var(--border, rgba(0,0,0,0.06)); white-space: nowrap; }
          .inline-settings__main { padding: 1.25rem; }
        }
      `}</style>

      <div className="inline-settings">
        <aside className="inline-settings__sidebar">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`inline-settings__tab ${activeTab === tab.key ? 'inline-settings__tab--active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </aside>

        <main className="inline-settings__main">
          {activeTab === 'account' && (
            <>
              <h2 className="inline-settings__title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Change Password
              </h2>
              <form className="inline-settings__form" onSubmit={handleSavePassword}>
                <div className="inline-settings__field">
                  <label className="inline-settings__label">Current password</label>
                  <input
                    className="inline-settings__input"
                    type="password"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password"
                  />
                </div>
                <div className="inline-settings__field">
                  <label className="inline-settings__label">New password</label>
                  <input
                    className="inline-settings__input"
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                  />
                </div>
                <div className="inline-settings__field">
                  <label className="inline-settings__label">Confirm new password</label>
                  <input
                    className="inline-settings__input"
                    type="password"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Re-enter new password"
                  />
                </div>
                <button type="submit" className="inline-settings__btn">Update password</button>
              </form>
            </>
          )}

          {activeTab === 'business' && (
            <>
              <h2 className="inline-settings__title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                Business
              </h2>
              <p className="inline-settings__placeholder">
                Business-specific settings such as branch details, operating hours, and tax information can be configured here.
              </p>
            </>
          )}

          {activeTab === 'notifications' && (
            <>
              <h2 className="inline-settings__title">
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
                <div key={key} className="inline-settings__toggle">
                  <div>
                    <div className="inline-settings__toggle-label">{label}</div>
                    <div className="inline-settings__toggle-desc">{desc}</div>
                  </div>
                  <div
                    className={`inline-settings__switch ${notifications[key] ? 'inline-settings__switch--on' : ''}`}
                    onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key] }))}
                    role="switch"
                    aria-checked={!!notifications[key]}
                  >
                    <div className="inline-settings__switch-thumb" />
                  </div>
                </div>
              ))}
            </>
          )}
        </main>
      </div>
    </>
  )
}

export default InlineSettings
