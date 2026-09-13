import { useState } from 'react'
import { changePassword } from '../services/authService.js'

const SettingsPage = ({ token, userName = '', userPhone = '', userEmail = '', onUpdateProfile, onLogout, onBack }) => {
  const [activeTab, setActiveTab] = useState('userInfo')
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [privacy, setPrivacy] = useState({
    marketingEmails: true,
    shareData: false,
    profileVisible: true,
  })
  const [billing, setBilling] = useState({
    cardName: userName,
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [notifications, setNotifications] = useState({
    bookingReminders: true,
    promotions: false,
    smsUpdates: true,
  })
  const [editingUserInfo, setEditingUserInfo] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [userInfo, setUserInfo] = useState({
    name: userName,
    phone: userPhone,
    role: 'Customer',
    email: userEmail || 'user@gmail.com',
    memberSince: '21 June 2026',
    status: 'Active',
    address: 'Makati City, Philippines',
  })

  const handleUserInfoChange = (e) => {
    const { name, value } = e.target
    setUserInfo((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveUserInfo = (e) => {
    e.preventDefault()
    if (onUpdateProfile) onUpdateProfile({ name: userInfo.name, phone: userInfo.phone })
    alert('User information updated.')
    setEditingUserInfo(false)
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSavePassword = async (e) => {
    e.preventDefault()
    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      alert('Please fill in all password fields.')
      return
    }
    if (formData.newPassword !== formData.confirmPassword) {
      alert('New passwords do not match.')
      return
    }

    try {
      const response = await changePassword({
        token,
        current_password: formData.currentPassword,
        new_password: formData.newPassword,
      })
      if (response?.success) {
        alert(response.message || 'Password updated successfully.')
        setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        alert(response?.message || 'Could not update password. Please try again.')
      }
    } catch (err) {
      if (err?.status === 401) {
        alert('Your current password is incorrect, or your session has expired. Please try again.')
      } else if (err?.status === 400) {
        alert('Please fill in both your current and new password.')
      } else {
        alert(err?.message || 'Something went wrong updating your password. Please try again.')
      }
    }
  }

  const tabs = [
    { key: 'userInfo', label: 'User information' },
    { key: 'account', label: 'Account settings' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'billing', label: 'Billing' },
    { key: 'notifications', label: 'Notifications' },
    { key: 'password', label: 'Change password' },
  ]

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11, 60, 63, 0.08);
          --shadow-md: 0 8px 24px rgba(11, 60, 63, 0.12);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .settings-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }
        .settings-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 3rem 2rem 4rem;
          text-align: center;
          overflow: hidden;
        }
        .settings-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .settings-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }
        .settings-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }
        .settings-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }
        .settings-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }
        .settings-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }
        .settings-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }
        .settings-hero__title span {
          color: var(--gold);
        }
        .settings-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.85);
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.6;
        }
        .settings-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 2rem;
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        .settings-sidebar {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .settings-sidebar__item {
          width: 100%;
          text-align: left;
          padding: 0.85rem 1.25rem;
          border: none;
          background: transparent;
          color: var(--text);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border-bottom: 1px solid var(--border);
          position: relative;
        }
        .settings-sidebar__item:last-child {
          border-bottom: none;
        }
        .settings-sidebar__item:hover {
          background: rgba(11,60,63,0.03);
          color: var(--teal);
        }
        .settings-sidebar__item--active {
          background: rgba(201,169,110,0.12);
          color: var(--teal);
          font-weight: 700;
          border-left: 4px solid var(--gold);
        }
        .settings-sidebar__footer {
          margin-top: auto;
          padding: 1rem;
          border-top: 1px solid var(--border);
        }
        .settings-sidebar__logout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          padding: 0.75rem;
          background: transparent;
          border: 1.5px solid #c62828;
          border-radius: var(--radius-sm);
          color: #c62828;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }
        .settings-sidebar__logout:hover {
          background: #c62828;
          color: var(--white);
        }
        .settings-main {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 2rem;
        }
        .settings-main__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .settings-main__title svg {
          color: var(--gold);
        }
        .settings-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
          flex-wrap: wrap;
          gap: 1rem;
        }
        .settings-section-header__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0;
        }
        .settings-section-header__title svg {
          color: var(--gold);
        }
        .settings-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          max-width: 500px;
        }
        .settings-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }
        .settings-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .settings-field--inline {
          display: grid;
          grid-template-columns: 160px 1fr;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--border);
        }
        .settings-field--inline:last-child {
          border-bottom: none;
        }
        .settings-field__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-light);
        }
        .settings-field__hint {
          font-size: 0.85rem;
          color: var(--text-light);
          margin-bottom: 1rem;
        }
        .settings-field__value {
          font-size: 0.95rem;
          color: var(--text);
          font-weight: 500;
        }
        .settings-field__input {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-size: 0.95rem;
          color: var(--text);
          font-family: inherit;
          width: 100%;
        }
        .settings-field__input:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }
        .settings-field__select {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-size: 0.95rem;
          color: var(--text);
          font-family: inherit;
          background: #fff;
          width: 100%;
        }
        .settings-btn {
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: var(--radius-sm);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          width: fit-content;
        }
        .settings-btn:hover {
          background: var(--teal-light);
        }
        .settings-btn--gold {
          background: var(--gold);
          color: var(--teal-dark);
        }
        .settings-btn--gold:hover {
          background: var(--gold-light);
        }
        .settings-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 0;
          border-bottom: 1px solid var(--border);
        }
        .settings-toggle:last-child {
          border-bottom: none;
        }
        .settings-toggle__label {
          font-weight: 600;
          color: var(--text);
          font-size: 0.95rem;
        }
        .settings-toggle__desc {
          font-size: 0.85rem;
          color: var(--text-light);
        }
        .settings-switch {
          width: 44px;
          height: 24px;
          background: #ddd;
          border-radius: 999px;
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
          flex-shrink: 0;
        }
        .settings-switch--on {
          background: var(--teal);
        }
        .settings-switch__thumb {
          width: 20px;
          height: 20px;
          background: var(--white);
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: 2px;
          transition: transform 0.3s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .settings-switch--on .settings-switch__thumb {
          transform: translateX(20px);
        }
        .logout-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .logout-modal__card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 2rem;
          max-width: 380px;
          width: 90%;
          text-align: center;
        }
        .logout-modal__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.75rem;
        }
        .logout-modal__text {
          font-size: 0.95rem;
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }
        .logout-modal__actions {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }
        .logout-modal__btn {
          padding: 0.65rem 1.5rem;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          border: none;
        }
        .logout-modal__btn--cancel {
          background: #f0f0f0;
          color: var(--text);
        }
        .logout-modal__btn--cancel:hover {
          background: #e0e0e0;
        }
        .logout-modal__btn--confirm {
          background: #c62828;
          color: var(--white);
        }
        .logout-modal__btn--confirm:hover {
          background: #a91d2a;
        }
        @media (max-width: 768px) {
          .settings-hero { padding: 2.5rem 1.25rem 3rem; }
          .settings-hero__title { font-size: 2rem; }
          .settings-hero__subtitle { font-size: 0.95rem; }
          .settings-hero__back { left: 1rem; top: 1rem; padding: 0.35rem 0.85rem; font-size: 0.8rem; }
          .settings-container {
            grid-template-columns: 1fr;
            padding: 1rem;
          }
          .settings-sidebar {
            display: flex;
            overflow-x: auto;
          }
          .settings-sidebar__item {
            border-bottom: none;
            border-right: 1px solid var(--border);
            white-space: nowrap;
          }
          .settings-main { padding: 1.25rem; }
          .settings-section-header { align-items: flex-start; }
          .settings-row {
            grid-template-columns: 1fr;
          }
          .settings-field--inline {
            grid-template-columns: 1fr;
            gap: 0.35rem;
          }
          .settings-profile-header {
            flex-direction: column;
            align-items: flex-start;
            text-align: center;
          }
        }
        @media (max-width: 480px) {
          .settings-hero__title { font-size: 1.65rem; }
          .settings-hero__label { font-size: 0.75rem; padding: 0.4rem 0.85rem; }
          .settings-main__title { font-size: 1.05rem; }
          .settings-section-header__title { font-size: 1.05rem; }
          .settings-btn { padding: 0.55rem 1rem; font-size: 0.85rem; }
        }
      `}</style>

      <div className="settings-page">
        <header className="settings-hero">
          <div className="settings-hero__bg">
            <div className="settings-hero__blob settings-hero__blob--1" />
            <div className="settings-hero__blob settings-hero__blob--2" />
          </div>
          <div className="settings-hero__content">
            <div className="settings-hero__label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
              </svg>
              Account
            </div>
            <h1 className="settings-hero__title">
              Your <span>Settings</span>
            </h1>
            <p className="settings-hero__subtitle">
              Manage your account details, privacy preferences, and notification settings.
            </p>
          </div>
        </header>

        <div className="settings-container">
          <aside className="settings-sidebar">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`settings-sidebar__item ${activeTab === tab.key ? 'settings-sidebar__item--active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
            <div className="settings-sidebar__footer">
              <button className="settings-sidebar__logout" onClick={() => setShowLogoutConfirm(true)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                Logout
              </button>
            </div>
          </aside>

          <main className="settings-main">
            {activeTab === 'userInfo' && (
              <form id="userInfoForm" onSubmit={handleSaveUserInfo}>
                <div className="settings-section-header">
                  <h2 className="settings-section-header__title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    User information
                  </h2>
                  {editingUserInfo ? (
                    <button type="submit" className="settings-btn settings-btn--gold">Save changes</button>
                  ) : (
                    <button type="button" className="settings-btn" onClick={(e) => { e.preventDefault(); setEditingUserInfo(true) }}>Edit</button>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Full name</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="text" name="name" value={userInfo.name} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.name || '—'}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Phone number</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="tel" name="phone" value={userInfo.phone} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.phone || '—'}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Role</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="text" name="role" value={userInfo.role} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.role}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Email</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="email" name="email" value={userInfo.email} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.email}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Member since</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="text" name="memberSince" value={userInfo.memberSince} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.memberSince}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Account status</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="text" name="status" value={userInfo.status} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.status}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Address</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="text" name="address" value={userInfo.address} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.address}</span>
                  )}
                </div>
              </form>
            )}

            {activeTab === 'account' && (
              <>
                <h2 className="settings-main__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  Account settings
                </h2>
                <p className="settings-field__hint">
                  Your display name and phone number are managed under the <strong>User information</strong> tab.
                </p>
                <form className="settings-form" onSubmit={(e) => { e.preventDefault(); alert('Account updated.') }}>
                  <div className="settings-field">
                    <label className="settings-field__label">Country</label>
                    <select className="settings-field__select">
                      <option>Philippines</option>
                      <option>United States</option>
                      <option>United Kingdom</option>
                    </select>
                  </div>
                  <button type="submit" className="settings-btn">Save changes</button>
                </form>
              </>
            )}

            {activeTab === 'password' && (
              <>
                <h2 className="settings-main__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Change password
                </h2>
                <form className="settings-form" onSubmit={handleSavePassword}>
                  <div className="settings-field">
                    <label className="settings-field__label">Current password</label>
                    <input
                      className="settings-field__input"
                      type="password"
                      name="currentPassword"
                      value={formData.currentPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter current password"
                    />
                  </div>
                  <div className="settings-field">
                    <label className="settings-field__label">New password</label>
                    <input
                      className="settings-field__input"
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="settings-field">
                    <label className="settings-field__label">Confirm new password</label>
                    <input
                      className="settings-field__input"
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handlePasswordChange}
                      placeholder="Re-enter new password"
                    />
                  </div>
                  <button type="submit" className="settings-btn">Update password</button>
                </form>
              </>
            )}

            {activeTab === 'privacy' && (
              <>
                <h2 className="settings-main__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Privacy
                </h2>
                <div className="settings-toggle">
                  <div>
                    <div className="settings-toggle__label">Marketing emails</div>
                    <div className="settings-toggle__desc">Receive offers and newsletters.</div>
                  </div>
                  <div
                    className={`settings-switch ${privacy.marketingEmails ? 'settings-switch--on' : ''}`}
                    onClick={() => setPrivacy((p) => ({ ...p, marketingEmails: !p.marketingEmails }))}
                  >
                    <div className="settings-switch__thumb" />
                  </div>
                </div>
                <div className="settings-toggle">
                  <div>
                    <div className="settings-toggle__label">Share usage data</div>
                    <div className="settings-toggle__desc">Help us improve with anonymous data.</div>
                  </div>
                  <div
                    className={`settings-switch ${privacy.shareData ? 'settings-switch--on' : ''}`}
                    onClick={() => setPrivacy((p) => ({ ...p, shareData: !p.shareData }))}
                  >
                    <div className="settings-switch__thumb" />
                  </div>
                </div>
                <div className="settings-toggle">
                  <div>
                    <div className="settings-toggle__label">Public profile</div>
                    <div className="settings-toggle__desc">Allow others to see your profile.</div>
                  </div>
                  <div
                    className={`settings-switch ${privacy.profileVisible ? 'settings-switch--on' : ''}`}
                    onClick={() => setPrivacy((p) => ({ ...p, profileVisible: !p.profileVisible }))}
                  >
                    <div className="settings-switch__thumb" />
                  </div>
                </div>
              </>
            )}

            {activeTab === 'billing' && (
              <>
                <h2 className="settings-main__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  Billing
                </h2>
                <form className="settings-form" onSubmit={(e) => { e.preventDefault(); alert('Payment method saved.') }}>
                  <div className="settings-field">
                    <label className="settings-field__label">Cardholder name</label>
                    <input
                      className="settings-field__input"
                      type="text"
                      value={billing.cardName}
                      onChange={(e) => setBilling((b) => ({ ...b, cardName: e.target.value }))}
                      placeholder="e.g. Maria Santos"
                    />
                  </div>
                  <div className="settings-field">
                    <label className="settings-field__label">Card number</label>
                    <input
                      className="settings-field__input"
                      type="text"
                      value={billing.cardNumber}
                      onChange={(e) => setBilling((b) => ({ ...b, cardNumber: e.target.value }))}
                      placeholder="0000 0000 0000 0000"
                    />
                  </div>
                  <div className="settings-row">
                    <div className="settings-field">
                      <label className="settings-field__label">Expiry</label>
                      <input
                        className="settings-field__input"
                        type="text"
                        value={billing.expiry}
                        onChange={(e) => setBilling((b) => ({ ...b, expiry: e.target.value }))}
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="settings-field">
                      <label className="settings-field__label">CVV</label>
                      <input
                        className="settings-field__input"
                        type="text"
                        value={billing.cvv}
                        onChange={(e) => setBilling((b) => ({ ...b, cvv: e.target.value }))}
                        placeholder="123"
                      />
                    </div>
                  </div>
                  <button type="submit" className="settings-btn settings-btn--gold">Save payment method</button>
                </form>
              </>
            )}

            {activeTab === 'notifications' && (
              <>
                <h2 className="settings-main__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  Notifications
                </h2>
                <div className="settings-toggle">
                  <div>
                    <div className="settings-toggle__label">Booking reminders</div>
                    <div className="settings-toggle__desc">Get notified before appointments.</div>
                  </div>
                  <div
                    className={`settings-switch ${notifications.bookingReminders ? 'settings-switch--on' : ''}`}
                    onClick={() => setNotifications((n) => ({ ...n, bookingReminders: !n.bookingReminders }))}
                  >
                    <div className="settings-switch__thumb" />
                  </div>
                </div>
                <div className="settings-toggle">
                  <div>
                    <div className="settings-toggle__label">Promotions & offers</div>
                    <div className="settings-toggle__desc">Receive deals and pawrent perks.</div>
                  </div>
                  <div
                    className={`settings-switch ${notifications.promotions ? 'settings-switch--on' : ''}`}
                    onClick={() => setNotifications((n) => ({ ...n, promotions: !n.promotions }))}
                  >
                    <div className="settings-switch__thumb" />
                  </div>
                </div>
                <div className="settings-toggle">
                  <div>
                    <div className="settings-toggle__label">Email updates</div>
                    <div className="settings-toggle__desc">Get email updates when your pet is ready.</div>
                  </div>
                  <div
                    className={`settings-switch ${notifications.smsUpdates ? 'settings-switch--on' : ''}`}
                    onClick={() => setNotifications((n) => ({ ...n, smsUpdates: !n.smsUpdates }))}
                  >
                    <div className="settings-switch__thumb" />
                  </div>
                </div>
              </>
            )}

            {showLogoutConfirm && (
              <div className="logout-modal" onClick={() => setShowLogoutConfirm(false)}>
                <div className="logout-modal__card" onClick={(e) => e.stopPropagation()}>
                  <h3 className="logout-modal__title">Are you sure?</h3>
                  <p className="logout-modal__text">Do you really want to log out of your account?</p>
                  <div className="logout-modal__actions">
                    <button className="logout-modal__btn logout-modal__btn--cancel" onClick={() => setShowLogoutConfirm(false)}>Cancel</button>
                    <button className="logout-modal__btn logout-modal__btn--confirm" onClick={onLogout}>Logout</button>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </>
  )
}

export default SettingsPage
