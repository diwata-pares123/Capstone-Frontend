import { useState, useEffect } from 'react'
import DashboardCard from './DashboardCard.jsx'
import DashboardTable from './DashboardTable.jsx'
import StatusBadge from './StatusBadge.jsx'
import { isoDay } from '../utils/localStore.js'
import { CustomSelect, numbersOnlyKeyDown, numbersOnlyPaste } from '../components/PetFormFields.jsx'
import MetricCard from './MetricCard.jsx'
import { Banknote, CalendarCheck, Scale, TriangleAlert } from 'lucide-react'
import {
  logCashTransaction, listCashTransactions, submitCashTally, reviewCashTally, listCashTallies,
  toClientCashTransaction, toClientCashTally,
} from '../services/cashTallyService.js'
import { listAccounts } from '../services/accountsService.js'
import { logAuditEvent } from '../utils/auditLog.js'

const peso = (n) => `₱${Number(n || 0).toLocaleString('en-PH', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`
const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

const VARIANCE_COLORS = {
  Balanced: { bg: '#e6f6e8', color: '#2e7d32' },
  Over: { bg: '#e3f2fd', color: '#1565c0' },
  Short: { bg: '#ffebee', color: '#c62828' },
}
const varianceLabel = (v) => (v === 0 ? 'Balanced' : v > 0 ? 'Over' : 'Short')

const CASH_TYPES = ['Booking balance', 'Shop sale', 'Walk-in service', 'Other']

