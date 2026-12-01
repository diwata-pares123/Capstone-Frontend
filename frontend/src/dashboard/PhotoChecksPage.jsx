import { useState, useEffect } from 'react'
import DashboardCard from './DashboardCard.jsx'
import MetricCard from './MetricCard.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import SearchInput from '../components/SearchInput.jsx'
import TablePagination, { paginate } from '../components/TablePagination.jsx'
import { ShieldCheck, ShieldAlert, ShieldQuestion, ShieldOff, Gauge } from 'lucide-react'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'
import { getPhotoCheckSettings, updatePhotoCheckSettings, getPhotoChecksQueue, reviewPhotoCheck } from '../services/photoChecksService.js'

const POLL_INTERVAL_MS = 30000

// D5 of the shared cross-repo plan: this panel (and the ai_check field it
// reads) is visible to Front Desk (role 2) and Business Owner (role 1)
// only -- never Manager, Attendant, or Pet Owner. Front Desk and Business
// Owner share identical queue/review access on the backend (@Roles(1,2));
// only the settings mode toggle is Business-Owner-only (@Roles(1)), so
// this is one shared component gated by `canEditSettings`, same pattern
// MarketingCalendarPage.jsx already uses for its own `canEdit` prop.
const STATUS_FILTERS = [
  { key: '', label: 'All' },
  { key: 'flagged', label: 'Flagged' },
  { key: 'needs_review', label: 'Needs Review' },
  { key: 'unchecked', label: 'Unchecked' },
  { key: 'passed', label: 'Passed' },
]

