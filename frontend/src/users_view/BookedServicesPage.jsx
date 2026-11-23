import { useState, useEffect, useRef } from 'react'
import ConfirmModal from '../components/ConfirmModal.jsx'
import PaymentProofModal from '../components/PaymentProofModal.jsx'
import PaymentCountdown from '../components/PaymentCountdown.jsx'
import { normalizeStatus, getStatusStyle } from '../utils/bookingStatus.js'
import { PetIcon } from '../utils/petIcons.jsx'
import CopyableId from '../components/CopyableId.jsx'

const BookedServicesPage = ({ bookings = [], pets = [], isAuthenticated, onRemoveBooking, onViewBooking, token, paymentProofs = [], onProofUploaded }) => {
  const [filter, setFilter] = useState('All')
  const [bookingToRemove, setBookingToRemove] = useState(null)
  const [uploadFor, setUploadFor] = useState(null)

  const filteredBookings = filter === 'All'
    ? bookings
    : bookings.filter((b) => normalizeStatus(b.status) === filter)

  const revealObserver = useRef(null)
  const revealRefs = useRef([])
  useEffect(() => {
    revealObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible')
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    revealRefs.current.forEach((el) => el && revealObserver.current.observe(el))
    return () => {
      revealObserver.current?.disconnect()
      revealObserver.current = null
    }
  }, [])

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el)
      if (revealObserver.current) revealObserver.current.observe(el)
    }
  }

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .booked-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .booked-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .booked-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .booked-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .booked-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .booked-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .booked-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .booked-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .booked-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .booked-hero__title span { color: var(--gold); }

        .booked-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .booked-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
        }

        .booked-filters {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .booked-filter-btn {
          background: var(--white);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 999px;
          padding: 0.55rem 1.35rem;
          font-size: 0.85rem;
          font-family: inherit;
          color: var(--text-light);
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 500;
          box-shadow: var(--shadow-sm);
        }

        .booked-filter-btn:hover {
          border-color: var(--teal);
          color: var(--teal);
          transform: translateY(-2px);
        }

        .booked-filter-btn--active {
          background: var(--teal);
          border-color: var(--teal);
          color: var(--white);
          font-weight: 600;
        }

        .booked-filter-btn--active:hover {
          color: var(--white);
        }

        .booked-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .booked-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: row;
        }

        .booked-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.15);
        }

        .booked-card__image {
          flex: 0 0 160px;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .booked-card__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .booked-card__placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(201,169,110,0.15);
          color: var(--gold);
        }

        .booked-card__body {
          flex: 1;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .booked-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 0.25rem;
        }

        .booked-card__service {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
        }

        .booked-card__status {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          white-space: nowrap;
        }

        .booked-card__location {
          font-size: 0.85rem;
          color: var(--text-light);
        }

        .booked-card__id {
          font-size: 0.78rem;
          font-family: monospace;
          color: var(--text-light);
          margin-top: 2px;
        }

        .booked-card__row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-light);
        }

        .booked-card__row svg {
          color: var(--gold);
          flex-shrink: 0;
        }

        .booked-card__pet {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.8rem;
          color: var(--teal-light);
          font-weight: 600;
          margin-top: 0.25rem;
        }

        .booked-card__actions {
          display: flex;
          gap: 0.75rem;
          margin-top: auto;
          padding-top: 1rem;
        }

        .booked-card__btn {
          background: transparent;
          color: var(--text-light);
          border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 10px;
          padding: 0.5rem 1rem;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .booked-card__btn:hover {
          background: var(--teal);
          color: var(--white);
          border-color: var(--teal);
        }

        .booked-card__btn--primary {
          background: var(--status-color, var(--gold));
          color: var(--white);
          border-color: var(--status-color, var(--gold));
        }

        .booked-card__payment {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.6rem;
          margin-top: 0.75rem;
        }

        .booked-card__payment-badge {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          white-space: nowrap;
        }

        .booked-card__payment-badge--pending { background: rgba(230,168,23,0.15); color: #b8860b; }
        .booked-card__payment-badge--approved { background: rgba(76,175,127,0.15); color: #2e7d52; }
        .booked-card__payment-badge--rejected { background: rgba(198,40,40,0.1); color: #c62828; }
        .booked-card__countdown { font-size: 0.85rem; font-weight: 600; color: #8a4a00; }
        .booked-card__window-banner {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #8a4a00;
          background: #fff3e0;
          border-radius: var(--radius-sm);
          padding: 0.6rem 0.85rem;
          line-height: 1.4;
        }

        .booked-card__payment-reason {
          font-size: 0.85rem;
          color: var(--text-light);
          font-style: italic;
        }

        .booked-card__btn--primary:hover {
          background: var(--status-color, var(--gold));
          border-color: var(--status-color, var(--gold));
          filter: brightness(0.9);
        }

        .booked-empty {
          text-align: center;
          padding: 5rem 1rem;
          color: var(--text-light);
          grid-column: 1 / -1;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .booked-empty__icon {
          width: 64px;
          height: 64px;
          color: rgba(201,169,110,0.3);
          margin-bottom: 1rem;
        }

        .booked-empty__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }


        @media (max-width: 768px) {
          .booked-content { padding: 2rem 1.5rem 3rem; }
          .booked-grid { grid-template-columns: 1fr; }
          /* Narrow picture strip on phones -- at 120px it took a third of
             the card and squeezed the service name to one word per line */
          .booked-card__image { flex: 0 0 64px; }
          .booked-card__image svg { width: 26px; height: 26px; }
          /* Status badge under the service name so the name gets the full width */
          .booked-card__top { flex-direction: column; align-items: flex-start; gap: 0.4rem; }
          .booked-hero__title { font-size: 2.4rem; }
        }
      `}</style>

      <div className="booked-page">
        <section className="booked-hero">
          <div className="booked-hero__bg">
            <div className="booked-hero__blob booked-hero__blob--1" />
            <div className="booked-hero__blob booked-hero__blob--2" />
          </div>
          <div className="booked-hero__content">
            <div className="booked-hero__label">Appointments</div>
            <h1 className="booked-hero__title">My <span>Bookings</span></h1>
            <p className="booked-hero__subtitle">Manage your appointments and service history with ease.</p>
          </div>
        </section>

        <main className="booked-content">
          <div className="booked-filters">
            {['All', 'Upcoming', 'In Progress', 'Completed', 'Cancelled'].map((f) => (
              <button
                key={f}
                className={`booked-filter-btn ${filter === f ? 'booked-filter-btn--active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="booked-grid">
            {filteredBookings.length === 0 ? (
              <div className="booked-empty reveal" ref={addToRefs}>
                <svg className="booked-empty__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <p className="booked-empty__title">
                  {isAuthenticated ? 'No bookings found' : 'Sign up to book a service'}
                </p>
                <p>
                  {isAuthenticated
                    ? `You don't have any ${filter.toLowerCase()} appointments.`
                    : 'Create an account first to book any of our available services.'}
                </p>
              </div>
            ) : (
              filteredBookings.map((booking) => {
                const status = getStatusStyle(booking.status)
                const pet = pets.find((p) => p.name === booking.pet)
                const petImage = pet?.image || booking.image
                return (
                  <div key={booking.id} className="booked-card reveal" ref={addToRefs}>
                    <div className="booked-card__image">
                      {petImage ? (
                        <img
                          src={petImage}
                          alt={booking.pet || booking.service}
                          onError={(e) => {
                            e.target.style.display = 'none'
                            const placeholder = e.target.parentElement.querySelector('.booked-card__placeholder')
                            if (placeholder) placeholder.style.display = 'flex'
                          }}
                        />
                      ) : null}
                      <div
                        className="booked-card__placeholder"
                        style={{ display: petImage ? 'none' : 'flex' }}
                      >
                        <PetIcon type={pet?.type} breed={pet?.breed} size={40} />
                      </div>
                    </div>

                    <div className="booked-card__body">
                      <div className="booked-card__top">
                        <span className="booked-card__service">{booking.service}</span>
                        <span
                          className="booked-card__status"
                          style={{ background: status.bg, color: status.color }}
                        >
                          {status.label}
                        </span>
                      </div>
                      <div className="booked-card__id">
                        <CopyableId id={booking.id} label="Booking ID" truncate truncateLength={8} />
                      </div>
                      <span className="booked-card__location">{booking.location}</span>

                      <div className="booked-card__row">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                        {booking.date}
                      </div>

                      <div className="booked-card__row">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <polyline points="12 6 12 12 16 14" />
                        </svg>
                        {booking.time}
                      </div>

                      <div className="booked-card__pet">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                        {booking.pet}
                      </div>

                      {booking.totalPrice != null && (
                        <div className="booked-card__row">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="1" x2="12" y2="23" />
                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                          </svg>
                          ₱{Number(booking.totalPrice).toLocaleString()} total
                        </div>
                      )}

                      {booking.waiverStatus === 'rejected' && (
                        <div className="booked-card__row">
                          <span className="booked-card__payment-badge booked-card__payment-badge--pending">Signing Waiver Manually at Check-In</span>
                          {booking.waiverRejectReason && <span className="booked-card__payment-reason">{booking.waiverRejectReason}</span>}
                        </div>
                      )}

                      {/* GAP FIX: real 15-minute payment-proof-upload window.
                          "expired" is a distinct backend status from
                          "cancelled" -- a deliberate cancel is never silently
                          reinstated, an expired reservation IS automatically
                          reinstated if proof lands late and the slot is still
                          free, so the copy here deliberately avoids
                          "cancelled" language. The Upload Payment Proof
                          button below stays visible/enabled either way --
                          late uploads can still succeed. */}
                      {normalizeStatus(booking.status) === 'Expired' ? (
                        <div className="booked-card__row">
                          <span className="booked-card__window-banner">
                            Your reservation window passed without payment — this time slot has been released. You can still upload payment proof below; it will go through automatically if the slot hasn't been taken by someone else.
                          </span>
                        </div>
                      ) : booking.paymentDeadline ? (
                        <div className="booked-card__row">
                          <PaymentCountdown deadline={booking.paymentDeadline} className="booked-card__countdown" />
                        </div>
                      ) : null}

                      <div className="booked-card__actions">
                        <button
                          className="booked-card__btn booked-card__btn--primary"
                          style={{ '--status-color': status.color }}
                          onClick={() => onViewBooking && onViewBooking(booking)}
                        >
                          View Details
                        </button>
                        {normalizeStatus(booking.status) === 'Upcoming' && (
                          <button className="booked-card__btn" onClick={() => setBookingToRemove(booking)}>Cancel</button>
                        )}
                      </div>

                      {(() => {
                        const proof = paymentProofs.find((p) => p.reference_type === 'booking' && p.reference_id === booking.id)
                        if (!proof) {
                          return (
                            <div className="booked-card__payment">
                              <button type="button" className="booked-card__btn" onClick={() => setUploadFor(booking.id)}>
                                Upload Payment Proof
                              </button>
                            </div>
                          )
                        }
                        if (proof.status === 'pending_review') {
                          return (
                            <div className="booked-card__payment">
                              <span className="booked-card__payment-badge booked-card__payment-badge--pending">Payment Pending Review</span>
                            </div>
                          )
                        }
                        if (proof.status === 'approved') {
                          return (
                            <div className="booked-card__payment">
                              <span className="booked-card__payment-badge booked-card__payment-badge--approved">Payment Confirmed</span>
                            </div>
                          )
                        }
                        if (proof.status === 'rejected') {
                          return (
                            <div className="booked-card__payment">
                              <span className="booked-card__payment-badge booked-card__payment-badge--rejected">Payment Rejected</span>
                              {proof.reject_reason && <span className="booked-card__payment-reason">{proof.reject_reason}</span>}
                              <button type="button" className="booked-card__btn" onClick={() => setUploadFor(booking.id)}>
                                Re-upload Payment Proof
                              </button>
                            </div>
                          )
                        }
                        return null
                      })()}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </main>
      </div>
      <PaymentProofModal
        isOpen={Boolean(uploadFor)}
        onClose={() => setUploadFor(null)}
        token={token}
        referenceType="booking"
        referenceId={uploadFor}
        onUploaded={() => { if (onProofUploaded) onProofUploaded() }}
      />
      <ConfirmModal
        isOpen={Boolean(bookingToRemove)}
        onClose={() => setBookingToRemove(null)}
        onConfirm={() => {
          if (bookingToRemove && onRemoveBooking) onRemoveBooking(bookingToRemove.id)
          setBookingToRemove(null)
        }}
        title="Cancel booking?"
        message="Are you sure you want to cancel this booking? This action cannot be undone."
        confirmText="Cancel"
        cancelText="Keep Booking"
      />
    </>
  )
}

export default BookedServicesPage
