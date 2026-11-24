import { useState, useEffect, useRef } from 'react'
import { Eye, EyeOff } from 'lucide-react'

// Re-enter your account password to confirm a sensitive action (inventory
// register/restock). Replaces the old hardcoded 6-digit PIN, which was
// compared locally in the browser and never actually verified anything —
// this one just collects the password; the real check happens server-side
// as part of the same register/restock call, and `error` here is whatever
// real message that call came back with (e.g. "Incorrect password").
const MAX_ATTEMPTS = 3
const COOLDOWN_SECONDS = 45

const PinModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Your Password',
  description = 'Re-enter your account password to confirm this change.',
  error = '',
  submitting = false,
  // GAP FIX: a stale-session message (the retry-once fix in apiClient.js
  // already handles most of these silently; this is only the remaining
  // edge case where the refresh_token itself has also gone stale) isn't a
  // wrong password -- it shouldn't burn one of the caller's 3 real attempts.
  countTowardLockout = true,
}) => {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [cooldownUntil, setCooldownUntil] = useState(null)
  const [cooldownRemaining, setCooldownRemaining] = useState(0)
  const inputRef = useRef(null)
  const wasSubmitting = useRef(false)

  useEffect(() => {
    if (isOpen) {
      setPassword('')
      setShowPassword(false)
      setAttempts(0)
      setCooldownUntil(null)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  // A failed attempt is a submitting:true -> false transition that lands with
  // a non-empty error. Track it here (rather than needing every call site to
  // manage its own attempt count) and clear the password so the user isn't
  // stuck deleting a wrong entry character by character.
  useEffect(() => {
    if (wasSubmitting.current && !submitting && error) {
      setPassword('')
      setTimeout(() => inputRef.current?.focus(), 50)
      if (countTowardLockout) {
        setAttempts((prev) => {
          const next = prev + 1
          if (next >= MAX_ATTEMPTS) {
            setCooldownUntil(Date.now() + COOLDOWN_SECONDS * 1000)
          }
          return next
        })
      }
    }
    wasSubmitting.current = submitting
  }, [submitting, error, countTowardLockout])

  useEffect(() => {
    if (!cooldownUntil) {
      setCooldownRemaining(0)
      return
    }
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000))
      setCooldownRemaining(remaining)
      if (remaining <= 0) {
        setCooldownUntil(null)
        setAttempts(0)
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [cooldownUntil])

  if (!isOpen) return null

  const isLockedOut = cooldownRemaining > 0

  const handleSubmit = (e) => {
    e?.preventDefault()
    if (!password || isLockedOut) return
    onConfirm(password)
  }

  const handleClose = () => {
    setPassword('')
    onClose()
  }

  return (
    <>
      <style>{`
        .pin-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: pinFadeIn 0.2s ease;
          padding: 1rem;
        }
        .pin-modal {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          padding: 2rem;
          width: 100%;
          max-width: 420px;
          text-align: center;
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(11, 60, 63, 0.15));
          animation: pinSlideUp 0.25s ease;
        }
        .pin-modal__icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 1rem;
          color: var(--teal, #0b3c3f);
        }
        .pin-modal__title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          margin: 0 0 0.5rem;
        }
        .pin-modal__text {
          font-size: 0.95rem;
          color: var(--text-light, #666666);
          line-height: 1.5;
          margin: 0 0 1.5rem;
        }
        .pin-modal__field {
          position: relative;
          margin-bottom: 1rem;
        }
        .pin-modal__input {
          width: 100%;
          box-sizing: border-box;
          padding: 0.75rem 2.75rem 0.75rem 1rem;
          border: 2px solid var(--border, rgba(0,0,0,0.06));
          border-radius: var(--radius-sm, 12px);
          font-size: 1rem;
          color: var(--teal, #0b3c3f);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: inherit;
        }
        .pin-modal__input:focus {
          border-color: var(--gold, #c9a96e);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.2);
        }
        .pin-modal__toggle {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text-muted, #888888);
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 0;
        }
        .pin-modal__toggle:hover {
          color: var(--teal, #0b3c3f);
        }
        .pin-modal__error {
          color: #c62828;
          font-size: 0.85rem;
          min-height: 1.25rem;
          margin-bottom: 1rem;
        }
        .pin-modal__actions {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }
        .pin-modal__btn {
          padding: 0.75rem 1.5rem;
          border-radius: 999px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: opacity 0.2s, transform 0.15s;
        }
        .pin-modal__btn:hover:not(:disabled) {
          opacity: 0.92;
          transform: translateY(-1px);
        }
        .pin-modal__btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }
        .pin-modal__btn--primary {
          background: var(--gold, #c9a96e);
          color: var(--teal-dark, #061d1e);
        }
        .pin-modal__btn--secondary {
          background: transparent;
          border: 1.5px solid var(--teal, #0b3c3f);
          color: var(--teal, #0b3c3f);
        }
        @keyframes pinFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pinSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="pin-modal-overlay" onClick={handleClose}>
        <form className="pin-modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
          <svg className="pin-modal__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <h3 className="pin-modal__title">{title}</h3>
          <p className="pin-modal__text">{description}</p>
          <div className="pin-modal__field">
            <input
              ref={inputRef}
              className="pin-modal__input"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your account password"
              aria-label="Account password"
              autoComplete="current-password"
              disabled={isLockedOut}
            />
            <button type="button" className="pin-modal__toggle" onClick={() => setShowPassword((v) => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>
          <div className="pin-modal__error">
            {isLockedOut
              ? `Too many incorrect attempts. Try again in ${cooldownRemaining}s.`
              : (error || '')}
          </div>
          <div className="pin-modal__actions">
            <button type="button" className="pin-modal__btn pin-modal__btn--secondary" onClick={handleClose} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className="pin-modal__btn pin-modal__btn--primary" disabled={!password || submitting || isLockedOut}>
              {submitting ? 'Confirming…' : 'Confirm'}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default PinModal
