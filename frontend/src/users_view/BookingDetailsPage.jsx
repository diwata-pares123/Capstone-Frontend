import BackButton from '../components/BackButton.jsx'

const BookingDetailsPage = ({ booking, pets, onBack, onTrackPet }) => {
  if (!booking) return null

  const pet = pets.find((p) => p.name === booking.pet)

  const handleTrackProgress = () => {
    if (!pet) return
    onTrackPet(pet)
  }

  const statusStyle = {
    background:
      booking.status === 'Upcoming'
        ? 'rgba(42,158,143,0.1)'
        : booking.status === 'Completed'
        ? 'rgba(102,102,102,0.1)'
        : booking.status === 'Cancelled'
        ? 'rgba(231,111,81,0.1)'
        : 'rgba(201,169,110,0.15)',
    color:
      booking.status === 'Upcoming'
        ? '#2a9d8f'
        : booking.status === 'Completed'
        ? '#666'
        : booking.status === 'Cancelled'
        ? '#e76f51'
        : '#b8860b',
  }

  return (
    <>
      <style>{`
        .booking-details-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }

        .booking-details-header {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 6rem 0 4rem;
          text-align: center;
          overflow: hidden;
          border: 0 !important;
          border-top: none !important;
          border-bottom: none !important;
          outline: none;
          margin: -72px 0 0 0;
          width: 100%;
          box-sizing: border-box;
        }

        .booking-details-header__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .booking-details-header__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .booking-details-header__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .booking-details-header__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          padding: 0 2rem;
          animation: fadeInUp 0.8s ease-out;
        }

        .booking-details-header__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin: 0 0 1rem;
          letter-spacing: -1px;
        }

        .booking-details-header__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          margin: 0;
        }

        .booking-details-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .booking-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          padding: 1.5rem;
        }

        .booking-card__title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .booking-details__row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          font-size: 0.95rem;
        }

        .booking-details__row:last-child {
          border-bottom: none;
        }

        .booking-details__label {
          color: var(--text-light);
        }

        .booking-details__value {
          font-weight: 600;
          color: var(--teal);
          text-align: right;
        }

        .booking-details__status {
          display: inline-block;
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .booking-details__actions {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .booking-details__btn {
          padding: 0.85rem 1.75rem;
          border-radius: 999px;
          border: none;
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .booking-details__btn--primary {
          background: var(--teal);
          color: var(--white);
        }

        .booking-details__btn--primary:hover {
          background: var(--teal-light);
        }

        .booking-details__btn--secondary {
          background: var(--white);
          color: var(--teal);
          border: 1.5px solid var(--teal);
        }

        .booking-details__btn--secondary:hover {
          background: var(--teal);
          color: var(--white);
        }

        .booking-details__btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .booking-details-header { padding: 3rem 0; }
          .booking-details-header__content { padding: 0 1.5rem; }
          .booking-details-header__title { font-size: 2.4rem; }
          .booking-details-content { padding: 1.5rem; }
          .booking-details__row { flex-direction: column; align-items: flex-start; gap: 0.25rem; }
          .booking-details__value { text-align: left; }
        }
      `}</style>

      <div className="booking-details-page">
        <section className="booking-details-header">
          <div className="booking-details-header__blob booking-details-header__blob--1" />
          <div className="booking-details-header__blob booking-details-header__blob--2" />
          <BackButton onClick={onBack} style={{ top: '5.5rem' }} />
          <div className="booking-details-header__content">
            <h1 className="booking-details-header__title">{booking.service}</h1>
            <p className="booking-details-header__subtitle">Booking Details</p>
          </div>
        </section>

        <main className="booking-details-content">
          <div className="booking-card">
            <div className="booking-card__title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Appointment Information
            </div>

            <div className="booking-details__row">
              <span className="booking-details__label">Pet</span>
              <span className="booking-details__value">{booking.pet}</span>
            </div>

            <div className="booking-details__row">
              <span className="booking-details__label">Date</span>
              <span className="booking-details__value">{booking.date || '—'}</span>
            </div>

            <div className="booking-details__row">
              <span className="booking-details__label">Time</span>
              <span className="booking-details__value">{booking.time}</span>
            </div>

            <div className="booking-details__row">
              <span className="booking-details__label">Status</span>
              <span className="booking-details__status" style={statusStyle}>
                {booking.status}
              </span>
            </div>

            <div className="booking-details__row">
              <span className="booking-details__label">Staff</span>
              <span className="booking-details__value">{booking.staff || '—'}</span>
            </div>

            <div className="booking-details__row">
              <span className="booking-details__label">Customer</span>
              <span className="booking-details__value">{booking.customer || '—'}</span>
            </div>

            {booking.addOns && booking.addOns.length > 0 && (
              <div className="booking-details__row">
                <span className="booking-details__label">Add-ons</span>
                <span className="booking-details__value">{booking.addOns.join(', ')}</span>
              </div>
            )}

            {booking.notes && (
              <div className="booking-details__row">
                <span className="booking-details__label">Notes</span>
                <span className="booking-details__value">{booking.notes}</span>
              </div>
            )}
          </div>

          <div className="booking-card">
            <div className="booking-card__title">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              Actions
            </div>
            <div className="booking-details__actions">
              <button className="booking-details__btn booking-details__btn--primary" onClick={handleTrackProgress} disabled={!pet}>
                Track Progress
              </button>
              <button className="booking-details__btn booking-details__btn--secondary" onClick={onBack}>
                Back to Bookings
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default BookingDetailsPage
