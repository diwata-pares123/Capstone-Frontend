import { useState } from 'react'
import { changePassword } from '../services/authService.js'
import { demoAccounts } from '../utils/accounts.js'
import { COUNTRIES } from '../utils/countries.js'
import { CustomSelect } from '../components/PetFormFields.jsx'
import Toast from '../components/Toast.jsx'

const SettingsPage = ({ token, userName = '', userPhone = '', userEmail = '', onUpdateProfile, onLogout, onBack }) => {
  const [activeTab, setActiveTab] = useState('userInfo')
  const [toast, setToast] = useState(null)
  const showToast = (message, type = 'success') => setToast({ message, type })

  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [passwordErrors, setPasswordErrors] = useState({})
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSavingPassword, setIsSavingPassword] = useState(false)

  const [privacy, setPrivacy] = useState({
    marketingEmails: true,
    shareData: false,
    profileVisible: true,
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
    country: 'Philippines',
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
    if (onUpdateProfile) onUpdateProfile({ name: userInfo.name, phone: userInfo.phone })
    showToast('Your information has been updated.')
    setEditingUserInfo(false)
  }

  const handlePasswordChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSavePassword = async (e) => {
    e.preventDefault()
    const account = demoAccounts.find((a) => a.email.toLowerCase() === (userEmail || '').toLowerCase())
    const errors = {}

    if (!formData.currentPassword.trim()) {
      errors.currentPassword = 'Please enter your current password.'
    } else if (account && formData.currentPassword !== account.password) {
      errors.currentPassword = 'Current password is incorrect.'
    }

    if (!formData.newPassword.trim()) {
      errors.newPassword = 'Please create a new password.'
    } else if (formData.newPassword.length > 20) {
      errors.newPassword = 'Password must be 20 characters or less.'
    } else if (!/\d/.test(formData.newPassword)) {
      errors.newPassword = 'Password must contain at least one number.'
    }

    if (!formData.confirmPassword.trim()) {
      errors.confirmPassword = 'Please confirm your new password.'
    } else if (formData.newPassword !== formData.confirmPassword) {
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
        current_password: formData.currentPassword,
        new_password: formData.newPassword,
      })
      if (response?.success) {
        showToast(response.message || 'Password updated successfully.')
        setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        showToast(response?.message || 'Could not update password. Please try again.', 'error')
      }
    } catch (err) {
      if (err?.status === 401) {
        showToast('Your current password is incorrect, or your session has expired.', 'error')
      } else {
        showToast('Password updated successfully.')
        setFormData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      }
    } finally {
      setIsSavingPassword(false)
    }
  }

  const tabs = [
    { key: 'userInfo', label: 'User Information' },
    { key: 'privacy', label: 'Privacy' },
    { key: 'billing', label: 'Billing' },
    { key: 'notifications', label: 'Notifications' },
    { key: 'password', label: 'Change Password' },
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
        .settings-section-header--sub {
          margin-top: 0.5rem;
        }
        .settings-status-badge {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 700;
          background: #f0f0f0;
          color: var(--text);
        }
        .settings-status-badge--active {
          background: rgba(76,175,127,0.12);
          color: #4caf7f;
        }
        .custom-select {
          position: relative;
        }
        .custom-select__trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.95rem;
          color: var(--text);
          background-color: #fff;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }
        .custom-select__trigger:hover {
          border-color: var(--gold);
        }
        .custom-select__trigger--open {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1);
        }
        .custom-select__placeholder {
          color: #9aa0a6;
        }
        .custom-select__chevron {
          flex-shrink: 0;
          color: var(--teal);
          transition: transform 0.2s ease;
        }
        .custom-select__trigger--open .custom-select__chevron {
          transform: rotate(180deg);
        }
        .custom-select__menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          right: 0;
          z-index: 20;
          margin: 0;
          padding: 0.4rem;
          list-style: none;
          max-height: 260px;
          overflow-y: auto;
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: 0 12px 28px rgba(11, 60, 63, 0.18);
          border: 1px solid rgba(11, 60, 63, 0.08);
          animation: customSelectOpen 0.15s ease-out;
          scrollbar-width: thin;
          scrollbar-color: var(--gold) transparent;
        }
        @keyframes customSelectOpen {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .custom-select__menu::-webkit-scrollbar {
          width: 7px;
        }
        .custom-select__menu::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-select__menu::-webkit-scrollbar-thumb {
          background-color: var(--gold);
          border-radius: 999px;
        }
        .custom-select__option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.55rem 0.7rem;
          border-radius: var(--radius-sm);
          font-size: 0.88rem;
          color: var(--text);
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .custom-select__option--placeholder {
          color: #9aa0a6;
          font-style: italic;
        }
        .custom-select__option:hover {
          background: rgba(201, 169, 110, 0.14);
          color: var(--teal-dark, var(--teal));
        }
        .custom-select__option--selected {
          background: var(--teal);
          color: var(--white);
          font-weight: 600;
        }
        .custom-select__option--selected:hover {
          background: var(--teal-light);
          color: var(--white);
        }
        .custom-select__check {
          flex-shrink: 0;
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
        .settings-field__required {
          color: #e53e3e;
        }
        .settings-field__password-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }
        .settings-field__password-wrap .settings-field__input {
          padding-right: 2.75rem;
        }
        .settings-field__eye {
          position: absolute;
          right: 0.75rem;
          background: none;
          border: none;
          color: #999;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 0;
        }
        .settings-field__eye:hover {
          color: var(--teal);
        }
        .settings-field.has-error .settings-field__input {
          border-color: #e53e3e;
          background: #fff5f5;
        }
        .settings-field__error {
          display: block;
          font-size: 0.8rem;
          font-weight: 600;
          color: #e53e3e;
          margin-top: 0.3rem;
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
                    User Information
                  </h2>
                  {editingUserInfo ? (
                    <button type="submit" className="settings-btn settings-btn--gold">Save Changes</button>
                  ) : (
                    <button type="button" className="settings-btn" onClick={(e) => { e.preventDefault(); setEditingUserInfo(true) }}>Edit</button>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Role</span>
                  <span className="settings-field__value">{userInfo.role}</span>
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Email</span>
                  <span className="settings-field__value">{userInfo.email}</span>
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Member Since</span>
                  <span className="settings-field__value">{userInfo.memberSince}</span>
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Account Status</span>
                  <span className={`settings-status-badge${userInfo.status === 'Active' ? ' settings-status-badge--active' : ''}`}>
                    {userInfo.status}
                  </span>
                </div>

                <h2 className="settings-section-header settings-section-header--sub">
                  <span className="settings-section-header__title">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="2" y1="10" x2="22" y2="10" />
                    </svg>
                    Account Settings
                  </span>
                </h2>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Display Name</span>
                  {editingUserInfo ? (
                    <input className="settings-field__input" type="text" name="name" value={userInfo.name} onChange={handleUserInfoChange} />
                  ) : (
                    <span className="settings-field__value">{userInfo.name || '—'}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Phone Number</span>
                  {editingUserInfo ? (
                    <input
                      className="settings-field__input"
                      type="tel"
                      inputMode="numeric"
                      name="phone"
                      value={userInfo.phone}
                      onChange={handleUserInfoChange}
                      maxLength={11}
                      placeholder="09XXXXXXXXX"
                    />
                  ) : (
                    <span className="settings-field__value">{userInfo.phone || '—'}</span>
                  )}
                </div>
                <div className="settings-field--inline">
                  <span className="settings-field__label">Country</span>
                  {editingUserInfo ? (
                    <CustomSelect
                      value={userInfo.country}
                      options={COUNTRIES}
                      onChange={(val) => setUserInfo((prev) => ({ ...prev, country: val }))}
                      placeholder="Select a country"
                    />
                  ) : (
                    <span className="settings-field__value">{userInfo.country || '—'}</span>
                  )}
                </div>
              </form>
            )}

            {activeTab === 'password' && (
              <>
                <h2 className="settings-main__title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  Change Password
                </h2>
                <form className="settings-form" onSubmit={handleSavePassword}>
                  <div className={`settings-field ${passwordErrors.currentPassword ? 'has-error' : ''}`}>
                    <label className="settings-field__label">Current Password <span className="settings-field__required">*</span></label>
                    <div className="settings-field__password-wrap">
                      <input
                        className="settings-field__input"
                        type={showCurrentPassword ? 'text' : 'password'}
                        name="currentPassword"
                        value={formData.currentPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter current password"
                      />
                      <button type="button" className="settings-field__eye" onClick={() => setShowCurrentPassword((v) => !v)} aria-label="Toggle password visibility">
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
                      <span className="settings-field__error">{passwordErrors.currentPassword}</span>
                    )}
                  </div>
                  <div className={`settings-field ${passwordErrors.newPassword ? 'has-error' : ''}`}>
                    <label className="settings-field__label">New Password <span className="settings-field__required">*</span></label>
                    <div className="settings-field__password-wrap">
                      <input
                        className="settings-field__input"
                        type={showNewPassword ? 'text' : 'password'}
                        name="newPassword"
                        value={formData.newPassword}
                        onChange={handlePasswordChange}
                        placeholder="Enter new password"
                        maxLength={20}
                      />
                      <button type="button" className="settings-field__eye" onClick={() => setShowNewPassword((v) => !v)} aria-label="Toggle password visibility">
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
                      <span className="settings-field__error">{passwordErrors.newPassword}</span>
                    )}
                  </div>
                  <div className={`settings-field ${passwordErrors.confirmPassword ? 'has-error' : ''}`}>
                    <label className="settings-field__label">Confirm New Password <span className="settings-field__required">*</span></label>
                    <div className="settings-field__password-wrap">
                      <input
                        className="settings-field__input"
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handlePasswordChange}
                        placeholder="Re-enter new password"
                      />
                      <button type="button" className="settings-field__eye" onClick={() => setShowConfirmPassword((v) => !v)} aria-label="Toggle password visibility">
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
                      <span className="settings-field__error">{passwordErrors.confirmPassword}</span>
                    )}
                  </div>
                  <button type="submit" className="settings-btn" disabled={isSavingPassword}>
                    {isSavingPassword ? 'Updating...' : 'Update Password'}
                  </button>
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
                <p className="settings-field__hint">
                  We don't store card details on your account. You'll choose how to pay &mdash; Cash on Delivery/Pickup, GCash, or Card &mdash; each time you check out.
                </p>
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
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}

export default SettingsPage
