import { useState } from 'react'
import { PetIcon, getPetColor, formatPetAge } from '../utils/petIcons.jsx'
import LiveTrackingSection from '../components/LiveTrackingSection.jsx'

const PetProfilePage = ({ pet, onBack, onDelete, isAuthenticated, userMenuItems, onTrackPet }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  if (!pet) return null

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = () => {
    setShowDeleteConfirm(false)
    if (onDelete) {
      onDelete(pet)
    }
    if (onBack) {
      onBack()
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false)
  }

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --danger: #e76f51;
          --danger-dark: #c0532f;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-lg: 24px;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .petprofile-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }

        .petprofile-hero {
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .petprofile-hero__back {
          position: absolute;
          top: 1.5rem;
          left: 1.5rem;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--white);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }

        .petprofile-hero__back:hover {
          background: rgba(255,255,255,0.25);
          transform: translateX(-3px);
        }

        .petprofile-hero__delete {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: rgba(231,111,81,0.18);
          border: 1px solid rgba(231,111,81,0.4);
          color: #ffd9cc;
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .petprofile-hero__delete:hover {
          background: var(--danger);
          color: var(--white);
          border-color: var(--danger);
        }

        .petprofile-hero__content {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .petprofile-hero__image {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: var(--white);
          border: 4px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          flex-shrink: 0;
          overflow: hidden;
        }

        .petprofile-hero__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .petprofile-hero__info {
          flex: 0 1 auto;
          min-width: 180px;
        }

        .petprofile-hero__title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .petprofile-hero__breed {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.85);
          margin-bottom: 0.5rem;
        }

        .petprofile-hero__id {
          font-size: 1rem;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
        }

        .petprofile-hero__qr {
          width: 100px;
          height: 100px;
          border-radius: var(--radius-sm);
          background: var(--white);
          border: 1px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
        }

        .petprofile-hero__qr img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .petprofile-hero__qr-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: repeating-linear-gradient(
            45deg,
            #f8f8f8,
            #f8f8f8 4px,
            #eeeeee 4px,
            #eeeeee 8px
          );
          color: var(--text-muted);
        }

        .petprofile-hero__qr-placeholder svg {
          width: 40px;
          height: 40px;
          opacity: 0.5;
        }

        .petprofile-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
        }

        .petprofile-content {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          animation: slideUp 0.3s ease-out;
        }

        .petprofile-section {
          padding: 2rem;
          border-bottom: 1px solid #e0e0e0;
        }

        .petprofile-section:last-child {
          border-bottom: none;
        }

        .petprofile-section__title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 2px solid var(--gold);
        }

        .petprofile-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .petprofile-item {
          display: flex;
          flex-direction: column;
        }

        .petprofile-item__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.4rem;
        }

        .petprofile-item__value {
          font-size: 1rem;
          color: var(--text);
          font-weight: 500;
        }

        /* Delete Confirmation Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease-out;
        }

        .delete-confirm-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          max-width: 420px;
          width: 90%;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease-out;
          text-align: center;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .delete-confirm-modal__icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 1rem;
          border-radius: 50%;
          background: rgba(231,111,81,0.1);
          color: var(--danger);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .delete-confirm-modal__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .delete-confirm-modal__text {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .delete-confirm-modal__text strong {
          color: var(--text);
        }

        .delete-confirm-modal__actions {
          display: flex;
          gap: 0.75rem;
        }

        .modal-btn {
          flex: 1;
          padding: 0.75rem;
          border-radius: 999px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
          font-family: inherit;
        }

        .modal-btn--danger {
          background: var(--danger);
          color: var(--white);
        }

        .modal-btn--danger:hover {
          background: var(--danger-dark);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(231,111,81,0.4);
        }

        .modal-btn--secondary {
          background: #f0f0f0;
          color: var(--text);
        }

        .modal-btn--secondary:hover {
          background: #e0e0e0;
        }

        @media (max-width: 768px) {
          .petprofile-grid {
            grid-template-columns: 1fr;
          }
          .petprofile-hero__content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          .petprofile-hero__image {
            width: 100px;
            height: 100px;
          }
          .petprofile-hero__qr {
            width: 80px;
            height: 80px;
          }
          .petprofile-hero__title {
            font-size: 2rem;
          }
          .petprofile-container {
            padding: 1rem;
          }
          .petprofile-section {
            padding: 1.5rem;
          }
          .petprofile-hero__delete span {
            display: none;
          }
        }
      `}</style>

      <div className="petprofile-page">
        <div className="petprofile-hero">
          <button className="petprofile-hero__back" onClick={onBack}>← Back</button>
          <button className="petprofile-hero__delete" onClick={handleDeleteClick}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
            <span>Delete</span>
          </button>
          <div className="petprofile-hero__content">
            <div className="petprofile-hero__image" style={pet.image ? { background: pet.color || getPetColor(pet.id || pet.name) } : { background: '#f3f4f6', color: '#8a9bb0' }}>
              {pet.image ? (
                <img src={pet.image} alt={pet.name} />
              ) : (
                <PetIcon type={pet.type} breed={pet.breed} size={80} />
              )}
            </div>
            <div className="petprofile-hero__info">
              <h1 className="petprofile-hero__title">{pet.name}</h1>
              <p className="petprofile-hero__breed">Breed: {pet.breed}</p>
              <p className="petprofile-hero__id">ID: {pet.id}</p>
            </div>
            <div className="petprofile-hero__qr">
              {pet.qrCode ? (
                <img src={pet.qrCode} alt="QR Code" />
              ) : (
                <div className="petprofile-hero__qr-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="petprofile-container">
          <div className="petprofile-content">
            {/* Live Tracking */}
            <LiveTrackingSection pet={pet} onTrack={onTrackPet} />

            {/* Basic Information */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Basic Information</h2>
              <div className="petprofile-grid">
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Pet ID</span>
                  <span className="petprofile-item__value">{pet.id}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Breed</span>
                  <span className="petprofile-item__value">{pet.breed}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Birthdate</span>
                  <span className="petprofile-item__value">{pet.birthdate}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Age</span>
                  <span className="petprofile-item__value">{formatPetAge(pet.age)}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Sex</span>
                  <span className="petprofile-item__value">{pet.sex}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Weight</span>
                  <span className="petprofile-item__value">{pet.weight}</span>
                </div>
              </div>
            </div>

            {/* Health Information */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Health Information</h2>
              <div className="petprofile-grid">
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Vaccination Records</span>
                  <span className="petprofile-item__value">{pet.vaccinationRecords}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Dietary Restrictions</span>
                  <span className="petprofile-item__value">{pet.dietaryRestrictions}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Allergies</span>
                  <span className="petprofile-item__value">{pet.allergies}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Medications</span>
                  <span className="petprofile-item__value">{pet.medications}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Disability</span>
                  <span className="petprofile-item__value">{pet.disability || 'None'}</span>
                </div>
              </div>
            </div>

            {/* Behavioral Information */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Behavioral Information</h2>
              <div className="petprofile-grid">
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Temperament</span>
                  <span className="petprofile-item__value">{pet.temperament}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Triggers</span>
                  <span className="petprofile-item__value">{pet.triggers}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Social Preference</span>
                  <span className="petprofile-item__value">{pet.socialPreference}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Compatibility</span>
                  <span className="petprofile-item__value">{pet.compatibility}</span>
                </div>
              </div>
            </div>

            {/* Owner Contact */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Owner Contact</h2>
              <div className="petprofile-grid">
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Owner Name</span>
                  <span className="petprofile-item__value">{pet.ownerName}</span>
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Contact Number</span>
                  <span className="petprofile-item__value">{pet.contactNo}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={handleCancelDelete}>
          <div className="delete-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="delete-confirm-modal__icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
              </svg>
            </div>
            <h3 className="delete-confirm-modal__title">Delete this profile?</h3>
            <p className="delete-confirm-modal__text">
              Are you sure you want to delete <strong>{pet.name}</strong>'s profile? This action cannot be undone.
            </p>
            <div className="delete-confirm-modal__actions">
              <button className="modal-btn modal-btn--secondary" onClick={handleCancelDelete}>Cancel</button>
              <button className="modal-btn modal-btn--danger" onClick={handleConfirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PetProfilePage
