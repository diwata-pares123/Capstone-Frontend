import { useEffect, useMemo, useState } from 'react'
import DashboardCard from './DashboardCard.jsx'
import DashboardTable from './DashboardTable.jsx'
import MetricCard from './MetricCard.jsx'
import { AUDIT_ROLES, getAuditTrail, clearAuditTrail, subscribeAuditTrail } from '../utils/auditLog.js'

const ROLE_BADGE = {
  frontdesk: { bg: 'rgba(21,101,192,0.1)', color: '#1565c0', label: 'Front Desk' },
  pet_attendant: { bg: 'rgba(230,168,23,0.15)', color: '#b8860b', label: 'Pet Attendant' },
  pet_groomer: { bg: 'rgba(40,167,69,0.13)', color: '#28a745', label: 'Pet Groomer' },
}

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

// Audit trail of every transaction/activity logged by the Front Desk,
// Pet Attendant, and Pet Groomer views. Shared by the Manager view (full
// control, including clearing the log) and the Front Desk view (view-only).
const AuditTrailPage = ({ canClear = true }) => {
  const [entries, setEntries] = useState(() => getAuditTrail())
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [dateFilter, setDateFilter] = useState('all') // all | today | week
  const [page, setPage] = useState(1)

  useEffect(() => {
    const unsubscribe = subscribeAuditTrail(() => setEntries(getAuditTrail()))
    return unsubscribe
  }, [])

  const filtered = useMemo(() => {
    const term = search.toLowerCase().trim()
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    return entries.filter((e) => {
      const matchesTerm = !term
        || e.actor.toLowerCase().includes(term)
        || e.action.toLowerCase().includes(term)
        || e.details.toLowerCase().includes(term)
        || e.module.toLowerCase().includes(term)
      const matchesRole = !roleFilter || e.role === roleFilter
      const matchesDate = dateFilter === 'all'
        || (dateFilter === 'today' && isSameDay(e.timestamp, now))
        || (dateFilter === 'week' && new Date(e.timestamp) >= weekAgo)
      return matchesTerm && matchesRole && matchesDate
    })
  }, [entries, search, roleFilter, dateFilter])

  const perPage = 10
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const clampedPage = Math.min(page, totalPages)
  const paginated = filtered.slice((clampedPage - 1) * perPage, clampedPage * perPage)

  const todayCount = entries.filter((e) => isSameDay(e.timestamp, new Date())).length
  const frontdeskCount = entries.filter((e) => e.role === 'frontdesk').length
  const groomingCount = entries.filter((e) => e.role === 'pet_attendant' || e.role === 'pet_groomer').length

  const handleClear = () => {
    if (!window.confirm('Clear the entire audit trail? This cannot be undone.')) return
    clearAuditTrail()
    setEntries([])
    setPage(1)
  }

  return (
    <>
      <style>{`
        .audit-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .audit-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .audit-search { flex: 1; min-width: 220px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .audit-search:focus { border-color: var(--gold); }
        .audit-select { padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.9rem; font-family: inherit; color: var(--text); background: var(--white); outline: none; }
        .audit-select:focus { border-color: var(--gold); }
        .audit-clear-btn { padding: 0.65rem 1.1rem; background: transparent; color: #c62828; border: 1px solid rgba(198,40,40,0.35); border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background 0.2s; white-space: nowrap; }
        .audit-clear-btn:hover { background: rgba(198,40,40,0.08); }
        .audit-role-badge { display: inline-block; padding: 0.3rem 0.65rem; border-radius: 999px; font-size: 0.72rem; font-weight: 700; white-space: nowrap; }
        .audit-module { font-size: 0.78rem; color: var(--text-muted); font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; }
        .audit-action { font-weight: 600; color: var(--text); }
        .audit-details { color: var(--text-light); font-size: 0.85rem; }
        .audit-timestamp { white-space: nowrap; color: var(--text-light); font-size: 0.85rem; }
        .audit-pagination { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-top: 1rem; flex-wrap: wrap; }
        .audit-pagination__info { font-size: .78rem; color: var(--text-muted); }
        .audit-pagination__actions { display: flex; align-items: center; gap: .4rem; }
        .audit-pagination__input { width: 2.6rem; text-align: center; border: 1px solid var(--border); border-radius: 6px; padding: .3rem .25rem; font-size: .82rem; font-family: inherit; color: var(--text); background: var(--white); -moz-appearance: textfield; }
        .audit-pagination__input::-webkit-outer-spin-button, .audit-pagination__input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .audit-pagination__of { font-size: .82rem; color: var(--text-muted); white-space: nowrap; }
        .audit-pagination__chevron { display: flex; align-items: center; justify-content: center; width: 2rem; height: 2rem; background: var(--bg, #f4f6f8); border: 1px solid var(--border); border-radius: 6px; cursor: pointer; color: var(--text-light); transition: background .15s, color .15s; }
        .audit-pagination__chevron:hover:not(:disabled) { background: var(--white); color: var(--teal); }
        .audit-pagination__chevron:disabled { opacity: .45; cursor: not-allowed; }
        @media (max-width: 1024px) {
          .audit-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .audit-metrics { grid-template-columns: 1fr; }
          .audit-controls { flex-direction: column; align-items: stretch; }
        }
      `}</style>

      <div className="audit-metrics">
        <MetricCard
          label="Total Activities"
          value={entries.length}
          icon={<><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></>}
        />
        <MetricCard
          label="Today's Activities"
          value={todayCount}
          icon={<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>}
        />
        <MetricCard
          label="Front Desk Activities"
          value={frontdeskCount}
          icon={<><path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1m4 0h1m-6 4h1m4 0h1" /></>}
        />
        <MetricCard
          label="Grooming/Attendant Activities"
          value={groomingCount}
          icon={<><circle cx="11" cy="4" r="2" /><circle cx="18" cy="8" r="2" /><circle cx="20" cy="16" r="2" /><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" /></>}
        />
      </div>

      <DashboardCard title="Audit Trail">
        <div className="audit-controls">
          <input
            className="audit-search"
            type="text"
            placeholder="Search staff, action, or details..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
          <select
            className="audit-select"
            value={roleFilter}
            onChange={(e) => { setRoleFilter(e.target.value); setPage(1) }}
          >
            <option value="">All views</option>
            {Object.entries(AUDIT_ROLES).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
          <select
            className="audit-select"
            value={dateFilter}
            onChange={(e) => { setDateFilter(e.target.value); setPage(1) }}
          >
            <option value="all">All time</option>
            <option value="today">Today</option>
            <option value="week">Last 7 days</option>
          </select>
          {canClear && (
            <button className="audit-clear-btn" onClick={handleClear}>Clear Log</button>
          )}
        </div>

        <DashboardTable
          columns={['Timestamp', 'Staff', 'View', 'Module', 'Action', 'Details']}
          data={paginated}
          renderRow={(entry) => {
            const badge = ROLE_BADGE[entry.role] || { bg: '#f5f5f5', color: '#333', label: entry.role }
            return (
              <>
                <td className="audit-timestamp">{formatTimestamp(entry.timestamp)}</td>
                <td>{entry.actor}</td>
                <td>
                  <span className="audit-role-badge" style={{ background: badge.bg, color: badge.color }}>
                    {badge.label}
                  </span>
                </td>
                <td className="audit-module">{entry.module}</td>
                <td className="audit-action">{entry.action}</td>
                <td className="audit-details">{entry.details}</td>
              </>
            )
          }}
        />

        <div className="audit-pagination" aria-label="Audit trail pages">
          <div className="audit-pagination__actions">
            <input
              type="number"
              min={1}
              max={totalPages}
              value={clampedPage}
              className="audit-pagination__input"
              onChange={(e) => {
                const v = parseInt(e.target.value, 10)
                if (!isNaN(v)) setPage(Math.min(totalPages, Math.max(1, v)))
              }}
              aria-label="Current page"
            />
            <span className="audit-pagination__of">of {totalPages}</span>
            <button
              className="audit-pagination__chevron"
              type="button"
              disabled={clampedPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <button
              className="audit-pagination__chevron"
              type="button"
              disabled={clampedPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
          <span className="audit-pagination__info">
            {filtered.length === 0
              ? 'No activities found'
              : `Showing ${(clampedPage - 1) * perPage + 1}–${Math.min(clampedPage * perPage, filtered.length)} of ${filtered.length}`}
          </span>
        </div>
      </DashboardCard>
    </>
  )
}

export default AuditTrailPage
