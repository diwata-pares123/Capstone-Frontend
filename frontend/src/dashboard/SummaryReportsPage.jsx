import { useState, useEffect, Fragment } from 'react'
import { Banknote, CalendarCheck, CircleCheckBig, CircleX, MessagesSquare, Scale, Star, UserPlus } from 'lucide-react'
import DashboardCard from './DashboardCard.jsx'
import MetricCard from './MetricCard.jsx'
import { isoDay } from '../utils/localStore.js'
import { SOP_ITEMS, SOP_ROLES, readLocalSopDay, businessSettingsStore } from '../utils/operationsStore.js'
import { listWaivers } from '../services/bookingService.js'
import { listSopCompletions } from '../services/sopService.js'
import { listCashTallies, toClientCashTally } from '../services/cashTallyService.js'
import { getLocalFeedbacks } from '../utils/feedbackStore.js'
import { defaultFeedbacks } from '../hooks/useFeedbacks.js'
import { getInquiries } from '../utils/inquiryStore.js'
import { getInventoryStatus } from '../data/inventoryData.js'
import { getServiceInfo } from '../utils/serviceTypes.js'
import { newCustomersInMonth } from '../hooks/useClientBookings.js'

const isoOf = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`

// Single-series column chart: one teal column per bucket, hover shows the exact
// count. Only every Nth label is drawn so dates never collide.
const TrendChart = ({ data }) => {
  const max = Math.max(1, ...data.map((d) => d.count))
  const every = Math.max(1, Math.ceil(data.length / 8))
  return (
    <div className="reports__trend" role="img" aria-label={`Bookings over time: ${data.map((d) => `${d.label} ${d.count}`).join(', ')}`}>
      <div className="reports__trend-plot">
        <span className="reports__trend-max">{max}</span>
        {data.map((d) => (
          <div key={d.key} className="reports__trend-col" data-tip={`${d.label}: ${d.count} booking${d.count === 1 ? '' : 's'}`}>
            <div className="reports__trend-bar" style={{ height: `${(d.count / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="reports__trend-axis">
        {data.map((d, i) => <span key={d.key}>{i % every === 0 ? d.label : ''}</span>)}
      </div>
    </div>
  )
}

const peso = (n) => `₱${Math.round(Number(n || 0)).toLocaleString()}`

