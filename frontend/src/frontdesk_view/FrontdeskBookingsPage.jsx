import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { CustomSelect, numbersOnlyKeyDown, numbersOnlyPaste } from '../components/PetFormFields.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import { CalendarDays, Hourglass, ClipboardCheck, Loader, CheckCheck, CircleX } from 'lucide-react'
import { bookings as demoBookings } from '../data/dashboardData.js'
import { getServiceInfo } from '../utils/serviceTypes.js'
import { requestDiscount } from '../services/bookingService.js'
import { logAuditEvent } from '../utils/auditLog.js'

const DISCOUNT_BADGE = {
  pending: { label: 'Discount pending', bg: '#fff4d6', color: '#8a5d00' },
  approved: { label: 'Discount approved', bg: '#e6f6e8', color: '#2e7d32' },
  rejected: { label: 'Discount rejected', bg: '#ffebee', color: '#c62828' },
}

// Every client booking (past and upcoming), unlike the Dashboard's
// Appointments table which only lists today onward for check-in/out.
// Same real field mapping as FrontdeskView's deriveDisplayStatus, but keeps
// the booking's own Pending/Confirmed state visible instead of folding both
// into 'Upcoming' — Pending is what Frontdesk still has to confirm.
const deriveStatus = (b) => {
  if (b.status === 'cancelled') return 'Cancelled'
  if (['checked_in', 'under_care'].includes(b.service_request_status)) return 'In Progress'
  if (['completed', 'closed', 'checked_out'].includes(b.service_request_status)) return 'Completed'
  if (b.status === 'confirmed') return 'Confirmed'
  // GAP FIX: a real, distinct backend status (15-min payment-proof window
  // lapsed unpaid, slot auto-released) -- without this branch it fell
  // through to 'Pending', which wrongly exposed a live Confirm button and
  // Request Discount action on a booking the system already released, and
  // inflated the "waiting for confirmation" count/banner above.
  if (b.status === 'expired') return 'Expired'
  return 'Pending'
}

const DEMO_STATUS = {
  'Checked Out': 'Completed',
  'Checked In': 'In Progress',
  'In Progress': 'In Progress',
  Upcoming: 'Pending',
  Confirmed: 'Confirmed',
  Cancelled: 'Cancelled',
}

const toISO = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
const dateOffset = (days) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return toISO(date)
}

// GAP FIX, 2026-12-01: maps this page's own date filter to a server-side
// range (listAllBookings' fromDate/toDate), so the fetch itself only pulls
// the range actually needed instead of the whole table -- this used to be
// applied client-side only, after an always-unfiltered fetch, which is the
// real cause of this tab's ~81s load on the real 7,700+-row table. Kept in
// exact sync with the client-side filter in `filtered` below (same
// cutoffs), which stays in place too, as a cheap safety net.
//
// GAP FIX, 2026-12-01 (follow-up): 'Upcoming' was originally unbounded
// (today onward, no end), which barely helped -- confirmed live: 93.5s vs
// 111.4s unfiltered, because this environment's integration tests create
// real rows 60-400 days out against this same shared Supabase project (no
// separate test project exists), and unbounded "today onward" still
// includes all of that. Bounding to a rolling 60-day window cut it to
// ~1.9s (191 rows) -- real bookings further out than that still show up
// under 'All Dates', just not in the default view.
const UPCOMING_WINDOW_DAYS = 60
export const dateFilterToRange = (filter) => {
  const today = dateOffset(0)
  if (filter === 'Today') return { fromDate: today, toDate: today }
  if (filter === 'Upcoming') return { fromDate: today, toDate: dateOffset(UPCOMING_WINDOW_DAYS) }
  if (filter === 'Past 7 days') return { fromDate: dateOffset(-7), toDate: dateOffset(-1) }
  if (filter === 'Past 30 days') return { fromDate: dateOffset(-30), toDate: dateOffset(-1) }
  return { fromDate: undefined, toDate: undefined } // 'All Dates'
}

