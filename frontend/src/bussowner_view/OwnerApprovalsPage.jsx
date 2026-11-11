import { useState, useEffect, useRef } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { fetchStaffPromotions, localPromotionsStore, promoArchiveStore, isPromoArchived, isLocalPromotion } from '../utils/promotionsStore.js'
import { useLocalStore } from '../utils/localStore.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { notify } from '../utils/notificationStore.js'
import { reviewDiscount } from '../services/bookingService.js'
import { reviewPromotion } from '../services/promotionsService.js'
import { listAccounts } from '../services/accountsService.js'
import { getServiceInfo } from '../utils/serviceTypes.js'

const STATUS_LABEL = { pending: 'Pending Approval', approved: 'Approved', rejected: 'Rejected' }
const STATUS_COLORS = {
  'Pending Approval': { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b' },
  Approved: { bg: '#e6f6e8', color: '#2e7d32' },
  Rejected: { bg: '#ffebee', color: '#c62828' },
}

const peso = (n) => `₱${Number(n || 0).toLocaleString()}`
const formatWhen = (iso) => (iso ? new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '')

// Business Owner's approval queue: promotions the Manager created/edited
// (they only show on the landing page once approved) and discount requests
// Frontdesk raised on client bookings.
//
// GAP FIX: discount request/review used to be entirely local (a
// discountRequestStore written by Frontdesk and read here) -- real
// PATCH .../discount/request and .../discount/review are now wired in, and
// the discount data itself lives directly on the real booking record (no
// separate list endpoint), so the "discount requests" are just this role's
// own clientBookings filtered to ones with a discount on them.
const OwnerApprovalsPage = ({ userName, role, token, bookings = [], onBookingsChanged }) => {
  const [section, setSection] = useState('promos')
  const [promotions, setPromotions] = useState([])
  const [reasons, setReasons] = useState({})
  const [nameById, setNameById] = useState({})
  const [decidingId, setDecidingId] = useState(null)
  const [discountError, setDiscountError] = useState('')
  const [decidingPromoId, setDecidingPromoId] = useState(null)
  const [promoError, setPromoError] = useState('')

  const archive = useLocalStore(promoArchiveStore)

  // Same promotions the Manager edits -- the staff variant (not the public
  // fetchPromotions()) so pending/rejected ones needing a decision actually
  // show up here, not just the ones already live on the landing page.
  // Only the newest request may update the list, and nothing shows until the
  // first one answers -- otherwise a fallback copy of the original promos
  // could appear for a moment and then vanish when the real list arrives
  const requestSeq = useRef(0)
  const [promosLoaded, setPromosLoaded] = useState(false)
  const refetchPromotions = () => {
    const seq = ++requestSeq.current
    fetchStaffPromotions({ token }).then((result) => {
      if (seq !== requestSeq.current) return
      setPromotions(result.promotions)
      setPromosLoaded(true)
    })
  }
  useEffect(() => {
    refetchPromotions()
    return localPromotionsStore.subscribe(refetchPromotions)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // discount_requested_by/discount_reviewed_by on the real booking are raw
  // account ids, not names -- resolve them once against the real directory.
  useEffect(() => {
    if (!token) return
    listAccounts({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setNameById(Object.fromEntries(res.data.map((a) => [a.user_id, a.name])))
        }
      })
      .catch(() => {})
  }, [token])

  // Archived promos are off the landing page, so nothing to approve there.
  // Local-sourced promos (pure fallback, no backend row) have no real
  // approval_status at all -- treated as already approved, same as before.
  const promoRows = promotions
    .filter((p) => !isPromoArchived(p, archive))
    .map((p) => ({
      promo: p,
      approval: {
        status: isLocalPromotion(p) ? 'approved' : (p.approval_status || 'approved'),
        reason: p.review_reason,
        decidedBy: p.decided_by ? (nameById[p.decided_by] || 'Business Owner') : null,
        decidedAt: p.decided_at,
        submittedAt: p.submitted_at,
      },
    }))
  const pendingPromos = promoRows.filter((r) => r.approval.status === 'pending').length
  const discountRows = bookings.filter((b) => b.discountStatus)
  const pendingDiscounts = discountRows.filter((b) => b.discountStatus === 'pending').length

  const decidePromo = (promo, decision) => {
    const key = promo.promotion_id || promo.heading
    const reason = (reasons[key] || '').trim()
    setPromoError('')
    setDecidingPromoId(promo.promotion_id)
    reviewPromotion({ token, promotion_id: promo.promotion_id, decision, reason: decision === 'rejected' ? (reason || undefined) : undefined })
      .then((res) => {
        setDecidingPromoId(null)
        if (!res?.success) { setPromoError(res?.message || 'Could not record this decision.'); return }
        logAuditEvent({ role, actor: userName, module: 'Approvals', action: decision === 'approved' ? 'Approved promotion' : 'Rejected promotion', details: promo.heading })
        refetchPromotions()
      })
      .catch((err) => {
        setDecidingPromoId(null)
        setPromoError(err?.message || 'Could not record this decision.')
      })
  }

  const decideDiscount = (booking, decision) => {
    const note = (reasons[booking.id] || '').trim()
    setDiscountError('')
    setDecidingId(booking.id)
    reviewDiscount({ token, booking_id: booking.id, decision, note: note || undefined })
      .then((res) => {
        setDecidingId(null)
        if (!res?.success) { setDiscountError(res?.message || 'Could not record this decision.'); return }
        logAuditEvent({ role, actor: userName, module: 'Approvals', action: decision === 'approved' ? 'Approved discount' : 'Rejected discount', details: `${booking.discountPercent}% for ${booking.customer} (${booking.reference})` })
        notify({
          audience: 'frontdesk',
          title: decision === 'approved' ? 'Discount approved' : 'Discount rejected',
          body: `${booking.discountPercent}% for ${booking.customer} (${booking.reference})${note ? ` — ${note}` : ''}`,
          link: 'Client Bookings',
        })
        onBookingsChanged?.()
      })
      .catch((err) => {
        setDecidingId(null)
        setDiscountError(err?.message || 'Could not record this decision.')
      })
  }

  // No discount_requested_at exists on the real record -- pending ones
  // (nothing to compare yet) come first, decided ones sort by how recently
  // they were reviewed.
  const sortedDiscounts = [...discountRows].sort((a, b) => ((a.discountStatus === 'pending') === (b.discountStatus === 'pending')
    ? String(b.discountReviewedAt || '').localeCompare(String(a.discountReviewedAt || ''))
    : (a.discountStatus === 'pending' ? -1 : 1)))

  return (
    <>
      <style>{`
        .approvals__tabs { display: flex; gap: .5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .approvals__tab { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .45rem 1rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .approvals__tab--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .approvals__count { display: inline-block; margin-left: .35rem; background: #e6a817; color: #fff; border-radius: 999px; padding: 0 .45rem; font-size: .72rem; }
        .approvals__list { display: flex; flex-direction: column; gap: .85rem; }
        .approvals__item { display: flex; gap: 1rem; border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 1rem; background: var(--white); flex-wrap: wrap; }
        .approvals__item--pending { border-left: 4px solid #e6a817; }
        .approvals__thumb { width: 120px; height: 90px; object-fit: cover; border-radius: 10px; background: #f0f0f0; flex-shrink: 0; }
        .approvals__body { flex: 1; min-width: 220px; display: flex; flex-direction: column; gap: .35rem; }
        .approvals__title { font-weight: 700; color: var(--teal); }
        .approvals__text { font-size: .88rem; color: var(--text-light); line-height: 1.5; margin: 0; }
        .approvals__meta { font-size: .76rem; color: var(--text-muted); }
        .approvals__actions { display: flex; gap: .45rem; align-items: center; flex-wrap: wrap; margin-top: .35rem; }
        .approvals__actions input { flex: 1; min-width: 180px; border: 1px solid var(--border); border-radius: 10px; padding: .45rem .65rem; font: inherit; font-size: .84rem; }
        .approvals__btn { border: 0; border-radius: 999px; padding: .45rem .95rem; font: inherit; font-size: .78rem; font-weight: 700; cursor: pointer; }
        .approvals__btn--approve { background: #2e7d32; color: #fff; }
        .approvals__btn--reject { background: #ffebee; color: #c62828; }
        .approvals__empty { color: var(--text-muted); text-align: center; padding: 1.5rem; }
        .approvals__error { color: #c62828; font-size: .85rem; margin: 0 0 .75rem; }
      `}</style>

      <div className="approvals__tabs">
        <button type="button" className={`approvals__tab ${section === 'promos' ? 'approvals__tab--active' : ''}`} onClick={() => setSection('promos')}>
          Promotions{pendingPromos > 0 && <span className="approvals__count">{pendingPromos}</span>}
        </button>
        <button type="button" className={`approvals__tab ${section === 'discounts' ? 'approvals__tab--active' : ''}`} onClick={() => setSection('discounts')}>
          Discount Requests{pendingDiscounts > 0 && <span className="approvals__count">{pendingDiscounts}</span>}
        </button>
      </div>

      {section === 'promos' && (
        <DashboardCard title="Promotions">
          {promoError && <p className="approvals__error">{promoError}</p>}
          {!promosLoaded && <p className="approvals__empty">Loading promotions…</p>}
          {promosLoaded && promoRows.length === 0 && <p className="approvals__empty">No promotions yet.</p>}
          <div className="approvals__list">
            {promosLoaded && promoRows.map(({ promo, approval }) => {
              const label = STATUS_LABEL[approval.status]
              const key = promo.promotion_id || promo.heading
              return (
                <div key={key} className={`approvals__item ${approval.status === 'pending' ? 'approvals__item--pending' : ''}`}>
                  {promo.image && <img className="approvals__thumb" src={promo.image} alt={promo.alt || promo.heading} />}
                  <div className="approvals__body">
                    <span className="approvals__title">{promo.heading}</span>
                    <p className="approvals__text">{promo.text}</p>
                    <div><StatusBadge status={label} colorOverride={STATUS_COLORS[label]} /></div>
                    <span className="approvals__meta">
                      {approval.submittedAt ? `Submitted ${formatWhen(approval.submittedAt)}` : ''}
                      {approval.decidedBy ? ` · ${label} by ${approval.decidedBy} ${formatWhen(approval.decidedAt)}` : ''}
                      {approval.reason ? ` · Reason: ${approval.reason}` : ''}
                    </span>
                    {approval.status === 'pending' && (
                      <div className="approvals__actions">
                        <input placeholder="Reason (if rejecting)" value={reasons[key] || ''} onChange={(e) => setReasons((r) => ({ ...r, [key]: e.target.value }))} />
                        <button type="button" className="approvals__btn approvals__btn--approve" disabled={decidingPromoId === promo.promotion_id} onClick={() => decidePromo(promo, 'approved')}>Approve</button>
                        <button type="button" className="approvals__btn approvals__btn--reject" disabled={decidingPromoId === promo.promotion_id} onClick={() => decidePromo(promo, 'rejected')}>Reject</button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </DashboardCard>
      )}

      {section === 'discounts' && (
        <DashboardCard title="Discount Requests from Frontdesk">
          {discountError && <p className="approvals__error">{discountError}</p>}
          {sortedDiscounts.length === 0 ? (
            <p className="approvals__empty">No discount requests.</p>
          ) : (
            <div className="approvals__list">
              {sortedDiscounts.map((d) => {
                const label = STATUS_LABEL[d.discountStatus]
                const finalTotal = d.discountedTotal ?? (d.totalPrice != null ? d.totalPrice - d.discountAmount : null)
                return (
                  <div key={d.id} className={`approvals__item ${d.discountStatus === 'pending' ? 'approvals__item--pending' : ''}`}>
                    <div className="approvals__body">
                      <span className="approvals__title">{d.discountPercent}% off — {d.customer} ({d.pet})</span>
                      <p className="approvals__text">
                        {getServiceInfo(d.type, d.service).label} · {d.reference} · {peso(d.totalPrice)}{finalTotal != null && (
                          <> → <strong>{peso(finalTotal)}</strong> (−{peso(d.discountAmount)})</>
                        )}
                      </p>
                      <p className="approvals__text">Reason: {d.discountReason}</p>
                      <div><StatusBadge status={label} colorOverride={STATUS_COLORS[label]} /></div>
                      <span className="approvals__meta">
                        Requested by {nameById[d.discountRequestedBy] || 'Frontdesk'}
                        {d.discountReviewedBy ? ` · ${label} by ${nameById[d.discountReviewedBy] || 'Business Owner'} ${formatWhen(d.discountReviewedAt)}` : ''}
                        {d.discountDecisionNote ? ` · Note: ${d.discountDecisionNote}` : ''}
                      </span>
                      {d.discountStatus === 'pending' && (
                        <div className="approvals__actions">
                          <input placeholder="Note (optional)" value={reasons[d.id] || ''} onChange={(e) => setReasons((r) => ({ ...r, [d.id]: e.target.value }))} />
                          <button type="button" className="approvals__btn approvals__btn--approve" disabled={decidingId === d.id} onClick={() => decideDiscount(d, 'approved')}>Approve</button>
                          <button type="button" className="approvals__btn approvals__btn--reject" disabled={decidingId === d.id} onClick={() => decideDiscount(d, 'rejected')}>Reject</button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </DashboardCard>
      )}
    </>
  )
}

export default OwnerApprovalsPage