const startOfWeek = () => {
  const d = new Date()
  d.setDate(d.getDate() - d.getDay())
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

// [from, to] inclusive, as YYYY-MM-DD
const PERIODS = {
  week: { label: 'This Week', range: () => [startOfWeek(), isoDay(0)] },
  month: { label: 'This Month', range: () => [`${isoDay(0).slice(0, 7)}-01`, isoDay(0)] },
  lastMonth: {
    label: 'Last Month',
    range: () => {
      const d = new Date()
      const first = new Date(d.getFullYear(), d.getMonth() - 1, 1)
      const last = new Date(d.getFullYear(), d.getMonth(), 0)
      const iso = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`
      return [iso(first), iso(last)]
    },
  },
  all: { label: 'All Time', range: () => ['0000-01-01', '9999-12-31'] },
}

// Same colors as the booking status badges everywhere else
const STATUSES = [
  { key: 'Pending', color: '#e6a817' },
  { key: 'Confirmed', color: '#6a1b9a' },
  { key: 'In Progress', color: '#1565c0' },
  { key: 'Completed', color: '#2e7d32' },
  { key: 'Cancelled', color: '#c62828' },
]

// Team & Operations color codes: one per SOP role, one per stat row
const SOP_ROLE_COLORS = {
  frontdesk: '#14919b',
  pet_attendant: '#d6457a',
  pet_groomer: '#e07b39',
}
const OPS_COLORS = {
  lowStock: '#c62828',
  awaitingDelivery: '#6a1b9a',
  pendingWaivers: '#e6a817',
}

// Count in bold, percentage (or secondary figure) in muted italics
const CountShare = ({ count, pct }) => (
  <><b className="reports__count">{count}</b><span className="reports__sep"> · </span><i className="reports__pct">{pct}%</i></>
)

const share = (n, total) => (total ? Math.round((n / total) * 100) : 0)

const inRange = (date, [from, to]) => {
  const d = String(date || '').slice(0, 10)
  return d >= from && d <= to
}

// One-page operations summary for Manager and Business Owner, built from
// the data every role records. Exportable as CSV and printable.
const SummaryReportsPage = ({ bookings = [], inventory = [], token, userName, isOwner = false }) => {
  const [period, setPeriod] = useState('month')
  // GAP FIX: pulled from the real backend now (GET /billing/cash-tally/
  // list), not the local-only cashTallyStore -- same switch as
  // CashTallyPage.jsx itself.
  const [tallies, setTallies] = useState([])
  useEffect(() => {
    if (!token) return
    listCashTallies({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setTallies(res.data.map(toClientCashTally)) })
      .catch(() => {})
  }, [token])
  // GAP FIX: pulled from the real backend now (GET /sop/completions), not
  // the local-only sopCompletionStore -- same switch as SopCompliancePage.jsx.
  // { [day]: { [item_id]: true } }
  const [sopByDay, setSopByDay] = useState({})
  const sopDays = Array.from({ length: 7 }, (_, i) => isoDay(i - 6))
  useEffect(() => {
    if (!token) {
      setSopByDay(Object.fromEntries(sopDays.map((d) => [d, readLocalSopDay(d)])))
      return
    }
    Promise.all(sopDays.map((d) => listSopCompletions({ token, date: d }).then((res) => [d, res]).catch(() => [d, null])))
      .then((results) => {
        setSopByDay(Object.fromEntries(results.map(([d, res]) => [
          d,
          res?.success && Array.isArray(res.data) ? Object.fromEntries(res.data.map((c) => [c.item_id, true])) : {},
        ])))
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])
  // GAP FIX: pulled from the real backend now (GET /booking/waivers), not
  // the local-only waiverStore -- same switch as WaiversPage.jsx itself.
  const [pendingWaivers, setPendingWaivers] = useState(0)
  useEffect(() => {
    if (!token) return
    listWaivers({ token, status: 'pending_review', pageSize: 1 })
      .then((res) => { if (res?.success) setPendingWaivers(res.pagination?.total ?? (res.data || []).length) })
      .catch(() => {})
  }, [token])
  const range = PERIODS[period].range()

  // Bookings
  const periodBookings = bookings.filter((b) => inRange(b.date, range))
  const byStatus = periodBookings.reduce((acc, b) => ({ ...acc, [b.status]: (acc[b.status] || 0) + 1 }), {})
  const byService = Object.entries(periodBookings.reduce((acc, b) => ({ ...acc, [b.type]: (acc[b.type] || 0) + 1 }), {}))
    .map(([type, count]) => ({ ...getServiceInfo(type, type), count }))
    .sort((a, b) => b.count - a.count)
  // Bookings over time: one column per day in the period (per month for All Time)
  const trend = (() => {
    const countBy = (keyOf) => periodBookings.reduce((acc, b) => { const k = keyOf(String(b.date).slice(0, 10)); acc[k] = (acc[k] || 0) + 1; return acc }, {})
    if (period === 'all') {
      const counts = countBy((d) => d.slice(0, 7))
      return Object.keys(counts).sort().map((m) => ({
        key: m,
        label: new Date(`${m}-01T00:00:00`).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        count: counts[m],
      }))
    }
    const counts = countBy((d) => d)
    const out = []
    for (let d = new Date(`${range[0]}T00:00:00`); isoOf(d) <= range[1]; d.setDate(d.getDate() + 1)) {
      const k = isoOf(d)
      out.push({ key: k, label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), count: counts[k] || 0 })
    }
    return out
  })()
  const completionRate = periodBookings.length ? Math.round(((byStatus.Completed || 0) / periodBookings.length) * 100) : 0
  const cancelRate = periodBookings.length ? Math.round(((byStatus.Cancelled || 0) / periodBookings.length) * 100) : 0

  // New customers (first-ever booking inside the period)
  const months = new Set(periodBookings.map((b) => String(b.date).slice(0, 7)))
  const newCustomers = [...months].flatMap((m) => newCustomersInMonth(bookings, m)).filter((c) => inRange(c.date, range))

  // Money
  // GAP FIX: pulled from the real backend now. GET /billing/cash-tally/
  // transactions only supports a single date, not a range -- fetching every
  // day in the period in parallel was tried first, but confirmed live to
  // trip the backend's own rate limiter on a 31-day "This Month"/"All Time"
  // window, silently degrading the total to 0 rather than erroring visibly.
  // expected_cash - opening_float on each real tally IS that day's real
  // cash-in (computed server-side), so this derives the same number from
  // the single already-fetched tally list instead -- zero extra requests,
  // immune to the rate limit. The one real trade-off: a day with cash
  // logged but no drawer count submitted yet doesn't count until it is,
  // same as the real end-of-day workflow this feature already models.
  const periodTallies = tallies.filter((t) => inRange(t.date, range))
  const cashIn = periodTallies.reduce((s, t) => s + (t.expectedCash - t.openingFloat), 0)
  const variance = periodTallies.reduce((s, t) => s + (t.countedCash - t.expectedCash), 0)
  // GAP FIX: discount data now lives directly on the real booking record
  // (discountStatus/discountAmount from toClientBooking), not a local store.
  const approvedDiscounts = bookings.filter((b) => b.discountStatus === 'approved' && inRange(b.discountReviewedAt, range))
  const discountTotal = approvedDiscounts.reduce((s, b) => s + Number(b.discountAmount || 0), 0)

  // Client satisfaction
  const reviews = [...getLocalFeedbacks(), ...defaultFeedbacks]
  const avgRating = reviews.length ? reviews.reduce((s, r) => s + Number(r.stars || 0), 0) / reviews.length : 0
  const inquiries = getInquiries().filter((i) => inRange(i.createdAt, range))
  const answeredRate = inquiries.length ? Math.round((inquiries.filter((i) => i.status === 'answered').length / inquiries.length) * 100) : 100

  // Operations
  const sopRate = (roleKey) => {
    const items = SOP_ITEMS[roleKey]
    const done = sopDays.reduce((s, d) => s + items.filter((it) => sopByDay[d]?.[it.id]).length, 0)
    return Math.round((done / (items.length * sopDays.length)) * 100)
  }
  const lowStock = inventory.filter((i) => getInventoryStatus(i) !== 'In Stock')
  const awaitingDelivery = inventory.filter((i) => i.purchaseRequest && !i.deliverySlip && i.purchaseRequest.status !== 'Rejected').length

  const rows = [
    ['Report period', `${PERIODS[period].label} (${range[0] === '0000-01-01' ? 'all' : `${range[0]} to ${range[1]}`})`],
    ['Total bookings', periodBookings.length],
    ...['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map((s) => [`Bookings — ${s}`, byStatus[s] || 0]),
    ...byService.map((s) => [`Bookings — ${s.label}`, s.count]),
    ['Completion rate (%)', completionRate],
    ['Cancellation rate (%)', cancelRate],
    ['New customers', newCustomers.length],
    ['Cash collected (PHP)', Math.round(cashIn)],
    ['Cash over/short (PHP)', Math.round(variance)],
    ['Discounts approved', approvedDiscounts.length],
    ['Discount value (PHP)', Math.round(discountTotal)],
    ['Average rating', avgRating.toFixed(1)],
    ['Inquiries answered (%)', answeredRate],
    ...Object.entries(SOP_ROLES).map(([k, label]) => [`SOP compliance, last 7 days — ${label} (%)`, sopRate(k)]),
    ['Items low or out of stock', lowStock.length],
    ['Purchase requests awaiting delivery', awaitingDelivery],
    ['Waivers pending review', pendingWaivers],
  ]

  // For the printed document
  const biz = businessSettingsStore.get() || {}
  const periodText = range[0] === '0000-01-01' ? 'all records' : `${range[0]} to ${range[1]}`
  const generatedAt = new Date().toLocaleString('en-PH', { dateStyle: 'medium', timeStyle: 'short' })
  const kpis = [
    { label: 'Total bookings', value: periodBookings.length },
    { label: 'New customers', value: newCustomers.length },
    { label: 'Completion rate', value: `${completionRate}%` },
    { label: 'Cancellation rate', value: `${cancelRate}%`, flag: cancelRate > 15 },
    { label: 'Cash collected', value: peso(cashIn) },
    { label: 'Cash over/short', value: `${variance > 0 ? '+' : ''}${peso(variance)}`, flag: variance < 0 },
    { label: 'Average rating', value: `${avgRating.toFixed(1)} / 5` },
    { label: 'Inquiries answered', value: `${answeredRate}%`, flag: answeredRate < 90 },
  ]

  // Browsers name a "Save as PDF" file after the page title, so set it for
  // the print and put it back afterwards
  const printReport = () => {
    const previous = document.title
    document.title = `Pawsitive Summary Report - ${PERIODS[period].label} - ${isoDay(0)}`
    const restore = () => { document.title = previous; window.removeEventListener('afterprint', restore) }
    window.addEventListener('afterprint', restore)
    window.print()
  }

  const exportCsv = () => {
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `pawsitive-summary-${period}-${isoDay(0)}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  // Each stat gets its own icon and color; the ones that can go wrong turn
  // amber/red when they cross their threshold
  const Tile = ({ label, value, icon: Icon, color }) => (
    <MetricCard label={label} value={value} iconType="node" iconColor={color} icon={<Icon size={22} />} />
  )

  return (
    <div className="reports">
      <style>{`
        .reports { display: flex; flex-direction: column; gap: 1.25rem; }
        .reports__toolbar { display: flex; justify-content: space-between; align-items: center; gap: .75rem; flex-wrap: wrap; min-width: 0; }
        .reports__periods { display: flex; gap: .4rem; flex-wrap: wrap; min-width: 0; }
        .reports__period { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .4rem .9rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .reports__period--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .reports__actions { display: flex; gap: .4rem; flex-wrap: wrap; min-width: 0; }
        .reports__btn { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .5rem 1rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .reports__btn--ghost { background: #e8f3f3; color: var(--teal); }
        .reports__tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: .75rem; }
        .reports__tiles .metric-card { padding: 1rem; gap: .75rem; }
        .reports__screen { display: flex; flex-direction: column; gap: 1.25rem; }
        /* Cards in the same row stretch to the same height */
        .reports__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; align-items: stretch; }
        .reports__dot { display: inline-block; width: 9px; height: 9px; border-radius: 50%; margin-right: .45rem; vertical-align: 1px; }
        .reports__bar-row { display: flex; align-items: center; gap: .65rem; margin-bottom: .7rem; font-size: .86rem; }
        .reports__bar-label { width: 130px; flex-shrink: 0; font-weight: 600; color: var(--text); }
        .reports__bar-track { flex: 1; height: 14px; background: #eef2f2; border-radius: 999px; overflow: hidden; }
        .reports__bar-fill { height: 100%; border-radius: 999px; }
        .reports__bar-value { width: 34px; text-align: right; font-weight: 700; color: var(--text); }
        .reports__list { display: flex; flex-direction: column; }
        .reports__list-row { display: flex; justify-content: space-between; gap: .75rem; padding: .55rem 0; border-bottom: 1px solid var(--border); font-size: .88rem; }
        .reports__list-row:last-child { border-bottom: none; }
        .reports__list-row strong { color: var(--teal); white-space: nowrap; }
        /* Row labels match the semi-bold bar labels in the other cards */
        .reports__list-row > span:first-child { font-weight: 600; color: var(--text); }
        .reports__count { font-weight: 700; color: var(--text); }
        .reports__list-row .reports__count { color: var(--teal); }
        .reports__sep { color: var(--text-muted); font-weight: 400; }
        .reports__pct { font-style: italic; font-weight: 500; color: var(--text-muted); }
        .reports__empty { color: var(--text-muted); font-size: .85rem; margin: 0; }
        .reports__bar-value--wide { width: 70px; }
        .reports__bar-fill--teal { background: var(--teal); }
        .reports__subhead { margin: 1rem 0 .6rem; font-size: .72rem; font-weight: 800; text-transform: uppercase; letter-spacing: .4px; color: var(--text-muted); }
        .reports__trend-plot { position: relative; height: 180px; display: flex; align-items: flex-end; gap: 2px; border-bottom: 1px solid #d9dede; padding-top: 1.1rem; }
        .reports__trend-max { position: absolute; top: 0; left: 0; font-size: .7rem; color: var(--text-muted); }
        .reports__trend-col { position: relative; flex: 1; height: 100%; display: flex; align-items: flex-end; }
        .reports__trend-bar { width: 100%; max-width: 28px; margin: 0 auto; background: var(--teal); border-radius: 4px 4px 0 0; }
        .reports__trend-col:hover .reports__trend-bar { background: var(--teal-light); }
        .reports__trend-col:hover::after {
          content: attr(data-tip); position: absolute; bottom: calc(100% + 4px); left: 50%; transform: translateX(-50%);
          background: var(--teal-dark); color: #fff; font-size: .72rem; font-weight: 600; padding: .3rem .5rem; border-radius: 6px; white-space: nowrap; z-index: 2; pointer-events: none;
        }
        .reports__trend-axis { display: flex; gap: 2px; margin-top: .35rem; }
        .reports__trend-axis span { flex: 1; text-align: center; font-size: .68rem; color: var(--text-muted); white-space: nowrap; }
        @media (max-width: 1000px) { .reports__tiles { grid-template-columns: repeat(2, 1fr); } .reports__grid { grid-template-columns: 1fr; } }
        @media (max-width: 640px) {
          .reports__periods, .reports__actions { width: 100%; }
          .reports__btn { flex: 1 1 auto; }
        }

        /* ---- Printed report: a plain document, not a copy of the screen ---- */
        .reports__doc { display: none; }
        @media print {
          @page {
            size: A4; margin: 16mm 15mm 18mm;
            @bottom-left { content: "Pawsitive · Summary Report"; font: 8pt Poppins, sans-serif; color: #888; }
            @bottom-right { content: "Page " counter(page) " of " counter(pages); font: 8pt Poppins, sans-serif; color: #888; }
          }
          .sidebar, .sidebar-topbar, .sidebar-overlay, .pawbot-fab, .reports__screen { display: none !important; }
          .sidebar-main { margin-left: 0 !important; height: auto !important; overflow: visible !important; padding: 0 !important; }
          /* The app leaves room at the bottom for the PawBot button; paper doesn't need it */
          .sidebar-content { padding: 0 !important; }
          .sidebar-layout { min-height: 0 !important; }
          :has(.reports), .reports { background: #fff !important; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }

          .reports__doc { display: block; color: #222; font-size: 9.5pt; line-height: 1.4; }
          .rdoc__head { display: flex; align-items: center; gap: 12px; padding-bottom: 10px; border-bottom: 2px solid var(--teal); }
          .rdoc__logo { width: 46px; height: 46px; object-fit: contain; }
          .rdoc__org { display: flex; flex-direction: column; font-size: 8.5pt; color: #555; }
          .rdoc__org strong { font-size: 12pt; color: var(--teal); }
          .rdoc__title { margin: 10px 0 6px; font-size: 16pt; color: var(--teal); }
          .rdoc__h2 { margin: 12px 0 5px; font-size: 10.5pt; color: var(--teal); text-transform: uppercase; letter-spacing: .5px; break-after: avoid; }
          .rdoc__h3 { margin: 10px 0 4px; font-size: 9pt; font-weight: 700; color: #444; break-after: avoid; }
          .rdoc__table { width: 100%; border-collapse: collapse; break-inside: avoid; }
          .rdoc__table th, .rdoc__table td { border: 1px solid #d6dbdb; padding: 3px 8px; text-align: left; vertical-align: top; }
          .rdoc__table thead th { background: #eef4f4; color: var(--teal); font-size: 8.5pt; }
          .rdoc__table td.num, .rdoc__table th.num { text-align: right; white-space: nowrap; }
          .rdoc__table tfoot td { font-weight: 700; background: #f7f9f9; }
          .rdoc__meta th { width: 1%; white-space: nowrap; background: #f7f9f9; font-weight: 600; color: #555; }
          .rdoc__meta td { white-space: nowrap; }
          .rdoc__sub { background: #f7f9f9; font-size: 8pt; font-weight: 700; color: #555; text-transform: uppercase; letter-spacing: .3px; }
          .rdoc__indent { padding-left: 16px !important; }
          .rdoc__kpis td.num { font-weight: 700; color: var(--teal); }
          .rdoc__kpis td.flag { color: #c62828; }
          .rdoc__cols { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
          .rdoc__chart { break-inside: avoid; border: 1px solid #d6dbdb; padding: 8px 10px 6px; }
          .rdoc__chart .reports__trend-plot { height: 80px; }
          .rdoc__note { margin-top: 12px; padding-top: 6px; border-top: 1px solid #d6dbdb; font-size: 8pt; color: #777; }
        }
      `}</style>

      <div className="reports__screen">
      <div className="reports__toolbar">
        <div className="reports__periods">
          {Object.entries(PERIODS).map(([key, p]) => (
            <button key={key} type="button" className={`reports__period ${period === key ? 'reports__period--active' : ''}`} onClick={() => setPeriod(key)}>{p.label}</button>
          ))}
        </div>
        <div className="reports__actions">
          <button type="button" className="reports__btn reports__btn--ghost" onClick={printReport} title="Opens the print dialog. Choose Save as PDF to download a PDF.">Print / Save as PDF</button>
          <button type="button" className="reports__btn" onClick={exportCsv}>Export CSV</button>
        </div>
      </div>


      <div className="reports__tiles">
        <Tile label="Bookings" value={periodBookings.length} icon={CalendarCheck} color="blue" />
        <Tile label="New Customers" value={newCustomers.length} icon={UserPlus} color="purple" />
        <Tile label="Cash Collected" value={peso(cashIn)} icon={Banknote} color="green" />
        <Tile label="Average Rating" value={`${avgRating.toFixed(1)}/5`} icon={Star} color="gold" />
        <Tile label="Completion Rate" value={`${completionRate}%`} icon={CircleCheckBig} color="#14919b" />
        <Tile label="Cancellation Rate" value={`${cancelRate}%`} icon={CircleX} color="red" />
        <Tile label="Cash Over/Short" value={`${variance > 0 ? '+' : ''}${peso(variance)}`} icon={Scale} color={variance < 0 ? 'red' : 'brown'} />
        <Tile label="Inquiries Answered" value={`${answeredRate}%`} icon={MessagesSquare} color={answeredRate < 90 ? 'amber' : '#d6457a'} />
      </div>

      <DashboardCard title={`Bookings ${period === 'all' ? 'per Month' : 'per Day'}`}>
        {periodBookings.length === 0 ? <p className="reports__empty">No bookings in this period.</p> : <TrendChart data={trend} />}
      </DashboardCard>

      <div className="reports__grid">
        <DashboardCard title="Bookings by Service">
          {byService.length === 0 ? <p className="reports__empty">No bookings in this period.</p> : byService.map((s) => {
            const pct = share(s.count, periodBookings.length)
            return (
              <div key={s.label} className="reports__bar-row" title={`${s.label}: ${s.count} (${pct}%)`}>
                <span className="reports__bar-label">{s.label}</span>
                <div className="reports__bar-track"><div className="reports__bar-fill" style={{ width: `${pct}%`, background: s.color }} /></div>
                <span className="reports__bar-value reports__bar-value--wide"><CountShare count={s.count} pct={pct} /></span>
              </div>
            )
          })}
        </DashboardCard>

        <DashboardCard title="Bookings by Status">
          {STATUSES.map(({ key: s, color }) => {
            const n = byStatus[s] || 0
            const pct = share(n, periodBookings.length)
            return (
              <div key={s} className="reports__bar-row" title={`${s}: ${n} (${pct}%)`}>
                <span className="reports__bar-label"><span className="reports__dot" style={{ background: color }} />{s}</span>
                <div className="reports__bar-track"><div className="reports__bar-fill" style={{ width: `${pct}%`, background: color }} /></div>
                <span className="reports__bar-value reports__bar-value--wide"><CountShare count={n} pct={pct} /></span>
              </div>
            )
          })}
        </DashboardCard>

        <DashboardCard title="Money">
          <div className="reports__list">
            <div className="reports__list-row"><span>Cash collected at the counter</span><strong>{peso(cashIn)}</strong></div>
            <div className="reports__list-row"><span>Drawer counts submitted</span><strong>{periodTallies.length}</strong></div>
            <div className="reports__list-row"><span>Cash over/short</span><strong>{variance > 0 ? '+' : ''}{peso(variance)}</strong></div>
            <div className="reports__list-row"><span>Discounts approved</span><strong><b className="reports__count">{peso(discountTotal)}</b><span className="reports__sep"> · </span><i className="reports__pct">{approvedDiscounts.length} approved</i></strong></div>
          </div>
        </DashboardCard>

        <DashboardCard title="Team & Operations">
          <div className="reports__subhead" style={{ marginTop: 0 }}>SOP compliance, last 7 days</div>
          {Object.entries(SOP_ROLES).map(([k, label]) => (
            <div key={k} className="reports__bar-row" title={`${label}: ${sopRate(k)}%`}>
              <span className="reports__bar-label"><span className="reports__dot" style={{ background: SOP_ROLE_COLORS[k] }} />{label}</span>
              <div className="reports__bar-track"><div className="reports__bar-fill" style={{ width: `${sopRate(k)}%`, background: SOP_ROLE_COLORS[k] || 'var(--teal)' }} /></div>
              <span className="reports__bar-value reports__bar-value--wide"><i className="reports__pct">{sopRate(k)}%</i></span>
            </div>
          ))}
          <div className="reports__list">
            <div className="reports__list-row"><span><span className="reports__dot" style={{ background: OPS_COLORS.lowStock }} />Items low or out of stock</span><strong>{lowStock.length}</strong></div>
            <div className="reports__list-row"><span><span className="reports__dot" style={{ background: OPS_COLORS.awaitingDelivery }} />Purchase requests awaiting delivery</span><strong>{awaitingDelivery}</strong></div>
            <div className="reports__list-row"><span><span className="reports__dot" style={{ background: OPS_COLORS.pendingWaivers }} />Waivers pending review</span><strong>{pendingWaivers}</strong></div>
          </div>
        </DashboardCard>
      </div>
      </div>

      {/* Print-only version: a plain business document with a letterhead,
          tables and page numbers instead of a copy of the dashboard */}
      <div className="reports__doc">
        <header className="rdoc__head">
          <img src="/logo.png" alt="" className="rdoc__logo" onError={(e) => { e.target.style.display = 'none' }} />
          <div className="rdoc__org">
            <strong>{biz.branchName || 'Pawsitive'}</strong>
            {biz.address && <span>{biz.address}</span>}
            <span>{[biz.phone, biz.email].filter(Boolean).join(' · ')}</span>
          </div>
        </header>

        <h1 className="rdoc__title">Summary Report</h1>
        <table className="rdoc__table rdoc__meta">
          <tbody>
            <tr><th>Period</th><td>{PERIODS[period].label} ({periodText})</td><th>Generated</th><td>{generatedAt}</td></tr>
            <tr><th>Prepared by</th><td>{userName || (isOwner ? 'Business Owner' : 'Manager')}</td><th>Total bookings</th><td>{periodBookings.length}</td></tr>
          </tbody>
        </table>

        <h2 className="rdoc__h2">1. Key Figures</h2>
        <table className="rdoc__table rdoc__kpis">
          <tbody>
            {[0, 2, 4, 6].map((i) => (
              <tr key={i}>
                {kpis.slice(i, i + 2).map((k) => (
                  <Fragment key={k.label}>
                    <td>{k.label}</td>
                    <td className={`num ${k.flag ? 'flag' : ''}`}>{k.value}</td>
                  </Fragment>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <h2 className="rdoc__h2">2. Bookings</h2>
        {periodBookings.length > 0 && (
          <div className="rdoc__chart">
            <div className="rdoc__h3" style={{ marginTop: 0 }}>Bookings {period === 'all' ? 'per month' : 'per day'}</div>
            <TrendChart data={trend} />
          </div>
        )}
        <div className="rdoc__cols">
          <div>
            <div className="rdoc__h3">By service</div>
            <table className="rdoc__table">
              <thead><tr><th>Service</th><th className="num">Bookings</th><th className="num">Share</th></tr></thead>
              <tbody>
                {byService.length === 0
                  ? <tr><td colSpan={3}>No bookings in this period.</td></tr>
                  : byService.map((s) => (
                    <tr key={s.label}><td><span className="reports__dot" style={{ background: s.color }} />{s.label}</td><td className="num">{s.count}</td><td className="num">{share(s.count, periodBookings.length)}%</td></tr>
                  ))}
              </tbody>
              <tfoot><tr><td>Total</td><td className="num">{periodBookings.length}</td><td className="num">{periodBookings.length ? '100%' : '0%'}</td></tr></tfoot>
            </table>
          </div>
          <div>
            <div className="rdoc__h3">By status</div>
            <table className="rdoc__table">
              <thead><tr><th>Status</th><th className="num">Bookings</th><th className="num">Share</th></tr></thead>
              <tbody>
                {STATUSES.map(({ key, color }) => (
                  <tr key={key}><td><span className="reports__dot" style={{ background: color }} />{key}</td><td className="num">{byStatus[key] || 0}</td><td className="num">{share(byStatus[key] || 0, periodBookings.length)}%</td></tr>
                ))}
              </tbody>
              <tfoot><tr><td>Total</td><td className="num">{periodBookings.length}</td><td className="num">{periodBookings.length ? '100%' : '0%'}</td></tr></tfoot>
            </table>
          </div>
        </div>

        <div className="rdoc__cols">
          <div>
            <h2 className="rdoc__h2">3. Money</h2>
            <table className="rdoc__table">
              <tbody>
                <tr><td>Cash collected at the counter</td><td className="num">{peso(cashIn)}</td></tr>
                <tr><td>Drawer counts submitted</td><td className="num">{periodTallies.length}</td></tr>
                <tr><td>Cash over/short</td><td className="num">{variance > 0 ? '+' : ''}{peso(variance)}</td></tr>
                <tr><td>Discounts approved</td><td className="num">{approvedDiscounts.length} · {peso(discountTotal)}</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <h2 className="rdoc__h2">4. Team &amp; Operations</h2>
            <table className="rdoc__table">
              <tbody>
                <tr><td colSpan={2} className="rdoc__sub">SOP compliance, last 7 days</td></tr>
                {Object.entries(SOP_ROLES).map(([k, label]) => (
                  <tr key={k}><td className="rdoc__indent">{label}</td><td className="num">{sopRate(k)}%</td></tr>
                ))}
                <tr><td>Items low or out of stock</td><td className="num">{lowStock.length}</td></tr>
                <tr><td>Purchase requests awaiting delivery</td><td className="num">{awaitingDelivery}</td></tr>
                <tr><td>Waivers pending review</td><td className="num">{pendingWaivers}</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="rdoc__note">
          Based on data recorded in the Pawsitive staff portal as of {generatedAt}. Cash figures count only days with a submitted drawer count; values in red are outside target.
        </p>
      </div>
    </div>
  )
}

export default SummaryReportsPage
