import { useEffect } from 'react'

const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(onClose, 3200)
    return () => clearTimeout(timer)
  }, [toast, onClose])

  if (!toast) return null

  return (
    <>
      <style>{`
        .toast {
          position: fixed;
          top: 1.5rem;
          right: 1.5rem;
          z-index: 3000;
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          background: var(--white, #ffffff);
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.18);
          padding: 0.9rem 1.1rem;
          max-width: 340px;
          border-left: 4px solid ${toast.type === 'error' ? '#e53e3e' : '#4caf7f'};
          animation: toastSlideIn 0.25s ease-out;
        }
        @keyframes toastSlideIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .toast__icon {
          flex-shrink: 0;
          color: ${toast.type === 'error' ? '#e53e3e' : '#4caf7f'};
        }
        .toast__text {
          font-size: 0.9rem;
          font-weight: 600;
          color: #333333;
          line-height: 1.4;
        }
        .toast__close {
          margin-left: auto;
          background: none;
          border: none;
          color: #999;
          cursor: pointer;
          font-size: 0.85rem;
          line-height: 1;
          padding: 0.1rem;
          flex-shrink: 0;
        }
        .toast__close:hover {
          color: #333;
        }
      `}</style>
      <div className="toast" role="status">
        <svg className="toast__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {toast.type === 'error' ? (
            <>
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </>
          ) : (
            <>
              <circle cx="12" cy="12" r="10" />
              <polyline points="9 12 11 14 15 10" />
            </>
          )}
        </svg>
        <span className="toast__text">{toast.message}</span>
        <button className="toast__close" onClick={onClose} aria-label="Dismiss">✕</button>
      </div>
    </>
  )
}

export default Toast
