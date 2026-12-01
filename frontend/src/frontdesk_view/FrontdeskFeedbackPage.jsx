import { useState, useEffect, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import { Lightbulb, MessageSquareText, Star, TriangleAlert } from 'lucide-react'
import { CustomSelect } from '../components/PetFormFields.jsx'
import SearchInput from '../components/SearchInput.jsx'
import TablePagination, { paginate } from '../components/TablePagination.jsx'
import { defaultFeedbacks } from '../hooks/useFeedbacks.js'
import { getFeedback } from '../services/feedbackService.js'
import {
  getLocalFeedbacks,
  subscribeToFeedback,
  getRecommendations,
  addRecommendation,
  setRecommendationStatus,
  subscribeToRecommendations,
} from '../utils/feedbackStore.js'
import { logAuditEvent } from '../utils/auditLog.js'

// Client reviews (same sources as ManagerFeedbackPage) plus recommendations
// clients give Frontdesk in person, by phone or by message.
const RATING_FILTERS = ['All Ratings', '5 Stars', '4 Stars', '3 Stars & below']
const CATEGORIES = ['Services', 'Facility', 'Staff', 'Shop', 'Booking & Payments', 'Others']
const REC_STATUS = {
  new: { label: 'New', style: { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b', border: '1px solid rgba(230,168,23,0.35)' } },
  forwarded: { label: 'Forwarded to Manager', style: { bg: '#e3f2fd', color: '#1565c0' } },
  noted: { label: 'Noted', style: { bg: '#e6f6e8', color: '#2e7d32' } },
}

const formatDate = (iso) => (iso
  ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  : '')

const Stars = ({ stars }) => (
  <span className="client-feedback__stars" aria-label={`${stars} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" fill={i < stars ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ))}
  </span>
)

// reviewer: Manager / Business Owner — no logging form; they acknowledge
// recommendations (mark as noted) instead of forwarding them
const FrontdeskFeedbackPage = ({ token, userName, reviewer = false }) => {
  const [activeTab, setActiveTab] = useState('reviews')
  const [remoteFeedbacks, setRemoteFeedbacks] = useState(defaultFeedbacks)
  const [localFeedbacks, setLocalFeedbacks] = useState(getLocalFeedbacks)
  const [recommendations, setRecommendations] = useState(getRecommendations)
  const [ratingFilter, setRatingFilter] = useState('All Ratings')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [form, setForm] = useState({ name: '', category: '', text: '' })

  useEffect(() => subscribeToFeedback(() => setLocalFeedbacks(getLocalFeedbacks())), [])
  useEffect(() => subscribeToRecommendations(() => setRecommendations(getRecommendations())), [])

  useEffect(() => {
    if (!token) return
    getFeedback({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setRemoteFeedbacks(res.data.map((fb) => ({
            id: fb.feedback_id,
            name: fb.owner_name,
            stars: fb.rating,
            text: fb.comments || '',
            createdAt: fb.created_at,
          })))
        }
      })
      // Backend not connected yet: keep the fallback reviews
      .catch(() => {})
  }, [token])

  const reviews = useMemo(() => [...localFeedbacks, ...remoteFeedbacks], [localFeedbacks, remoteFeedbacks])
  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + r.stars, 0) / reviews.length).toFixed(1)
    : '0.0'
  const lowRated = reviews.filter((r) => r.stars <= 3).length
  const newRecommendations = recommendations.filter((r) => r.status === 'new').length

  const visibleReviews = reviews.filter((r) => {
    if (ratingFilter === '5 Stars') return r.stars === 5
    if (ratingFilter === '4 Stars') return r.stars === 4
    if (ratingFilter === '3 Stars & below') return r.stars <= 3
    return true
  })
  const searchTerm = search.trim().toLowerCase()
  const matchingReviews = visibleReviews.filter((r) => !searchTerm
    || [r.name, r.text].some((value) => value?.toLowerCase().includes(searchTerm)))
  const matchingRecommendations = recommendations.filter((rec) => !searchTerm
    || [rec.name, rec.category, rec.text, REC_STATUS[rec.status]?.label].some((value) => value?.toLowerCase().includes(searchTerm)))
  const reviewPagination = paginate(matchingReviews, page)
  const recommendationPagination = paginate(matchingRecommendations, page)

  const submitRecommendation = (e) => {
    e.preventDefault()
    if (!form.text.trim() || !form.category) return
    addRecommendation({ ...form, loggedBy: userName })
    logAuditEvent({
      role: 'frontdesk',
      actor: userName,
      module: 'Client Feedback',
      action: 'Logged client recommendation',
      details: `${form.name.trim() || 'Walk-in client'} (${form.category})`,
    })
    setForm({ name: '', category: '', text: '' })
  }

  const updateStatus = (rec, status) => {
    setRecommendationStatus(rec.id, status)
    logAuditEvent({
      role: 'frontdesk',
      actor: userName,
      module: 'Client Feedback',
      action: status === 'forwarded' ? 'Forwarded recommendation to Manager' : 'Marked recommendation as noted',
      details: `${rec.name}: "${rec.text.slice(0, 60)}"`,
    })
  }

  return (
    <>
      <style>{`
        .client-feedback__stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: .75rem; margin-bottom: 1.25rem; }
        .client-feedback__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .client-feedback__stat-value { font-size: 1.5rem; font-weight: 800; color: var(--teal); }
        .client-feedback__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .client-feedback__tabs { display: flex; gap: .5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .client-feedback__tab { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .45rem 1rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .client-feedback__tab--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .client-feedback__controls { display: flex; justify-content: space-between; align-items: center; gap: .75rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .client-feedback__filter { width: 220px; max-width: 100%; }
        .client-feedback__grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: .85rem; }
        .client-feedback__list { max-height: 560px; overflow-y: auto; padding: 0 .25rem .25rem 0; }
        .client-feedback__item { border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 1rem 1.1rem; background: var(--white); display: flex; flex-direction: column; gap: .5rem; }
        .client-feedback__item--low { border-left: 4px solid #ef6c00; }
        .client-feedback__item-head { display: flex; justify-content: space-between; align-items: center; gap: .5rem; flex-wrap: wrap; }
        .client-feedback__name { font-weight: 700; color: var(--teal); }
        .client-feedback__meta { font-size: .78rem; color: var(--text-muted); }
        .client-feedback__text { margin: 0; color: var(--text-light); line-height: 1.6; }
        .client-feedback__stars { display: inline-flex; gap: 2px; color: var(--gold); }
        .client-feedback__stars svg { width: 14px; height: 14px; }
        .client-feedback__flag { font-size: .72rem; font-weight: 700; color: #ef6c00; background: #fff3e0; border-radius: 999px; padding: .2rem .6rem; }
        .client-feedback__form { display: grid; grid-template-columns: 1fr 220px; gap: .75rem; margin-bottom: 1.25rem; }
        .client-feedback__form textarea, .client-feedback__form input { border: 1px solid var(--border); border-radius: 10px; padding: .6rem .75rem; font: inherit; font-size: .88rem; color: var(--text); background: var(--white); }
        .client-feedback__form textarea { grid-column: 1 / -1; min-height: 70px; resize: vertical; }
        .client-feedback__form textarea:focus, .client-feedback__form input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .client-feedback__form-actions { grid-column: 1 / -1; display: flex; justify-content: flex-end; }
        .client-feedback__btn { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .55rem 1.1rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .client-feedback__btn:disabled { opacity: .45; cursor: not-allowed; }
        .client-feedback__btn--ghost { background: #e8f3f3; color: var(--teal); }
        .client-feedback__actions { display: flex; gap: .4rem; flex-wrap: wrap; }
        .client-feedback__empty { text-align: center; color: var(--text-muted); padding: 2rem 1rem; grid-column: 1 / -1; }
        @media (max-width: 900px) { .client-feedback__stats { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) {
          .client-feedback__grid { grid-template-columns: 1fr; }
          .client-feedback__form { grid-template-columns: 1fr; }
          .client-feedback__filter { width: 100%; }
        }
      `}</style>

      <div className="client-feedback__stats">
        <MetricCard label="Total Reviews" value={reviews.length} iconType="node" iconColor="blue" icon={<MessageSquareText size={22} />} />
        <MetricCard label="Average Rating" value={`${averageRating}/5`} iconType="node" iconColor="gold" icon={<Star size={22} />} />
        <MetricCard label="Needs Follow-up (3★ & below)" value={lowRated} iconType="node" iconColor="red" icon={<TriangleAlert size={22} />} />
        <MetricCard label="New Recommendations" value={newRecommendations} iconType="node" iconColor="green" icon={<Lightbulb size={22} />} />
      </div>

      <div className="client-feedback__tabs">
        <button type="button" className={`client-feedback__tab ${activeTab === 'reviews' ? 'client-feedback__tab--active' : ''}`} onClick={() => { setActiveTab('reviews'); setPage(1) }}>
          Reviews ({reviews.length})
        </button>
        <button type="button" className={`client-feedback__tab ${activeTab === 'recommendations' ? 'client-feedback__tab--active' : ''}`} onClick={() => { setActiveTab('recommendations'); setPage(1) }}>
          Recommendations ({recommendations.length})
        </button>
      </div>

      {activeTab === 'reviews' && (
        <DashboardCard title="Client Reviews">
          <div className="client-feedback__controls">
            <SearchInput
              placeholder="Search reviews"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            />
            <div className="client-feedback__filter">
              <CustomSelect value={ratingFilter} options={RATING_FILTERS} onChange={(value) => { setRatingFilter(value); setPage(1) }} hidePlaceholderOption />
            </div>
          </div>
          <div className="client-feedback__list">
            <div className="client-feedback__grid">
            {matchingReviews.length === 0 && <div className="client-feedback__empty">{searchTerm ? 'No reviews match your search.' : 'No reviews match this filter.'}</div>}
            {reviewPagination.pageItems.map((r, idx) => (
              <div key={r.id || idx} className={`client-feedback__item ${r.stars <= 3 ? 'client-feedback__item--low' : ''}`}>
                <div className="client-feedback__item-head">
                  <span className="client-feedback__name">{r.name}</span>
                  {r.stars <= 3 && <span className="client-feedback__flag">Needs follow-up</span>}
                </div>
                <div>
                  <Stars stars={r.stars} />
                  {r.createdAt && <span className="client-feedback__meta"> · {formatDate(r.createdAt)}</span>}
                </div>
                <p className="client-feedback__text">{r.text || <em>No written comment.</em>}</p>
              </div>
            ))}
            </div>
          </div>
          <TablePagination page={reviewPagination.current} totalPages={reviewPagination.totalPages} onChange={setPage} />
        </DashboardCard>
      )}

      {activeTab === 'recommendations' && (
        <DashboardCard title="Client Recommendations">
          {!reviewer && (
          <form className="client-feedback__form" onSubmit={submitRecommendation}>
            <input
              type="text"
              placeholder="Client name (optional)"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            />
            <CustomSelect
              value={form.category}
              options={CATEGORIES}
              onChange={(category) => setForm((f) => ({ ...f, category }))}
              placeholder="Category"
              hidePlaceholderOption
            />
            <textarea
              placeholder="What did the client recommend?"
              value={form.text}
              onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
            />
            <div className="client-feedback__form-actions">
              <button type="submit" className="client-feedback__btn" disabled={!form.text.trim() || !form.category}>
                Log Recommendation
              </button>
            </div>
          </form>
          )}

          <div className="client-feedback__controls">
            <SearchInput
              placeholder="Search recommendations"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            />
          </div>
          <div className="client-feedback__list">
            <div className="client-feedback__grid">
            {matchingRecommendations.length === 0 && <div className="client-feedback__empty">{searchTerm ? 'No recommendations match your search.' : 'No recommendations yet.'}</div>}
            {recommendationPagination.pageItems.map((rec) => {
              const status = REC_STATUS[rec.status] || REC_STATUS.new
              return (
                <div key={rec.id} className="client-feedback__item">
                  <div className="client-feedback__item-head">
                    <span className="client-feedback__name">{rec.name}</span>
                    <StatusBadge status={status.label} colorOverride={status.style} />
                  </div>
                  <span className="client-feedback__meta">{rec.category} · {formatDate(rec.createdAt)} · logged by {rec.loggedBy}</span>
                  <p className="client-feedback__text">{rec.text}</p>
                  {reviewer && rec.status !== 'noted' && (
                    <div className="client-feedback__actions">
                      <button type="button" className="client-feedback__btn" onClick={() => setRecommendationStatus(rec.id, 'noted')}>Mark as Noted</button>
                    </div>
                  )}
                  {!reviewer && rec.status === 'new' && (
                    <div className="client-feedback__actions">
                      <button type="button" className="client-feedback__btn" onClick={() => updateStatus(rec, 'forwarded')}>Forward to Manager</button>
                      <button type="button" className="client-feedback__btn client-feedback__btn--ghost" onClick={() => updateStatus(rec, 'noted')}>Mark as Noted</button>
                    </div>
                  )}
                </div>
              )
            })}
            </div>
          </div>
          <TablePagination page={recommendationPagination.current} totalPages={recommendationPagination.totalPages} onChange={setPage} />
        </DashboardCard>
      )}
    </>
  )
}

export default FrontdeskFeedbackPage