// Not color-only: each status also gets its own icon and exact label, so
// the distinction never depends on color alone.
const STATUS_DISPLAY = {
  passed: { label: 'Passed', colors: { bg: '#e6f6e8', color: '#2e7d32' }, Icon: ShieldCheck },
  needs_review: { label: 'Needs Review', colors: { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b', border: '1px solid rgba(230,168,23,0.35)' }, Icon: ShieldQuestion },
  flagged: { label: 'Flagged', colors: { bg: '#ffebee', color: '#c62828', border: '1px solid rgba(198,40,40,0.35)' }, Icon: ShieldAlert },
  unchecked: { label: 'Unchecked', colors: { bg: 'rgba(200, 200, 200, 0.2)', color: '#888888', border: '1px solid rgba(180,180,180,0.4)' }, Icon: ShieldOff },
}

const MODES = [
  { key: 'off', label: 'Off', help: 'No photo checks run at all.' },
  { key: 'shadow', label: 'Shadow', help: 'Checks run and are recorded here, silently -- nobody is notified.' },
  { key: 'on', label: 'On', help: 'Flagged photos notify Front Desk and Business Owner.' },
]

const formatWhen = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

const formatConfidence = (value) => (typeof value === 'number' ? `${Math.round(value * 100)}%` : '—')

const PhotoChecksPage = ({ token, canEditSettings = false }) => {
  const [mode, setMode] = useState(null)
  const [modeError, setModeError] = useState('')
  const [savingMode, setSavingMode] = useState(false)

  const [queue, setQueue] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [loaded, setLoaded] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [actionError, setActionError] = useState('')
  const [reviewTarget, setReviewTarget] = useState(null) // { row, outcome }

  const refetchSettings = () => {
    if (!token) return
    getPhotoCheckSettings({ token })
      .then((res) => { if (res?.mode) setMode(res.mode) })
      .catch(() => {})
  }
  useEffect(() => {
    refetchSettings()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const refetchQueue = () => {
    if (!token) return
    getPhotoChecksQueue({ token, status: statusFilter || undefined, page: 1 })
      .then((res) => {
        if (Array.isArray(res?.data)) { setQueue(res.data); setLoadError('') }
        else if (Array.isArray(res)) { setQueue(res); setLoadError('') }
      })
      .catch((err) => setLoadError(err?.message || 'Could not load the photo checks queue.'))
      .finally(() => setLoaded(true))
  }
  useEffect(() => {
    refetchQueue()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, statusFilter])
  useVisiblePolling(refetchQueue, POLL_INTERVAL_MS)

  // Counted from the already-fetched queue, not a separate /report call --
  // the report endpoint's exact response shape isn't documented yet, and
  // these 4 counts are exactly what the queue response already carries.
  const counts = queue.reduce((acc, row) => {
    const key = row.status || 'unchecked'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})
  const searchTerm = search.trim().toLowerCase()
  const filteredQueue = queue.filter((row) => !searchTerm
    || [row.pet_name, row.pet, row.title, row.reason].some((value) => value?.toLowerCase().includes(searchTerm)))
  const pagination = paginate(filteredQueue, page)

  const handleModeChange = async (nextMode) => {
    if (!canEditSettings || savingMode || nextMode === mode) return
    const previous = mode
    setMode(nextMode) // optimistic
    setSavingMode(true)
    setModeError('')
    try {
      const res = await updatePhotoCheckSettings({ token, mode: nextMode })
      if (!res?.success) {
        setMode(previous)
        setModeError(res?.message || 'Could not update the photo check mode. Please try again.')
      }
    } catch (err) {
      setMode(previous)
      setModeError(err?.message || 'Could not update the photo check mode. Please try again.')
    } finally {
      setSavingMode(false)
    }
  }

  const handleReview = async () => {
    if (!reviewTarget) return
    const { row, outcome } = reviewTarget
    setReviewTarget(null)
    setActionError('')
    // Optimistic: reflect the review outcome immediately, roll back on failure.
    const previousQueue = queue
    setQueue((prev) => prev.map((item) => (item.update_id === row.update_id ? { ...item, review_outcome: outcome } : item)))
    try {
      const res = await reviewPhotoCheck({ token, update_id: row.update_id, review_outcome: outcome })
      if (!res?.success) {
        setQueue(previousQueue)
        setActionError(res?.message || 'Could not save this review. Please try again.')
      }
    } catch (err) {
      setQueue(previousQueue)
      setActionError(err?.message || 'Could not save this review. Please try again.')
    }
  }

  return (
    <>
      <style>{`
        .photo-checks__stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
        .photo-checks__settings { display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-bottom: 1.25rem; }
        .photo-checks__settings-card { margin-bottom: 1.25rem; }
        .photo-checks__settings-help { font-size: 0.85rem; color: var(--text-light); margin: 0.35rem 0 0; }
        .photo-checks__mode-group { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .photo-checks__mode-btn { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: 0.4rem 0.95rem; font: inherit; font-size: 0.82rem; font-weight: 700; cursor: pointer; }
        .photo-checks__mode-btn--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .photo-checks__mode-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .photo-checks__mode-readonly { font-size: 0.9rem; font-weight: 700; color: var(--teal); }
        .photo-checks__error { color: #c62828; font-size: 0.85rem; margin-bottom: 0.75rem; }
        .photo-checks__toolbar { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
        .photo-checks__tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .photo-checks__tab { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: 0.4rem 0.95rem; font: inherit; font-size: 0.82rem; font-weight: 700; cursor: pointer; }
        .photo-checks__tab--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .photo-checks__list { display: flex; flex-direction: column; gap: 0.85rem; max-height: 560px; overflow-y: auto; padding-right: 0.25rem; }
        .photo-checks__row { border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 1rem 1.1rem; background: var(--white); display: flex; flex-direction: column; gap: 0.5rem; }
        .photo-checks__row--flagged { border-left: 4px solid #c62828; }
        .photo-checks__row-head { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; flex-wrap: wrap; }
        .photo-checks__row-who { font-weight: 700; color: var(--teal); }
        .photo-checks__row-meta { font-size: 0.78rem; color: var(--text-muted); margin-left: 0.5rem; font-weight: 500; }
        .photo-checks__status-chip { display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.35rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; white-space: nowrap; }
        .photo-checks__reason { margin: 0; color: var(--text); line-height: 1.5; font-size: 0.9rem; }
        .photo-checks__confidence { font-size: 0.8rem; color: var(--text-light); }
        .photo-checks__actions { display: flex; gap: 0.5rem; }
        .photo-checks__action-btn { border: 1.5px solid var(--border); background: var(--white); border-radius: var(--radius-sm); padding: 0.4rem 0.85rem; font: inherit; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
        .photo-checks__action-btn--issue { color: #c62828; }
        .photo-checks__action-btn--false-alarm { color: #2e7d32; }
        .photo-checks__reviewed { font-size: 0.82rem; color: var(--text-light); font-weight: 600; }
        .photo-checks__empty { text-align: center; color: var(--text-muted); padding: 2rem 1rem; }
        @media (max-width: 900px) { .photo-checks__stats { grid-template-columns: repeat(2, 1fr); } }
      `}</style>

      <div className="photo-checks__stats">
        <MetricCard label="Flagged" value={counts.flagged || 0} iconType="node" iconColor="red" icon={<ShieldAlert size={22} />} />
        <MetricCard label="Needs Review" value={counts.needs_review || 0} iconType="node" iconColor="amber" icon={<ShieldQuestion size={22} />} />
        <MetricCard label="Passed" value={counts.passed || 0} iconType="node" iconColor="green" icon={<ShieldCheck size={22} />} />
        <MetricCard label="Unchecked" value={counts.unchecked || 0} iconType="node" iconColor="gray" icon={<Gauge size={22} />} />
      </div>

      <DashboardCard title="AI Photo Check Settings" className="photo-checks__settings-card">
        <div className="photo-checks__settings">
          <div>
            {canEditSettings ? (
              <div className="photo-checks__mode-group">
                {MODES.map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    className={`photo-checks__mode-btn ${mode === m.key ? 'photo-checks__mode-btn--active' : ''}`}
                    disabled={savingMode}
                    onClick={() => handleModeChange(m.key)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            ) : (
              <span className="photo-checks__mode-readonly">
                Mode: {MODES.find((m) => m.key === mode)?.label || '—'}
              </span>
            )}
            <p className="photo-checks__settings-help">
              {canEditSettings
                ? (MODES.find((m) => m.key === mode)?.help || 'Off = no checks. Shadow = recorded silently. On = flagged photos notify Front Desk and Business Owner.')
                : 'Set by Business Owner. Off = no checks run. Shadow = checks are recorded here silently. On = flagged photos notify Front Desk and Business Owner.'}
            </p>
          </div>
        </div>
        {modeError && <div className="photo-checks__error">{modeError}</div>}
      </DashboardCard>

      <DashboardCard title="Photo Checks">
        <div className="photo-checks__toolbar">
          <div className="photo-checks__tabs">
            {STATUS_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`photo-checks__tab ${statusFilter === f.key ? 'photo-checks__tab--active' : ''}`}
                onClick={() => { setStatusFilter(f.key); setPage(1) }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <SearchInput
            placeholder="Search photo checks"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
        </div>

        {actionError && <div className="photo-checks__error">{actionError}</div>}
        {loadError && <div className="photo-checks__error">{loadError}</div>}

        {!loaded ? (
          <div className="photo-checks__empty">Loading photo checks…</div>
        ) : filteredQueue.length === 0 ? (
          <div className="photo-checks__empty">{searchTerm ? 'No photo checks match your search.' : 'No photo checks here.'}</div>
        ) : (
          <div className="photo-checks__list">
            {pagination.pageItems.map((row) => {
              const display = STATUS_DISPLAY[row.status] || STATUS_DISPLAY.unchecked
              const Icon = display.Icon
              return (
                <div key={row.update_id} className={`photo-checks__row ${row.status === 'flagged' ? 'photo-checks__row--flagged' : ''}`}>
                  <div className="photo-checks__row-head">
                    <div>
                      <span className="photo-checks__row-who">{row.pet_name || row.pet || 'Unknown pet'}</span>
                      <span className="photo-checks__row-meta">{row.title || 'Live update'} · {formatWhen(row.created_at)}</span>
                    </div>
                    <span className="photo-checks__status-chip" style={{ background: display.colors.bg, color: display.colors.color, border: display.colors.border || 'none' }}>
                      <Icon size={14} /> {display.label}
                    </span>
                  </div>
                  {row.reason && <p className="photo-checks__reason">{row.reason}</p>}
                  <span className="photo-checks__confidence">Confidence: {formatConfidence(row.confidence)}</span>
                  {row.review_outcome ? (
                    <span className="photo-checks__reviewed">
                      Marked as {row.review_outcome === 'confirmed_issue' ? 'a confirmed issue' : 'a false alarm'}
                    </span>
                  ) : (row.status === 'flagged' || row.status === 'needs_review') && (
                    <div className="photo-checks__actions">
                      <button
                        type="button"
                        className="photo-checks__action-btn photo-checks__action-btn--issue"
                        onClick={() => setReviewTarget({ row, outcome: 'confirmed_issue' })}
                      >
                        Confirmed Issue
                      </button>
                      <button
                        type="button"
                        className="photo-checks__action-btn photo-checks__action-btn--false-alarm"
                        onClick={() => setReviewTarget({ row, outcome: 'false_alarm' })}
                      >
                        False Alarm
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
        {loaded && filteredQueue.length > 0 && (
          <TablePagination page={pagination.current} totalPages={pagination.totalPages} onChange={setPage} />
        )}
      </DashboardCard>

      <ConfirmModal
        isOpen={Boolean(reviewTarget)}
        onClose={() => setReviewTarget(null)}
        onConfirm={handleReview}
        title={reviewTarget?.outcome === 'confirmed_issue' ? 'Confirm this is a real issue?' : 'Mark this as a false alarm?'}
        message={
          reviewTarget?.outcome === 'confirmed_issue'
            ? "This records the AI's flag as a genuine mismatch."
            : 'This records the AI flag as incorrect -- the photo was actually fine.'
        }
        confirmText={reviewTarget?.outcome === 'confirmed_issue' ? 'Confirmed Issue' : 'False Alarm'}
        cancelText="Cancel"
        confirmVariant={reviewTarget?.outcome === 'confirmed_issue' ? 'danger' : 'success'}
      />
    </>
  )
}

export default PhotoChecksPage
