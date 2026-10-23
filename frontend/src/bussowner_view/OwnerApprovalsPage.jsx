import { useState, useEffect } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { defaultPromotions } from '../hooks/usePromotions.js'
import { fetchPromotions, localPromotionsStore, promoArchiveStore, isPromoArchived } from '../utils/promotionsStore.js'
import { useLocalStore } from '../utils/localStore.js'
import { promoApprovalStore, getPromoApproval, setPromoApproval, discountRequestStore } from '../utils/operationsStore.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { notify } from '../utils/notificationStore.js'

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
// Front Desk raised on client bookings.
const OwnerApprovalsPage = ({ userName, role }) => {
  const [section, setSection] = useState('promos')
  const [promotions, setPromotions] = useState(defaultPromotions)
  const approvals = useLocalStore(promoApprovalStore)
  const discounts = useLocalStore(discountRequestStore)
  const [reasons, setReasons] = useState({})

  const archive = useLocalStore(promoArchiveStore)

  // Same promotions the Manager edits (backend list, or the local copy)
  useEffect(() => {
    const load = () => fetchPromotions().then((result) => setPromotions(result.promotions))
    load()
    return localPromotionsStore.subscribe(load)
  }, [])

  // Archived promos are off the landing page, so nothing to approve there
  const promoRows = promotions
    .filter((p) => !isPromoArchived(p, archive))
    .map((p) => ({ promo: p, approval: getPromoApproval(p, approvals) }))
  const pendingPromos = promoRows.filter((r) => r.approval.status === 'pending').length
  const pendingDiscounts = discounts.filter((d) => d.status === 'pending').length

  const decidePromo = (promo, status) => {
    const reason = (reasons[promo.heading] || '').trim()
    setPromoApproval(promo, { status, reason: status === 'rejected' ? reason : '', decidedBy: userName || 'Business Owner', decidedAt: new Date().toISOString() })
    logAuditEvent({ role, actor: userName, module: 'Approvals', action: status === 'approved' ? 'Approved promotion' : 'Rejected promotion', details: promo.heading })
  }

  const decideDiscount = (request, status) => {
    const reason = (reasons[request.id] || '').trim()
    discountRequestStore.update((all) => all.map((d) => (d.id === request.id ? {
      ...d, status, decisionNote: reason, decidedBy: userName || 'Business Owner', decidedAt: new Date().toISOString(),
    } : d)))
    logAuditEvent({ role, actor: userName, module: 'Approvals', action: status === 'approved' ? 'Approved discount' : 'Rejected discount', details: `${request.percent}% for ${request.customer} (${request.booking})` })
    notify({
      audience: 'frontdesk',
      title: status === 'approved' ? 'Discount approved' : 'Discount rejected',
      body: `${request.percent}% for ${request.customer} (${request.booking})${reason ? ` — ${reason}` : ''}`,
      link: 'Client Bookings',
    })
  }

  const sortedDiscounts = [...discounts].sort((a, b) => (a.status === 'pending') === (b.status === 'pending')
    ? String(b.requestedAt).localeCompare(String(a.requestedAt))
    : a.status === 'pending' ? -1 : 1)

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
          <div className="approvals__list">
            {promoRows.map(({ promo, approval }) => {
              const label = STATUS_LABEL[approval.status]
              const key = promo.heading
              return (
                <div key={promo.promotion_id || promo.heading} className={`approvals__item ${approval.status === 'pending' ? 'approvals__item--pending' : ''}`}>
                  {promo.image && <img className="approvals__thumb" src={promo.image} alt={promo.alt || promo.heading} />}
                  <div className="approvals__body">
                    <span className="approvals__title">{promo.heading}</span>
                    <p className="approvals__text">{promo.text}</p>
                    <div><StatusBadge status={label} colorOverride={STATUS_COLORS[label]} /></div>
                    <span className="approvals__meta">
                      {approval.legacy ? 'Live before approvals were required.' : ''}
                      {approval.submittedBy ? `Submitted by ${approval.submittedBy} · ${formatWhen(approval.submittedAt)}` : ''}
                      {approval.decidedBy ? ` · ${label} by ${approval.decidedBy} ${formatWhen(approval.decidedAt)}` : ''}
                      {approval.reason ? ` · Reason: ${approval.reason}` : ''}
                    </span>
                    {approval.status === 'pending' && (
                      <div className="approvals__actions">
                        <input placeholder="Reason (if rejecting)" value={reasons[key] || ''} onChange={(e) => setReasons((r) => ({ ...r, [key]: e.target.value }))} />
                        <button type="button" className="approvals__btn approvals__btn--approve" onClick={() => decidePromo(promo, 'approved')}>Approve</button>
                        <button type="button" className="approvals__btn approvals__btn--reject" onClick={() => decidePromo(promo, 'rejected')}>Reject</button>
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
        <DashboardCard title="Discount Requests from Front Desk">
          {sortedDiscounts.length === 0 ? (
            <p className="approvals__empty">No discount requests.</p>
          ) : (
            <div className="approvals__list">
              {sortedDiscounts.map((d) => {
                const label = STATUS_LABEL[d.status]
                const discountAmount = Math.round((d.amount * d.percent) / 100)
                return (
                  <div key={d.id} className={`approvals__item ${d.status === 'pending' ? 'approvals__item--pending' : ''}`}>
                    <div className="approvals__body">
                      <span className="approvals__title">{d.percent}% off — {d.customer} ({d.pet})</span>
                      <p className="approvals__text">
                        {d.service} · {d.booking} · {peso(d.amount)} → <strong>{peso(d.amount - discountAmount)}</strong> (−{peso(discountAmount)})
                      </p>
                      <p className="approvals__text">Reason: {d.reason}</p>
                      <div><StatusBadge status={label} colorOverride={STATUS_COLORS[label]} /></div>
                      <span className="approvals__meta">
                        Requested by {d.requestedBy} · {formatWhen(d.requestedAt)}
                        {d.decidedBy ? ` · ${label} by ${d.decidedBy} ${formatWhen(d.decidedAt)}` : ''}
                        {d.decisionNote ? ` · Note: ${d.decisionNote}` : ''}
                      </span>
                      {d.status === 'pending' && (
                        <div className="approvals__actions">
                          <input placeholder="Note (optional)" value={reasons[d.id] || ''} onChange={(e) => setReasons((r) => ({ ...r, [d.id]: e.target.value }))} />
                          <button type="button" className="approvals__btn approvals__btn--approve" onClick={() => decideDiscount(d, 'approved')}>Approve</button>
                          <button type="button" className="approvals__btn approvals__btn--reject" onClick={() => decideDiscount(d, 'rejected')}>Reject</button>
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
