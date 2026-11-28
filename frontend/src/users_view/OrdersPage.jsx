import { useState, useEffect } from 'react'
import PaymentProofModal from '../components/PaymentProofModal.jsx'
import CopyableId from '../components/CopyableId.jsx'
import { useFocusHighlight } from '../hooks/useFocusHighlight.js'

const PAYMENT_LABELS = { cash: 'Cash', gcash: 'GCash', card: 'Credit/Debit Card' }

const formatDate = (iso) => {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })
}

// Shopee-style stage for an order, worked out from what we know about it:
// payment proof first (To Pay until Frontdesk approves it), then how it's
// fulfilled (To Ship for delivery, To Pick Up for pickup), unless the order
// itself says it's done or cancelled.
import { orderStage } from '../utils/orderStage.js'

const ORDER_FILTERS = ['All', 'To Pay', 'To Ship', 'To Pick Up', 'Completed', 'Cancelled']
const STAGE_STYLE = {
  'To Pay': { bg: 'rgba(230,168,23,0.15)', color: '#b8860b' },
  'To Ship': { bg: '#e3f2fd', color: '#1565c0' },
  'To Pick Up': { bg: 'rgba(106,27,154,0.1)', color: '#6a1b9a' },
  Completed: { bg: '#e6f6e8', color: '#2e7d32' },
  Cancelled: { bg: '#ffebee', color: '#c62828' },
}

