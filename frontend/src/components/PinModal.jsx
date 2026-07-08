import { useState, useRef, useEffect } from 'react'

const PinModal = ({ isOpen, onClose, onConfirm, title = 'Manager Authorization', description = 'Enter the 6-digit code to confirm this change.', expectedCode = '123456' }) => {
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const inputRefs = useRef([])

  useEffect(() => {
    if (isOpen) {
      setDigits(['', '', '', '', '', ''])
      setError('')
      setTimeout(() => {
        inputRefs.current[0]?.focus()
      }, 50)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return
    const next = value.slice(-1)
    const newDigits = [...digits]
    newDigits[index] = next
    setDigits(newDigits)
    setError('')

    if (next && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  const handleSubmit = () => {
    const code = digits.join('')
    if (code.length !== 6) {
      setError('Please enter all 6 digits.')
      return
    }
    if (code !== expectedCode) {
      setError('Invalid code. Please try again.')
      return
    }
    onConfirm(code)
    setDigits(['', '', '', '', '', ''])
  }

  const handleClose = () => {
    setDigits(['', '', '', '', '', ''])
    setError('')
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
        .pin-modal__inputs {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .pin-modal__input {
          width: 44px;
          height: 56px;
          border: 2px solid var(--border, rgba(0,0,0,0.06));
          border-radius: var(--radius-sm, 12px);
          text-align: center;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: inherit;
        }
        .pin-modal__input:focus {
          border-color: var(--gold, #c9a96e);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.2);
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
        .pin-modal__btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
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
        @media (max-width: 480px) {
          .pin-modal__input {
            width: 38px;
            height: 48px;
            font-size: 1.25rem;
          }
        }
      `}</style>
      <div className="pin-modal-overlay" onClick={handleClose}>
        <div className="pin-modal" onClick={(e) => e.stopPropagation()}>
          <svg className="pin-modal__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <h3 className="pin-modal__title">{title}</h3>
          <p className="pin-modal__text">{description}</p>
          <div className="pin-modal__inputs">
            {digits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputRefs.current[idx] = el)}
                className="pin-modal__input"
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(idx, e.target.value)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                aria-label={`PIN digit ${idx + 1}`}
              />
            ))}
          </div>
          <div className="pin-modal__error">{error || ''}</div>
          <div className="pin-modal__actions">
            <button className="pin-modal__btn pin-modal__btn--primary" onClick={handleSubmit}>
              Confirm
            </button>
            <button className="pin-modal__btn pin-modal__btn--secondary" onClick={handleClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default PinModal
