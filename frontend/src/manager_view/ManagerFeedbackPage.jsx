import { useState, useEffect, useMemo } from 'react'
import { defaultFeedbacks } from '../hooks/useFeedbacks.js'
import { getFeedback } from '../services/feedbackService.js'
import { getLocalFeedbacks, subscribeToFeedback } from '../utils/feedbackStore.js'
import DashboardCard from '../dashboard/DashboardCard.jsx'

const avatarColor = (name) => {
  const colors = ['#0b3c3f', '#c9a96e', '#164f52', '#d4a843', '#2a6b6e', '#b08d55']
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.codePointAt(i) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
}

const avatarInitials = (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

const StarRating = ({ stars }) => {
  return (
    <div className="feedback-page__stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="feedback-page__star"
          viewBox="0 0 24 24"
          fill={i < stars ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="2"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  )
}

const ManagerFeedbackPage = ({ token }) => {
  const [remoteFeedbacks, setFeedbacks] = useState(defaultFeedbacks)
  // Reviews saved locally (backend offline / demo bookings), newest first
  const [localFeedbacks, setLocalFeedbacks] = useState(getLocalFeedbacks)
  useEffect(() => subscribeToFeedback(() => setLocalFeedbacks(getLocalFeedbacks())), [])
  const feedbacks = useMemo(() => [...localFeedbacks, ...remoteFeedbacks], [localFeedbacks, remoteFeedbacks])
  // Distinguishes "the Manager role genuinely doesn't have access yet" from
  // an ordinary network hiccup — a 403 was silently falling back to fake
  // demo data before, making it look like real feedback when it wasn't.
  const [accessDenied, setAccessDenied] = useState(false)

  useEffect(() => {
    if (!token) return
    getFeedback({ token })
      .then((res) => {
        if (res?.success) {
          setAccessDenied(false)
          setFeedbacks(res.data.map((fb) => ({
            id: fb.feedback_id,
            name: fb.owner_name,
            stars: fb.rating,
            text: fb.comments || '',
          })))
        }
      })
      .catch((err) => {
        if (err?.status === 403) {
          setAccessDenied(true)
        }
        // Any other error (network hiccup, etc.): keep local demo values as fallback
      })
  }, [token])

  const totalFeedbacks = feedbacks.length
  const averageRating = totalFeedbacks > 0
    ? (feedbacks.reduce((sum, fb) => sum + fb.stars, 0) / totalFeedbacks).toFixed(1)
    : '0.0'

  const itemsPerPage = 8
  const [page, setPage] = useState(1)
  const totalPages = Math.max(1, Math.ceil(feedbacks.length / itemsPerPage))
  const clampedPage = Math.min(page, totalPages)
  const paginatedFeedbacks = useMemo(
    () => feedbacks.slice((clampedPage - 1) * itemsPerPage, clampedPage * itemsPerPage),
    [feedbacks, clampedPage]
  )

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
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --radius-sm: 12px;
          --radius-md: 16px;
        }

        .feedback-page { display: flex; flex-direction: column; gap: 1.5rem; }
        .feedback-page__header { margin-bottom: 0.25rem; }
        .feedback-page__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin: 0 0 0.35rem;
        }
        .feedback-page__subtitle {
          font-size: 0.95rem;
          color: var(--text-light);
          margin: 0;
        }

        .feedback-page__stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .feedback-page__stat {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .feedback-page__stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .feedback-page__stat-icon--total { background: rgba(11,60,63,0.1); color: var(--teal); }
        .feedback-page__stat-icon--rating { background: rgba(201,169,110,0.18); color: var(--gold); }
        .feedback-page__stat-value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--teal);
          margin: 0 0 0.15rem;
        }
        .feedback-page__stat-label {
          font-size: 0.85rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .feedback-page__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .feedback-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: all 0.3s;
          position: relative;
        }
        .feedback-card__header {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }
        .feedback-card__avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--white);
          flex-shrink: 0;
          letter-spacing: 0.5px;
        }
        .feedback-card__info {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .feedback-card__name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
        }
        .feedback-page__stars {
          display: flex;
          gap: 3px;
        }
        .feedback-page__star {
          width: 14px;
          height: 14px;
          color: var(--gold);
        }
        .feedback-card__text {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.65;
          font-style: italic;
          margin: 0;
        }

        .feedback-page__pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 0.5rem; padding-top: 1rem; border-top: 1px solid var(--border); }
        .feedback-page__pagination-btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; transition: all 0.2s ease; }
        .feedback-page__pagination-btn:hover:not(:disabled) { background: rgba(11,60,63,0.06); border-color: var(--teal); }
        .feedback-page__pagination-btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .feedback-page__pagination-label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }

        @media (max-width: 768px) {
          .feedback-page__grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="feedback-page">
        <div className="feedback-page__header">
          <h2 className="feedback-page__title">Customer Feedback</h2>
          <p className="feedback-page__subtitle">Read what pawrents are saying about Pawsitive.</p>
        </div>

        {accessDenied && (
          <DashboardCard>
            <div className="feedback-page__stat-label" style={{ fontSize: '0.95rem', color: 'var(--text)' }}>
              The Manager role doesn't have access to real feedback data yet. The numbers and reviews below are placeholder demo content, not real customer feedback.
            </div>
          </DashboardCard>
        )}

        <div className="feedback-page__stats">
          <DashboardCard>
            <div className="feedback-page__stat">
              <span className="feedback-page__stat-icon feedback-page__stat-icon--total">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <div>
                <div className="feedback-page__stat-value">{totalFeedbacks}</div>
                <div className="feedback-page__stat-label">Total Feedbacks</div>
              </div>
            </div>
          </DashboardCard>
          <DashboardCard>
            <div className="feedback-page__stat">
              <span className="feedback-page__stat-icon feedback-page__stat-icon--rating">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              </span>
              <div>
                <div className="feedback-page__stat-value">{averageRating}/5</div>
                <div className="feedback-page__stat-label">Average Rating</div>
              </div>
            </div>
          </DashboardCard>
        </div>

        <div className="feedback-page__grid">
          {paginatedFeedbacks.map((fb, idx) => (
            <div key={fb.id || idx} className="feedback-card">
              <div className="feedback-card__header">
                <div className="feedback-card__avatar" style={{ backgroundColor: avatarColor(fb.name) }}>
                  {avatarInitials(fb.name)}
                </div>
                <div className="feedback-card__info">
                  <span className="feedback-card__name">{fb.name}</span>
                  <StarRating stars={fb.stars} />
                </div>
              </div>
              <p className="feedback-card__text">{fb.text}</p>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="feedback-page__pagination" aria-label="Feedback pages">
            <button
              className="feedback-page__pagination-btn"
              type="button"
              disabled={clampedPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="feedback-page__pagination-label">{clampedPage} of {totalPages}</span>
            <button
              className="feedback-page__pagination-btn"
              type="button"
              disabled={clampedPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default ManagerFeedbackPage
