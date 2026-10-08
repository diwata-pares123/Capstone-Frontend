import { useState, useEffect, useRef } from 'react'

// Re-enter your account password to confirm a sensitive action (inventory
// register/restock). Replaces the old hardcoded 6-digit PIN, which was
// compared locally in the browser and never actually verified anything —
// this one just collects the password; the real check happens server-side
// as part of the same register/restock call, and `error` here is whatever
// real message that call came back with (e.g. "Incorrect password").
const PinModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Your Password',
  description = 'Re-enter your account password to confirm this change.',
  error = '',
  submitting = false,
}) => {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setPassword('')
      setShowPassword(false)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e?.preventDefault()
    if (!password) return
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
          color: var(--text-light, #666666);
          cursor: pointer;
          font-size: 0.8rem;
          font-weight: 700;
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
            />
            <button type="button" className="pin-modal__toggle" onClick={() => setShowPassword((v) => !v)}>
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <div className="pin-modal__error">{error || ''}</div>
          <div className="pin-modal__actions">
            <button type="submit" className="pin-modal__btn pin-modal__btn--primary" disabled={!password || submitting}>
              {submitting ? 'Confirming…' : 'Confirm'}
            </button>
            <button type="button" className="pin-modal__btn pin-modal__btn--secondary" onClick={handleClose} disabled={submitting}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default PinModal
