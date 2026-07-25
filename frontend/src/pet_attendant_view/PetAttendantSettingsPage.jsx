import { useEffect, useMemo, useState } from 'react'

const PetAttendantSettingsPage = ({ role, onLogout, onBack }) => {
  const [activeTab, setActiveTab] = useState('account')
  const [notifications, setNotifications] = useState({
    bookingReminders: true,
    promotions: false,
    smsUpdates: true,
  })

  const [formData, setFormData] = useState({
    email: '',
    name: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const email = useMemo(() => {
    try {
      return sessionStorage.getItem('currentUserEmail') || localStorage.getItem('currentUserEmail') || ''
    } catch {
      return ''
    }
  }, [])

  useEffect(() => {
    // Prefer persisted email, then read display name from active storage.
    try {
      const storedName = sessionStorage.getItem('userName') || localStorage.getItem('userName') || ''
      setFormData((prev) => ({ ...prev, email: prev.email || email, name: storedName }))
    } catch {
      // no-op
    }
  }, [email])

  const handleAccountSave = (e) => {
    e.preventDefault()
    // In this demo, we just persist email/name locally.
    try {
      localStorage.setItem('currentUserEmail', formData.email)
      localStorage.setItem('userName', formData.name)
    } catch {
      // no-op
    }
    alert('Account information updated.')
    if (onBack) onBack()
  }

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
    setFormData((prev) => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }))
  }

  const roleTitle = useMemo(() => {
    if (role === 'pet_groomer') return 'Groomer Settings'
    return 'Attendant Settings'
  }, [role])

  return (
    <>
      <style>{`
        .pet-attendant-settings {
          min-height: 100vh;
          background: var(--cream, #faf8f5);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text, #333333);
        }
        .pet-attendant-settings__header {
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          padding: 1.25rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          min-height: 64px;
          box-shadow: var(--shadow-md, 0 8px 24px rgba(11,60,63,0.12));
        }
        .pet-attendant-settings__title {
          font-size: 1.25rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .pet-attendant-settings__title svg { color: var(--gold, #c9a96e); }
        .pet-attendant-settings__back {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--white, #ffffff);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          white-space: nowrap;
        }
        .pet-attendant-settings__back:hover { background: rgba(255,255,255,0.2); }

        .pet-attendant-settings__container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        .pet-attendant-settings__sidebar {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          overflow: hidden;
        }
        .pet-attendant-settings__tab {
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
        .pet-attendant-settings__tab:last-child { border-bottom: none; }
        .pet-attendant-settings__tab:hover { background: rgba(11,60,63,0.03); color: var(--teal, #0b3c3f); }
        .pet-attendant-settings__tab--active {
          background: rgba(201,169,110,0.12);
          color: var(--teal, #0b3c3f);
          font-weight: 700;
          border-left-color: var(--gold, #c9a96e);
        }

        .pet-attendant-settings__main {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          padding: 2rem;
          min-height: 420px;
        }
        .pet-attendant-settings__section-title {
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

        .pet-attendant-settings__form { max-width: 520px; display: flex; flex-direction: column; gap: 1.25rem; }
        .pet-attendant-settings__field { display: flex; flex-direction: column; gap: 0.4rem; }
        .pet-attendant-settings__label { font-size: 0.85rem; font-weight: 600; color: var(--text-light, #666666); }
        .pet-attendant-settings__input {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm, 12px);
          font-size: 0.95rem;
          color: var(--text, #333333);
          font-family: inherit;
          width: 100%;
          outline: none;
        }
        .pet-attendant-settings__input:focus {
          border-color: var(--gold, #c9a96e);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }

        .pet-attendant-settings__btn {
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          border: none;
          border-radius: var(--radius-sm, 12px);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          width: fit-content;
        }
        .pet-attendant-settings__btn:hover { background: var(--teal-light, #164f52); }

        .pet-attendant-settings__toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 0;
          border-bottom: 1px solid var(--border, rgba(0,0,0,0.06));
        }
        .pet-attendant-settings__toggle:last-child { border-bottom: none; }
        .pet-attendant-settings__toggle-label { font-weight: 600; color: var(--text, #333333); font-size: 0.95rem; }
        .pet-attendant-settings__toggle-desc { font-size: 0.85rem; color: var(--text-light, #666666); }

        .pet-attendant-settings__switch {
          width: 44px;
          height: 24px;
          background: #ddd;
          border-radius: 999px;
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
          flex-shrink: 0;
        }
        .pet-attendant-settings__switch--on { background: var(--teal, #0b3c3f); }
        .pet-attendant-settings__switch-thumb {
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
        .pet-attendant-settings__switch--on .pet-attendant-settings__switch-thumb { transform: translateX(20px); }

        .pet-attendant-settings__logout {
          background: transparent;
          color: #c62828;
          border: 1.5px solid #c62828;
          border-radius: var(--radius-sm, 12px);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          margin-top: 2rem;
        }
        .pet-attendant-settings__logout:hover { background: #c62828; color: var(--white, #ffffff); }

        @media (max-width: 768px) {
          .pet-attendant-settings__container { grid-template-columns: 1fr; padding: 1rem; }
          .pet-attendant-settings__sidebar { display: flex; overflow-x: auto; }
          .pet-attendant-settings__tab { border-bottom: none; border-right: 1px solid var(--border, rgba(0,0,0,0.06)); white-space: nowrap; }
          .pet-attendant-settings__main { padding: 1.25rem; }
        }
      `}</style>

      <div className="pet-attendant-settings">
        <header className="pet-attendant-settings__header">
          <h1 className="pet-attendant-settings__title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            {roleTitle}
          </h1>
          <button className="pet-attendant-settings__back" onClick={onBack}>Back to Dashboard</button>
        </header>

        <div className="pet-attendant-settings__container">
          <aside className="pet-attendant-settings__sidebar">
            {[
              { key: 'account', label: 'Account' },
              { key: 'notifications', label: 'Notifications' },
              { key: 'password', label: 'Change password' },
            ].map((t) => (
              <button
                key={t.key}
                className={`pet-attendant-settings__tab ${activeTab === t.key ? 'pet-attendant-settings__tab--active' : ''}`}
                onClick={() => setActiveTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </aside>

          <main className="pet-attendant-settings__main">
            {activeTab === 'account' && (
              <>
                <h2 className="pet-attendant-settings__section-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  Account information
                </h2>

                <form className="pet-attendant-settings__form" onSubmit={handleAccountSave}>
                  <div className="pet-attendant-settings__field">
                    <label className="pet-attendant-settings__label">Email</label>
                    <input
                      className="pet-attendant-settings__input"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div className="pet-attendant-settings__field">
                    <label className="pet-attendant-settings__label">Display name</label>
                    <input
                      className="pet-attendant-settings__input"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                      placeholder="Your name"
                    />
                  </div>

                  <button type="submit" className="pet-attendant-settings__btn">Save changes</button>
                </form>

                <p style={{ marginTop: '1rem', color: 'var(--text-light, #666)', lineHeight: 1.6 }}>
                  This settings page is standalone for pet attendants/groomers and does not include billing.
                </p>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h2 className="pet-attendant-settings__section-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  Notifications
                </h2>

                <div>
                  {Object.entries({
                    bookingReminders: { label: 'Booking reminders', desc: 'Get notified before appointments.' },
                    promotions: { label: 'Promotions & offers', desc: 'Receive deals and pawrent perks.' },
                    smsUpdates: { label: 'SMS updates', desc: 'Get text updates when your pet is ready.' },
                  }).map(([key, { label, desc }]) => (
                    <div key={key} className="pet-attendant-settings__toggle">
                      <div>
                        <div className="pet-attendant-settings__toggle-label">{label}</div>
                        <div className="pet-attendant-settings__toggle-desc">{desc}</div>
                      </div>
                      <div
                        className={`pet-attendant-settings__switch ${notifications[key] ? 'pet-attendant-settings__switch--on' : ''}`}
                        onClick={() => setNotifications((n) => ({ ...n, [key]: !n[key] }))}
                        role="switch"
                        aria-checked={!!notifications[key]}
                        tabIndex={0}
                      >
                        <div className="pet-attendant-settings__switch-thumb" />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'password' && (
              <>
                <h2 className="pet-attendant-settings__section-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Change password
                </h2>

                <form className="pet-attendant-settings__form" onSubmit={handleSavePassword}>
                  <div className="pet-attendant-settings__field">
                    <label className="pet-attendant-settings__label">Current password</label>
                    <input
                      className="pet-attendant-settings__input"
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="pet-attendant-settings__field">
                    <label className="pet-attendant-settings__label">New password</label>
                    <input
                      className="pet-attendant-settings__input"
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="pet-attendant-settings__field">
                    <label className="pet-attendant-settings__label">Confirm new password</label>
                    <input
                      className="pet-attendant-settings__input"
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Re-enter new password"
                    />
                  </div>
                  <button type="submit" className="pet-attendant-settings__btn">Update password</button>
                </form>
              </>
            )}

            <button className="pet-attendant-settings__logout" onClick={onLogout}>Logout</button>
          </main>
        </div>
      </div>
    </>
  )
}

export default PetAttendantSettingsPage

