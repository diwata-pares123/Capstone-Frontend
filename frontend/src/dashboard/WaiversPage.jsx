import { useState } from 'react'
import DashboardCard from './DashboardCard.jsx'
import DashboardTable from './DashboardTable.jsx'
import StatusBadge from './StatusBadge.jsx'
import { useLocalStore } from '../utils/localStore.js'
import { waiverStore } from '../utils/operationsStore.js'
import { notify, userAudience } from '../utils/notificationStore.js'
import { logAuditEvent } from '../utils/auditLog.js'

const STATUS = {
  pending: { label: 'Pending Review', style: { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b' } },
  verified: { label: 'Verified', style: { bg: '#e6f6e8', color: '#2e7d32' } },
  rejected: { label: 'Re-upload Needed', style: { bg: '#ffebee', color: '#c62828' } },
}
const FILTERS = [
  { key: 'pending', label: 'Pending' },
  { key: 'verified', label: 'Verified' },
  { key: 'rejected', label: 'Re-upload Needed' },
  { key: 'all', label: 'All' },
]

const formatWhen = (iso) => (iso ? new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '—')
const formatDate = (d) => (d ? new Date(`${String(d).slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—')

// Signed waivers clients upload when booking. Front Desk / Manager open the
// file, then verify it or ask the client to re-upload (the client is notified).
const WaiversPage = ({ userName, role }) => {
  const waivers = useLocalStore(waiverStore)
  const [filter, setFilter] = useState('pending')
  const [rejecting, setRejecting] = useState(null)
  const [note, setNote] = useState('')
  const [preview, setPreview] = useState(null)

  const counts = waivers.reduce((acc, w) => ({ ...acc, [w.status]: (acc[w.status] || 0) + 1 }), {})
  const visible = (filter === 'all' ? waivers : waivers.filter((w) => w.status === filter))
    .slice()
    .sort((a, b) => String(b.uploadedAt).localeCompare(String(a.uploadedAt)))

  const decide = (waiver, status, reason = '') => {
    waiverStore.update((all) => all.map((w) => (w.id === waiver.id ? {
      ...w, status, note: reason, reviewedBy: userName || 'Front Desk', reviewedAt: new Date().toISOString(),
    } : w)))
    notify({
      audience: userAudience(waiver.customer),
      title: status === 'verified' ? 'Waiver verified' : 'Please re-upload your waiver',
      body: status === 'verified'
        ? `Your signed waiver for ${waiver.pet}'s ${waiver.service} is verified. See you soon!`
        : `Your waiver for ${waiver.pet}'s ${waiver.service} needs to be re-uploaded: ${reason}`,
      link: 'bookings',
    })
    logAuditEvent({
      role,
      actor: userName,
      module: 'Waivers',
      action: status === 'verified' ? 'Verified waiver' : 'Requested waiver re-upload',
      details: `${waiver.pet} (${waiver.customer}) — ${waiver.reference}`,
    })
  }

  return (
    <>
      <style>{`
        .waivers__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: .75rem; margin-bottom: 1.25rem; }
        .waivers__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .waivers__stat-value { font-size: 1.5rem; font-weight: 800; color: var(--teal); }
        .waivers__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .waivers__filters { display: flex; gap: .45rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .waivers__filter { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .35rem .85rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .waivers__filter--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .waivers__file { background: none; border: none; padding: 0; color: var(--teal); font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; text-align: left; }
        .waivers__file:disabled { color: var(--text-muted); text-decoration: none; cursor: default; }
        .waivers__sub { display: block; font-size: .75rem; color: var(--text-muted); }
        .waivers__actions { display: flex; gap: .35rem; flex-wrap: wrap; }
        .waivers__btn { border: 0; border-radius: 999px; padding: .35rem .8rem; font: inherit; font-size: .75rem; font-weight: 700; cursor: pointer; }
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
        @media (max-width: 640px) { .waivers__stats { grid-template-columns: 1fr; } }
      `}</style>

      <div className="waivers__stats">
        <div className="waivers__stat"><div className="waivers__stat-value">{counts.pending || 0}</div><div className="waivers__stat-label">Pending Review</div></div>
        <div className="waivers__stat"><div className="waivers__stat-value">{counts.verified || 0}</div><div className="waivers__stat-label">Verified</div></div>
        <div className="waivers__stat"><div className="waivers__stat-value">{counts.rejected || 0}</div><div className="waivers__stat-label">Waiting for Re-upload</div></div>
      </div>

      <DashboardCard title="Signed Waivers">
        <div className="waivers__filters">
          {FILTERS.map((f) => (
            <button key={f.key} type="button" className={`waivers__filter ${filter === f.key ? 'waivers__filter--active' : ''}`} onClick={() => setFilter(f.key)}>
              {f.label}{f.key !== 'all' ? ` (${counts[f.key] || 0})` : ''}
            </button>
          ))}
        </div>
        <DashboardTable
          columns={['Booking', 'Client & Pet', 'Waiver File', 'Status', 'Actions']}
          data={visible}
          renderRow={(w) => (
            <>
              <td>{w.reference}<span className="waivers__sub">{w.service} · {formatDate(w.date)}</span></td>
              <td>{w.customer}<span className="waivers__sub">{w.pet}</span></td>
              <td>
                <button type="button" className="waivers__file" disabled={!w.fileUrl} onClick={() => setPreview(w)} title={w.fileUrl ? 'Open file' : 'Demo record — no file attached'}>
                  {w.fileName}
                </button>
                <span className="waivers__sub">Uploaded {formatWhen(w.uploadedAt)}</span>
              </td>
              <td>
                <StatusBadge status={STATUS[w.status].label} colorOverride={STATUS[w.status].style} />
                {w.reviewedBy && <span className="waivers__sub">by {w.reviewedBy} · {formatWhen(w.reviewedAt)}</span>}
                {w.note && <span className="waivers__sub">"{w.note}"</span>}
              </td>
              <td>
                {w.status === 'pending' ? (
                  <div className="waivers__actions">
                    <button type="button" className="waivers__btn waivers__btn--ok" onClick={() => decide(w, 'verified')}>Verify</button>
                    <button type="button" className="waivers__btn waivers__btn--no" onClick={() => { setRejecting(w); setNote('') }}>Request Re-upload</button>
                  </div>
                ) : <span className="waivers__sub">—</span>}
              </td>
            </>
          )}
        />
      </DashboardCard>

      {rejecting && (
        <div className="waivers__modal" onClick={() => setRejecting(null)}>
          <div className="waivers__modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Request Re-upload</h3>
            <p style={{ margin: 0, color: 'var(--text-light)', fontSize: '.88rem' }}>{rejecting.customer} will be notified with your reason.</p>
            <textarea placeholder="e.g. Signature missing on page 2" value={note} onChange={(e) => setNote(e.target.value)} />
            <div className="waivers__modal-actions">
              <button type="button" className="waivers__btn" style={{ background: 'var(--cream)' }} onClick={() => setRejecting(null)}>Cancel</button>
              <button type="button" className="waivers__btn waivers__btn--no" disabled={!note.trim()} onClick={() => { decide(rejecting, 'rejected', note.trim()); setRejecting(null) }}>Send Request</button>
            </div>
          </div>
        </div>
      )}

      {preview && (
        <div className="waivers__modal" onClick={() => setPreview(null)}>
          <div className="waivers__preview" onClick={(e) => e.stopPropagation()}>
            {String(preview.fileUrl).startsWith('data:application/pdf')
              ? <iframe src={preview.fileUrl} title={preview.fileName} />
              : <img src={preview.fileUrl} alt={preview.fileName} />}
          </div>
        </div>
      )}
    </>
  )
}

export default WaiversPage