// GAP FIX: this used to be entirely local (cashTransactionStore/
// cashTallyStore) -- a cash payment or drawer count recorded on one
// browser was invisible to Manager/BO's review on any other device. Real
// POST/GET /billing/cash-tally/transactions, POST .../submit, PATCH
// .../:id/review and GET .../list are now wired in. Confirmed live: the
// enums/field meanings already matched exactly (expected_cash/variance
// computed server-side, same as before), and canRecord/canReview match the
// real role gates exactly (Frontdesk 201 on record/submit, 403 on review;
// Manager/BO 403 on record/submit, 200 on review).
//
// End-of-day cash count. Frontdesk records cash payments taken at the
// counter and counts the drawer at closing; the system compares the count
// against opening float + recorded cash (over/short). Manager and Business
// Owner review the tallies (canRecord = false).
const CashTallyPage = ({ canRecord = false, canReview = false, userName, role, token }) => {
  const [transactions, setTransactions] = useState([])
  const [tallies, setTallies] = useState([])
  const [nameById, setNameById] = useState({})
  const [selectedDate, setSelectedDate] = useState(isoDay(0))
  const [txForm, setTxForm] = useState({ type: CASH_TYPES[0], reference: '', customer: '', amount: '' })
  const [tallyForm, setTallyForm] = useState({ openingFloat: '2000', countedCash: '', notes: '' })
  const [error, setError] = useState('')

  const refetchTransactions = () => {
    listCashTransactions({ token, date: selectedDate })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setTransactions(res.data.map(toClientCashTransaction)) })
      .catch(() => {})
  }
  useEffect(() => { refetchTransactions() }, [token, selectedDate])

  const refetchTallies = () => {
    listCashTallies({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setTallies(res.data.map(toClientCashTally)) })
      .catch(() => {})
  }
  useEffect(() => { refetchTallies() }, [token])

  useEffect(() => {
    if (!token) return
    listAccounts({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setNameById(Object.fromEntries(res.data.map((a) => [a.user_id, a.name]))) })
      .catch(() => {})
  }, [token])

  const dayTransactions = transactions
  const dayCashIn = dayTransactions.reduce((sum, t) => sum + Number(t.amount || 0), 0)
  const dayTally = tallies.find((t) => t.date === selectedDate)
  const expectedPreview = Number(tallyForm.openingFloat || 0) + dayCashIn
  const sortedTallies = [...tallies].sort((a, b) => b.date.localeCompare(a.date))
  const totalVariance = tallies.reduce((sum, t) => sum + (t.countedCash - t.expectedCash), 0)
  const unreviewed = tallies.filter((t) => !t.reviewed && t.countedCash !== t.expectedCash).length

  const log = (action, details) => logAuditEvent({ role, actor: userName, module: 'Cash Tally', action, details })

  const addTransaction = (e) => {
    e.preventDefault()
    const amount = Number.parseFloat(txForm.amount)
    if (!Number.isFinite(amount) || amount <= 0) return
    setError('')
    logCashTransaction({
      token,
      date: selectedDate,
      type: txForm.type,
      reference: txForm.reference.trim() || undefined,
      customer: txForm.customer.trim() || undefined,
      amount,
    })
      .then(() => {
        refetchTransactions()
        log('Recorded cash payment', `${txForm.type} ${peso(amount)}${txForm.reference ? ` (${txForm.reference})` : ''}`)
        setTxForm({ type: txForm.type, reference: '', customer: '', amount: '' })
      })
      .catch((err) => setError(err?.message || 'Could not record this cash payment. Please try again.'))
  }

  const submitTally = (e) => {
    e.preventDefault()
    const counted = Number.parseFloat(tallyForm.countedCash)
    const openingFloat = Number.parseFloat(tallyForm.openingFloat) || 0
    if (!Number.isFinite(counted)) return
    setError('')
    submitCashTally({
      token,
      date: selectedDate,
      opening_float: openingFloat,
      counted_cash: counted,
      notes: tallyForm.notes.trim() || undefined,
    })
      .then((res) => {
        refetchTallies()
        log('Submitted cash tally', `${formatDate(selectedDate)} — counted ${peso(counted)}, expected ${peso(res?.data?.expected_cash ?? (openingFloat + dayCashIn))}`)
        setTallyForm({ openingFloat: tallyForm.openingFloat, countedCash: '', notes: '' })
      })
      .catch((err) => setError(err?.message || 'Could not submit this drawer count. Please try again.'))
  }

  const markReviewed = (tally) => {
    setError('')
    reviewCashTally({ token, tally_id: tally.id })
      .then(() => refetchTallies())
      .catch((err) => setError(err?.message || 'Could not mark this tally as reviewed. Please try again.'))
  }

  return (
    <>
      <style>{`
        .cash-tally__stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
        .cash-tally__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .cash-tally__stat-value { font-size: 1.4rem; font-weight: 800; color: var(--teal); }
        .cash-tally__stat-value--short { color: #c62828; }
        .cash-tally__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .cash-tally__grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 1.25rem; margin-bottom: 1.25rem; align-items: stretch; }
        .cash-tally__grid > .dashboard-card { height: 100%; }
        .cash-tally__date { display: flex; align-items: center; gap: .6rem; margin-bottom: 1rem; flex-wrap: wrap; font-size: .88rem; color: var(--text-light); font-weight: 600; }
        .cash-tally__date input { border: 1px solid var(--border); border-radius: 10px; padding: .45rem .65rem; font: inherit; }
        .cash-tally__form { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: .6rem; margin-top: 1rem; }
        .cash-tally__form input, .cash-tally__form textarea { width: 100%; min-width: 0; box-sizing: border-box; }
        .cash-tally__form input, .cash-tally__form textarea { border: 1px solid var(--border); border-radius: 10px; padding: .55rem .7rem; font: inherit; font-size: .88rem; background: #fff; color: var(--text); }
        .cash-tally__form textarea { grid-column: 1 / -1; min-height: 56px; resize: vertical; }
        .cash-tally__form label { display: flex; flex-direction: column; gap: .25rem; font-size: .74rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: .3px; }
        .cash-tally__form-actions { grid-column: 1 / -1; display: flex; justify-content: flex-end; }
        .cash-tally__btn { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .55rem 1.1rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .cash-tally__btn--ghost { background: #e8f3f3; color: var(--teal); padding: .35rem .8rem; font-size: .75rem; }
        .cash-tally__summary { display: flex; flex-direction: column; gap: .5rem; font-size: .9rem; }
        .cash-tally__summary div { display: flex; justify-content: space-between; border-bottom: 1px solid var(--border); padding-bottom: .4rem; }
        .cash-tally__summary strong { color: var(--teal); }
        .cash-tally__muted { color: var(--text-muted); font-size: .82rem; }
        .cash-tally__total { font-weight: 700; color: var(--teal); text-align: right; padding-top: .6rem; }
        .cash-tally__error { padding: .7rem .9rem; border-radius: var(--radius-sm); background: #fdecea; color: #b3261e; font-weight: 600; font-size: .85rem; margin-bottom: 1.25rem; }
        @media (max-width: 900px) { .cash-tally__grid { grid-template-columns: 1fr; } .cash-tally__stats { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 520px) { .cash-tally__form { grid-template-columns: 1fr; } }
      `}</style>

      {error && <div className="cash-tally__error">{error}</div>}

      <div className="cash-tally__stats">
        <MetricCard label={`Cash In (${formatDate(selectedDate)})`} value={peso(dayCashIn)} iconType="node" iconColor="green" icon={<Banknote size={22} />} />
        <MetricCard label="Days Tallied" value={tallies.length} iconType="node" iconColor="blue" icon={<CalendarCheck size={22} />} />
        <MetricCard label="Total Over/Short" value={`${totalVariance > 0 ? '+' : ''}${peso(totalVariance)}`} iconType="node" iconColor={totalVariance < 0 ? 'red' : 'amber'} icon={<Scale size={22} />} />
        <MetricCard label="Discrepancies to Review" value={unreviewed} iconType="node" iconColor="red" icon={<TriangleAlert size={22} />} />
      </div>

      <div className="cash-tally__date">
        Showing cash records for
        <input type="date" value={selectedDate} max={isoDay(0)} onChange={(e) => e.target.value && setSelectedDate(e.target.value)} />
      </div>

      <div className="cash-tally__grid">
        <DashboardCard title="Cash Payments Received">
          <DashboardTable
            columns={['Time', 'Type', 'Reference', 'Customer', 'Amount']}
            data={dayTransactions}
            renderRow={(t) => (
              <>
                <td>{t.time}</td>
                <td>{t.type}</td>
                <td>{t.reference}</td>
                <td>{t.customer}</td>
                <td>{peso(t.amount)}</td>
              </>
            )}
          />
          <div className="cash-tally__total">Total cash in: {peso(dayCashIn)}</div>
          {canRecord && (
            <form className="cash-tally__form" onSubmit={addTransaction}>
              <label>Type
                <CustomSelect variant="compact" value={txForm.type} options={CASH_TYPES} onChange={(type) => setTxForm((f) => ({ ...f, type }))} hidePlaceholderOption />
              </label>
              <label>Amount (₱)
                <input type="number" min="0" step="0.01" inputMode="decimal" onKeyDown={numbersOnlyKeyDown} onPaste={numbersOnlyPaste} value={txForm.amount} onChange={(e) => setTxForm((f) => ({ ...f, amount: e.target.value }))} />
              </label>
              <label>Reference (booking/order #)
                <input type="text" value={txForm.reference} onChange={(e) => setTxForm((f) => ({ ...f, reference: e.target.value }))} />
              </label>
              <label>Customer
                <input type="text" value={txForm.customer} onChange={(e) => setTxForm((f) => ({ ...f, customer: e.target.value }))} />
              </label>
              <div className="cash-tally__form-actions">
                <button type="submit" className="cash-tally__btn" disabled={!txForm.amount}>Record Cash Payment</button>
              </div>
            </form>
          )}
        </DashboardCard>

        <DashboardCard title="Drawer Count">
          {dayTally ? (
            <div className="cash-tally__summary">
              <div><span>Opening float</span><strong>{peso(dayTally.openingFloat)}</strong></div>
              <div><span>Expected in drawer</span><strong>{peso(dayTally.expectedCash)}</strong></div>
              <div><span>Counted</span><strong>{peso(dayTally.countedCash)}</strong></div>
              <div>
                <span>Over/Short</span>
                <StatusBadge
                  status={`${varianceLabel(dayTally.countedCash - dayTally.expectedCash)} ${dayTally.countedCash === dayTally.expectedCash ? '' : peso(Math.abs(dayTally.countedCash - dayTally.expectedCash))}`.trim()}
                  colorOverride={VARIANCE_COLORS[varianceLabel(dayTally.countedCash - dayTally.expectedCash)]}
                />
              </div>
              <span className="cash-tally__muted">Counted by {nameById[dayTally.countedBy] || dayTally.countedBy || userName || 'Frontdesk'}{dayTally.notes ? ` — "${dayTally.notes}"` : ''}</span>
            </div>
          ) : (
            <p className="cash-tally__muted">No drawer count submitted for this day yet.</p>
          )}
          {canRecord && (
            <form className="cash-tally__form" onSubmit={submitTally}>
              <label>Opening Float (₱)
                <input type="number" min="0" step="0.01" inputMode="decimal" onKeyDown={numbersOnlyKeyDown} onPaste={numbersOnlyPaste} value={tallyForm.openingFloat} onChange={(e) => setTallyForm((f) => ({ ...f, openingFloat: e.target.value }))} />
              </label>
              <label>Counted Cash (₱)
                <input type="number" min="0" step="0.01" inputMode="decimal" onKeyDown={numbersOnlyKeyDown} onPaste={numbersOnlyPaste} value={tallyForm.countedCash} onChange={(e) => setTallyForm((f) => ({ ...f, countedCash: e.target.value }))} />
              </label>
              <textarea placeholder="Notes (explain any over/short)" value={tallyForm.notes} onChange={(e) => setTallyForm((f) => ({ ...f, notes: e.target.value }))} />
              <span className="cash-tally__muted" style={{ gridColumn: '1 / -1' }}>Expected in drawer: {peso(expectedPreview)}</span>
              <div className="cash-tally__form-actions">
                <button type="submit" className="cash-tally__btn" disabled={tallyForm.countedCash === ''}>{dayTally ? 'Update Count' : 'Submit Count'}</button>
              </div>
            </form>
          )}
        </DashboardCard>
      </div>

      <DashboardCard title="Tally History">
        <DashboardTable
          columns={['Date', 'Expected', 'Counted', 'Over/Short', 'Counted By', 'Notes', canReview ? 'Review' : 'Reviewed']}
          data={sortedTallies}
          renderRow={(t) => {
            const variance = t.countedCash - t.expectedCash
            const label = varianceLabel(variance)
            return (
              <>
                <td>{formatDate(t.date)}</td>
                <td>{peso(t.expectedCash)}</td>
                <td>{peso(t.countedCash)}</td>
                <td><StatusBadge status={variance === 0 ? label : `${label} ${peso(Math.abs(variance))}`} colorOverride={VARIANCE_COLORS[label]} /></td>
                <td>{nameById[t.countedBy] || t.countedBy || userName || 'Frontdesk'}</td>
                <td className="cash-tally__muted">{t.notes || '—'}</td>
                <td>
                  {t.reviewed
                    ? <span className="cash-tally__muted">✓ {nameById[t.reviewedBy] || t.reviewedBy || 'Reviewed'}</span>
                    : canReview
                      ? <button type="button" className="cash-tally__btn cash-tally__btn--ghost" onClick={() => markReviewed(t)}>Mark Reviewed</button>
                      : <span className="cash-tally__muted">Pending</span>}
                </td>
              </>
            )
          }}
        />
      </DashboardCard>
    </>
  )
}

export default CashTallyPage
