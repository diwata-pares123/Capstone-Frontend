import { useState, useEffect } from 'react'
import { authenticate } from '../utils/accounts.js'
import { login as loginApi, forgotPassword } from '../services/authService.js'
import { supabase } from '../services/supabaseClient.js'

// `notice`: an info message shown above the form, e.g. "Your session expired"
const LoginPage = ({ accounts = [], onSwitchToSignUp, onSwitchToLanding, onLoginSuccess, notice = '' }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotError, setForgotError] = useState('')
  const [forgotSubmitted, setForgotSubmitted] = useState(false)
  const [forgotSubmitting, setForgotSubmitting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const hasError = Object.values(fieldErrors).some(Boolean)
    if (!hasError) return undefined
    const timer = setTimeout(() => {
      setFieldErrors({ email: '', password: '' })
    }, 2000)
    return () => clearTimeout(timer)
  }, [fieldErrors])

  const clearFieldError = (field) => {
    setFieldErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const errors = { email: '', password: '' }
    if (!email.trim()) errors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email.'
    if (!password.trim()) errors.password = 'Please enter your password.'
    setFieldErrors(errors)
    return !errors.email && !errors.password
  }

  const mapRoleId = (roleId) => {
    switch (roleId) {
      case 1: return 'bussowner'
      case 2: return 'frontdesk'
      case 3: return 'grommer_attendant'
      case 4: return 'pet_owner'
      case 5: return 'manager'
      default: return 'landing'
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    try {
      const response = await loginApi({ email, password })
      if (response?.success && response.data?.access_token) {
        const user = response.data.user || {}
        onLoginSuccess(
          {
            role: mapRoleId(user.role_id),
            name: user.name || '',
            email: user.email || '',
            phone: user.phone || '',
            token: response.data.access_token,
            refreshToken: response.data.refresh_token || '',
            authProvider: 'password',
            userId: user.user_id || '',
            specialization: user.specialization || null,
            created_at: user.created_at || '',
          },
          rememberMe
        )
        return
      }
    } catch (err) {
      // Fall through to local demo auth so the app still works offline
    }

    // Local fallback
    if (onLoginSuccess) {
      const account = authenticate(email, password, accounts)
      if (account) {
        onLoginSuccess(account, rememberMe)
      } else {
        setFieldErrors({ email: '', password: 'Invalid email or password.' })
      }
    }
  }

  const handleGoogleSignIn = async () => {
    if (!supabase) {
      alert('Google Sign-In is not configured yet. Please contact support.')
      return
    }
    try {
      // GAP FIX: App.jsx's onAuthStateChange listener is global and fires
      // on every page load, including pages that have nothing to do with
      // Google sign-in -- a stale Supabase session left in the browser can
      // auto-fire SIGNED_IN there on its own. This flag is the only way
      // that listener can tell "the user just clicked this button" apart
      // from "the browser silently restored an old session" -- sessionStorage
      // so it doesn't survive into a later, unrelated tab/session.
      sessionStorage.setItem('googleSignInIntent', '1')
      await supabase.auth.signInWithOAuth({ provider: 'google' })
      // On success this redirects away to Google; App.jsx picks up the
      // returning session and completes the sync with the Gateway.
    } catch (err) {
      sessionStorage.removeItem('googleSignInIntent')
      alert('Could not start Google Sign-In. Please try again.')
    }
  }

  const openForgotModal = () => {
    setForgotEmail('')
    setForgotError('')
    setForgotSubmitted(false)
    setForgotSubmitting(false)
    setShowForgotModal(true)
  }

  const closeForgotModal = () => {
    setShowForgotModal(false)
  }

  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    if (!forgotEmail.trim()) {
      setForgotError('Please enter your email.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail.trim())) {
      setForgotError('Please enter a valid email.')
      return
    }
    setForgotError('')
    setForgotSubmitting(true)
    try {
      // The backend's own response never reveals whether this email matched
      // a real account (deliberate -- same message either way), so there's
      // nothing to branch on here: any resolved response means "show the
      // generic success screen." Only a genuine network failure falls
      // through to a visible error instead.
      await forgotPassword({ email: forgotEmail.trim() })
      setForgotSubmitted(true)
    } catch {
      setForgotError('Could not send the reset link right now. Please try again.')
    } finally {
      setForgotSubmitting(false)
    }
  }

  const features = [
    { icon: 'home', text: 'Boutique Stays' },
    { icon: 'heart', text: 'Professional Care' },
    { icon: 'smile', text: 'Happy Tails' },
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

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }

        .login-page {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          font-family: 'Poppins', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* Left Panel */
        .login-page__left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 2rem;
          position: relative;
          z-index: 1;
          overflow: hidden;
        }

        .login-page__blobs {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .login-page__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
        }

        .login-page__blob--1 {
          width: 350px; height: 350px;
          background: var(--gold);
          top: -10%; right: -10%;
          animation: float 8s ease-in-out infinite;
        }

        .login-page__blob--2 {
          width: 280px; height: 280px;
          background: var(--white);
          bottom: -10%; left: -10%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .login-page__blob--3 {
          width: 200px; height: 200px;
          background: var(--gold-light);
          top: 40%; left: 20%;
          animation: float 12s ease-in-out infinite;
          opacity: 0.08;
        }

        .login-page__logo-wrap {
          text-align: center;
          animation: fadeInUp 0.8s ease-out;
        }

        .login-page__logo {
          max-width: 280px;
          width: 100%;
          height: auto;
          filter: drop-shadow(0 12px 32px rgba(0,0,0,0.25));
          margin-bottom: 1.5rem;
        }

        .login-page__tagline {
          font-size: 1.35rem;
          font-weight: 600;
          font-style: italic;
          color: var(--gold);
          letter-spacing: 0.5px;
          margin-bottom: 2rem;
          text-shadow: 0 2px 12px rgba(0,0,0,0.2);
        }

        .login-page__features {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .login-page__feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          padding: 0.6rem 1rem;
          border-radius: 999px;
          color: rgba(255,255,255,0.85);
          font-size: 0.85rem;
          font-weight: 500;
          backdrop-filter: blur(4px);
        }

        .login-page__feature svg {
          width: 16px;
          height: 16px;
          color: var(--gold);
        }

        /* Right Panel */
        .login-page__right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
          position: relative;
          z-index: 1;
        }

        .login-page__card {
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 28px;
          padding: 3rem 2.5rem;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255,255,255,0.15) inset;
          position: relative;
          border: 1px solid rgba(255,255,255,0.3);
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .login-page__card.is-loaded {
          opacity: 1;
          transform: translateY(0);
        }


        .login-page__back {
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          width: 40px;
          height: 40px;
          background: var(--cream);
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal);
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .login-page__back:hover {
          transform: translateX(-3px) scale(1.05);
          background: var(--gold);
          color: var(--white);
          box-shadow: 0 4px 14px rgba(201, 169, 110, 0.35);
        }

        .login-page__header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-page__title {
          color: var(--teal);
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.35rem;
          letter-spacing: -0.5px;
        }

        .login-page__subtitle {
          color: #888;
          font-size: 0.95rem;
          font-weight: 400;
        }

        .login-page__form {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        /* Floating Label Inputs */
        .login-page__field {
          position: relative;
          margin-bottom: 1.1rem;
        }

        .login-page__field-inner {
          display: flex;
          align-items: center;
          background: var(--cream);
          border-radius: 14px;
          padding: 0.75rem 1rem;
          border: 1.5px solid transparent;
          transition: all 0.3s;
        }

        .login-page__field:focus-within .login-page__field-inner {
          border-color: var(--gold);
          box-shadow: 0 0 0 4px rgba(201,169,110,0.12);
          background: #fff;
        }

        .login-page__field-icon {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          transition: color 0.3s;
        }

        .login-page__field:focus-within .login-page__field-icon {
          color: var(--gold);
        }

        .login-page__field-input {
          border: none;
          background: transparent;
          outline: none;
          flex: 1;
          margin-left: 0.75rem;
          font-size: 1rem;
          color: #333;
          padding: 0.25rem 0;
        }

        .login-page__field-input::placeholder {
          color: #bbb;
        }

        .login-page__field-toggle {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          cursor: pointer;
          transition: color 0.2s;
        }

        .login-page__field-toggle:hover {
          color: var(--teal);
        }

        .login-page__field-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.35rem;
          margin-left: 0.25rem;
          display: block;
        }

        .login-page__field-label .required {
          color: #e53e3e;
          margin-left: 0.15rem;
        }

        /* Error */
        .login-page__field.has-error .login-page__field-inner {
          border-color: #e53e3e;
          background: #fff5f5;
        }

        .login-page__field.has-error .login-page__field-icon {
          color: #e53e3e;
        }

        .login-page__field-error {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: #e53e3e;
          font-size: 0.8rem;
          font-weight: 600;
          margin-top: 0.35rem;
          margin-left: 0.25rem;
        }

        .login-page__field-error-icon {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }

        .login-page__form-error-summary {
          background: #fff5f5;
          color: #e53e3e;
          padding: 0.75rem 1rem;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 0.75rem;
          border: 1px solid #e53e3e;
        }

        /* Remember Me */
        .login-page__remember {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          margin-top: 0.25rem;
        }

        .login-page__remember-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          color: #666;
          cursor: pointer;
          font-weight: 500;
        }

        .login-page__checkbox {
          width: 18px;
          height: 18px;
          accent-color: var(--teal);
          cursor: pointer;
        }

        .login-page__forgot {
          color: var(--teal-light);
          text-decoration: underline;
          font-size: 0.9rem;
          transition: color 0.2s;
          font-weight: 600;
          /* 21px-tall link was too small to tap on phones */
          display: inline-flex;
          align-items: center;
          min-height: 36px;
        }

        .login-page__forgot:hover {
          color: var(--gold);
        }

        /* Button */
        .login-page__button {
          width: 100%;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.95rem;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 16px rgba(201, 169, 110, 0.35);
          position: relative;
          overflow: hidden;
        }

        .login-page__button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201, 169, 110, 0.45);
        }

        .login-page__button:active {
          transform: translateY(0);
        }

        /* Divider */
        .login-page__or-divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 1.5rem 0;
          color: #ccc;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .login-page__or-divider::before,
        .login-page__or-divider::after {
          content: '';
          flex: 1;
          border-top: 1px solid #e8e8e8;
        }

        /* Google Button */
        .login-page__google-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          background: var(--white);
          color: #444;
          border: 1.5px solid #e8e8e8;
          border-radius: 999px;
          padding: 0.875rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .login-page__google-btn:hover {
          background: var(--cream);
          border-color: #ddd;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
          transform: translateY(-1px);
        }

        .login-page__google-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        /* Footer */
        .login-page__divider-line {
          border: none;
          border-top: 1px solid #eee;
          margin: 1.5rem 0 1.25rem;
        }

        .login-page__footer {
          text-align: center;
          color: #888;
          font-size: 0.9rem;
        }

        .login-page__signup {
          color: var(--teal);
          text-decoration: none;
          font-weight: 700;
          transition: color 0.2s;
        }

        .login-page__signup:hover {
          color: var(--gold);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .login-page__right { padding: 1.5rem; }
          .login-page__card { max-width: 420px; }
        }

        @media (max-width: 768px) {
          .login-page { flex-direction: column; }
          .login-page__left {
            padding: 2rem 1.25rem 1.25rem;
            min-height: auto;
          }
          .login-page__logo { max-width: 160px; margin-bottom: 0.75rem; }
          .login-page__tagline { font-size: 1rem; margin-bottom: 1rem; }
          .login-page__features { gap: 0.6rem; }
          .login-page__feature { font-size: 0.75rem; padding: 0.45rem 0.75rem; }
          .login-page__right {
            flex: none;
            padding: 1.25rem 1rem 2rem;
            width: 100%;
          }
          .login-page__card {
            max-width: 480px;
            width: 100%;
            padding: 2rem 1.5rem;
            border-radius: 22px;
          }
          .login-page__back { top: 1rem; left: 1rem; width: 36px; height: 36px; }
          .login-page__title { font-size: 1.6rem; }
          .login-page__subtitle { font-size: 0.9rem; }
        }

        @media (max-width: 480px) {
          .login-page__card { padding: 1.75rem 1.25rem; border-radius: 18px; }
          .login-page__title { font-size: 1.45rem; }
          .login-page__button { padding: 0.85rem; font-size: 1rem; }
          .login-page__field-inner { padding: 0.75rem 0.875rem; }
          .login-page__header { margin-bottom: 1.5rem; }
        }

        @media (max-width: 360px) {
          .login-page__card { padding: 1.5rem 1rem; }
          .login-page__title { font-size: 1.35rem; }
          .login-page__back { width: 32px; height: 32px; }
        }

        /* Forgot Password Modal */
        .forgot-modal__overlay {
          position: fixed;
          inset: 0;
          background: rgba(6, 29, 30, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1.5rem;
          animation: fadeIn 0.2s ease-out;
        }

        .forgot-modal__card {
          background: var(--white);
          border-radius: 20px;
          padding: 2rem;
          width: 100%;
          max-width: 400px;
          position: relative;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.25);
        }

        .forgot-modal__close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 32px;
          height: 32px;
          border: none;
          background: var(--cream);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal);
          cursor: pointer;
          transition: all 0.2s;
        }

        .forgot-modal__close:hover {
          background: rgba(11, 60, 63, 0.1);
          color: var(--teal);
        }

        .forgot-modal__title {
          color: var(--teal);
          font-size: 1.3rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .forgot-modal__text {
          color: #666;
          font-size: 0.9rem;
          line-height: 1.5;
          margin-bottom: 1.25rem;
        }

        .forgot-modal__hint {
          color: #999;
          font-size: 0.8rem;
          line-height: 1.5;
          margin: -0.5rem 0 1.25rem;
        }
      `}</style>

      <div className="login-page">
        <div className="login-page__left" onClick={onSwitchToLanding} style={{ cursor: 'pointer' }}>
          <div className="login-page__blobs">
            <div className="login-page__blob login-page__blob--1" />
            <div className="login-page__blob login-page__blob--2" />
            <div className="login-page__blob login-page__blob--3" />
          </div>
          <div className="login-page__logo-wrap">
            <img src="/logo.png" alt="Pawsitive Logo" className="login-page__logo" />
            <p className="login-page__tagline">Where Every Paw is Family</p>
          </div>
          <div className="login-page__features">
            {features.map((f, i) => (
              <div key={i} className="login-page__feature">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {f.icon === 'home' && <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />}
                  {f.icon === 'home' && <polyline points="9 22 9 12 15 12 15 22" />}
                  {f.icon === 'heart' && <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />}
                  {f.icon === 'smile' && <circle cx="12" cy="12" r="10" />}
                  {f.icon === 'smile' && <path d="M8 14s1.5 2 4 2 4-2 4-2" />}
                  {f.icon === 'smile' && <line x1="9" y1="9" x2="9.01" y2="9" />}
                  {f.icon === 'smile' && <line x1="15" y1="9" x2="15.01" y2="9" />}
                </svg>
                {f.text}
              </div>
            ))}
          </div>
        </div>

        <div className="login-page__right">
          <div className={`login-page__card ${isLoaded ? 'is-loaded' : ''}`}>
            <button className="login-page__back" onClick={onSwitchToLanding} aria-label="Go back">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>

            <div className="login-page__header">
              <h2 className="login-page__title">Welcome!</h2>
              <p className="login-page__subtitle">Sign in to continue your pet's journey</p>
            </div>

            {notice && (
              <p role="status" style={{ margin: '0 0 1rem', padding: '.65rem .85rem', borderRadius: 10, background: '#fff8e1', border: '1px solid #f3d27a', color: '#8a6100', fontSize: '.85rem', fontWeight: 600 }}>
                {notice}
              </p>
            )}

            <form onSubmit={handleSubmit} className="login-page__form" noValidate>
              <div className={`login-page__field ${fieldErrors.email ? 'has-error' : ''}`}>
                <label className="login-page__field-label">Email<span className="required">*</span></label>
                <div className="login-page__field-inner">
                  <svg className="login-page__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="login-page__field-input"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearFieldError('email') }}
                  />
                </div>
                {fieldErrors.email && (
                  <span className="login-page__field-error">
                    <svg className="login-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {fieldErrors.email}
                  </span>
                )}
              </div>

              <div className={`login-page__field ${fieldErrors.password ? 'has-error' : ''}`}>
                <label className="login-page__field-label">Password<span className="required">*</span></label>
                <div className="login-page__field-inner">
                  <svg className="login-page__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="login-page__field-input"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); clearFieldError('password') }}
                  />
                  <svg
                    className="login-page__field-toggle"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <>
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </>
                    ) : (
                      <>
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </>
                    )}
                  </svg>
                </div>
                {fieldErrors.password && (
                  <span className="login-page__field-error">
                    <svg className="login-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {fieldErrors.password}
                  </span>
                )}
              </div>

              <div className="login-page__remember">
                <label className="login-page__remember-label">
                  <input
                    type="checkbox"
                    className="login-page__checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>
                <a href="#" className="login-page__forgot" onClick={(e) => { e.preventDefault(); openForgotModal() }}>Forgot Password?</a>
              </div>

              {(fieldErrors.email === 'Please enter your email.' || fieldErrors.password === 'Please enter your password.') && (
                <div className="login-page__form-error-summary">Please fill in all required fields.</div>
              )}

              <button type="submit" className="login-page__button">Sign In</button>
            </form>

            <div className="login-page__or-divider">or</div>

            <button type="button" className="login-page__google-btn" onClick={handleGoogleSignIn}>
              <svg className="login-page__google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>

            <hr className="login-page__divider-line" />

            <p className="login-page__footer">
              Don't have an account?{' '}
              <a href="#" className="login-page__signup" onClick={(e) => { e.preventDefault(); onSwitchToSignUp(); }}>Sign Up</a>
            </p>
          </div>
        </div>
      </div>

      {showForgotModal && (
        <div className="forgot-modal__overlay" onClick={closeForgotModal}>
          <div className="forgot-modal__card" onClick={(e) => e.stopPropagation()}>
            <button className="forgot-modal__close" onClick={closeForgotModal} aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {forgotSubmitted ? (
              <>
                <h3 className="forgot-modal__title">Check your email</h3>
                <p className="forgot-modal__text">
                  If an account exists for <strong>{forgotEmail}</strong>, we've sent a link to reset your password.
                </p>
                {/* GAP FIX: a soft, non-committal hint only -- the backend's
                    own response is deliberately identical whether or not
                    this email matches a real account (anti-enumeration by
                    design), so this must never confirm or deny either way. */}
                <p className="forgot-modal__hint">
                  If you don't receive an email shortly, double-check you typed the address you originally signed up with.
                </p>
                <button className="login-page__button" onClick={closeForgotModal}>Done</button>
              </>
            ) : (
              <>
                <h3 className="forgot-modal__title">Reset your password</h3>
                <p className="forgot-modal__text">Enter your email and we'll send you a link to reset your password.</p>
                <form onSubmit={handleForgotSubmit} noValidate>
                  <div className={`login-page__field ${forgotError ? 'has-error' : ''}`}>
                    <div className="login-page__field-inner">
                      <svg className="login-page__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="login-page__field-input"
                        value={forgotEmail}
                        onChange={(e) => { setForgotEmail(e.target.value); setForgotError('') }}
                      />
                    </div>
                    {forgotError && (
                      <span className="login-page__field-error">
                        <svg className="login-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="12" y1="8" x2="12" y2="12" />
                          <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        {forgotError}
                      </span>
                    )}
                  </div>
                  <button type="submit" className="login-page__button" disabled={forgotSubmitting}>
                    {forgotSubmitting ? 'Sending…' : 'Send Reset Link'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default LoginPage
