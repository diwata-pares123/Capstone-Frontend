import { useState, useEffect, useMemo, useRef } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import { CircleCheck, CircleX, Clock, Receipt } from 'lucide-react'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'
import { listPayments } from '../services/paymentsService.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

const POLL_INTERVAL_MS = 30000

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
// across every status, read-only (approving/rejecting is Frontdesk's
// job, via FrontdeskPaymentsPage.jsx's queue). Reused as-is by both roles
// since they hit the exact same GET /payments endpoint and see the same data.
const REFERENCE_FILTERS = [
  { key: '', label: 'All types' },
  { key: 'booking', label: 'Bookings' },
  { key: 'order', label: 'Orders' },
]

// GET /payments is slow on the backend (~13s for 10 rows, ~25s for 200,
// measured 2026-11-24 -- other endpoints answer in under 4s). So the last
// result is kept for this session (per token, so another login never sees
// it) and shown instantly when the page is reopened while a fresh copy loads.
let paymentsCache = { token: null, data: null }

const ManagerPaymentsPage = ({ token }) => {
  const cached = token && paymentsCache.token === token ? paymentsCache.data : null
  const [payments, setPayments] = useState(cached || [])
  const [statusFilter, setStatusFilter] = useState('')
  const [referenceFilter, setReferenceFilter] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [zoomedImage, setZoomedImage] = useState(null)
  // Until the first response lands, the stats show "—" and the table says
  // "Loading payments…" -- they used to show 0 / "No data available" for a
  // few seconds, which read as real numbers.
  const [loaded, setLoaded] = useState(!token || Boolean(cached))
  const [loadError, setLoadError] = useState('')
  const inFlight = useRef(false)
  const itemsPerPage = 10

  // Fetches every status once; status, search, reference type and
  // pagination all filter client-side. Status used to be sent to the
  // backend, so every filter click meant another ~25s wait and the stat
  // cards only counted the filtered set (e.g. Pending showed 0 under Approved).
  const refetch = () => {
    // Skip a poll while the previous request is still running -- with ~25s
    // responses and a 30s poll they would otherwise stack up on the backend
    if (!token || inFlight.current) return
    inFlight.current = true
    listPayments({ token, page_size: 200 })
      .then((res) => {
        // Unlike most endpoints, GET /payments doesn't send a `success`
        // field at all -- just `{ data, pagination }`. A 200 response
        // always has a real data array, so that's the real signal.
        if (Array.isArray(res?.data)) {
          setPayments(res.data)
          paymentsCache = { token, data: res.data }
          setLoadError('')
        }
      })
      .catch((err) => setLoadError(err?.message || 'Could not load payments.'))
      .finally(() => { inFlight.current = false; setLoaded(true) })
  }

  useEffect(() => {
    refetch()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // Keeps the history fresh without a manual reload -- paused while the
  // tab is backgrounded. Shared by Manager, Business Owner, and Front
  // Desk's History tab, since they all render this same component.
  useVisiblePolling(refetch, POLL_INTERVAL_MS)
  // GAP FIX: already self-heals within POLL_INTERVAL_MS via the polling
  // above, but a chat-approved/rejected payment proof should show up
  // immediately, not after up to 30s.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, statusFilter])

  const stats = useMemo(() => ({
    total: payments.length,
    pending: payments.filter((p) => p.status === 'pending_review').length,
    approved: payments.filter((p) => p.status === 'approved').length,
    rejected: payments.filter((p) => p.status === 'rejected').length,
  }), [payments])

  const filteredPayments = useMemo(() => {
    const term = search.toLowerCase().trim()
    return payments.filter((p) => {
      if (statusFilter && p.status !== statusFilter) return false
      if (referenceFilter && p.reference_type !== referenceFilter) return false
      if (!term) return true
      return (
        (p.customer_name || '').toLowerCase().includes(term) ||
        (p.reference_number || '').toLowerCase().includes(term) ||
        String(p.reference_id || '').toLowerCase().includes(term)
      )
    })
  }, [payments, statusFilter, referenceFilter, search])

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / itemsPerPage))
  const clampedPage = Math.min(page, totalPages)
  const paginatedPayments = filteredPayments.slice((clampedPage - 1) * itemsPerPage, clampedPage * itemsPerPage)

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

        .mgr-payments-page__controls { display: flex; align-items: center; gap: 1rem; flex-wrap: wrap; }
        .mgr-payments-page__search-wrap { position: relative; flex: 1; min-width: 200px; display: flex; align-items: center; }
        .mgr-payments-page__search-icon { position: absolute; left: 0.9rem; color: var(--text-light); pointer-events: none; display: flex; }
        .mgr-payments-page__search { width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .mgr-payments-page__search:focus { border-color: var(--gold); }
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

        .mgr-payments-page__thumb { width: 48px; height: 48px; object-fit: cover; border-radius: 8px; cursor: zoom-in; display: block; transition: opacity 0.15s; }
        .mgr-payments-page__thumb:hover { opacity: 0.8; }

        .mgr-image-lightbox {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 3000;
          padding: 2rem;
          cursor: zoom-out;
        }
        .mgr-image-lightbox img { max-width: 100%; max-height: 100%; border-radius: 8px; box-shadow: 0 16px 40px rgba(0,0,0,0.4); cursor: default; }
        .mgr-image-lightbox__close {
          position: absolute;
          top: 1.25rem;
          right: 1.5rem;
          background: rgba(255,255,255,0.15);
          border: none;
          color: var(--white);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .mgr-image-lightbox__close:hover { background: rgba(255,255,255,0.3); }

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
          <MetricCard label="This Page" value={loaded ? stats.total : '—'} iconType="node" iconColor="blue" icon={<Receipt size={22} />} />
          <MetricCard label="Pending Review" value={loaded ? stats.pending : '—'} iconType="node" iconColor="yellow" icon={<Clock size={22} />} />
          <MetricCard label="Approved" value={loaded ? stats.approved : '—'} iconType="node" iconColor="green" icon={<CircleCheck size={22} />} />
          <MetricCard label="Rejected" value={loaded ? stats.rejected : '—'} iconType="node" iconColor="red" icon={<CircleX size={22} />} />
        </div>

        <div className="mgr-payments-page__controls">
          <div className="mgr-payments-page__search-wrap">
            <span className="mgr-payments-page__search-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              className="mgr-payments-page__search"
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            />
          </div>
          <div className="mgr-payments-page__filters">
            {REFERENCE_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`mgr-payments-page__filter ${referenceFilter === f.key ? 'mgr-payments-page__filter--active' : ''}`}
                onClick={() => { setReferenceFilter(f.key); setPage(1) }}
              >
                {f.label}
              </button>
            ))}
          </div>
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

        {loadError && (
          <p style={{ margin: 0, color: '#c62828', fontSize: '.88rem', display: 'flex', alignItems: 'center', gap: '.6rem', flexWrap: 'wrap' }}>
            {payments.length ? 'Could not refresh payments — showing the last loaded list.' : `Could not load payments (${loadError}).`}
            <button type="button" className="mgr-payments-page__filter" onClick={refetch}>Retry</button>
          </p>
        )}

        <DashboardCard>
          <DashboardTable
            columns={['Screenshot', 'Date', 'Customer', 'Reference', 'Ref #', 'Amount', 'Status']}
            data={paginatedPayments}
            emptyMessage={loaded ? 'No payments found.' : 'Loading payments… this can take up to 30 seconds.'}
            renderRow={(item) => (
              <>
                <td>
                  {item.screenshot_url ? (
                    <img
                      src={item.screenshot_url}
                      alt="Payment screenshot"
                      className="mgr-payments-page__thumb"
                      onClick={() => setZoomedImage(item.screenshot_url)}
                    />
                  ) : '—'}
                </td>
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

        {totalPages > 1 && (
          <div className="mgr-payments-page__pagination">
            <button
              className="mgr-payments-page__pagination-btn"
              type="button"
              disabled={clampedPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="mgr-payments-page__pagination-label">{clampedPage} of {totalPages}</span>
            <button
              className="mgr-payments-page__pagination-btn"
              type="button"
              disabled={clampedPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        )}
      </div>

      {zoomedImage && (
        <div className="mgr-image-lightbox" onClick={() => setZoomedImage(null)}>
          <button className="mgr-image-lightbox__close" onClick={() => setZoomedImage(null)} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <img src={zoomedImage} alt="Payment screenshot, full size" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  )
}

export default ManagerPaymentsPage
