import { useEffect, useMemo, useState } from 'react'
import DashboardCard from './DashboardCard.jsx'
import DashboardTable from './DashboardTable.jsx'
import MetricCard from './MetricCard.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { AUDIT_ROLES, getAuditTrail, clearAuditTrail, subscribeAuditTrail } from '../utils/auditLog.js'
import { listAuditLog } from '../services/auditLogService.js'

const STATUS_BADGE = {
  success: { bg: 'rgba(40,167,69,0.13)', color: '#28a745', label: 'Success' },
  failed: { bg: 'rgba(198,40,40,0.1)', color: '#c62828', label: 'Failed' },
}

const ROLE_BADGE = {
  frontdesk: { bg: 'rgba(21,101,192,0.1)', color: '#1565c0', label: 'Frontdesk' },
  pet_attendant: { bg: 'rgba(230,168,23,0.15)', color: '#b8860b', label: 'Pet Attendant' },
  pet_groomer: { bg: 'rgba(40,167,69,0.13)', color: '#28a745', label: 'Pet Groomer' },
}

// Endpoint path -> human module label, for the real backend log (which only
// carries raw endpoint/method, not a human description).
const MODULE_RULES = [
  [/^\/inventory/, 'Inventory'],
  [/^\/auth\/accounts/, 'Accounts'],
  [/^\/auth/, 'Account'],
  [/^\/promotions/, 'Promotions'],
  [/^\/facility/, 'Facility Care'],
  [/^\/feedback/, 'Feedback'],
  [/^\/booking/, 'Bookings'],
  [/^\/(qr-)?tracking/, 'Pet Tracking'],
  [/^\/dashboard/, 'Dashboard'],
]

const moduleFor = (endpoint) => {
  const path = (endpoint || '').replace(/^\/api/, '')
  const match = MODULE_RULES.find(([re]) => re.test(path))
  if (match) return match[1]
  const first = path.split('/').filter(Boolean)[0]
  return first ? first[0].toUpperCase() + first.slice(1) : 'Other'
}

const METHOD_VERB = { POST: 'Created', PATCH: 'Updated', PUT: 'Updated', DELETE: 'Deleted' }

const actionFor = (entry) => {
  const path = (entry.endpoint || '').replace(/^\/api/, '')
  if (/\/deactivate$/.test(path)) return 'Deactivated account'
  if (/\/reactivate$/.test(path)) return 'Reactivated account'
  if (/\/restock$/.test(path)) return 'Restocked inventory'
  const verb = METHOD_VERB[entry.method] || entry.method
  return `${verb} — ${moduleFor(entry.endpoint)}`
}

const FAILURE_REASON = {
  400: 'Invalid Request',
  401: 'Not Logged In',
  403: 'Access Denied',
  404: 'Not Found',
  409: 'Conflict',
}

const SOURCE_LABEL = { 'traditional-ui': 'Manual (App)', 'ai-agent': 'AI Agent' }

// Raw endpoint paths aren't meaningful to a Manager reading this — this
// slot instead explains *why* a failed action failed, or who/what actually
// made a successful one (distinguishes a human click from the future AI
// agent, once it starts sending X-Request-Source: ai-agent).
const detailFor = (entry) => {
  if (!entry.success) {
    return FAILURE_REASON[entry.status_code] || (entry.status_code >= 500 ? 'Server Error' : `Error ${entry.status_code}`)
  }
  return SOURCE_LABEL[entry.source] || 'Manual (App)'
}

// Older saved entries can still say "Unknown Staff" from when the name was missing
const actorFor = (entry) => (!entry.actor || entry.actor === 'Unknown Staff' ? AUDIT_ROLES[entry.role] || 'Staff' : entry.actor)

const DATE_FILTER_OPTIONS = [
  { value: 'all', label: 'All time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'Last 7 days' },
]

const formatTimestamp = (iso) => {
  const date = new Date(iso)
  return date.toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: 'numeric', minute: '2-digit', hour12: true,
  })
}

const isSameDay = (iso, ref) => {
  const d = new Date(iso)
  return d.getFullYear() === ref.getFullYear() && d.getMonth() === ref.getMonth() && d.getDate() === ref.getDate()
}