// Shared shape for Client Bookings, Staff Assignments and the Dashboard's
// confirm flow. Staff is only ever set once a booking is confirmed.
export const toClientBooking = (b) => {
  const status = deriveStatus(b)
  return {
    id: b.booking_id,
    reference: b.booking_reference || b.reference_number || `BK-${String(b.booking_id).slice(0, 8).toUpperCase()}`,
    date: b.booking_date,
    time: b.appointment_time || '',
    service: b.service_type,
    type: b.service_type,
    pet: b.pet_name || b.pet_id,
    customer: b.owner_name || 'Customer',
    staff: status === 'Pending' ? null : (b.assigned_staff_name || null),
    status,
    // GAP FIX: discount request/review now lives on the real booking record
    // itself (no separate list endpoint) -- amount is resolved server-side
    // from the real total_price, never self-reported.
    discountStatus: b.discount_status || null,
    discountPercent: b.discount_percent ?? null,
    discountAmount: b.discount_amount ?? null,
    discountReason: b.discount_reason || null,
    discountRequestedBy: b.discount_requested_by || null,
    discountReviewedBy: b.discount_reviewed_by || null,
    discountReviewedAt: b.discount_reviewed_at || null,
    discountDecisionNote: b.discount_decision_note || null,
    totalPrice: b.total_price ?? null,
    discountedTotal: b.discounted_total ?? null,
    // GAP FIX, 2026-12-01: needed so the Confirm action can warn Front Desk
    // when payment hasn't actually been verified yet (see FrontdeskView's
    // actionCopy.confirm).
    paymentStatus: b.payment_status || 'unpaid',
  }
}

// Demo data is treated as today's bookings so the confirm → assign flow
// reads naturally before the backend is connected.
export const demoClientBookings = demoBookings.map((b) => {
  const status = DEMO_STATUS[b.status] || 'Pending'
  return {
    id: b.id,
    reference: `BK-${String(b.id).padStart(4, '0')}`,
    date: dateOffset(0),
    time: b.time,
    service: b.service,
    type: b.type,
    pet: b.pet,
    customer: b.customer,
    staff: status === 'Pending' ? null : (b.staff || null),
    status,
  }
})

const STATUS_FILTERS = ['All', 'Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled']

// One color per status, used by both the summary cards and the table badges
// so a status always looks the same on this page (and no two share a color)
const STATUS_THEME = {
  Today: '#00838f',
  Pending: '#b8860b',
  Confirmed: '#6a1b9a',
  'In Progress': '#1565c0',
  Completed: '#2e7d32',
  Cancelled: '#c62828',
  Expired: '#ef6c00',
}
const badgeColors = (status) => {
  const hex = STATUS_THEME[status]
  return hex ? { bg: `${hex}1a`, color: hex, border: `1px solid ${hex}40` } : undefined
}
const STATUS_RANK = { Pending: 0, Confirmed: 1, 'In Progress': 2, Completed: 3, Cancelled: 4, Expired: 5 }
const DATE_FILTERS = ['All Dates', 'Today', 'Upcoming', 'Past 7 days', 'Past 30 days']

// "09:00 AM" (demo) or "09:00" (real) -> minutes, for sorting by time
const timeToMinutes = (time) => {
  const [clock, period] = String(time || '').split(' ')
  const [hours = 0, minutes = 0] = (clock || '').split(':').map(Number)
  if (!period) return hours * 60 + minutes
  return ((hours % 12) + (period.toUpperCase() === 'PM' ? 12 : 0)) * 60 + minutes
}

