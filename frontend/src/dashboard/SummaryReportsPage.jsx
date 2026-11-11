import { useState, useEffect } from 'react'
import DashboardCard from './DashboardCard.jsx'
import { isoDay } from '../utils/localStore.js'
import { SOP_ITEMS, SOP_ROLES, readLocalSopDay } from '../utils/operationsStore.js'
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

const inRange = (date, [from, to]) => {
  const d = String(date || '').slice(0, 10)
  return d >= from && d <= to
}

// One-page operations summary for Manager and Business Owner, built from
// the data every role records. Exportable as CSV and printable.
const SummaryReportsPage = ({ bookings = [], inventory = [], token }) => {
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
  const maxService = Math.max(1, ...byService.map((s) => s.count))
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

  const Tile = ({ label, value, tone }) => (
    <div className="reports__tile">
      <div className={`reports__tile-value ${tone ? `reports__tile-value--${tone}` : ''}`}>{value}</div>
      <div className="reports__tile-label">{label}</div>
    </div>
  )

  return (
    <div className="reports">
      <style>{`
        .reports { display: flex; flex-direction: column; gap: 1.25rem; }
        .reports__toolbar { display: flex; justify-content: space-between; align-items: center; gap: .75rem; flex-wrap: wrap; }
        .reports__periods { display: flex; gap: .4rem; flex-wrap: wrap; }
        .reports__period { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .4rem .9rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .reports__period--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .reports__actions { display: flex; gap: .4rem; }
        .reports__btn { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .5rem 1rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .reports__btn--ghost { background: #e8f3f3; color: var(--teal); }
        .reports__tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: .75rem; }
        .reports__tile { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .reports__tile-value { font-size: 1.45rem; font-weight: 800; color: var(--teal); }
        .reports__tile-value--bad { color: #c62828; }
        .reports__tile-value--warn { color: #ef6c00; }
        .reports__tile-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .reports__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; align-items: start; }
        .reports__bar-row { display: flex; align-items: center; gap: .65rem; margin-bottom: .7rem; font-size: .86rem; }
        .reports__bar-label { width: 130px; flex-shrink: 0; font-weight: 600; color: var(--text); }
        .reports__bar-track { flex: 1; height: 14px; background: #eef2f2; border-radius: 999px; overflow: hidden; }
        .reports__bar-fill { height: 100%; border-radius: 999px; }
        .reports__bar-value { width: 34px; text-align: right; font-weight: 700; color: var(--text); }
        .reports__list { display: flex; flex-direction: column; }
        .reports__list-row { display: flex; justify-content: space-between; gap: .75rem; padding: .55rem 0; border-bottom: 1px solid var(--border); font-size: .88rem; }
        .reports__list-row:last-child { border-bottom: none; }
        .reports__list-row strong { color: var(--teal); white-space: nowrap; }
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
        .reports__print-head { display: none; }
        @media (max-width: 1000px) { .reports__tiles { grid-template-columns: repeat(2, 1fr); } .reports__grid { grid-template-columns: 1fr; } }
        @media print {
          @page { margin: 14mm; }
          .sidebar, .sidebar-topbar, .sidebar-overlay, .pawbot-fab, .reports__toolbar { display: none !important; }
          .sidebar-main { margin-left: 0 !important; height: auto !important; overflow: visible !important; padding: 0 !important; }
          .reports { gap: .8rem; }
          .reports__print-head { display: block; margin-bottom: .25rem; }
          .reports__print-head h2 { margin: 0; color: var(--teal); }
          .reports__print-head p { margin: .15rem 0 0; color: #555; font-size: .85rem; }
          .dashboard-card, .reports__tile { break-inside: avoid; box-shadow: none !important; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>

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

      <div className="reports__print-head">
        <h2>Pawsitive Summary Report</h2>
        <p>{PERIODS[period].label} · {range[0] === '0000-01-01' ? 'All time' : `${range[0]} to ${range[1]}`} · generated {isoDay(0)}</p>
      </div>

      <div className="reports__tiles">
        <Tile label="Bookings" value={periodBookings.length} />
        <Tile label="New Customers" value={newCustomers.length} />
        <Tile label="Cash Collected" value={peso(cashIn)} />
        <Tile label="Average Rating" value={`${avgRating.toFixed(1)}/5`} />
        <Tile label="Completion Rate" value={`${completionRate}%`} />
        <Tile label="Cancellation Rate" value={`${cancelRate}%`} tone={cancelRate > 15 ? 'warn' : ''} />
        <Tile label="Cash Over/Short" value={`${variance > 0 ? '+' : ''}${peso(variance)}`} tone={variance < 0 ? 'bad' : ''} />
        <Tile label="Inquiries Answered" value={`${answeredRate}%`} tone={answeredRate < 90 ? 'warn' : ''} />
      </div>

      <DashboardCard title={`Bookings ${period === 'all' ? 'per Month' : 'per Day'}`}>
        {periodBookings.length === 0 ? <p className="reports__empty">No bookings in this period.</p> : <TrendChart data={trend} />}
      </DashboardCard>

      <div className="reports__grid">
        <DashboardCard title="Bookings by Service">
          {byService.length === 0 ? <p className="reports__empty">No bookings in this period.</p> : byService.map((s) => (
            <div key={s.label} className="reports__bar-row">
              <span className="reports__bar-label">{s.label}</span>
              <div className="reports__bar-track"><div className="reports__bar-fill" style={{ width: `${(s.count / maxService) * 100}%`, background: s.color }} /></div>
              <span className="reports__bar-value">{s.count}</span>
            </div>
          ))}
        </DashboardCard>

        <DashboardCard title="Bookings by Status">
          {['Pending', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map((s) => {
            const n = byStatus[s] || 0
            const pct = periodBookings.length ? Math.round((n / periodBookings.length) * 100) : 0
            return (
              <div key={s} className="reports__bar-row" title={`${s}: ${n} (${pct}%)`}>
                <span className="reports__bar-label">{s}</span>
                <div className="reports__bar-track"><div className="reports__bar-fill reports__bar-fill--teal" style={{ width: `${pct}%` }} /></div>
                <span className="reports__bar-value reports__bar-value--wide">{n} · {pct}%</span>
              </div>
            )
          })}
        </DashboardCard>

        <DashboardCard title="Money">
          <div className="reports__list">
            <div className="reports__list-row"><span>Cash collected at the counter</span><strong>{peso(cashIn)}</strong></div>
            <div className="reports__list-row"><span>Drawer counts submitted</span><strong>{periodTallies.length}</strong></div>
            <div className="reports__list-row"><span>Cash over/short</span><strong>{variance > 0 ? '+' : ''}{peso(variance)}</strong></div>
            <div className="reports__list-row"><span>Discounts approved</span><strong>{approvedDiscounts.length} · {peso(discountTotal)}</strong></div>
          </div>
        </DashboardCard>

        <DashboardCard title="Team & Operations">
          <div className="reports__subhead" style={{ marginTop: 0 }}>SOP compliance, last 7 days</div>
          {Object.entries(SOP_ROLES).map(([k, label]) => (
            <div key={k} className="reports__bar-row" title={`${label}: ${sopRate(k)}%`}>
              <span className="reports__bar-label">{label}</span>
              <div className="reports__bar-track"><div className="reports__bar-fill reports__bar-fill--teal" style={{ width: `${sopRate(k)}%` }} /></div>
              <span className="reports__bar-value reports__bar-value--wide">{sopRate(k)}%</span>
            </div>
          ))}
          <div className="reports__list">
            <div className="reports__list-row"><span>Items low or out of stock</span><strong>{lowStock.length}</strong></div>
            <div className="reports__list-row"><span>Purchase requests awaiting delivery</span><strong>{awaitingDelivery}</strong></div>
            <div className="reports__list-row"><span>Waivers pending review</span><strong>{pendingWaivers}</strong></div>
          </div>
        </DashboardCard>
      </div>
    </div>
  )
}

export default SummaryReportsPage
