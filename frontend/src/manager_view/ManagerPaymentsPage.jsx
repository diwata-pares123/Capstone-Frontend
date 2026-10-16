import { useState, useEffect, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { listPayments } from '../services/paymentsService.js'

const REFERENCE_LABEL = { order: 'Shop Order', booking: 'Booking' }
const STATUS_FILTERS = [
  { key: '', label: 'All' },
  { key: 'pending_review', label: 'Pending Review' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
]

const formatDate = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// Manager/Business Owner's full payment history -- every payment proof
// across every status, read-only (approving/rejecting is Front Desk's
// job, via FrontdeskPaymentsPage.jsx's queue). Reused as-is by both roles
// since they hit the exact same GET /payments endpoint and see the same data.
const ManagerPaymentsPage = ({ token }) => {
  const [payments, setPayments] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  useEffect(() => {
    if (!token) return
    listPayments({ token, status: statusFilter || undefined, page, page_size: pageSize })
      .then((res) => {
        // Unlike most endpoints, GET /payments doesn't send a `success`
        // field at all -- just `{ data, pagination }`. A 200 response
        // always has a real data array, so that's the real signal.
        if (Array.isArray(res?.data)) setPayments(res.data)
      })
      .catch(() => {})
  }, [token, statusFilter, page])

  const stats = useMemo(() => ({
    total: payments.length,
    pending: payments.filter((p) => p.status === 'pending_review').length,
    approved: payments.filter((p) => p.status === 'approved').length,
    rejected: payments.filter((p) => p.status === 'rejected').length,
  }), [payments])

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --gold: #c9a96e;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --radius-sm: 12px;
          --radius-md: 16px;
        }

        .mgr-payments-page { display: flex; flex-direction: column; gap: 1.5rem; }
        .mgr-payments-page__title { font-size: 1.25rem; font-weight: 700; color: var(--teal); margin: 0 0 0.35rem; }
        .mgr-payments-page__subtitle { font-size: 0.95rem; color: var(--text-light); margin: 0; }

        .mgr-payments-page__stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
        .mgr-payments-page__stat-value { font-size: 1.5rem; font-weight: 800; color: var(--teal); }
        .mgr-payments-page__stat-label { font-size: 0.8rem; color: var(--text-light); font-weight: 500; }

        .mgr-payments-page__filters { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .mgr-payments-page__filter {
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
        .mgr-payments-page__filter--active { background: var(--teal); border-color: var(--teal); color: var(--white); }

        .mgr-payments-page__pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 0.5rem; }
        .mgr-payments-page__pagination-btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; }
        .mgr-payments-page__pagination-btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .mgr-payments-page__pagination-label { font-weight: 600; color: var(--text); font-size: 0.85rem; min-width: 60px; text-align: center; }
      `}</style>

      <div className="mgr-payments-page">
        <div>
          <h2 className="mgr-payments-page__title">Payments</h2>
          <p className="mgr-payments-page__subtitle">Every payment proof submitted by pet owners, across every status.</p>
        </div>

        <div className="mgr-payments-page__stats">
          <DashboardCard>
            <div className="mgr-payments-page__stat-value">{stats.total}</div>
            <div className="mgr-payments-page__stat-label">This Page</div>
          </DashboardCard>
          <DashboardCard>
            <div className="mgr-payments-page__stat-value">{stats.pending}</div>
            <div className="mgr-payments-page__stat-label">Pending Review</div>
          </DashboardCard>
          <DashboardCard>
            <div className="mgr-payments-page__stat-value">{stats.approved}</div>
            <div className="mgr-payments-page__stat-label">Approved</div>
          </DashboardCard>
          <DashboardCard>
            <div className="mgr-payments-page__stat-value">{stats.rejected}</div>
            <div className="mgr-payments-page__stat-label">Rejected</div>
          </DashboardCard>
        </div>

        <div className="mgr-payments-page__filters">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`mgr-payments-page__filter ${statusFilter === f.key ? 'mgr-payments-page__filter--active' : ''}`}
              onClick={() => { setStatusFilter(f.key); setPage(1) }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <DashboardCard>
          <DashboardTable
            columns={['Date', 'Customer', 'Reference', 'Ref #', 'Amount', 'Status']}
            data={payments}
            renderRow={(item) => (
              <>
                <td>{formatDate(item.created_at)}</td>
                <td>{item.customer_name || '—'}</td>
                <td>{REFERENCE_LABEL[item.reference_type] || item.reference_type} #{String(item.reference_id).slice(0, 8)}</td>
                <td>{item.reference_number || '—'}</td>
                <td>₱{Number(item.amount || 0).toFixed(2)}</td>
                <td><StatusBadge status={String(item.status || '').replace(/_/g, ' ')} /></td>
              </>
            )}
          />
        </DashboardCard>

        <div className="mgr-payments-page__pagination">
          <button
            className="mgr-payments-page__pagination-btn"
            type="button"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <span className="mgr-payments-page__pagination-label">Page {page}</span>
          <button
            className="mgr-payments-page__pagination-btn"
            type="button"
            disabled={payments.length < pageSize}
            onClick={() => setPage((p) => p + 1)}
            aria-label="Next page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      </div>
    </>
  )
}

export default ManagerPaymentsPage