const formatDate = (date) => {
  if (!date) return '—'
  const parsed = new Date(`${date.slice(0, 10)}T00:00:00`)
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const PER_PAGE = 10

// readOnly: Manager / Business Owner oversight (no confirm/assign/discount actions)
// GAP FIX, 2026-12-01: dateFilter is now controlled by the parent (default
// 'Upcoming', not 'All Dates' -- this tab's main job is reviewing/accepting
// upcoming requests, including everything still Pending) instead of local
// state, so changing it can drive a real server-side refetch (see
// dateFilterToRange above) rather than only filtering an already-fetched,
// always-unfiltered list. onDateFilterChange is optional so this component
// still works standalone (e.g. in isolation/demo) without a controlling
// parent -- it just won't trigger a refetch in that case.
const FrontdeskBookingsPage = ({ bookings, assignments, confirmingId, onConfirm, onAssign, readOnly = false, userName, token, onBookingChanged, dateFilter = 'Upcoming', onDateFilterChange }) => {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [discountFor, setDiscountFor] = useState(null)
  const [discountForm, setDiscountForm] = useState({ percent: '10', reason: '' })
  const [discountError, setDiscountError] = useState('')
  const [submittingDiscount, setSubmittingDiscount] = useState(false)
  // Requests sent this session, shown as "Discount pending" right away
  // (a real booking picks the status up on the next refetch anyway)
  const [localDiscounts, setLocalDiscounts] = useState({})

  const submitDiscount = (e) => {
    e.preventDefault()
    const percent = Number.parseFloat(discountForm.percent)
    const reason = discountForm.reason.trim()
    if (!discountFor) return
    if (!(percent > 0 && percent <= 100)) { setDiscountError('Enter a discount percent between 1 and 100.'); return }
    if (!reason) { setDiscountError('Enter a reason for this discount.'); return }
    setDiscountError('')
    setSubmittingDiscount(true)
    requestDiscount({ token, booking_id: discountFor.id, percent, reason })
      .then((res) => {
        setSubmittingDiscount(false)
        if (!res?.success) { setDiscountError(res?.message || 'Could not submit this discount request.'); return }
        logAuditEvent({
          role: 'frontdesk',
          actor: userName,
          module: 'Client Bookings',
          action: 'Requested discount approval',
          details: `${percent}% for ${discountFor.customer} (${discountFor.reference})`,
        })
        setLocalDiscounts((prev) => ({ ...prev, [discountFor.id]: percent }))
        setDiscountFor(null)
        setDiscountForm({ percent: '10', reason: '' })
        onBookingChanged?.()
      })
      .catch((err) => {
        setSubmittingDiscount(false)
        setDiscountError(err?.message || 'Could not submit this discount request.')
      })
  }

  const staffFor = (b) => assignments[b.id] || b.staff
  const today = dateOffset(0)
  const counts = useMemo(() => bookings.reduce((acc, b) => {
    acc[b.status] = (acc[b.status] || 0) + 1
    return acc
  }, {}), [bookings])
  const todayCount = bookings.filter((b) => (b.date || '').slice(0, 10) === today).length

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    const cutoff7 = dateOffset(-7)
    const cutoff30 = dateOffset(-30)
    const upcomingCutoff = dateOffset(60) // kept in sync with dateFilterToRange's UPCOMING_WINDOW_DAYS
    return bookings
      .filter((b) => {
        const date = (b.date || '').slice(0, 10)
        if (statusFilter !== 'All' && b.status !== statusFilter) return false
        if (dateFilter === 'Today' && date !== today) return false
        if (dateFilter === 'Upcoming' && !(date >= today && date <= upcomingCutoff)) return false
        if (dateFilter === 'Past 7 days' && !(date < today && date >= cutoff7)) return false
        if (dateFilter === 'Past 30 days' && !(date < today && date >= cutoff30)) return false
        if (!term) return true
        return [b.customer, b.pet, b.reference, assignments[b.id] || b.staff].some((v) => String(v || '').toLowerCase().includes(term))
      })
      // Pending first so nothing waiting on Frontdesk gets buried, then the
      // rest of the booking lifecycle in order, with Cancelled last.
      .sort((a, b) => {
        const statusOrder = STATUS_RANK[a.status] - STATUS_RANK[b.status]
        if (statusOrder !== 0) return statusOrder
        return a.date === b.date ? timeToMinutes(b.time) - timeToMinutes(a.time) : String(b.date).localeCompare(String(a.date))
      })
  }, [bookings, assignments, search, statusFilter, dateFilter, today])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)
  const unassignedConfirmed = bookings.filter((b) => b.status === 'Confirmed' && !staffFor(b)).length

  const summary = [
    { label: 'Today', value: todayCount, color: STATUS_THEME.Today, Icon: CalendarDays },
    { label: 'Pending', value: counts.Pending || 0, color: STATUS_THEME.Pending, Icon: Hourglass },
    { label: 'Confirmed', value: counts.Confirmed || 0, color: STATUS_THEME.Confirmed, Icon: ClipboardCheck },
    { label: 'In Progress', value: counts['In Progress'] || 0, color: STATUS_THEME['In Progress'], Icon: Loader },
    { label: 'Completed', value: counts.Completed || 0, color: STATUS_THEME.Completed, Icon: CheckCheck },
    { label: 'Cancelled', value: counts.Cancelled || 0, color: STATUS_THEME.Cancelled, Icon: CircleX },
  ]

  return (
    <>
      <style>{`
        .client-bookings__summary { display: grid; grid-template-columns: repeat(6, 1fr); gap: .75rem; margin-bottom: 1.25rem; }
        .client-bookings__summary .metric-card { padding: 1rem; gap: .7rem; }
        .client-bookings__summary .metric-card__icon { width: 40px; height: 40px; }
        .client-bookings__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .client-bookings__stat-value { font-size: 1.5rem; font-weight: 800; color: var(--teal); }
        .client-bookings__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .client-bookings__banner { padding: .75rem 1rem; border-radius: var(--radius-sm); margin-bottom: 1.25rem; font-size: .9rem; font-weight: 600; background: #fff4d6; color: #8a5d00; }
        .client-bookings__controls { display: flex; gap: .75rem; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; }
        .client-bookings__search { flex: 1; min-width: 200px; display: flex; align-items: center; gap: .5rem; background: var(--white); border: 1px solid var(--border); border-radius: 999px; padding: .45rem .9rem; }
        .client-bookings__search:focus-within { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .client-bookings__search svg { color: var(--text-muted); flex-shrink: 0; }
        .client-bookings__search input { flex: 1; border: none; outline: none; font: inherit; font-size: .88rem; background: transparent; color: var(--text); }
        .client-bookings__filter { width: 190px; }
        .client-bookings__ref { font-weight: 700; color: var(--teal); white-space: nowrap; }
        .client-bookings__service { display: inline-block; padding: .3rem .7rem; border-radius: 999px; font-size: .75rem; font-weight: 700; white-space: nowrap; }
        .client-bookings__when { white-space: nowrap; }
        .client-bookings__when small { display: block; color: var(--text-muted); font-size: .78rem; }
        .client-bookings__muted { color: var(--text-muted); font-size: .85rem; }
        .client-bookings__btn { border: 2px solid transparent; border-radius: 999px; background: var(--teal); color: #fff; padding: .3rem .8rem; font: inherit; font-size: .75rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .client-bookings__btn:disabled { opacity: .55; cursor: not-allowed; }
        .client-bookings__btn--assign { background: #fff; color: var(--teal); border-color: var(--teal); }
        .client-bookings__btn--discount { background: #fff4d6; color: #8a5d00; }
        .client-bookings__actions { display: flex; gap: .35rem; flex-wrap: wrap; }
        .client-bookings__discount { display: block; width: fit-content; margin-top: .25rem; border-radius: 999px; padding: .1rem .5rem; font-size: .68rem; font-weight: 700; white-space: nowrap; }
        .client-bookings__modal { position: fixed; inset: 0; background: rgba(0,0,0,.4); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 1rem; }
        .client-bookings__modal-card { background: var(--white); border-radius: var(--radius-md); padding: 1.4rem; width: 100%; max-width: 420px; box-shadow: var(--shadow-md); }
        .client-bookings__modal-card h3 { margin: 0 0 .25rem; color: var(--teal); font-size: 1.1rem; }
        .client-bookings__modal-card p { margin: 0 0 1rem; color: var(--text-light); font-size: .88rem; }
        .client-bookings__req { color: #e53e3e; display: inline; }
        .client-bookings__discount-error { color: #c62828; font-size: .85rem; margin: 0 0 .5rem; }
        .client-bookings__form { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; }
        .client-bookings__form label { display: flex; flex-direction: column; gap: .25rem; font-size: .72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; }
        .client-bookings__form input, .client-bookings__form textarea { border: 1px solid var(--border); border-radius: 10px; padding: .55rem .7rem; font: inherit; font-size: .88rem; }
        .client-bookings__form .full { grid-column: 1 / -1; }
        .client-bookings__form textarea { min-height: 64px; resize: vertical; }
        .client-bookings__form-actions { grid-column: 1 / -1; display: flex; justify-content: flex-end; gap: .4rem; margin-top: .25rem; }
        .client-bookings__pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; padding-top: 1rem; margin-top: .5rem; border-top: 1px solid var(--border); }
        .client-bookings__page-btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; }
        .client-bookings__page-btn:disabled { opacity: .35; cursor: not-allowed; }
        .client-bookings__page-label { font-weight: 600; color: #333; font-size: .85rem; min-width: 60px; text-align: center; }
        @media (max-width: 1100px) { .client-bookings__summary { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 640px) {
          .client-bookings__summary { grid-template-columns: repeat(2, 1fr); }
          .client-bookings__filter { width: 100%; }
        }
      `}</style>

      <div className="client-bookings__summary">
        {summary.map(({ label, value, color, Icon }) => (
          <MetricCard key={label} label={label} value={value} iconType="node" iconColor={color} icon={<Icon size={20} />} />
        ))}
      </div>

      {(counts.Pending > 0 || unassignedConfirmed > 0) && (
        <div className="client-bookings__banner">
          {[
            counts.Pending > 0 && `${counts.Pending} booking${counts.Pending === 1 ? '' : 's'} waiting for confirmation`,
            unassignedConfirmed > 0 && `${unassignedConfirmed} confirmed booking${unassignedConfirmed === 1 ? '' : 's'} with no staff assigned`,
          ].filter(Boolean).join(' · ')}
        </div>
      )}

      <DashboardCard title="All Client Bookings">
        <div className="client-bookings__controls">
          <div className="client-bookings__search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            />
          </div>
          <div className="client-bookings__filter">
            <CustomSelect value={statusFilter} options={STATUS_FILTERS} onChange={(v) => { setStatusFilter(v); setPage(1) }} hidePlaceholderOption />
          </div>
          <div className="client-bookings__filter">
            <CustomSelect value={dateFilter} options={DATE_FILTERS} onChange={(v) => { onDateFilterChange?.(v); setPage(1) }} hidePlaceholderOption />
          </div>
        </div>

        <DashboardTable
          columns={['Reference', 'Schedule', 'Service', 'Pet', 'Client', 'Status', 'Assigned Staff', ...(readOnly ? [] : ['Actions'])]}
          data={paginated}
          renderRow={(b) => {
            const svc = getServiceInfo(b.type, b.service)
            const staff = staffFor(b)
            const discountStatus = b.discountStatus || (localDiscounts[b.id] ? 'pending' : null)
            const discountPercent = b.discountPercent ?? localDiscounts[b.id]
            const badge = discountStatus && DISCOUNT_BADGE[discountStatus]
            return (
              <>
                <td className="client-bookings__ref">
                  {b.reference}
                  {badge && (
                    <span className="client-bookings__discount" style={{ background: badge.bg, color: badge.color }}>
                      {badge.label} · {discountPercent}%
                    </span>
                  )}
                </td>
                <td className="client-bookings__when">{formatDate(b.date)}<small>{b.time || '—'}</small></td>
                <td>
                  <span className="client-bookings__service" style={{ background: `${svc.color}20`, color: svc.color }}>{svc.label}</span>
                </td>
                <td>{b.pet}</td>
                <td>{b.customer}</td>
                <td>
                  {/* GAP FIX, 2026-12-01: plain "Expired" didn't tell Front
                      Desk WHY -- they'd see it and have no way to know it's
                      specifically "payment proof was never uploaded in time"
                      (the only reason this status exists at all) versus
                      wondering if it's some other error state. */}
                  <StatusBadge
                    status={b.status === 'Expired' ? 'Expired — No Payment Proof' : b.status}
                    colorOverride={badgeColors(b.status)}
                  />
                </td>
                <td>{staff || <span className="client-bookings__muted">{b.status === 'Pending' ? 'After confirmation' : 'Unassigned'}</span>}</td>
                {!readOnly && (
                  <td>
                    <div className="client-bookings__actions">
                      {b.status === 'Pending' && (
                        <button type="button" className="client-bookings__btn" disabled={confirmingId === b.id} onClick={() => onConfirm(b)}>
                          {confirmingId === b.id ? 'Confirming…' : 'Confirm'}
                        </button>
                      )}
                      {b.status === 'Confirmed' && (
                        <button type="button" className="client-bookings__btn client-bookings__btn--assign" onClick={() => onAssign(b)}>
                          {staff ? 'Reassign' : 'Assign Staff'}
                        </button>
                      )}
                      {['Pending', 'Confirmed'].includes(b.status) && discountStatus !== 'pending' && discountStatus !== 'approved' && (
                        <button type="button" className="client-bookings__btn client-bookings__btn--discount" onClick={() => setDiscountFor(b)}>
                          Request Discount
                        </button>
                      )}
                      {!['Pending', 'Confirmed'].includes(b.status) && <span className="client-bookings__muted">—</span>}
                    </div>
                  </td>
                )}
              </>
            )
          }}
        />

        {totalPages > 1 && (
          <div className="client-bookings__pagination" aria-label="Booking pages">
            <button className="client-bookings__page-btn" type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} aria-label="Previous page">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="client-bookings__page-label">{currentPage} of {totalPages}</span>
            <button className="client-bookings__page-btn" type="button" disabled={currentPage >= totalPages} onClick={() => setPage(currentPage + 1)} aria-label="Next page">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        )}
      </DashboardCard>

      {discountFor && (
        <div className="client-bookings__modal" onClick={() => setDiscountFor(null)}>
          <div className="client-bookings__modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Request Discount</h3>
            <p>{discountFor.pet} ({discountFor.customer}) · {discountFor.reference}. The Business Owner approves or rejects this. The discount amount is calculated automatically from the booking's real total.</p>
            {discountError && <p className="client-bookings__discount-error">{discountError}</p>}
            <form className="client-bookings__form" onSubmit={submitDiscount}>
              <label><span>Discount (%) <span className="client-bookings__req">*</span></span>
                <input type="number" min="1" max="100" inputMode="decimal" onKeyDown={numbersOnlyKeyDown} onPaste={numbersOnlyPaste} value={discountForm.percent} onChange={(e) => setDiscountForm((f) => ({ ...f, percent: e.target.value }))} />
              </label>
              <label className="full"><span>Reason <span className="client-bookings__req">*</span></span>
                <textarea placeholder="e.g. Loyal client, multi-pet booking, service recovery" value={discountForm.reason} onChange={(e) => setDiscountForm((f) => ({ ...f, reason: e.target.value }))} />
              </label>
              <div className="client-bookings__form-actions">
                <button type="button" className="client-bookings__btn client-bookings__btn--assign" onClick={() => setDiscountFor(null)}>Cancel</button>
                <button type="submit" className="client-bookings__btn" disabled={submittingDiscount || !discountForm.reason.trim() || !(Number.parseFloat(discountForm.percent) > 0 && Number.parseFloat(discountForm.percent) <= 100)}>
                  {submittingDiscount ? 'Sending…' : 'Send for Approval'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default FrontdeskBookingsPage
