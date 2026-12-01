import { useEffect, useState } from 'react'
import { compileBill, payBill } from '../services/billingService.js'

const PAYMENT_METHODS = ['cash', 'card', 'gcash']

// GAP FIX, 2026-12-01: compile_bill/pay_bill already existed on the backend
// (tallies real scanned extras from POS scans into a total, closes the
// ITIL ticket on payment) but had no Frontend screen anywhere -- shown here
// right before Check Out actually releases the kennel (see
// FrontdeskView.jsx's handleCheckOut), since that's the natural point a
// pet's stay is finalized and any extras need settling.
const FinalBillModal = ({ booking, token, onCancel, onPaid }) => {
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [bill, setBill] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [amountTendered, setAmountTendered] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setLoadError('')
    compileBill({ token, service_request_id: booking.serviceRequestId })
      .then((res) => {
        if (cancelled) return
        if (res?.success) {
          setBill(res)
          setAmountTendered(String(res.total_amount ?? 0))
        } else {
          setLoadError(res?.message || 'Could not load this bill. Please try again.')
        }
      })
      .catch((err) => { if (!cancelled) setLoadError(err?.message || 'Could not load this bill. Please try again.') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [token, booking.serviceRequestId])

  const submit = (e) => {
    e.preventDefault()
    const tendered = Number(amountTendered)
    if (!Number.isFinite(tendered) || tendered < 0) {
      setSubmitError('Enter a valid amount.')
      return
    }
    setSubmitting(true)
    setSubmitError('')
    payBill({ token, service_request_id: booking.serviceRequestId, payment_method: paymentMethod, amount_tendered: tendered })
      .then((res) => {
        if (res?.success) {
          onPaid(res)
        } else {
          setSubmitError(res?.message || 'Could not process this payment. Please try again.')
        }
      })
      .catch((err) => setSubmitError(err?.message || 'Could not process this payment. Please try again.'))
      .finally(() => setSubmitting(false))
  }

  return (
    <div className="bm-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel() }}>
      <style>{`
        .fb-modal { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-md); width: 100%; max-width: 480px; max-height: calc(100vh - 32px); overflow-y: auto; padding: 1.5rem; display: flex; flex-direction: column; gap: 1.1rem; }
        .fb-modal h2 { margin: 0; font-size: 1.2rem; color: var(--teal); }
        .fb-sub { margin: .2rem 0 0; font-size: .85rem; color: var(--text-light); }
        .fb-items { display: flex; flex-direction: column; gap: .5rem; border: 1.5px solid var(--border); border-radius: 10px; padding: .8rem; }
        .fb-item-row { display: flex; justify-content: space-between; font-size: .85rem; color: var(--text); }
        .fb-item-row.total { font-weight: 800; border-top: 1.5px solid var(--border); padding-top: .5rem; margin-top: .2rem; color: var(--teal); }
        .fb-empty { font-size: .85rem; color: var(--text-muted); text-align: center; padding: .5rem 0; }
        .fb-label { display: block; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; color: var(--text-muted); margin-bottom: .45rem; }
        .fb-methods { display: flex; gap: .4rem; }
        .fb-method { flex: 1; border: 1.5px solid var(--border); background: var(--white); border-radius: 8px; padding: .5rem 0; font: inherit; font-size: .82rem; font-weight: 700; color: var(--text); cursor: pointer; text-transform: capitalize; }
        .fb-method.active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .fb-input { width: 100%; box-sizing: border-box; border: 1.5px solid var(--border); border-radius: 8px; padding: .55rem .7rem; font: inherit; font-size: .85rem; color: var(--text); background: var(--white); outline: none; }
        .fb-error { font-size: .8rem; color: #c62828; font-weight: 600; }
        .fb-actions { display: flex; justify-content: flex-end; gap: .5rem; }
        .fb-btn { border: 1.5px solid var(--teal); background: var(--teal); color: var(--white); border-radius: 8px; padding: .55rem 1.1rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .fb-btn.ghost { background: var(--white); color: var(--teal); }
        .fb-btn:disabled { opacity: .45; cursor: not-allowed; }
      `}</style>
      <form className="fb-modal" role="dialog" aria-modal="true" aria-labelledby="fb-title" onSubmit={submit}>
        <div>
          <h2 id="fb-title">Final Bill · {booking.pet}</h2>
          <p className="fb-sub">{booking.customer} · {booking.service} · {booking.time}</p>
        </div>

        {loading ? (
          <p className="fb-empty">Loading bill…</p>
        ) : loadError ? (
          <p className="fb-error">{loadError}</p>
        ) : (
          <>
            <div className="fb-items">
              {bill.line_items.length === 0 ? (
                <p className="fb-empty">No extras scanned during this stay.</p>
              ) : (
                bill.line_items.map((item, i) => (
                  <div className="fb-item-row" key={i}>
                    <span>{item.description}</span>
                    <span>₱{Number(item.amount).toLocaleString()}</span>
                  </div>
                ))
              )}
              <div className="fb-item-row total">
                <span>Total</span>
                <span>₱{Number(bill.total_amount).toLocaleString()}</span>
              </div>
            </div>

            <div>
              <span className="fb-label">Payment method</span>
              <div className="fb-methods">
                {PAYMENT_METHODS.map((m) => (
                  <button key={m} type="button" className={`fb-method ${paymentMethod === m ? 'active' : ''}`} onClick={() => setPaymentMethod(m)}>
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="fb-label">Amount tendered</span>
              <input
                className="fb-input"
                type="number"
                min="0"
                step="0.01"
                value={amountTendered}
                onChange={(e) => setAmountTendered(e.target.value)}
              />
            </div>

            {submitError && <p className="fb-error">{submitError}</p>}
          </>
        )}

        <div className="fb-actions">
          <button type="button" className="fb-btn ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" className="fb-btn" disabled={loading || !!loadError || submitting}>
            {submitting ? 'Processing…' : 'Process Payment & Check Out'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default FinalBillModal
