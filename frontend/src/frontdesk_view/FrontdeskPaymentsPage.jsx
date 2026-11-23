import { useState, useEffect } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import ManagerPaymentsPage from '../manager_view/ManagerPaymentsPage.jsx'
import CashTallyPage from '../dashboard/CashTallyPage.jsx'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'
import { getPaymentsQueue, approvePaymentProof, rejectPaymentProof } from '../services/paymentsService.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

const POLL_INTERVAL_MS = 30000

const REFERENCE_LABEL = { order: 'Shop Order', booking: 'Booking' }

// Frontdesk's approval queue -- review the screenshot a Pet Owner
// uploaded as proof of payment, then approve (marks the order/booking
// paid) or reject (optionally with a reason the Pet Owner sees so they
// know to re-upload). Backend now also grants Frontdesk read-only access
// to the full history (GET /payments is @Roles(1,2,5) as of this pass) --
// the "Payment History" tab below reuses ManagerPaymentsPage.jsx as-is,
// same component Manager/BO already use, read-only (approve/reject only
// ever happens from the queue tab, never from here).
const REFERENCE_FILTERS = [
  { key: '', label: 'All types' },
  { key: 'booking', label: 'Bookings' },
  { key: 'order', label: 'Orders' },
]

const FrontdeskPaymentsPage = ({ token, userName }) => {
  const [activeTab, setActiveTab] = useState('queue')
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(false)
  const [actionError, setActionError] = useState('')
  const [confirmApprove, setConfirmApprove] = useState(null)
  const [rejectTarget, setRejectTarget] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [search, setSearch] = useState('')
  const [referenceFilter, setReferenceFilter] = useState('')
  const [zoomedImage, setZoomedImage] = useState(null)

  const refetch = () => {
    if (!token) return
    setLoading(true)
    getPaymentsQueue({ token, page_size: 100 })
      .then((res) => {
        // Unlike most endpoints, GET /payments/queue doesn't send a
        // `success` field at all -- just `{ data, pagination }`. A 200
        // response always has a real data array, so that's the real signal.
        if (Array.isArray(res?.data)) setQueue(res.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    refetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // Keeps the review queue fresh without a manual reload -- paused while
  // the tab is backgrounded, so it never competes with real backend load
  // for a screen nobody's currently looking at.
  useVisiblePolling(refetch, POLL_INTERVAL_MS)
  // GAP FIX: already self-heals within POLL_INTERVAL_MS via the polling
  // above, but a chat-uploaded payment proof should show up in the queue
  // immediately, not after up to 30s.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const filteredQueue = queue.filter((item) => {
    if (referenceFilter && item.reference_type !== referenceFilter) return false
    const term = search.toLowerCase().trim()
    if (!term) return true
    return (
      (item.customer_name || '').toLowerCase().includes(term) ||
      (item.reference_number || '').toLowerCase().includes(term) ||
      String(item.reference_id || '').toLowerCase().includes(term)
    )
  })

  const handleApprove = async () => {
    if (!confirmApprove) return
    const target = confirmApprove
    setConfirmApprove(null)
    setActionError('')
    try {
      const res = await approvePaymentProof({ token, proof_id: target.proof_id })
      if (!res?.success) {
        setActionError(res?.message || 'Could not approve this payment. Please try again.')
      } else {
        refetch()
      }
    } catch (err) {
      setActionError(err?.message || 'Could not approve this payment. Please try again.')
    }
  }

  const handleReject = async () => {
    if (!rejectTarget) return
    const target = rejectTarget
    const reason = rejectReason.trim()
    setRejectTarget(null)
    setRejectReason('')
    setActionError('')
    try {
      const res = await rejectPaymentProof({ token, proof_id: target.proof_id, reason: reason || undefined })
      if (!res?.success) {
        setActionError(res?.message || 'Could not reject this payment. Please try again.')
      } else {
        refetch()
      }
    } catch (err) {
      setActionError(err?.message || 'Could not reject this payment. Please try again.')
    }
  }

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
        }

        .fd-payments-page { display: flex; flex-direction: column; gap: 1.5rem; }
        .fd-payments-page__title { font-size: 1.25rem; font-weight: 700; color: var(--teal); margin: 0 0 0.35rem; }
        .fd-payments-page__subtitle { font-size: 0.95rem; color: var(--text-light); margin: 0; }
        .fd-payments-page__empty { text-align: center; padding: 1.5rem; color: var(--text-light); }

        .fd-payments-page__controls { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; }
        .fd-payments-page__search-wrap { position: relative; flex: 1; min-width: 200px; display: flex; align-items: center; }
        .fd-payments-page__search-icon { position: absolute; left: 0.9rem; color: var(--text-light); pointer-events: none; display: flex; }
        .fd-payments-page__search { width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; color: var(--text); }
        .fd-payments-page__search:focus { border-color: var(--gold); }
        .fd-payments-page__filters { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .fd-payments-page__filter {
          padding: 0.45rem 0.9rem;
          border-radius: 999px;
          border: 1.5px solid var(--border);
          background: var(--white);
          color: var(--text);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s;
        }
        .fd-payments-page__filter--active { background: var(--teal); border-color: var(--teal); color: var(--white); }

        .fd-payments-page__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
        .fd-payment-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .fd-payment-card__image { width: 100%; height: 180px; object-fit: cover; background: var(--cream); display: block; cursor: zoom-in; transition: opacity 0.15s; }
        .fd-payment-card__image:hover { opacity: 0.85; }
        .fd-payment-card__zoom-hint { font-size: 0.72rem; color: var(--text-light); text-align: center; padding: 0.3rem 0; background: var(--cream); }

        .fd-image-lightbox {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 3000;
          padding: 2rem;
          cursor: zoom-out;
        }
        .fd-image-lightbox img { max-width: 100%; max-height: 100%; border-radius: 8px; box-shadow: var(--shadow-lg); cursor: default; }
        .fd-image-lightbox__close {
          position: absolute;
          top: 1.25rem;
          right: 1.5rem;
          background: rgba(255,255,255,0.15);
          border: none;
          color: var(--white);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .fd-image-lightbox__close:hover { background: rgba(255,255,255,0.3); }
        .fd-payment-card__body { padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .fd-payment-card__top { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
        .fd-payment-card__customer { font-weight: 700; color: var(--teal); }
        .fd-payment-card__amount { font-weight: 800; color: var(--teal); }
        .fd-payment-card__ref { font-size: 0.85rem; color: var(--text-light); }
        .fd-payment-card__ref-number { font-size: 0.85rem; color: var(--text); font-weight: 600; }
        .fd-payment-card__actions { display: flex; gap: 0.6rem; margin-top: 0.5rem; }
        .fd-payment-card__btn {
          flex: 1;
          padding: 0.55rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: none;
          transition: all 0.2s;
        }
        .fd-payment-card__btn--approve { background: #4caf7f; color: var(--white); }
        .fd-payment-card__btn--approve:hover { background: #2e7d52; }
        .fd-payment-card__btn--reject { background: #f0f0f0; color: #c62828; }
        .fd-payment-card__btn--reject:hover { background: #fbe0e0; }

        .fd-reject-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
        }
        .fd-reject-modal__card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 1.5rem;
          width: 100%;
          max-width: 420px;
        }
        .fd-reject-modal__title { margin: 0 0 0.5rem; font-size: 1.1rem; font-weight: 700; color: var(--teal); }
        .fd-reject-modal__text { font-size: 0.9rem; color: var(--text-light); margin: 0 0 1rem; line-height: 1.5; }
        .fd-reject-modal__textarea {
          width: 100%;
          min-height: 80px;
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.9rem;
          resize: vertical;
          margin-bottom: 1rem;
        }
        .fd-reject-modal__textarea:focus { outline: none; border-color: var(--gold); }
        .fd-reject-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; }
        .fd-reject-modal__btn { padding: 0.55rem 1.2rem; border-radius: var(--radius-sm); font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; border: none; }
        .fd-reject-modal__btn--cancel { background: #f0f0f0; color: var(--text); }
        .fd-reject-modal__btn--confirm { background: #c62828; color: var(--white); }
        .fd-reject-modal__btn--confirm:hover { background: #a91d2a; }
      `}</style>

      <div className="fd-payments-page">
        <div className="fd-payments-page__filters">
          <button
            type="button"
            className={`fd-payments-page__filter ${activeTab === 'queue' ? 'fd-payments-page__filter--active' : ''}`}
            onClick={() => setActiveTab('queue')}
          >
            Review Payments
          </button>
          <button
            type="button"
            className={`fd-payments-page__filter ${activeTab === 'history' ? 'fd-payments-page__filter--active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            Payment History
          </button>
          <button
            type="button"
            className={`fd-payments-page__filter ${activeTab === 'cash' ? 'fd-payments-page__filter--active' : ''}`}
            onClick={() => setActiveTab('cash')}
          >
            Cash Tally
          </button>
        </div>

        {activeTab === 'cash' ? (
          <CashTallyPage canRecord userName={userName} role="frontdesk" token={token} />
        ) : activeTab === 'history' ? (
          <ManagerPaymentsPage token={token} />
        ) : (
          <>
        <div>
          <h2 className="fd-payments-page__title">Review Payments</h2>
          <p className="fd-payments-page__subtitle">Review payment screenshots submitted by pet owners, then approve or reject them.</p>
        </div>

        {actionError && (
          <DashboardCard>
            <div style={{ color: '#c62828', fontSize: '0.9rem' }}>{actionError}</div>
          </DashboardCard>
        )}

        <div className="fd-payments-page__controls">
          <div className="fd-payments-page__search-wrap">
            <span className="fd-payments-page__search-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              type="text"
              className="fd-payments-page__search"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="fd-payments-page__filters">
            {REFERENCE_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`fd-payments-page__filter ${referenceFilter === f.key ? 'fd-payments-page__filter--active' : ''}`}
                onClick={() => setReferenceFilter(f.key)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {!loading && filteredQueue.length === 0 ? (
          <DashboardCard>
            <div className="fd-payments-page__empty">
              {queue.length === 0 ? 'No payments waiting for review.' : 'No payments match your search/filter.'}
            </div>
          </DashboardCard>
        ) : (
          <div className="fd-payments-page__grid">
            {filteredQueue.map((item) => (
              <div key={item.proof_id} className="fd-payment-card">
                <img
                  className="fd-payment-card__image"
                  src={item.screenshot_url}
                  alt="Payment screenshot"
                  onClick={() => setZoomedImage(item.screenshot_url)}
                />
                <div className="fd-payment-card__zoom-hint">Click to view full size</div>
                <div className="fd-payment-card__body">
                  <div className="fd-payment-card__top">
                    <span className="fd-payment-card__customer">{item.customer_name}</span>
                    <span className="fd-payment-card__amount">₱{Number(item.amount || 0).toFixed(2)}</span>
                  </div>
                  <span className="fd-payment-card__ref">
                    {REFERENCE_LABEL[item.reference_type] || item.reference_type} #{String(item.reference_id).slice(0, 8)}
                  </span>
                  <span className="fd-payment-card__ref-number">Ref #: {item.reference_number || '—'}</span>
                  <div className="fd-payment-card__actions">
                    <button className="fd-payment-card__btn fd-payment-card__btn--approve" onClick={() => setConfirmApprove(item)}>
                      Approve
                    </button>
                    <button className="fd-payment-card__btn fd-payment-card__btn--reject" onClick={() => setRejectTarget(item)}>
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
          </>
        )}
      </div>

      <ConfirmModal
        isOpen={Boolean(confirmApprove)}
        onClose={() => setConfirmApprove(null)}
        onConfirm={handleApprove}
        title="Approve this payment?"
        message="Confirm the screenshot shows a valid payment before approving. This marks the order/booking as paid."
        confirmText="Approve"
        cancelText="Cancel"
        confirmVariant="success"
      />

      {rejectTarget && (
        <div className="fd-reject-modal" onClick={() => { setRejectTarget(null); setRejectReason('') }}>
          <div className="fd-reject-modal__card" onClick={(e) => e.stopPropagation()}>
            <h3 className="fd-reject-modal__title">Reject this payment?</h3>
            <p className="fd-reject-modal__text">Optionally let the pet owner know why, so they know how to re-upload correctly.</p>
            <textarea
              className="fd-reject-modal__textarea"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="Reason (optional)"
            />
            <div className="fd-reject-modal__actions">
              <button className="fd-reject-modal__btn fd-reject-modal__btn--cancel" onClick={() => { setRejectTarget(null); setRejectReason('') }}>
                Cancel
              </button>
              <button className="fd-reject-modal__btn fd-reject-modal__btn--confirm" onClick={handleReject}>
                Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {zoomedImage && (
        <div className="fd-image-lightbox" onClick={() => setZoomedImage(null)}>
          <button className="fd-image-lightbox__close" onClick={() => setZoomedImage(null)} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <img src={zoomedImage} alt="Payment screenshot, full size" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}

export default FrontdeskPaymentsPage