const OrdersPage = ({ orders = [], token, paymentProofs = [], onProofUploaded, focusTarget }) => {
  const [uploadFor, setUploadFor] = useState(null)
  const [filter, setFilter] = useState('All')
  useFocusHighlight(focusTarget)
  // GAP FIX: a notification fires exactly when an order's stage changes
  // (payment approved, ready, etc.) -- if a stage filter from an earlier
  // visit was still selected, the just-updated order could now be in a
  // DIFFERENT stage than the filter shows, hiding the very row the
  // notification is about. Reset to "All" so it's always visible.
  useEffect(() => {
    if (focusTarget?.targetId) setFilter('All')
  }, [focusTarget])
  const proofFor = (order) => paymentProofs.find((p) => p.reference_type === 'order' && p.reference_id === order.id)
  const visibleOrders = filter === 'All' ? orders : orders.filter((order) => orderStage(order, proofFor(order)) === filter)
  let emptyState = null
  if (orders.length === 0) {
    emptyState = { title: 'No orders yet', message: 'Orders you place at checkout will show up here.' }
  } else if (visibleOrders.length === 0) {
    emptyState = { title: 'No orders here', message: `You have no orders that are "${filter}".` }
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
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }
        * { box-sizing: border-box; }

        .orders-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        .orders-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
        }

        .orders-hero__title {
          font-size: 2.6rem;
          font-weight: 800;
          margin: 0 0 0.5rem;
        }

        .orders-hero__title span { color: var(--gold); }

        .orders-hero__subtitle {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          max-width: 500px;
          margin: 0 auto;
        }

        .orders-content {
          max-width: 800px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .order-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          padding: 1.5rem;
        }

        .order-card__top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }

        .order-card__id {
          font-size: 1.05rem;
          font-weight: 800;
          color: var(--teal);
        }

        .order-card__date {
          font-size: 0.85rem;
          color: var(--text-light);
          margin-top: 0.2rem;
        }

        .order-card__status {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          background: rgba(74,144,217,0.12);
          color: #4a90d9;
          white-space: nowrap;
        }

        .order-card__items {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .order-card__item {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
        }

        .order-card__item-name {
          color: var(--text);
        }

        .order-card__item-price {
          color: var(--teal);
          font-weight: 600;
          white-space: nowrap;
        }

        .order-card__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.5rem;
          font-size: 0.85rem;
          color: var(--text-light);
          margin-bottom: 1rem;
        }

        .order-card__meta strong {
          color: var(--text);
        }

        .order-card__total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid rgba(0,0,0,0.06);
          font-size: 1rem;
          font-weight: 800;
          color: var(--teal);
        }

        .order-card__payment {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.6rem;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        .order-card__payment-badge {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          white-space: nowrap;
        }

        .order-card__payment-badge--pending { background: rgba(230,168,23,0.15); color: #b8860b; }
        .order-card__payment-badge--approved { background: rgba(76,175,127,0.15); color: #2e7d52; }
        .order-card__payment-badge--rejected { background: rgba(198,40,40,0.1); color: #c62828; }

        .order-card__payment-reason {
          font-size: 0.85rem;
          color: var(--text-light);
          font-style: italic;
        }

        .order-card__payment-btn {
          padding: 0.5rem 1rem;
          border-radius: 999px;
          border: 1.5px solid var(--teal);
          background: var(--white);
          color: var(--teal);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s;
        }

        .order-card__payment-btn:hover { background: var(--teal); color: var(--white); }

        .orders-filters { display: flex; align-items: center; gap: .75rem; margin-bottom: 2rem; flex-wrap: wrap; }
        .orders-filter-btn { background: var(--white); border: 1px solid rgba(0,0,0,0.08); border-radius: 999px; padding: .55rem 1.35rem; font-size: .85rem; font-family: inherit; color: var(--text-light); cursor: pointer; transition: all .3s; font-weight: 500; box-shadow: var(--shadow-sm); }
        .orders-filter-btn:hover { border-color: var(--teal); color: var(--teal); transform: translateY(-2px); }
        .orders-filter-btn--active, .orders-filter-btn--active:hover { background: var(--teal); border-color: var(--teal); color: var(--white); font-weight: 600; }
        @media (max-width: 640px) {
          /* Wrap onto a second row like My Bookings' tabs -- a sideways-
             scrolling row with a hidden scrollbar just looked cut off */
          .orders-filters { flex-wrap: wrap; gap: .5rem; margin-bottom: 1.25rem; }
          .orders-filter-btn { padding: .5rem 1rem; }
        }

        .orders-empty {
          text-align: center;
          padding: 4rem 1rem;
          color: var(--text-light);
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .orders-empty__title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }
      `}</style>

      <div className="orders-page">
        <header className="orders-hero">
          <h1 className="orders-hero__title">My <span>Orders</span></h1>
          <p className="orders-hero__subtitle">Track the shop orders and service purchases you've placed.</p>
        </header>

        <main className="orders-content">
          {orders.length > 0 && (
            <div className="orders-filters">
              {ORDER_FILTERS.map((f) => (
                <button key={f} type="button" className={`orders-filter-btn ${filter === f ? 'orders-filter-btn--active' : ''}`} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
          )}
          {emptyState ? (
            <div className="orders-empty">
              <p className="orders-empty__title">{emptyState.title}</p>
              <p>{emptyState.message}</p>
            </div>
          ) : (
            visibleOrders.map((order) => (
              <div key={order.id} className="order-card" data-focus-id={order.id}>
                <div className="order-card__top">
                  <div>
                    <div className="order-card__id">
                      <CopyableId id={order.id} />
                    </div>
                    <div className="order-card__date">{formatDate(order.placedAt)}</div>
                  </div>
                  {(() => {
                    const stage = orderStage(order, proofFor(order))
                    return <span className="order-card__status" style={{ background: STAGE_STYLE[stage].bg, color: STAGE_STYLE[stage].color }}>{stage}</span>
                  })()}
                </div>

                <div className="order-card__items">
                  {(order.items || []).map((item) => (
                    <div key={item.id} className="order-card__item">
                      <span className="order-card__item-name">{item.name} × {item.quantity}</span>
                      <span className="order-card__item-price">₱{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="order-card__meta">
                  <span>Method: <strong>{order.deliveryMethod === 'delivery' ? 'Delivery' : 'Pickup'}</strong></span>
                  <span>Payment: <strong>{PAYMENT_LABELS[order.paymentMethod] || order.paymentMethod}</strong></span>
                </div>

                <div className="order-card__total">
                  <span>Total</span>
                  <span>₱{Number(order.total || 0).toFixed(2)}</span>
                </div>

                {(() => {
                  const proof = proofFor(order)
                  if (!proof) {
                    return (
                      <div className="order-card__payment">
                        <button type="button" className="order-card__payment-btn" onClick={() => setUploadFor(order.id)}>
                          Upload Payment Proof
                        </button>
                      </div>
                    )
                  }
                  if (proof.status === 'pending_review') {
                    return (
                      <div className="order-card__payment">
                        <span className="order-card__payment-badge order-card__payment-badge--pending">Payment Pending Review</span>
                      </div>
                    )
                  }
                  if (proof.status === 'approved') {
                    return (
                      <div className="order-card__payment">
                        <span className="order-card__payment-badge order-card__payment-badge--approved">Payment Confirmed</span>
                      </div>
                    )
                  }
                  if (proof.status === 'rejected') {
                    return (
                      <div className="order-card__payment">
                        <span className="order-card__payment-badge order-card__payment-badge--rejected">Payment Rejected</span>
                        {proof.reject_reason && <span className="order-card__payment-reason">{proof.reject_reason}</span>}
                        <button type="button" className="order-card__payment-btn" onClick={() => setUploadFor(order.id)}>
                          Re-upload Payment Proof
                        </button>
                      </div>
                    )
                  }
                  return null
                })()}
              </div>
            ))
          )}
        </main>
      </div>
      <PaymentProofModal
        isOpen={Boolean(uploadFor)}
        onClose={() => setUploadFor(null)}
        token={token}
        referenceType="order"
        referenceId={uploadFor}
        onUploaded={() => { if (onProofUploaded) onProofUploaded() }}
      />
    </>
  )
}

export default OrdersPage
