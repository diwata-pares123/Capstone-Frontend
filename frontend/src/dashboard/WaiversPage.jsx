import { useState, useEffect, useMemo, useCallback } from 'react'
import DashboardCard from './DashboardCard.jsx'
import DashboardTable from './DashboardTable.jsx'
import StatusBadge from './StatusBadge.jsx'
import MetricCard from './MetricCard.jsx'
import { FileCheck, FileClock, FilePen } from 'lucide-react'
import { listWaivers, reviewWaiver } from '../services/bookingService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'
import SearchInput from '../components/SearchInput.jsx'
import TablePagination, { paginate } from '../components/TablePagination.jsx'

// GAP FIX: this used to read/write a local-only waiverStore. The backend
// now has the real review workflow (GET /booking/waivers, PATCH
// /booking/waiver/:id/review) -- switched over to that. Rejecting no longer
// means "please re-upload": confirmed live, a rejected waiver falls back to
// manual signing at check-in automatically and never blocks it, so the
// wording throughout is "proceeding manually" rather than re-upload.
const STATUS = {
  pending_review: { label: 'Pending Review', style: { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b' } },
  verified: { label: 'Verified', style: { bg: '#e6f6e8', color: '#2e7d32' } },
  rejected: { label: 'Proceeding Manually', style: { bg: '#ffebee', color: '#c62828' } },
}
const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'pending_review', label: 'Pending' },
  { key: 'verified', label: 'Verified' },
  { key: 'rejected', label: 'Proceeding Manually' },
]

