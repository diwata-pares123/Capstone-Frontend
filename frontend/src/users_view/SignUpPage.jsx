import { useState, useEffect } from 'react'
import { signup as signupApi } from '../services/authService.js'
import { supabase } from '../services/supabaseClient.js'
import LegalModal from './LegalPage.jsx'

const SignUpPage = ({ onSwitchToLogin, onSwitchToLanding }) => {
  const [legalModal, setLegalModal] = useState(null)
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState({ email: '', name: '', password: '', confirmPassword: '', terms: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 50)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const hasError = Object.values(fieldErrors).some(Boolean)
    if (!hasError) return undefined
    const timer = setTimeout(() => {
      setFieldErrors({ email: '', name: '', password: '', confirmPassword: '', terms: '' })
    }, 3000)
    return () => clearTimeout(timer)
  }, [fieldErrors])

  const clearFieldError = (field) => {
    setFieldErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handleGoogleSignIn = async () => {
    if (!supabase) {
      alert('Google Sign-In is not configured yet. Please contact support.')
      return
    }
    try {
      await supabase.auth.signInWithOAuth({ provider: 'google' })
      // On success this redirects away to Google; App.jsx picks up the
      // returning session and completes the sync with the Gateway.
    } catch (err) {
      alert('Could not start Google Sign-In. Please try again.')
    }
  }

  const validate = () => {
    const errors = { email: '', name: '', password: '', confirmPassword: '', terms: '' }
    if (!email.trim()) errors.email = 'Please enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email.'
    if (!name.trim()) errors.name = 'Please enter your full name.'
    if (!password.trim()) {
      errors.password = 'Please create a password.'
    } else {
      if (password.length > 20) errors.password = 'Password must be 20 characters or less.'
      if (!/\d/.test(password)) errors.password = 'Password must contain at least one number.'
    }
    if (!confirmPassword.trim()) {
      errors.confirmPassword = 'Please confirm your password.'
    } else if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.'
    }
    if (!agreeTerms) errors.terms = 'Please agree to the Terms & Conditions and Privacy Policy.'
    setFieldErrors(errors)
    return !Object.values(errors).some(Boolean)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    try {
      // role_id removed — public signup is now locked to Pet Owner server-side
      // regardless of what's sent, so sending it here would just be misleading.
      const response = await signupApi({
        email,
        password,
        name,
        contact_number: '',
        address: '',
      })

      if (response?.success) {
        onSwitchToLogin()
        return
      }

      setFieldErrors((prev) => ({ ...prev, email: 'Signup failed. Please try again.' }))
    } catch (err) {
      setFieldErrors((prev) => ({ ...prev, email: err.message || 'Signup failed. Please try again.' }))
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

        .signup-page {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          font-family: 'Poppins', sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* Left Panel */
        .signup-page__left {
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

        .signup-page__blobs {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .signup-page__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
        }

        .signup-page__blob--1 {
          width: 350px; height: 350px;
          background: var(--gold);
          top: -10%; right: -10%;
          animation: float 8s ease-in-out infinite;
        }

        .signup-page__blob--2 {
          width: 280px; height: 280px;
          background: var(--white);
          bottom: -10%; left: -10%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .signup-page__blob--3 {
          width: 200px; height: 200px;
          background: var(--gold-light);
          top: 40%; left: 20%;
          animation: float 12s ease-in-out infinite;
          opacity: 0.08;
        }

        .signup-page__logo-wrap {
          text-align: center;
          animation: fadeInUp 0.8s ease-out;
        }

        .signup-page__logo {
          max-width: 280px;
          width: 100%;
          height: auto;
          filter: drop-shadow(0 12px 32px rgba(0,0,0,0.25));
          margin-bottom: 1.5rem;
        }

        .signup-page__tagline {
          font-size: 1.35rem;
          font-weight: 600;
          font-style: italic;
          color: var(--gold);
          letter-spacing: 0.5px;
          margin-bottom: 2rem;
          text-shadow: 0 2px 12px rgba(0,0,0,0.2);
        }

        .signup-page__features {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .signup-page__feature {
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

        .signup-page__feature svg {
          width: 16px;
          height: 16px;
          color: var(--gold);
        }

        /* Right Panel */
        .signup-page__right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
          position: relative;
          z-index: 1;
        }

        .signup-page__card {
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

        .signup-page__card.is-loaded {
          opacity: 1;
          transform: translateY(0);
        }


        .signup-page__back {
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

        .signup-page__back:hover {
          transform: translateX(-3px) scale(1.05);
          background: var(--gold);
          color: var(--white);
          box-shadow: 0 4px 14px rgba(201, 169, 110, 0.35);
        }

        .signup-page__header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .signup-page__title {
          color: var(--teal);
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.35rem;
          letter-spacing: -0.5px;
        }

        .signup-page__subtitle {
          color: #888;
          font-size: 0.95rem;
          font-weight: 400;
        }

        .signup-page__form {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        /* Floating Label Inputs */
        .signup-page__field {
          position: relative;
          margin-bottom: 1.1rem;
        }

        .signup-page__field-inner {
          display: flex;
          align-items: center;
          background: var(--cream);
          border-radius: 14px;
          padding: 0.75rem 1rem;
          border: 1.5px solid transparent;
          transition: all 0.3s;
        }

        .signup-page__field:focus-within .signup-page__field-inner {
          border-color: var(--gold);
          box-shadow: 0 0 0 4px rgba(201,169,110,0.12);
          background: #fff;
        }

        .signup-page__field-icon {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          transition: color 0.3s;
        }

        .signup-page__field:focus-within .signup-page__field-icon {
          color: var(--gold);
        }

        .signup-page__field-input {
          border: none;
          background: transparent;
          outline: none;
          flex: 1;
          margin-left: 0.75rem;
          font-size: 1rem;
          color: #333;
          padding: 0.25rem 0;
        }

        .signup-page__field-input::placeholder {
          color: #bbb;
        }

        .signup-page__field-toggle {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          cursor: pointer;
          transition: color 0.2s;
        }

        .signup-page__field-toggle:hover {
          color: var(--teal);
        }

        .signup-page__field-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.35rem;
          margin-left: 0.25rem;
          display: block;
        }

        .signup-page__field-label .required {
          color: #e53e3e;
          margin-left: 0.15rem;
        }

        /* Error */
        .signup-page__field.has-error .signup-page__field-inner {
          border-color: #e53e3e;
          background: #fff5f5;
        }

        .signup-page__field.has-error .signup-page__field-icon {
          color: #e53e3e;
        }

        .signup-page__field-error {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: #e53e3e;
          font-size: 0.8rem;
          font-weight: 600;
          margin-top: 0.35rem;
          margin-left: 0.25rem;
        }

        .signup-page__field-error-icon {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }

        .signup-page__form-error-summary {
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

        .signup-page__terms.has-error .signup-page__terms-text {
          color: #e53e3e;
        }

        .signup-page__terms-error {
          color: #e53e3e;
          margin-left: 0;
          margin-top: -0.5rem;
          margin-bottom: 0.5rem;
        }

        /* Terms */
        .signup-page__terms {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          margin-bottom: 1.5rem;
          margin-top: 0.25rem;
        }

        .signup-page__terms-checkbox {
          width: 18px;
          height: 18px;
          accent-color: var(--teal);
          cursor: pointer;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .signup-page__terms-text {
          font-size: 0.85rem;
          color: #666;
          line-height: 1.5;
          font-weight: 500;
        }

        .signup-page__terms-text a {
          color: var(--teal);
          text-decoration: none;
          font-weight: 700;
          transition: color 0.2s;
        }

        .signup-page__terms-text a:hover {
          color: var(--gold);
        }

        /* Button */
        .signup-page__button {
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

        .signup-page__button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201, 169, 110, 0.45);
        }

        .signup-page__button:active {
          transform: translateY(0);
        }

        /* Divider */
        .signup-page__or-divider {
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

        .signup-page__or-divider::before,
        .signup-page__or-divider::after {
          content: '';
          flex: 1;
          border-top: 1px solid #e8e8e8;
        }

        /* Google Button */
        .signup-page__google-btn {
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

        .signup-page__google-btn:hover {
          background: var(--cream);
          border-color: #ddd;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
          transform: translateY(-1px);
        }

        .signup-page__google-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        /* Footer */
        .signup-page__divider-line {
          border: none;
          border-top: 1px solid #eee;
          margin: 1.5rem 0 1.25rem;
        }

        .signup-page__footer {
          text-align: center;
          color: #888;
          font-size: 0.9rem;
        }

        .signup-page__login {
          color: var(--teal);
          text-decoration: none;
          font-weight: 700;
          transition: color 0.2s;
        }

        .signup-page__login:hover {
          color: var(--gold);
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .signup-page__right { padding: 1.5rem; }
          .signup-page__card { max-width: 420px; }
        }

        @media (max-width: 768px) {
          .signup-page { flex-direction: column; }
          .signup-page__left {
            padding: 2rem 1.25rem 1.25rem;
            min-height: auto;
          }
          .signup-page__logo { max-width: 160px; margin-bottom: 0.75rem; }
          .signup-page__tagline { font-size: 1rem; margin-bottom: 1rem; }
          .signup-page__features { gap: 0.6rem; }
          .signup-page__feature { font-size: 0.75rem; padding: 0.45rem 0.75rem; }
          .signup-page__right {
            flex: none;
            padding: 1.25rem 1rem 2rem;
            width: 100%;
          }
          .signup-page__card {
            max-width: 480px;
            width: 100%;
            padding: 2rem 1.5rem;
            border-radius: 22px;
          }
          .signup-page__back { top: 1rem; left: 1rem; width: 36px; height: 36px; }
          .signup-page__title { font-size: 1.6rem; }
          .signup-page__subtitle { font-size: 0.9rem; }
        }

        @media (max-width: 480px) {
          .signup-page__card { padding: 1.75rem 1.25rem; border-radius: 18px; }
          .signup-page__title { font-size: 1.45rem; }
          .signup-page__button { padding: 0.85rem; font-size: 1rem; }
          .signup-page__field-inner { padding: 0.75rem 0.875rem; }
          .signup-page__header { margin-bottom: 1.5rem; }
        }

        @media (max-width: 360px) {
          .signup-page__card { padding: 1.5rem 1rem; }
          .signup-page__title { font-size: 1.35rem; }
          .signup-page__back { width: 32px; height: 32px; }
        }
      `}</style>

      <div className="signup-page">
        <div className="signup-page__left" onClick={onSwitchToLanding} style={{ cursor: 'pointer' }}>
          <div className="signup-page__blobs">
            <div className="signup-page__blob signup-page__blob--1" />
            <div className="signup-page__blob signup-page__blob--2" />
            <div className="signup-page__blob signup-page__blob--3" />
          </div>
          <div className="signup-page__logo-wrap">
            <img src="/logo.png" alt="Pawsitive Logo" className="signup-page__logo" />
            <p className="signup-page__tagline">Where Every Paw is Family</p>
          </div>
          <div className="signup-page__features">
            {features.map((f, i) => (
              <div key={i} className="signup-page__feature">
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

        <div className="signup-page__right">
          <div className={`signup-page__card ${isLoaded ? 'is-loaded' : ''}`}>
            <button className="signup-page__back" onClick={onSwitchToLanding} aria-label="Go back">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>

            <div className="signup-page__header">
              <h2 className="signup-page__title">Create Account</h2>
              <p className="signup-page__subtitle">Join the Pawsitive family today</p>
            </div>

            <form onSubmit={handleSubmit} className="signup-page__form" noValidate>
              <div className={`signup-page__field ${fieldErrors.email ? 'has-error' : ''}`}>
                <label className="signup-page__field-label">Email<span className="required">*</span></label>
                <div className="signup-page__field-inner">
                  <svg className="signup-page__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="signup-page__field-input"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); clearFieldError('email') }}
                  />
                </div>
                {fieldErrors.email && (
                  <span className="signup-page__field-error">
                    <svg className="signup-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {fieldErrors.email}
                  </span>
                )}
              </div>

              <div className={`signup-page__field ${fieldErrors.name ? 'has-error' : ''}`}>
                <label className="signup-page__field-label">Full Name<span className="required">*</span></label>
                <div className="signup-page__field-inner">
                  <svg className="signup-page__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="signup-page__field-input"
                    value={name}
                    onChange={(e) => { setName(e.target.value); clearFieldError('name') }}
                  />
                </div>
                {fieldErrors.name && (
                  <span className="signup-page__field-error">
                    <svg className="signup-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className={`signup-page__field ${fieldErrors.password ? 'has-error' : ''}`}>
                <label className="signup-page__field-label">Password<span className="required">*</span></label>
                <div className="signup-page__field-inner">
                  <svg className="signup-page__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    className="signup-page__field-input"
                    maxLength={20}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); clearFieldError('password') }}
                  />
                  <svg
                    className="signup-page__field-toggle"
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
                  <span className="signup-page__field-error">
                    <svg className="signup-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {fieldErrors.password}
                  </span>
                )}
              </div>

              <div className={`signup-page__field ${fieldErrors.confirmPassword ? 'has-error' : ''}`}>
                <label className="signup-page__field-label">Confirm Password<span className="required">*</span></label>
                <div className="signup-page__field-inner">
                  <svg className="signup-page__field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    className="signup-page__field-input"
                    maxLength={20}
                    value={confirmPassword}
                    onChange={(e) => { setConfirmPassword(e.target.value); clearFieldError('confirmPassword') }}
                  />
                  <svg
                    className="signup-page__field-toggle"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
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
                {fieldErrors.confirmPassword && (
                  <span className="signup-page__field-error">
                    <svg className="signup-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    {fieldErrors.confirmPassword}
                  </span>
                )}
              </div>

              <div className={`signup-page__terms ${fieldErrors.terms ? 'has-error' : ''}`}>
                <input
                  type="checkbox"
                  className="signup-page__terms-checkbox"
                  checked={agreeTerms}
                  onChange={(e) => { setAgreeTerms(e.target.checked); clearFieldError('terms') }}
                />
                <span className="signup-page__terms-text">
                  I agree to the <a href="#" onClick={(e) => { e.preventDefault(); setLegalModal('terms') }}>Terms & Conditions</a> and <a href="#" onClick={(e) => { e.preventDefault(); setLegalModal('privacy') }}>Privacy Policy</a>
                </span>
              </div>
              {fieldErrors.terms && (
                <span className="signup-page__field-error signup-page__terms-error">
                  <svg className="signup-page__field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {fieldErrors.terms}
                </span>
              )}

              {[
                'Please enter your email.',
                'Please enter your full name.',
                'Please create a password.',
                'Please confirm your password.',
                'Please agree to the Terms & Conditions and Privacy Policy.',
              ].some((msg) => Object.values(fieldErrors).includes(msg)) && (
                <div className="signup-page__form-error-summary">Please fill in all required fields.</div>
              )}

              <button type="submit" className="signup-page__button">Create Account</button>
            </form>

            <div className="signup-page__or-divider">or</div>

            <button type="button" className="signup-page__google-btn" onClick={handleGoogleSignIn}>
              <svg className="signup-page__google-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>

            <hr className="signup-page__divider-line" />

            <p className="signup-page__footer">
              Already have an account?{' '}
              <a href="#" className="signup-page__login" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }}>Sign in</a>
            </p>
          </div>
        </div>
      </div>

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </>
  )
}

export default SignUpPage
