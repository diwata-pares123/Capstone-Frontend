import { useState, useEffect } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import { getPaymentsQueue, approvePaymentProof, rejectPaymentProof } from '../services/paymentsService.js'

const REFERENCE_LABEL = { order: 'Shop Order', booking: 'Booking' }

// Front Desk's approval queue -- review the screenshot a Pet Owner
// uploaded as proof of payment, then approve (marks the order/booking
// paid) or reject (optionally with a reason the Pet Owner sees so they
// know to re-upload). Manager/BO can also reach this via their own
// Payments tab, but their primary view is the full history list instead
// (ManagerPaymentsPage.jsx) -- this component is the queue specifically.
const FrontdeskPaymentsPage = ({ token }) => {
  const [queue, setQueue] = useState([])
  const [loading, setLoading] = useState(false)
  const [actionError, setActionError] = useState('')
  const [confirmApprove, setConfirmApprove] = useState(null)
  const [rejectTarget, setRejectTarget] = useState(null)
  const [rejectReason, setRejectReason] = useState('')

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
        .fd-payment-card__image { width: 100%; height: 180px; object-fit: cover; background: var(--cream); display: block; }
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
        <div>
          <h2 className="fd-payments-page__title">Payment Review Queue</h2>
          <p className="fd-payments-page__subtitle">Review payment screenshots submitted by pet owners, then approve or reject them.</p>
        </div>

        {actionError && (
          <DashboardCard>
            <div style={{ color: '#c62828', fontSize: '0.9rem' }}>{actionError}</div>
          </DashboardCard>
        )}

        {!loading && queue.length === 0 ? (
          <DashboardCard>
            <div className="fd-payments-page__empty">No payments waiting for review.</div>
          </DashboardCard>
        ) : (
          <div className="fd-payments-page__grid">
            {queue.map((item) => (
              <div key={item.proof_id} className="fd-payment-card">
                <img className="fd-payment-card__image" src={item.screenshot_url} alt="Payment screenshot" />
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
    </>
  )
}

export default FrontdeskPaymentsPage
