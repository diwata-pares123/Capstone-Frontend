import { X } from 'lucide-react'

const TERMS_SECTIONS = [
  {
    heading: '1. Acceptance of Terms',
    body: 'By creating an account or using any Pawsitive service - grooming, hotel boarding, daycare, training, veterinary consultations, or our online shop - you agree to these Terms & Conditions. If you do not agree, please do not use the platform.',
  },
  {
    heading: '2. Account Responsibilities',
    body: 'You are responsible for keeping your login credentials secure and for all activity under your account. Please provide accurate information about yourself and your pets so we can deliver safe, appropriate care.',
  },
  {
    heading: '3. Bookings & Cancellations',
    body: 'Service bookings (grooming, boarding, daycare, training, vet consultations) are subject to availability. Please cancel or reschedule with reasonable notice - late cancellations or no-shows may be subject to a fee at the facility\'s discretion.',
  },
  {
    heading: '4. Pet Health & Safety',
    body: 'You confirm that any pet brought to our facility is up to date on required vaccinations and is not knowingly carrying a contagious illness. Pawsitive staff may decline service if a pet appears unwell or poses a risk to other animals or staff.',
  },
  {
    heading: '5. Payments',
    body: 'Prices for services and shop items are shown at checkout and may change without prior notice. Payment is due at the time of booking or purchase unless otherwise stated.',
  },
  {
    heading: '6. Limitation of Liability',
    body: 'While we take every reasonable precaution to keep pets safe and comfortable, Pawsitive is not liable for pre-existing conditions, incidents caused by undisclosed aggressive behavior, or events outside our reasonable control.',
  },
  {
    heading: '7. Changes to These Terms',
    body: 'We may update these Terms from time to time. Continued use of the platform after changes are posted means you accept the revised Terms.',
  },
]

const PRIVACY_SECTIONS = [
  {
    heading: '1. Information We Collect',
    body: 'We collect the information you provide when creating an account (name, email, contact details), pet profiles (name, breed, medical notes), and booking or order history for our services and shop.',
  },
  {
    heading: '2. How We Use Your Information',
    body: 'Your information is used to manage your account, process bookings and orders, communicate updates about your pets and appointments, and improve the services we offer.',
  },
  {
    heading: '3. Sharing of Information',
    body: 'We do not sell your personal information. Limited data is shared only with staff directly involved in delivering your booked service (e.g. groomers, front desk, veterinary partners) and with payment processors needed to complete a transaction.',
  },
  {
    heading: '4. Data Storage & Security',
    body: 'We take reasonable technical and organizational measures to protect your data from unauthorized access, loss, or misuse. No method of storage or transmission is 100% secure, but we work to keep your information safe.',
  },
  {
    heading: '5. Your Choices',
    body: 'You can review and update your account and privacy preferences (marketing emails, data sharing, profile visibility) at any time from your Settings page, and may request deletion of your account by contacting us.',
  },
  {
    heading: '6. Cookies & Local Storage',
    body: 'We use browser local storage to keep you signed in and remember preferences such as your cart and recently viewed pages. This data stays on your device and is not sold to third parties.',
  },
  {
    heading: '7. Changes to This Policy',
    body: 'We may update this Privacy Policy periodically. Significant changes will be reflected here with an updated effective date.',
  },
]

const LegalModal = ({ type, onClose }) => {
  if (!type) return null
  const isTerms = type === 'terms'
  const sections = isTerms ? TERMS_SECTIONS : PRIVACY_SECTIONS

  return (
    <>
      <style>{`
        .legal-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1.5rem;
          animation: legalFadeIn 0.2s ease;
        }
        .legal-modal {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          width: 100%;
          max-width: 640px;
          max-height: 85vh;
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(11, 60, 63, 0.15));
          animation: legalSlideUp 0.25s ease;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .legal-modal__header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.5rem 1.5rem 1rem;
          border-bottom: 1px solid rgba(11, 60, 63, 0.1);
        }
        .legal-modal__title {
          margin: 0 0 0.25rem;
          font-size: 1.3rem;
          font-weight: 800;
          color: var(--teal, #0b3c3f);
        }
        .legal-modal__updated {
          margin: 0;
          font-size: 0.8rem;
          color: var(--text-muted, #666);
        }
        .legal-modal__close {
          background: none;
          border: none;
          color: var(--teal, #0b3c3f);
          cursor: pointer;
          padding: 0.25rem;
          display: flex;
          flex-shrink: 0;
        }
        .legal-modal__close:hover {
          color: var(--gold, #c9a96e);
        }
        .legal-modal__body {
          padding: 1.25rem 1.5rem 1.75rem;
          overflow-y: auto;
        }
        .legal-modal__section {
          margin-bottom: 1.5rem;
        }
        .legal-modal__section:last-child {
          margin-bottom: 0;
        }
        .legal-modal__section h3 {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          margin: 0 0 0.4rem;
        }
        .legal-modal__section p {
          font-size: 0.9rem;
          line-height: 1.65;
          color: var(--text, #333333);
          margin: 0;
        }
        @keyframes legalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes legalSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="legal-modal-overlay" onClick={onClose}>
        <div className="legal-modal" onClick={(e) => e.stopPropagation()}>
          <div className="legal-modal__header">
            <div>
              <h2 className="legal-modal__title">{isTerms ? 'Terms & Conditions' : 'Privacy Policy'}</h2>
              <p className="legal-modal__updated">Last updated: September 2026</p>
            </div>
            <button className="legal-modal__close" onClick={onClose} aria-label="Close">
              <X size={22} />
            </button>
          </div>
          <div className="legal-modal__body">
            {sections.map((section) => (
              <div key={section.heading} className="legal-modal__section">
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default LegalModal
