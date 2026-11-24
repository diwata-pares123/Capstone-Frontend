import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { resetPassword } from '../services/authService.js'

// Lands here from the real emailed link:
// pawsitivemakaticity.com/reset-password?token=<rawToken> -- App.jsx reads
// the token out of the URL once at mount and passes it down as a prop; this
// page never reads location itself. No token at all (direct navigation,
// stripped link, etc.) shows the same "invalid link" state as a real
// rejected token, rather than a broken form with nothing to submit.
//
// Same password rules as ManagerAccountsPage.jsx's account form (6-20
// chars, at least one digit) -- the backend's own validation here is
// minimal (matches ChangePasswordDto), so this is the only place that
// actually enforces it.
const ResetPasswordPage = ({ token, onDone }) => {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({ newPassword: '', confirmPassword: '' })
  const [submitting, setSubmitting] = useState(false)
  const [resetError, setResetError] = useState('')
  const [resetSuccess, setResetSuccess] = useState(false)

  const validate = () => {
    const errors = { newPassword: '', confirmPassword: '' }
    if (!newPassword) errors.newPassword = 'Please create a new password.'
    else if (newPassword.length < 6) errors.newPassword = 'Password must be at least 6 characters.'
    else if (newPassword.length > 20) errors.newPassword = 'Password must be 20 characters or less.'
    else if (!/\d/.test(newPassword)) errors.newPassword = 'Password must contain at least one number.'
    if (!confirmPassword) errors.confirmPassword = 'Please confirm your new password.'
    else if (newPassword && confirmPassword !== newPassword) errors.confirmPassword = 'Passwords do not match.'
    setFieldErrors(errors)
    return !errors.newPassword && !errors.confirmPassword
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setResetError('')
    try {
      const res = await resetPassword({ token, new_password: newPassword })
      if (res?.success) {
        setResetSuccess(true)
      } else {
        setResetError(res?.message || 'This reset link is invalid or has expired.')
      }
    } catch (err) {
      setResetError(err?.message || 'This reset link is invalid or has expired.')
    } finally {
      setSubmitting(false)
    }
  }

  const invalidLink = !token || resetError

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
        * { box-sizing: border-box; }
        .reset-page {
          display: flex;
          min-height: 100vh;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          font-family: 'Poppins', sans-serif;
          padding: 1.5rem;
        }
        .reset-page__card {
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 28px;
          padding: 3rem 2.5rem;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255,255,255,0.15) inset;
          border: 1px solid rgba(255,255,255,0.3);
        }
        .reset-page__header { text-align: center; margin-bottom: 2rem; }
        .reset-page__title { color: var(--teal); font-size: 2rem; font-weight: 800; margin-bottom: 0.35rem; letter-spacing: -0.5px; }
        .reset-page__subtitle { color: #888; font-size: 0.95rem; font-weight: 400; margin: 0; }
        .reset-page__form { display: flex; flex-direction: column; gap: 0.25rem; }
        .reset-page__field { position: relative; margin-bottom: 1.1rem; }
        .reset-page__field-label { font-size: 0.75rem; font-weight: 600; color: var(--gold); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.35rem; margin-left: 0.25rem; display: block; }
        .reset-page__field-inner { display: flex; align-items: center; background: var(--cream); border-radius: 14px; padding: 0.75rem 1rem; border: 1.5px solid transparent; transition: all 0.3s; }
        .reset-page__field:focus-within .reset-page__field-inner { border-color: var(--gold); box-shadow: 0 0 0 4px rgba(201,169,110,0.12); background: #fff; }
        .reset-page__field.has-error .reset-page__field-inner { border-color: #e53e3e; background: #fff5f5; }
        .reset-page__field-input { border: none; background: transparent; outline: none; flex: 1; font-size: 1rem; color: #333; padding: 0.25rem 0; }
        .reset-page__field-input::placeholder { color: #bbb; }
        .reset-page__field-toggle { width: 20px; height: 20px; color: #bbb; flex-shrink: 0; cursor: pointer; transition: color 0.2s; background: none; border: none; display: flex; }
        .reset-page__field-toggle:hover { color: var(--teal); }
        .reset-page__field-error { display: block; color: #e53e3e; font-size: 0.8rem; font-weight: 600; margin-top: 0.35rem; margin-left: 0.25rem; }
        .reset-page__form-error-summary { background: #fff5f5; color: #e53e3e; padding: 0.75rem 1rem; border-radius: 10px; font-size: 0.85rem; font-weight: 600; text-align: center; margin-bottom: 1rem; border: 1px solid #e53e3e; }
        .reset-page__button { width: 100%; background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%); color: var(--teal-dark); border: none; border-radius: 999px; padding: 0.95rem; font-size: 1.05rem; font-weight: 700; cursor: pointer; transition: all 0.3s; box-shadow: 0 4px 16px rgba(201, 169, 110, 0.35); }
        .reset-page__button:disabled { opacity: 0.65; cursor: not-allowed; }
        .reset-page__button--secondary { background: var(--cream); color: var(--teal); box-shadow: none; border: 1.5px solid var(--teal); }
        .reset-page__success-icon, .reset-page__error-icon { width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.25rem; }
        .reset-page__success-icon { background: #e6f6e8; color: #2e7d32; }
        .reset-page__error-icon { background: #ffebee; color: #c62828; }
        .reset-page__message { text-align: center; color: #555; font-size: 0.95rem; margin-bottom: 1.75rem; line-height: 1.5; }
      `}</style>
      <div className="reset-page">
        <div className="reset-page__card">
          {resetSuccess ? (
            <>
              <div className="reset-page__success-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
              </div>
              <div className="reset-page__header">
                <h2 className="reset-page__title">Password Reset!</h2>
              </div>
              <p className="reset-page__message">Your password has been reset successfully. You can now log in with your new password.</p>
              <button type="button" className="reset-page__button" onClick={() => onDone('Password reset successfully. You can now log in with your new password.')}>
                Go to Login
              </button>
            </>
          ) : invalidLink ? (
            <>
              <div className="reset-page__error-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" /></svg>
              </div>
              <div className="reset-page__header">
                <h2 className="reset-page__title">Link Invalid or Expired</h2>
              </div>
              <p className="reset-page__message">
                {resetError || 'This password reset link is missing or incomplete.'} Reset links are single-use and only valid for 1 hour — please request a new one.
              </p>
              <button type="button" className="reset-page__button" onClick={() => onDone()}>
                Back to Login
              </button>
            </>
          ) : (
            <>
              <div className="reset-page__header">
                <h2 className="reset-page__title">Set a New Password</h2>
                <p className="reset-page__subtitle">Choose a new password for your account</p>
              </div>
              <form onSubmit={handleSubmit} className="reset-page__form" noValidate>
                <div className={`reset-page__field ${fieldErrors.newPassword ? 'has-error' : ''}`}>
                  <label className="reset-page__field-label">New Password</label>
                  <div className="reset-page__field-inner">
                    <input
                      className="reset-page__field-input"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your new password"
                      autoComplete="new-password"
                      value={newPassword}
                      onChange={(e) => { setNewPassword(e.target.value); setFieldErrors((prev) => ({ ...prev, newPassword: '' })) }}
                    />
                    <button type="button" className="reset-page__field-toggle" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                  {fieldErrors.newPassword && <span className="reset-page__field-error">{fieldErrors.newPassword}</span>}
                </div>
                <div className={`reset-page__field ${fieldErrors.confirmPassword ? 'has-error' : ''}`}>
                  <label className="reset-page__field-label">Confirm New Password</label>
                  <div className="reset-page__field-inner">
                    <input
                      className="reset-page__field-input"
                      type={showConfirm ? 'text' : 'password'}
                      placeholder="Re-enter your new password"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => { setConfirmPassword(e.target.value); setFieldErrors((prev) => ({ ...prev, confirmPassword: '' })) }}
                    />
                    <button type="button" className="reset-page__field-toggle" onClick={() => setShowConfirm((v) => !v)} aria-label={showConfirm ? 'Hide password' : 'Show password'}>
                      {showConfirm ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                  {fieldErrors.confirmPassword && <span className="reset-page__field-error">{fieldErrors.confirmPassword}</span>}
                </div>
                <button type="submit" className="reset-page__button" disabled={submitting} style={{ marginTop: '0.5rem' }}>
                  {submitting ? 'Resetting…' : 'Reset Password'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default ResetPasswordPage
