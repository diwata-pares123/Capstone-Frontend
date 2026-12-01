import { useState } from 'react'
import BackButton from '../components/BackButton.jsx'
import { getStatusStyle, normalizeStatus } from '../utils/bookingStatus.js'
import { submitReview } from '../services/feedbackService.js'
import { addLocalFeedback, hasLocalFeedbackFor, notifyFeedbackChanged } from '../utils/feedbackStore.js'
import CopyableId from '../components/CopyableId.jsx'
import { submitWaiver } from '../services/bookingService.js'
import LiveCameraCapture from '../grommer_attendant_view/LiveCameraCapture.jsx'

const BookingDetailsPage = ({ booking, pets, token, userName, onBack, onTrackPet }) => {
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  const [rating, setRating] = useState(0)
  const [comments, setComments] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [feedbackError, setFeedbackError] = useState('')
  const [submitted, setSubmitted] = useState(() => hasLocalFeedbackFor(booking?.id))
  // Rejected waiver: the owner can still sign on-site at check-in, or upload
  // a new signed copy here for Frontdesk to review again
  const [waiverFile, setWaiverFile] = useState(null)
  const [waiverUploading, setWaiverUploading] = useState(false)
  const [waiverMsg, setWaiverMsg] = useState(null) // { ok, text }
  // GAP FIX, 2026-12-01: gallery-only upload, no in-app camera affordance --
  // reuses the same existing camera component Live Updates already uses.
  const [waiverCameraOpen, setWaiverCameraOpen] = useState(false)
  const handleWaiverPhotoCapture = async (shot) => {
    const blob = await (await fetch(shot.mediaUrl)).blob()
    setWaiverFile(new File([blob], `signed-waiver-${Date.now()}.jpg`, { type: shot.mime }))
    setWaiverMsg(null)
    setWaiverCameraOpen(false)
  }

  if (!booking) return null

  const pet = pets.find((p) => p.name === booking.pet)

  const reuploadWaiver = async () => {
    if (!waiverFile || waiverUploading) return
    if (!token) { setWaiverMsg({ ok: false, text: 'Sign in again to upload your waiver.' }); return }
    setWaiverUploading(true)
    setWaiverMsg(null)
    try {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(new Error('Could not read the waiver file.'))
        reader.readAsDataURL(waiverFile)
      })
      const [header, scan_base64] = String(dataUrl).split(',')
      const res = await submitWaiver({
        token,
        booking_id: booking.id,
        pet_id: booking.petId || pet?.id,
        waiver_content: 'Re-uploaded signed waiver',
        scan_base64,
        mime_type: header?.match(/data:(.*?);base64/)?.[1] || waiverFile.type,
      })
      if (res?.success) {
        setWaiverMsg({ ok: true, text: 'Uploaded! Frontdesk will review your new waiver.' })
        setWaiverFile(null)
      } else {
        setWaiverMsg({ ok: false, text: res?.message || 'Could not upload the waiver. You can still sign it at check-in.' })
      }
    } catch (err) {
      setWaiverMsg({ ok: false, text: err?.message || 'Could not upload the waiver. You can still sign it at check-in.' })
    } finally {
      setWaiverUploading(false)
    }
  }
  const normalizedStatus = normalizeStatus(booking.status)
  const canTrackProgress = normalizedStatus === 'In Progress' || normalizedStatus === 'Completed'
  // Real bookings (with a serviceRequestId) go to the backend; local demo
  // bookings are kept in the local feedback store so they still show up on
  // the landing page and in the Manager's Feedback page.
  const canLeaveFeedback = normalizedStatus === 'Completed'

  const handleTrackProgress = () => {
    if (!pet || !canTrackProgress) return
    onTrackPet(pet, normalizedStatus)
  }

  const saveLocally = () => {
    addLocalFeedback({ bookingId: booking.id, name: userName || booking.customer, stars: rating, text: comments })
    setSubmitted(true)
    setFeedbackOpen(false)
  }

  const handleSubmitFeedback = async () => {
    if (rating === 0) return
    if (!token || !booking.serviceRequestId) {
      saveLocally()
      return
    }
    setSubmitting(true)
    setFeedbackError('')
    try {
      const res = await submitReview({
        token,
        service_request_id: booking.serviceRequestId,
        rating,
        comments: comments.trim() || undefined,
      })
      if (!res?.success) {
        setFeedbackError(res?.message || 'Could not submit your feedback. Please try again.')
        return
      }
      setSubmitted(true)
      setFeedbackOpen(false)
      notifyFeedbackChanged()
    } catch (err) {
      // Backend not reachable (no HTTP status) — keep the review locally instead of losing it
      if (err?.status === undefined) {
        saveLocally()
      } else {
        setFeedbackError(err?.message || 'Could not submit your feedback. Please try again.')
      }
    } finally {
      setSubmitting(false)
    }
  }

  const status = getStatusStyle(booking.status)
  const statusStyle = { background: status.bg, color: status.color }

  return (
    <>
      <style>{`
        .booking-details-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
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

        .booking-details__waiver { display: flex; flex-direction: column; align-items: flex-end; gap: .5rem; text-align: right; max-width: 65%; }
        .booking-details__waiver-upload { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; justify-content: flex-end; }
        .booking-details__waiver-upload input { font-size: .8rem; max-width: 100%; }
        .booking-details__waiver-btn { border: none; background: var(--teal); color: #fff; border-radius: 999px; padding: .5rem 1rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; min-height: 36px; }
        .booking-details__waiver-btn:disabled { opacity: .5; cursor: not-allowed; }
        .booking-details__waiver-btn--ghost { background: none; border: 1.5px solid var(--teal); color: var(--teal); }
        .booking-details__waiver-msg { font-size: .8rem; font-weight: 600; }
        .booking-details__waiver-msg.is-ok { color: #2e7d32; }
        .booking-details__waiver-msg.is-error { color: #c62828; }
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

        .booking-details__track-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 100%;
          margin-top: 1.25rem;
          padding: 0.85rem 1.75rem;
          border-radius: 999px;
          border: none;
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          background: var(--teal);
          color: var(--white);
        }

        .booking-details__track-btn:hover:not(:disabled) {
          background: var(--teal-light);
        }

        .booking-details__track-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .booking-feedback-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 100%;
          margin-top: 0.75rem;
          padding: 0.85rem 1.75rem;
          border-radius: 999px;
          border: 1.5px solid var(--gold);
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          background: transparent;
          color: var(--gold);
        }

        .booking-feedback-btn:hover {
          background: var(--gold);
          color: var(--white);
        }

        .booking-feedback-form {
          margin-top: 0.75rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        .booking-feedback-form__label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--teal);
          margin-bottom: 0.5rem;
          display: block;
        }

        .booking-feedback-stars {
          display: flex;
          gap: 0.35rem;
          margin-bottom: 1rem;
        }

        .booking-feedback-star {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          color: var(--gold);
        }

        .booking-feedback-textarea {
          width: 100%;
          min-height: 90px;
          padding: 0.75rem;
          border: 1px solid rgba(0,0,0,0.1);
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.9rem;
          resize: vertical;
          margin-bottom: 1rem;
        }

        .booking-feedback-error {
          color: #c62828;
          font-size: 0.85rem;
          margin-bottom: 0.75rem;
        }

        .booking-feedback-thanks {
          margin-top: 0.75rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(0,0,0,0.06);
          text-align: center;
          color: var(--teal);
          font-weight: 600;
          font-size: 0.9rem;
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
          /* The header starts under the fixed top bar and the Back button
             floats at 5.5rem, so the title needs to start below both --
             with 3rem it was hidden behind the bar and under the button */
          .booking-details-header { padding: 8.5rem 0 2.5rem; }
          .booking-details-header__content { padding: 0 1.5rem; }
          .booking-details-header__title { font-size: 1.8rem; line-height: 1.2; overflow-wrap: anywhere; }
          .booking-details-content { padding: 1.5rem; }
          .booking-details__row { flex-direction: column; align-items: flex-start; gap: 0.25rem; }
          .booking-details__value { text-align: left; }
          .booking-details__waiver { align-items: flex-start; text-align: left; max-width: 100%; }
          .booking-details__waiver-upload { justify-content: flex-start; }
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
              <span className="booking-details__label">Booking ID</span>
              <span className="booking-details__value"><CopyableId id={booking.id} /></span>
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
                {status.label}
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

            {booking.totalPrice != null && (
              <div className="booking-details__row">
                <span className="booking-details__label">Total Price</span>
                <span className="booking-details__value">₱{Number(booking.totalPrice).toLocaleString()}</span>
              </div>
            )}

            {booking.amountDueNow != null && (
              <div className="booking-details__row">
                <span className="booking-details__label">Reservation Fee Due</span>
                <span className="booking-details__value">₱{Number(booking.amountDueNow).toLocaleString()}</span>
              </div>
            )}

            {booking.waiverStatus === 'rejected' && (
              <div className="booking-details__row booking-details__row--waiver">
                <span className="booking-details__label">Waiver</span>
                <div className="booking-details__waiver">
                  <span className="booking-details__value">
                    Not accepted{booking.waiverRejectReason ? ` — ${booking.waiverRejectReason}` : ''}. You can sign it at check-in, or upload a new signed copy:
                  </span>
                  {['Upcoming', 'Pending', 'Confirmed'].includes(normalizedStatus) && !waiverMsg?.ok && (
                    <div className="booking-details__waiver-upload">
                      <input type="file" accept="image/*,.pdf" aria-label="Signed waiver file" onChange={(e) => { setWaiverFile(e.target.files?.[0] || null); setWaiverMsg(null) }} />
                      <button type="button" className="booking-details__waiver-btn booking-details__waiver-btn--ghost" onClick={() => setWaiverCameraOpen(true)}>
                        Take Photo
                      </button>
                      <button type="button" className="booking-details__waiver-btn" disabled={!waiverFile || waiverUploading} onClick={reuploadWaiver}>
                        {waiverUploading ? 'Uploading…' : 'Upload new waiver'}
                      </button>
                    </div>
                  )}
                  {waiverCameraOpen && (
                    <LiveCameraCapture onCapture={handleWaiverPhotoCapture} onClose={() => setWaiverCameraOpen(false)} />
                  )}
                  {waiverMsg && <span className={`booking-details__waiver-msg ${waiverMsg.ok ? 'is-ok' : 'is-error'}`}>{waiverMsg.text}</span>}
                </div>
              </div>
            )}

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

            <button
              className="booking-details__track-btn"
              onClick={handleTrackProgress}
              disabled={!pet || !canTrackProgress}
              title={!canTrackProgress ? 'Available once your booking is in progress or completed' : undefined}
            >
              {/* Location pin with a ring under its tip */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6z" />
                <circle cx="12" cy="8" r="2.2" />
                <path d="M8 16.6c-2.4.5-4 1.4-4 2.4 0 1.66 3.58 3 8 3s8-1.34 8-3c0-1-1.6-1.9-4-2.4" />
              </svg>
              Track Progress
            </button>

            {canLeaveFeedback && !submitted && !feedbackOpen && (
              <button
                className="booking-feedback-btn"
                onClick={() => setFeedbackOpen(true)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                Leave Feedback
              </button>
            )}

            {canLeaveFeedback && feedbackOpen && (
              <div className="booking-feedback-form">
                <span className="booking-feedback-form__label">How was your experience?</span>
                <div className="booking-feedback-stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className="booking-feedback-star"
                      onClick={() => setRating(n)}
                      aria-label={`${n} star${n > 1 ? 's' : ''}`}
                    >
                      <svg width="28" height="28" viewBox="0 0 24 24" fill={n <= rating ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                    </button>
                  ))}
                </div>
                <textarea
                  className="booking-feedback-textarea"
                  placeholder="Tell us more (optional)"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                />
                {feedbackError && <p className="booking-feedback-error">{feedbackError}</p>}
                <button
                  className="booking-details__track-btn"
                  onClick={handleSubmitFeedback}
                  disabled={rating === 0 || submitting}
                >
                  {submitting ? 'Submitting…' : 'Submit Feedback'}
                </button>
              </div>
            )}

            {submitted && (
              <div className="booking-feedback-thanks">Thanks for your feedback!</div>
            )}
          </div>
        </main>
      </div>
    </>
  )
}

export default BookingDetailsPage
