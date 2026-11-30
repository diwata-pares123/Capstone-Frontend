import { useState, useEffect } from 'react'
import DashboardCard from './DashboardCard.jsx'
import { isoDay } from '../utils/localStore.js'
import { SOP_ITEMS, SOP_ROLES, readLocalSop, writeLocalSop } from '../utils/operationsStore.js'
import { markSopComplete, unmarkSopComplete, listSopCompletions, listSopItems } from '../services/sopService.js'
import { listAccounts } from '../services/accountsService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

const SHIFTS = ['Opening', 'During shift', 'Closing']
const formatTime = (iso) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

// GAP FIX: this used to be entirely local (sopCompletionStore) -- a tick
// on one browser was invisible to Manager/BO's compliance view on another
// device, and to anyone else on the same role's shift. Real
// PATCH/DELETE /sop/:item_id/complete + GET /sop/completions are now wired
// in. item_id is an opaque string to the backend -- the existing SOP_ITEMS
// ids (e.g. 'fd-1') work directly, confirmed live.
//
// GAP FIX: the task list itself (SOP_ITEMS) is no longer the live source --
// Manager/BO can now add/edit/remove tasks via the real backend (GET/PATCH/
// DELETE /sop/items), so this page fetches that instead. SOP_ITEMS stays
// only as the no-token demo fallback, same convention as every other
// real/demo-data split in this app (e.g. KennelsPage's DEMO_KENNELS).
// item shape (id/shift/text) matches exactly -- toRow below just renames
// the backend's item_id to id so `item.id` keeps working unchanged below.
const toRow = (row) => ({ id: row.item_id, shift: row.shift, text: row.text })
//
// Today's SOP checklist for one staff role. Every tick records who and
// when, which is what the Manager's SOP Compliance page reports on.

const SopChecklistPage = ({ sopRole, userName, role, token }) => {
  const today = isoDay(0)
  const [completions, setCompletions] = useState(() => (token ? {} : readLocalSop(sopRole, today)))
  const [nameById, setNameById] = useState({})
  const [items, setItems] = useState(() => (token ? [] : SOP_ITEMS[sopRole] || []))
  useEffect(() => {
    if (!token) return
    listSopItems({ token, role: sopRole })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setItems(res.data.map(toRow)) })
      .catch(() => {})
  }, [token, sopRole])
  useEffect(() => {
    if (token) return
    writeLocalSop(sopRole, today, completions)
  }, [token, completions, sopRole, today])
  const doneCount = items.filter((item) => completions[item.id]).length
  const percent = items.length ? Math.round((doneCount / items.length) * 100) : 0

  const refetch = () => {
    if (!token) return
    listSopCompletions({ token })
      .then((res) => {
        if (!res?.success || !Array.isArray(res.data)) return
        setCompletions(Object.fromEntries(res.data.map((c) => [c.item_id, { by: c.completed_by, at: c.completed_at }])))
      })
      .catch(() => {})
  }
  useEffect(() => { refetch() }, [token])

  // GAP FIX: a chat-marked SOP item (PawBot's own tool call writes the real
  // completion straight to the backend) left this page reading its own
  // stale fetch from mount -- the real progress bar/checkmark only showed
  // up after a manual reload. Same PAWBOT_DATA_CHANGED_EVENT already wired
  // to App.jsx's own bookings/orders/payment-proofs refetches; this page
  // owns its own completions state locally, so it listens for the event
  // directly instead of needing a prop threaded down from App.jsx.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    if (!token) return
    listAccounts({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) setNameById(Object.fromEntries(res.data.map((a) => [a.user_id, a.name])))
      })
      .catch(() => {})
  }, [token])

  const toggle = (item) => {
    const wasDone = Boolean(completions[item.id])
    setCompletions((prev) => {
      const next = { ...prev }
      if (wasDone) delete next[item.id]
      else next[item.id] = { by: userName || SOP_ROLES[sopRole], at: new Date().toISOString() }
      return next
    })
    if (token) {
      const request = wasDone ? unmarkSopComplete({ token, item_id: item.id }) : markSopComplete({ token, item_id: item.id })
      request.then(() => refetch()).catch(() => refetch())
    }
    logAuditEvent({
      role,
      actor: userName,
      module: 'SOP Checklist',
      action: wasDone ? 'Unchecked SOP item' : 'Completed SOP item',
      details: item.text,
    })
  }

  return (
    <>
      <style>{`
        .sop-check__progress { display: flex; align-items: center; gap: 1rem; margin-bottom: 1.25rem; background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: 1rem 1.15rem; }
        .sop-check__bar { flex: 1; height: 12px; background: #eef2f2; border-radius: 999px; overflow: hidden; }
        .sop-check__bar span { display: block; height: 100%; background: var(--teal); border-radius: 999px; transition: width .3s; }
        .sop-check__pct { font-size: 1.4rem; font-weight: 800; color: var(--teal); min-width: 64px; text-align: right; }
        .sop-check__label { font-size: .85rem; color: var(--text-light); font-weight: 600; white-space: nowrap; }
        .sop-check__assignment-note { margin: 0 0 1rem; color: var(--text-muted); font-size: .82rem; line-height: 1.5; }
        .sop-check__groups { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; align-items: start; }
        .sop-check__item { display: flex; gap: .65rem; align-items: flex-start; padding: .65rem .2rem; border-bottom: 1px solid var(--border); cursor: pointer; }
        .sop-check__item:last-child { border-bottom: none; }
        .sop-check__item input { margin-top: .2rem; width: 18px; height: 18px; accent-color: var(--teal); cursor: pointer; flex-shrink: 0; }
        .sop-check__text { font-size: .9rem; color: var(--text); line-height: 1.45; }
        .sop-check__item--done .sop-check__task { color: var(--text-muted); text-decoration: line-through; }
        .sop-check__meta { display: block; font-size: .74rem; color: var(--teal); font-weight: 600; margin-top: .1rem; }
        @media (max-width: 1000px) { .sop-check__groups { grid-template-columns: 1fr; } }
      `}</style>

      <div className="sop-check__progress">
        <span className="sop-check__label">Today's Required SOP — {SOP_ROLES[sopRole]}</span>
        <div className="sop-check__bar"><span style={{ width: `${percent}%` }} /></div>
        <span className="sop-check__pct">{percent}%</span>
      </div>

      <p className="sop-check__assignment-note">
        This daily checklist is shared by the {SOP_ROLES[sopRole]} role, and its completion state is shared per task. Unfinished items are visible to the Manager for compliance review.
      </p>

      <div className="sop-check__groups">
        {SHIFTS.map((shift) => (
          <DashboardCard key={shift} title={shift}>
            {items.filter((item) => item.shift === shift).map((item) => {
              const done = completions[item.id]
              return (
                <label key={item.id} className={`sop-check__item ${done ? 'sop-check__item--done' : ''}`}>
                  <input type="checkbox" checked={Boolean(done)} onChange={() => toggle(item)} />
                  <span className="sop-check__text">
                    <span className="sop-check__task">{item.text}</span>
                    {done && <span className="sop-check__meta">Done by {nameById[done.by] || done.by} at {formatTime(done.at)}</span>}
                  </span>
                </label>
              )
            })}
          </DashboardCard>
        ))}
      </div>
    </>
  )
}

export default SopChecklistPage
