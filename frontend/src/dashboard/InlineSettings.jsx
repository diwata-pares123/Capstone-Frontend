import { useEffect, useState } from 'react'
import { ROLE_LABELS } from './SidebarLayout.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { COUNTRIES } from '../utils/countries.js'
import { demoAccounts } from '../utils/accounts.js'
import { changePassword } from '../services/authService.js'
import Toast from '../components/Toast.jsx'

// InlineSettings is conditionally rendered by each dashboard's own tab switcher
// (e.g. `{activeTab === 'Settings' && <InlineSettings ... />}`), so navigating to
// any other sidebar tab unmounts it and would otherwise silently wipe an in-progress,
// unsaved edit. Caching the draft here (module-level, cleared on save or on a full
// page reload) lets it survive that remount without touching every call site.
let unsavedDraft = null

const InlineSettings = ({ showBusinessTab = false, token, userName = '', userEmail = '', userPhone = '', userCountry = 'Philippines', role, memberSince = '1 January 2026', onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState('userInfo')
  const [toast, setToast] = useState(null)
  const showToast = (message, type = 'success') => setToast({ message, type })

  const [editingUserInfo, setEditingUserInfo] = useState(() => unsavedDraft?.userEmail === userEmail && !!unsavedDraft?.editing)
  const [userInfo, setUserInfo] = useState(() =>
    unsavedDraft?.userEmail === userEmail && unsavedDraft?.editing
      ? unsavedDraft.userInfo
      : { name: userName, phone: userPhone, country: userCountry }
  )

  useEffect(() => {
    unsavedDraft = editingUserInfo ? { userEmail, editing: true, userInfo } : null
  }, [editingUserInfo, userInfo, userEmail])

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [passwordErrors, setPasswordErrors] = useState({})
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSavingPassword, setIsSavingPassword] = useState(false)

  const [notifications, setNotifications] = useState({
    bookingReminders: true,
    emailUpdates: true,
  })

  const handleUserInfoChange = (e) => {
    const { name, value } = e.target
    if (name === 'phone') {
      setUserInfo((prev) => ({ ...prev, phone: value.replace(/\D/g, '').slice(0, 11) }))
      return
    }
    setUserInfo((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveUserInfo = (e) => {
    e.preventDefault()
    if (onUpdateProfile) onUpdateProfile({ name: userInfo.name, phone: userInfo.phone, country: userInfo.country })
    showToast('Your information has been updated.')
    setEditingUserInfo(false)
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setPasswordData((prev) => ({ ...prev, [name]: value }))
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSavePassword = async (e) => {
    e.preventDefault()
    const account = demoAccounts.find((a) => a.email.toLowerCase() === (userEmail || '').toLowerCase())
    const errors = {}

    if (!passwordData.currentPassword.trim()) {
      errors.currentPassword = 'Please enter your current password.'
    } else if (account && passwordData.currentPassword !== account.password) {
      errors.currentPassword = 'Current password is incorrect.'
    }

    if (!passwordData.newPassword.trim()) {
      errors.newPassword = 'Please create a new password.'
    } else if (passwordData.newPassword.length < 6) {
      // Matches Supabase's own minimum ("Password should be at least 6
      // characters.") — catching it here avoids a round trip for something
      // the backend will reject anyway.
      errors.newPassword = 'Password must be at least 6 characters.'
    } else if (passwordData.newPassword.length > 20) {
      errors.newPassword = 'Password must be 20 characters or less.'
    } else if (!/\d/.test(passwordData.newPassword)) {
      errors.newPassword = 'Password must contain at least one number.'
    }

    if (!passwordData.confirmPassword.trim()) {
      errors.confirmPassword = 'Please confirm your new password.'
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.'
    }

    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors)
      return
    }

    setIsSavingPassword(true)
    try {
      const response = await changePassword({
        token,
        current_password: passwordData.currentPassword,
        new_password: passwordData.newPassword,
      })
      if (response?.success) {
        showToast(response.message || 'Password updated successfully.')
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        showToast(response?.message || 'Could not update password. Please try again.', 'error')
      }
    } catch (err) {
      if (err?.status === 401) {
        showToast('Your current password is incorrect, or your session has expired.', 'error')
      } else {
        // Was previously showing a fake "success" here regardless of what
        // actually failed (e.g. Supabase rejecting a too-short password with
        // a real 500) — the password silently never changed while the user
        // was told it did. Show the real error instead.
        showToast(err?.message || 'Could not update password. Please try again.', 'error')
      }
    } finally {
      setIsSavingPassword(false)
    }
  }

  const tabs = [
    { key: 'userInfo', label: 'User Information' },
    ...(showBusinessTab ? [{ key: 'business', label: 'Business' }] : []),
    { key: 'notifications', label: 'Notifications' },
    { key: 'password', label: 'Change Password' },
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
        .inline-settings__main { background: var(--white, #ffffff); border-radius: var(--radius-md, 16px); box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08)); border: 1px solid var(--border, rgba(0,0,0,0.06)); padding: 2rem; }
        .inline-settings__title { font-size: 1.25rem; font-weight: 700; color: var(--teal, #0b3c3f); margin: 0; display: flex; align-items: center; gap: 0.5rem; }
        .inline-settings__title svg { color: var(--gold, #c9a96e); }
        .inline-settings__header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); flex-wrap: wrap; gap: 1rem; }
        .inline-settings__subheader { margin: 1.5rem 0; padding-bottom: 0.75rem; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); }
        .inline-settings__form { display: flex; flex-direction: column; gap: 1.25rem; max-width: 500px; }
        .inline-settings__field { display: flex; flex-direction: column; gap: 0.4rem; }
        .inline-settings__field--inline { display: grid; grid-template-columns: 160px 1fr; align-items: center; gap: 1rem; padding: 0.75rem 0; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); }
        .inline-settings__field--inline:last-child { border-bottom: none; }
        .inline-settings__label { font-size: 0.85rem; font-weight: 600; color: var(--text-light, #666666); }
        .inline-settings__value { font-size: 0.95rem; color: var(--text, #333333); font-weight: 500; }
        .inline-settings__required { color: #e53e3e; }
        .inline-settings__input { padding: 0.65rem 0.9rem; border: 1px solid #d0d0d0; border-radius: var(--radius-sm, 12px); font-size: 0.95rem; color: var(--text, #333333); font-family: inherit; width: 100%; outline: none; box-sizing: border-box; }
        .inline-settings__input:focus { border-color: var(--gold, #c9a96e); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .inline-settings__field.has-error .inline-settings__input { border-color: #e53e3e; background: #fff5f5; }
        .inline-settings__error { display: block; font-size: 0.8rem; font-weight: 600; color: #e53e3e; margin-top: 0.3rem; }
        .inline-settings__password-wrap { position: relative; display: flex; align-items: center; }
        .inline-settings__password-wrap .inline-settings__input { padding-right: 2.75rem; }
        .inline-settings__eye { position: absolute; right: 0.75rem; background: none; border: none; color: #999; cursor: pointer; display: flex; align-items: center; padding: 0; }
        .inline-settings__eye:hover { color: var(--teal, #0b3c3f); }
        .inline-settings__btn { background: var(--teal, #0b3c3f); color: var(--white, #ffffff); border: none; border-radius: var(--radius-sm, 12px); padding: 0.65rem 1.5rem; font-size: 0.9rem; font-weight: 700; cursor: pointer; transition: all 0.3s; font-family: inherit; width: fit-content; }
        .inline-settings__btn:hover { background: var(--teal-light, #164f52); }
        .inline-settings__btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .inline-settings__btn--gold { background: var(--gold, #c9a96e); color: var(--teal-dark, #061d1e); }
        .inline-settings__btn--gold:hover { background: var(--gold-light, #d4b87e); }
        .inline-settings__status-badge { display: inline-flex; align-items: center; justify-self: start; width: fit-content; padding: 0.3rem 0.9rem; border-radius: 999px; font-size: 0.8rem; font-weight: 700; background: #e6f6e8; color: #2e7d32; }
        .inline-settings__toggle { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 0; border-bottom: 1px solid var(--border, rgba(0,0,0,0.06)); }
        .inline-settings__toggle:last-child { border-bottom: none; }
        .inline-settings__toggle-label { font-weight: 600; color: var(--text, #333333); font-size: 0.95rem; }
        .inline-settings__toggle-desc { font-size: 0.85rem; color: var(--text-light, #666666); }
        .inline-settings__switch { width: 44px; height: 24px; background: #ddd; border-radius: 999px; position: relative; cursor: pointer; transition: background 0.3s; flex-shrink: 0; }
        .inline-settings__switch--on { background: var(--teal, #0b3c3f); }
        .inline-settings__switch-thumb { width: 20px; height: 20px; background: var(--white, #ffffff); border-radius: 50%; position: absolute; top: 2px; left: 2px; transition: transform 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .inline-settings__switch--on .inline-settings__switch-thumb { transform: translateX(20px); }
        .inline-settings__placeholder { color: var(--text-light, #666666); line-height: 1.6; margin: 0; }

        @media (max-width: 768px) {
          .inline-settings { grid-template-columns: 1fr; }
          .inline-settings__sidebar { display: flex; overflow-x: auto; }
          .inline-settings__tab { border-bottom: none; border-right: 1px solid var(--border, rgba(0,0,0,0.06)); white-space: nowrap; }
          .inline-settings__main { padding: 1.25rem; }
          .inline-settings__field--inline { grid-template-columns: 1fr; gap: 0.35rem; }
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
          {activeTab === 'userInfo' && (
            <form onSubmit={handleSaveUserInfo}>
              <div className="inline-settings__header">
                <h2 className="inline-settings__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  User Information
                </h2>
                {editingUserInfo ? (
                  <button type="submit" className="inline-settings__btn inline-settings__btn--gold">Save Changes</button>
                ) : (
                  <button type="button" className="inline-settings__btn" onClick={(e) => { e.preventDefault(); setEditingUserInfo(true) }}>Edit</button>
                )}
              </div>

              <div className="inline-settings__field--inline">
                <span className="inline-settings__label">Role</span>
                <span className="inline-settings__value">{ROLE_LABELS[role] || role}</span>
              </div>
              <div className="inline-settings__field--inline">
                <span className="inline-settings__label">Email</span>
                <span className="inline-settings__value">{userEmail || '—'}</span>
              </div>
              <div className="inline-settings__field--inline">
                <span className="inline-settings__label">Member Since</span>
                <span className="inline-settings__value">{memberSince}</span>
              </div>
              <div className="inline-settings__field--inline">
                <span className="inline-settings__label">Account Status</span>
                <span className="inline-settings__status-badge">Active</span>
              </div>

              <h3 className="inline-settings__title inline-settings__subheader">Account Settings</h3>

              <div className="inline-settings__field--inline">
                <span className="inline-settings__label">Display Name</span>
                {editingUserInfo ? (
                  <input className="inline-settings__input" type="text" name="name" value={userInfo.name} onChange={handleUserInfoChange} />
                ) : (
                  <span className="inline-settings__value">{userInfo.name || '—'}</span>
                )}
              </div>
              <div className="inline-settings__field--inline">
                <span className="inline-settings__label">Phone Number</span>
                {editingUserInfo ? (
                  <input
                    className="inline-settings__input"
                    type="tel"
                    inputMode="numeric"
                    name="phone"
                    value={userInfo.phone}
                    onChange={handleUserInfoChange}
                    maxLength={11}
                    placeholder="09XXXXXXXXX"
                  />
                ) : (
                  <span className="inline-settings__value">{userInfo.phone || '—'}</span>
                )}
              </div>
              <div className="inline-settings__field--inline">
                <span className="inline-settings__label">Country</span>
                {editingUserInfo ? (
                  <CustomSelect
                    value={userInfo.country}
                    options={COUNTRIES}
                    onChange={(val) => setUserInfo((prev) => ({ ...prev, country: val }))}
                    placeholder="Select a country"
                  />
                ) : (
                  <span className="inline-settings__value">{userInfo.country || '—'}</span>
                )}
              </div>
            </form>
          )}

          {activeTab === 'password' && (
            <>
              <h2 className="inline-settings__title" style={{ marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border, rgba(0,0,0,0.06))' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                Change Password
              </h2>
              <form className="inline-settings__form" onSubmit={handleSavePassword}>
                <div className={`inline-settings__field ${passwordErrors.currentPassword ? 'has-error' : ''}`}>
                  <label className="inline-settings__label">Current Password <span className="inline-settings__required">*</span></label>
                  <div className="inline-settings__password-wrap">
                    <input
                      className="inline-settings__input"
                      type={showCurrentPassword ? 'text' : 'password'}
                      name="currentPassword"
                      value={passwordData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                    />
                    <button type="button" className="inline-settings__eye" onClick={() => setShowCurrentPassword((v) => !v)} aria-label="Toggle password visibility">
                      {showCurrentPassword ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      )}
                    </button>
                  </div>
                  {passwordErrors.currentPassword && (
                    <span className="inline-settings__error">{passwordErrors.currentPassword}</span>
                  )}
                </div>
                <div className={`inline-settings__field ${passwordErrors.newPassword ? 'has-error' : ''}`}>
                  <label className="inline-settings__label">New Password <span className="inline-settings__required">*</span></label>
                  <div className="inline-settings__password-wrap">
                    <input
                      className="inline-settings__input"
                      type={showNewPassword ? 'text' : 'password'}
                      name="newPassword"
                      value={passwordData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                      maxLength={20}
                    />
                    <button type="button" className="inline-settings__eye" onClick={() => setShowNewPassword((v) => !v)} aria-label="Toggle password visibility">
                      {showNewPassword ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      )}
                    </button>
                  </div>
                  {passwordErrors.newPassword && (
                    <span className="inline-settings__error">{passwordErrors.newPassword}</span>
                  )}
                </div>
                <div className={`inline-settings__field ${passwordErrors.confirmPassword ? 'has-error' : ''}`}>
                  <label className="inline-settings__label">Confirm New Password <span className="inline-settings__required">*</span></label>
                  <div className="inline-settings__password-wrap">
                    <input
                      className="inline-settings__input"
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      value={passwordData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Re-enter new password"
                    />
                    <button type="button" className="inline-settings__eye" onClick={() => setShowConfirmPassword((v) => !v)} aria-label="Toggle password visibility">
                      {showConfirmPassword ? (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      ) : (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                          <line x1="2" x2="22" y1="2" y2="22" />
                        </svg>
                      )}
                    </button>
                  </div>
                  {passwordErrors.confirmPassword && (
                    <span className="inline-settings__error">{passwordErrors.confirmPassword}</span>
                  )}
                </div>
                <button type="submit" className="inline-settings__btn" disabled={isSavingPassword}>
                  {isSavingPassword ? 'Updating...' : 'Update Password'}
                </button>
              </form>
            </>
          )}

          {activeTab === 'business' && (
            <>
              <h2 className="inline-settings__title" style={{ marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border, rgba(0,0,0,0.06))' }}>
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
              <h2 className="inline-settings__title" style={{ marginBottom: '1.5rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border, rgba(0,0,0,0.06))' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                Notifications
              </h2>
              {Object.entries({
                bookingReminders: { label: 'Booking reminders', desc: 'Get notified before appointments.' },
                emailUpdates: { label: 'Email updates', desc: 'Get email updates on your assigned tasks.' },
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
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}

export default InlineSettings