// Real audit trail for Business Owner / Manager (GET /audit-log, every
// mutating request across every role). Other roles (e.g. Frontdesk) aren't
// granted that endpoint server-side, so they keep the existing local,
// browser-only log of their own actions — same as before this wiring.
const AuditTrailPage = ({ canClear = true, token }) => {
  const [entries, setEntries] = useState(() => (token ? [] : getAuditTrail()))
  const [isReal, setIsReal] = useState(false)
  // With a backend session, show "Loading" until the real log answers --
  // the browser's local log used to flash first (different numbers and
  // cards), then get swapped for the real one a moment later
  const [loading, setLoading] = useState(Boolean(token))
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('all') // all | today | week
  const [page, setPage] = useState(1)
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    if (!token) { setLoading(false); return }
    setLoading(true)
    listAuditLog({ token, page_size: 500 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setEntries(res.data)
          setIsReal(true)
        } else {
          setEntries(getAuditTrail())
        }
      })
      // Real log unavailable: fall back to this browser's own log
      .catch(() => setEntries(getAuditTrail()))
      .finally(() => setLoading(false))
  }, [token])

  useEffect(() => {
    if (isReal || loading) return
    const unsubscribe = subscribeAuditTrail(() => setEntries(getAuditTrail()))
    return unsubscribe
  }, [isReal, loading])

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim()
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    return entries.filter((e) => {
      const action = isReal ? actionFor(e) : e.action
      const module = isReal ? moduleFor(e.endpoint) : e.module
      const details = isReal ? detailFor(e) : e.details
      const matchesTerm = !term
        || actorFor(e).toLowerCase().includes(term)
        || action.toLowerCase().includes(term)
        || (details || '').toLowerCase().includes(term)
        || module.toLowerCase().includes(term)
      const matchesStatus = !isReal || !statusFilter
        || (statusFilter === 'success' && e.success)
        || (statusFilter === 'failed' && !e.success)
      const matchesRole = isReal || !roleFilter || e.role === roleFilter
      const matchesDate = dateFilter === 'all'
        || (dateFilter === 'today' && isSameDay(e.timestamp, now))
        || (dateFilter === 'week' && new Date(e.timestamp) >= weekAgo)
      return matchesTerm && matchesStatus && matchesRole && matchesDate
    })
  }, [entries, search, statusFilter, roleFilter, dateFilter, isReal])

  const perPage = 10
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const clampedPage = Math.min(page, totalPages)
  const paginated = filtered.slice((clampedPage - 1) * perPage, clampedPage * perPage)

  const todayCount = entries.filter((e) => isSameDay(e.timestamp, new Date())).length
  const successCount = entries.filter((e) => e.success).length
  const failedCount = entries.filter((e) => !e.success).length
  const frontdeskCount = entries.filter((e) => e.role === 'frontdesk').length
  const groomingCount = entries.filter((e) => e.role === 'pet_attendant' || e.role === 'pet_groomer').length

  const handleClear = () => {
    clearAuditTrail()
    setEntries([])
    setPage(1)
    setConfirmClear(false)
  }

  return (
    <>
      <style>{`
        .audit-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .audit-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .audit-select { min-width: 180px; }
        .audit-clear-btn { padding: 0.65rem 1.1rem; background: transparent; color: #c62828; border: 1px solid rgba(198,40,40,0.35); border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background 0.2s; white-space: nowrap; }
        .audit-clear-btn:hover { background: rgba(198,40,40,0.08); }
        .audit-role-badge { display: inline-block; padding: 0.3rem 0.65rem; border-radius: 999px; font-size: 0.72rem; font-weight: 700; white-space: nowrap; }
        .audit-module { font-size: 0.82rem; color: var(--text-muted); font-weight: 600; }
        .audit-action { font-weight: 600; color: var(--text); }
        .audit-details { color: var(--text-light); font-size: 0.85rem; }
        .audit-timestamp { white-space: nowrap; color: var(--text-light); font-size: 0.85rem; }
        .audit-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
        .audit-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; border: 1.5px solid #d0d0d0; background: var(--white); color: #555; cursor: pointer; transition: all 0.2s ease; }
        .audit-pagination__btn:hover:not(:disabled) { background: #f5f5f5; border-color: #999; color: #333; }
        .audit-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .audit-pagination__label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }
        .audit-loading { margin: 0; padding: 1.5rem; text-align: center; color: var(--text-muted); }
        @media (max-width: 1024px) {
          .audit-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .audit-metrics { grid-template-columns: 1fr; }
          .audit-controls { flex-direction: column; align-items: stretch; }
        }
      `}</style>

      {loading ? (
        <DashboardCard title="Audit Trail">
          <p className="audit-loading">Loading audit trail…</p>
        </DashboardCard>
      ) : (
      <>
      <div className="audit-metrics">
        <MetricCard
          label="Total Activities"
          value={entries.length}
          iconColor="blue"
          icon={<><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>}
        />
        <MetricCard
          label="Today's Activities"
          value={todayCount}
          iconColor="purple"
          icon={<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>}
        />
        {isReal ? (
          <>
            <MetricCard
              label="Successful"
              value={successCount}
              iconColor="green"
              icon={<><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></>}
            />
            <MetricCard
              label="Failed"
              value={failedCount}
              iconColor="red"
              icon={<><circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></>}
            />
          </>
        ) : (
          <>
            <MetricCard
              label="Frontdesk Activities"
              value={frontdeskCount}
              iconColor="amber"
              icon={<><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1" /></>}
            />
            <MetricCard
              label="Grooming/Attendant Activities"
              value={groomingCount}
              iconColor="brown"
              icon={<><circle cx="11" cy="4" r="2" /><circle cx="18" cy="8" r="2" /><circle cx="20" cy="16" r="2" /><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" /></>}
            />
          </>
        )}
      </div>

      <DashboardCard title="Audit Trail">
        <div className="audit-controls">
          <SearchInput
            className="audit-search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
          {isReal ? (
            <CustomSelect
              variant="field"
              className="audit-select"
              ariaLabel="Filter by status"
              value={statusFilter}
              options={[
                { value: '', label: 'All status' },
                { value: 'success', label: 'Success' },
                { value: 'failed', label: 'Failed' },
              ]}
              onChange={(value) => { setStatusFilter(value); setPage(1) }}
              hidePlaceholderOption
            />
          ) : (
            <CustomSelect
              variant="field"
              className="audit-select"
              ariaLabel="Filter by view"
              value={roleFilter}
              options={[
                { value: '', label: 'All views' },
                ...Object.entries(AUDIT_ROLES).map(([value, label]) => ({ value, label })),
              ]}
              onChange={(value) => { setRoleFilter(value); setPage(1) }}
              hidePlaceholderOption
            />
          )}
          <CustomSelect
            variant="field"
            className="audit-select"
            ariaLabel="Filter by date"
            value={dateFilter}
            options={DATE_FILTER_OPTIONS}
            onChange={(value) => { setDateFilter(value); setPage(1) }}
            hidePlaceholderOption
          />
          {canClear && !isReal && (
            <button className="audit-clear-btn" onClick={() => setConfirmClear(true)}>Clear Log</button>
          )}
        </div>

        <DashboardTable
          columns={['Timestamp', 'Staff', 'View', 'Module', 'Action', 'Details']}
          data={paginated}
          renderRow={(entry) => {
            const badge = isReal
              ? (entry.success ? STATUS_BADGE.success : STATUS_BADGE.failed)
              : (ROLE_BADGE[entry.role] || { bg: '#f5f5f5', color: '#333', label: entry.role })
            return (
              <>
                <td className="audit-timestamp">{formatTimestamp(entry.timestamp)}</td>
                <td>{isReal ? entry.actor : actorFor(entry)}</td>
                <td>
                  <span className="audit-role-badge" style={{ background: badge.bg, color: badge.color }}>
                    {badge.label}
                  </span>
                </td>
                <td className="audit-module">{isReal ? moduleFor(entry.endpoint) : entry.module}</td>
                <td className="audit-action">{isReal ? actionFor(entry) : entry.action}</td>
                <td className="audit-details">{isReal ? detailFor(entry) : entry.details}</td>
              </>
            )
          }}
        />

        {totalPages > 1 && (
          <div className="audit-pagination" aria-label="Audit trail pages">
            <button
              className="audit-pagination__btn"
              type="button"
              disabled={clampedPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="audit-pagination__label">{clampedPage} of {totalPages}</span>
            <button
              className="audit-pagination__btn"
              type="button"
              disabled={clampedPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        )}
      </DashboardCard>
      </>
      )}

      <ConfirmModal
        isOpen={confirmClear}
        onClose={() => setConfirmClear(false)}
        onConfirm={handleClear}
        title="Clear Audit Trail"
        message="Clear the entire audit trail? This cannot be undone."
        confirmText="Clear Log"
        confirmVariant="danger"
      />
    </>
  )
}

export default AuditTrailPage
