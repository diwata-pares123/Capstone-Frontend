const ConfirmModal = ({ isOpen, onClose, onConfirm, title = 'Confirm', message, confirmText = 'Confirm', cancelText = 'Cancel', confirmVariant }) => {
  if (!isOpen) return null

  return (
    <>
      <style>{`
        .confirm-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
          animation: confirmFadeIn 0.2s ease;
        }
        .confirm-modal {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          padding: 1.5rem;
          width: 100%;
          max-width: 420px;
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(11, 60, 63, 0.15));
          animation: confirmSlideUp 0.25s ease;
        }
        .confirm-modal__title {
          margin: 0 0 0.5rem;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          text-align: center;
        }
        .confirm-modal__message {
          font-size: 0.95rem;
          color: var(--text, #333333);
          line-height: 1.5;
          margin: 0 0 1.5rem;
          text-align: center;
        }
        .confirm-modal__actions {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }
        .confirm-modal__btn {
          padding: 0.55rem 1.1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: opacity 0.2s, transform 0.15s, background 0.2s;
        }
        .confirm-modal__btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }
        .confirm-modal__btn--primary {
          background: var(--gold, #c9a96e);
          color: var(--teal-dark, #061d1e);
        }
        .confirm-modal__btn--danger {
          background: #c62828;
          color: #ffffff;
        }
        .confirm-modal__btn--danger:hover {
          background: #a91d2a;
          opacity: 1;
        }
        .confirm-modal__btn--success {
          background: #4caf7f;
          color: #ffffff;
        }
        .confirm-modal__btn--success:hover {
          background: #2e7d52;
          opacity: 1;
        }
        .confirm-modal__btn--teal {
          background: var(--teal, #0b3c3f);
          color: #ffffff;
        }
        .confirm-modal__btn--teal:hover {
          background: var(--teal-light, #164f52);
          opacity: 1;
        }
        .confirm-modal__btn--secondary {
          background: transparent;
          border: 1.5px solid var(--teal, #0b3c3f);
          color: var(--teal, #0b3c3f);
        }
        @keyframes confirmFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes confirmSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="confirm-modal-overlay" onClick={onClose}>
        <div className="confirm-modal" onClick={(e) => e.stopPropagation()}>
          <h3 className="confirm-modal__title">{title}</h3>
          <p className="confirm-modal__message">{message}</p>
          <div className="confirm-modal__actions">
            <button className="confirm-modal__btn confirm-modal__btn--secondary" onClick={onClose}>
              {cancelText}
            </button>
            <button
              className={`confirm-modal__btn ${
                /delete|cancel/i.test(confirmText) || confirmVariant === 'danger'
                  ? 'confirm-modal__btn--danger'
                  : confirmVariant === 'success'
                    ? 'confirm-modal__btn--success'
                    : confirmVariant === 'teal'
                      ? 'confirm-modal__btn--teal'
                      : 'confirm-modal__btn--primary'
              }`}
              onClick={onConfirm}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ConfirmModal
