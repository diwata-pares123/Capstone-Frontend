import React from 'react';

const AuthModal = ({ isOpen, onClose, onSignIn, onSignUp }) => {
  if (!isOpen) return null;

  return (
    <>
      <style>{`
        .auth-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 200;
          animation: fadeIn 0.2s ease;
        }

        .auth-modal {
          background: #fff;
          border-radius: 20px;
          padding: 2.5rem 2rem;
          width: 90%;
          max-width: 400px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
          animation: slideUp 0.25s ease;
        }

        .auth-modal__icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 1rem;
          color: #0b3c3f;
        }

        .auth-modal__title {
          font-size: 1.35rem;
          font-weight: 700;
          color: #111;
          margin-bottom: 0.5rem;
        }

        .auth-modal__text {
          font-size: 0.95rem;
          color: #555;
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .auth-modal__actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .auth-modal__btn {
          width: 100%;
          padding: 0.75rem;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: opacity 0.2s, transform 0.15s;
        }

        .auth-modal__btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }

        .auth-modal__btn--primary {
          background: #c9a96e;
          color: #0b3c3f;
        }

        .auth-modal__btn--secondary {
          background: #0b3c3f;
          color: #fff;
        }

        .auth-modal__btn--ghost {
          background: transparent;
          color: #888;
          font-weight: 500;
          text-decoration: underline;
        }

        .auth-modal__btn--ghost:hover {
          color: #555;
          transform: none;
          opacity: 1;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="auth-modal-overlay" onClick={onClose}>
        <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
          <svg className="auth-modal__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <h3 className="auth-modal__title">Welcome to Pawsitive!</h3>
          <p className="auth-modal__text">
            Sign in to your account or create one to access services, book appointments, and more.
          </p>
          <div className="auth-modal__actions">
            <button className="auth-modal__btn auth-modal__btn--primary" onClick={onSignIn}>
              Sign In
            </button>
            <button className="auth-modal__btn auth-modal__btn--secondary" onClick={onSignUp}>
              Sign Up
            </button>
            <button className="auth-modal__btn auth-modal__btn--ghost" onClick={onClose}>
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthModal;