const formatWhen = (iso) => (iso ? new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—')
const formatDate = (d) => (d ? new Date(`${String(d).slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—')

// Real waivers (GET /booking/waivers) carry booking_id/pet_id/owner_id but
// not the human-readable pet/owner/service/date -- joined against the
// already-fetched `bookings` prop (the same clientBookings/toClientBooking
// list FrontdeskView/ManagerView already loaded for Client Bookings) rather
// than this page re-fetching all 2,000+ real bookings itself, which is a
// genuinely slow call (confirmed live: 4.5-8s for booking/manage/list at
// page_size 5000) -- doing that twice on one page load was the real bug a
// first version of this page had.
const toRow = (w, bookingsById) => {
  const booking = bookingsById.get(w.booking_id)
  return {
    id: w.waiver_id,
    bookingId: w.booking_id,
    reference: booking?.reference || `BK-${String(w.booking_id || '').slice(0, 8).toUpperCase()}`,
    customer: booking?.customer || '—',
    pet: booking?.pet || '—',
    service: booking?.service || '—',
    date: booking?.date || null,
    fileUrl: w.scan_url || '',
    uploadedAt: w.signed_at,
    status: w.status,
    note: w.reject_reason,
    reviewedBy: w.reviewed_by,
    reviewedAt: w.reviewed_at,
  }
}

const WaiversPage = ({ userName, role, token, bookings = [] }) => {
  // GAP FIX: this used to start as [] -- indistinguishable from "loaded,
  // genuinely empty" the instant DashboardTable's data.length === 0 check
  // ran, so the table showed its default "No data available" before the
  // real fetch below even resolved. null means "not loaded yet", same
  // pattern KennelsPage.jsx already uses correctly.
  const [waivers, setWaivers] = useState(null)
  const [loadError, setLoadError] = useState('')
  const [filter, setFilter] = useState('pending_review')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [rejecting, setRejecting] = useState(null)
  const [note, setNote] = useState('')
  const [preview, setPreview] = useState(null)
  const [decidingId, setDecidingId] = useState(null)

  const refetch = useCallback(() => {
    if (!token) return
    setLoadError('')
    listWaivers({ token, pageSize: 200 })
      .then((res) => {
        if (!res?.success) {
          setLoadError(res?.message || 'Could not load waivers.')
          setWaivers((prev) => prev ?? [])
          return
        }
        setWaivers(res.data || [])
      })
      .catch((err) => {
        setLoadError(err?.message || 'Could not load waivers.')
        setWaivers((prev) => prev ?? [])
      })
  }, [token])

  useEffect(() => { refetch() }, [refetch])

  // GAP FIX: same PAWBOT_DATA_CHANGED_EVENT already wired elsewhere -- a
  // chat-submitted/reviewed waiver left an already-open Waivers tab reading
  // its own stale fetch from mount.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
  }, [refetch])

  const rows = useMemo(() => {
    if (!waivers) return []
    const bookingsById = new Map(bookings.map((b) => [b.id, b]))
    return waivers.map((w) => toRow(w, bookingsById))
  }, [waivers, bookings])

  const counts = rows.reduce((acc, w) => ({ ...acc, [w.status]: (acc[w.status] || 0) + 1 }), {})
  const term = search.toLowerCase().trim()
  const visible = (filter === 'all' ? rows : rows.filter((w) => w.status === filter))
    .filter((w) =>
      !term ||
      w.customer.toLowerCase().includes(term) ||
      w.pet.toLowerCase().includes(term) ||
      w.reference.toLowerCase().includes(term) ||
      w.service.toLowerCase().includes(term)
    )
    .slice()
    .sort((a, b) => String(b.uploadedAt).localeCompare(String(a.uploadedAt)))
  const pagination = paginate(visible, page)

  const decide = async (waiver, decision, reason = '') => {
    setDecidingId(waiver.id)
    try {
      const res = await reviewWaiver({ token, waiver_id: waiver.id, decision, reject_reason: reason || undefined })
      if (!res?.success) {
        alert(res?.message || 'Could not record this decision. Please try again.')
        return
      }
      // GAP FIX: the real backend now fires its own waiver-verified/rejected
      // notification to the owner, and its own Front Desk reminder on
      // reject -- the local notify() calls that used to stand in for both
      // were per-browser only and could never reach another device anyway.
      logAuditEvent({
        role,
        actor: userName,
        module: 'Waivers',
        action: decision === 'verified' ? 'Verified waiver' : 'Rejected waiver (proceeds manually)',
        details: `${waiver.pet} (${waiver.customer}) — ${waiver.reference}`,
      })
      refetch()
    } catch (err) {
      alert(err?.message || 'Could not record this decision. Please try again.')
    } finally {
      setDecidingId(null)
    }
  }

  return (
    <>
      <style>{`
        .waivers__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
        .waivers__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .waivers__stat-value { font-size: 1.5rem; font-weight: 800; color: var(--teal); }
        .waivers__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .waivers__toolbar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .waivers__filters { display: flex; gap: .45rem; flex-wrap: wrap; margin: 0; }
        .waivers__table-wrap .dashboard-table-wrapper { max-height: 500px; overflow: auto; }
        .waivers__table-wrap .dashboard-table__head th { position: sticky; top: 0; z-index: 1; background: var(--white); }
        .waivers__filter { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .35rem .85rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .waivers__filter--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .waivers__file { background: none; border: none; padding: 0; color: var(--teal); font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; text-align: left; }
        .waivers__file:disabled { color: var(--text-muted); text-decoration: none; cursor: default; }
        .waivers__sub { display: block; font-size: .75rem; color: var(--text-muted); }
        .waivers__actions { display: flex; gap: .35rem; flex-wrap: wrap; }
        .waivers__btn { border: 0; border-radius: 999px; padding: .35rem .8rem; font: inherit; font-size: .75rem; font-weight: 700; cursor: pointer; }
        .waivers__btn:disabled { opacity: .55; cursor: not-allowed; }
        .waivers__btn--ok { background: #2e7d32; color: #fff; }
        .waivers__btn--no { background: #ffebee; color: #c62828; }
        .waivers__modal { position: fixed; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 1rem; }
        .waivers__modal-card { background: var(--white); border-radius: var(--radius-md); padding: 1.4rem; width: 100%; max-width: 440px; }
        .waivers__modal-card h3 { margin: 0 0 .5rem; color: var(--teal); }
        .waivers__modal-card textarea { width: 100%; box-sizing: border-box; min-height: 80px; border: 1px solid var(--border); border-radius: 10px; padding: .6rem .75rem; font: inherit; margin: .5rem 0 1rem; }
        .waivers__modal-actions { display: flex; justify-content: flex-end; gap: .4rem; }
        .waivers__preview { max-width: min(900px, 100%); max-height: 88vh; background: #fff; border-radius: 12px; overflow: hidden; }
        .waivers__preview img, .waivers__preview iframe { display: block; max-width: 100%; max-height: 88vh; width: 100%; border: 0; }
        .waivers__preview iframe { height: 80vh; width: min(900px, 90vw); }
        .waivers__error { color: #c62828; font-size: .85rem; margin: 0 0 1rem; }
        @media (max-width: 640px) { .waivers__stats { grid-template-columns: 1fr; } }
      `}</style>

      <div className="waivers__stats">
        <MetricCard label="Pending Review" value={counts.pending_review || 0} iconType="node" iconColor="yellow" icon={<FileClock size={22} />} />
        <MetricCard label="Verified" value={counts.verified || 0} iconType="node" iconColor="green" icon={<FileCheck size={22} />} />
        <MetricCard label="Proceeding Manually" value={counts.rejected || 0} iconType="node" iconColor="red" icon={<FilePen size={22} />} />
      </div>

      <DashboardCard title="Signed Waivers">
        {loadError && <p className="waivers__error">{loadError}</p>}
        <div className="waivers__toolbar">
          <div className="waivers__filters">
            {FILTERS.map((f) => (
              <button key={f.key} type="button" className={`waivers__filter ${filter === f.key ? 'waivers__filter--active' : ''}`} onClick={() => { setFilter(f.key); setPage(1) }}>
                {f.label}{f.key !== 'all' ? ` (${counts[f.key] || 0})` : ''}
              </button>
            ))}
          </div>
          <SearchInput
            placeholder="Search client, pet, or booking"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
        </div>
        <div className="waivers__table-wrap">
          <DashboardTable
            columns={['Booking', 'Client & Pet', 'Waiver File', 'Status', 'Actions']}
            data={pagination.pageItems}
            emptyMessage={waivers === null ? 'Loading waivers…' : 'No waivers to show.'}
            renderRow={(w) => (
              <>
                <td>{w.reference}<span className="waivers__sub">{w.service} · {formatDate(w.date)}</span></td>
                <td>{w.customer}<span className="waivers__sub">{w.pet}</span></td>
                <td>
                  <button type="button" className="waivers__file" disabled={!w.fileUrl} onClick={() => setPreview(w)} title={w.fileUrl ? 'Open file' : 'No scan attached'}>
                    Signed Waiver
                  </button>
                  <span className="waivers__sub">Signed {formatWhen(w.uploadedAt)}</span>
                </td>
                <td>
                  <StatusBadge status={STATUS[w.status]?.label || w.status} colorOverride={STATUS[w.status]?.style} />
                  {w.reviewedBy && <span className="waivers__sub">by {w.reviewedBy} · {formatWhen(w.reviewedAt)}</span>}
                  {w.note && <span className="waivers__sub">"{w.note}"</span>}
                </td>
                <td>
                  {w.status === 'pending_review' ? (
                    <div className="waivers__actions">
                      <button type="button" className="waivers__btn waivers__btn--ok" disabled={decidingId === w.id} onClick={() => decide(w, 'verified')}>Verify</button>
                      <button type="button" className="waivers__btn waivers__btn--no" disabled={decidingId === w.id} onClick={() => { setRejecting(w); setNote('') }}>Reject</button>
                    </div>
                  ) : <span className="waivers__sub">—</span>}
                </td>
              </>
            )}
          />
        </div>
        <TablePagination page={pagination.current} totalPages={pagination.totalPages} onChange={setPage} />
      </DashboardCard>

      {rejecting && (
        <div className="waivers__modal" onClick={() => setRejecting(null)}>
          <div className="waivers__modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Reject Waiver</h3>
            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '.88rem' }}>
              This booking will proceed with manual signing at check-in instead — {rejecting.customer} will be notified with your reason.
            </p>
            <textarea placeholder="e.g. Signature illegible" value={note} onChange={(e) => setNote(e.target.value)} />
            <div className="waivers__modal-actions">
              <button type="button" className="waivers__btn" style={{ background: 'var(--cream)' }} onClick={() => setRejecting(null)}>Cancel</button>
              <button type="button" className="waivers__btn waivers__btn--no" disabled={!note.trim()} onClick={() => { decide(rejecting, 'rejected', note.trim()); setRejecting(null) }}>Send</button>
            </div>
          </div>
        </div>
      )}

      {preview && (
        <div className="waivers__modal" onClick={() => setPreview(null)}>
          <div className="waivers__preview" onClick={(e) => e.stopPropagation()}>
            {/* scan_url's real file type isn't returned by the backend --
                try rendering as an image (the common case for a phone photo
                of a signed waiver); a PDF scan still opens fine via the
                link below even if the inline preview fails. */}
            <img src={preview.fileUrl} alt="Signed waiver" onError={(e) => { e.target.style.display = 'none' }} />
            <p style={{ margin: '0.75rem', fontSize: '.85rem' }}>
              <a href={preview.fileUrl} target="_blank" rel="noreferrer">Open file in a new tab</a>
            </p>
          </div>
        </div>
      )}
    </>
  )
}

export default WaiversPage
