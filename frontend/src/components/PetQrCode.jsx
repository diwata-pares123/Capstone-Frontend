// Shows the real backend-issued QR image when there is one. GAP FIX (earlier
// this session): this used to generate a fake, actually-scannable QR code
// client-side for pets with no real one yet -- confirmed live that encoded a
// plain "Pet ID: X | Name: Y" string nothing on the backend could look up, so
// scanning it just failed silently. Reverted to an honest placeholder instead
// -- never claim a pet is QR-trackable when it isn't.
const PetQrCode = ({ pet }) => {
  if (pet.qrCode) return <img src={pet.qrCode} alt={`QR code for ${pet.name}`} />

  return (
    <div className="pet-qr-code__placeholder" role="img" aria-label={`No QR code yet for ${pet.name}`}>
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
      </svg>
      <style>{`
        .pet-qr-code__placeholder {
          width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
          background: repeating-linear-gradient(45deg, #f8f8f8, #f8f8f8 4px, #eeeeee 4px, #eeeeee 8px);
          color: var(--text-muted);
        }
      `}</style>
    </div>
  )
}

export default PetQrCode
