import DashboardCard from './DashboardCard.jsx'
import { useLocalStore, isoDay } from '../utils/localStore.js'
import { sopCompletionStore, SOP_ITEMS, SOP_ROLES } from '../utils/operationsStore.js'
import { logAuditEvent } from '../utils/auditLog.js'

const SHIFTS = ['Opening', 'During shift', 'Closing']
const formatTime = (iso) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

// Today's SOP checklist for one staff role. Every tick records who and
// when, which is what the Manager's SOP Compliance page reports on.
const SopChecklistPage = ({ sopRole, userName, role }) => {
  const completions = useLocalStore(sopCompletionStore)
  const today = isoDay(0)
  const items = SOP_ITEMS[sopRole] || []
  const doneCount = items.filter((item) => completions[`${today}|${item.id}`]).length
  const percent = items.length ? Math.round((doneCount / items.length) * 100) : 0

  const toggle = (item) => {
    const key = `${today}|${item.id}`
    const wasDone = Boolean(completions[key])
    sopCompletionStore.update((all) => {
      const next = { ...all }
      if (wasDone) delete next[key]
      else next[key] = { by: userName || SOP_ROLES[sopRole], at: new Date().toISOString() }
      return next
    })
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
        .sop-check__groups { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; align-items: start; }
        .sop-check__item { display: flex; gap: .65rem; align-items: flex-start; padding: .65rem .2rem; border-bottom: 1px solid var(--border); cursor: pointer; }
        .sop-check__item:last-child { border-bottom: none; }
        .sop-check__item input { margin-top: .2rem; width: 18px; height: 18px; accent-color: var(--teal); cursor: pointer; flex-shrink: 0; }
        .sop-check__text { font-size: .9rem; color: var(--text); line-height: 1.45; }
        .sop-check__item--done .sop-check__text { color: var(--text-muted); text-decoration: line-through; }
        .sop-check__meta { display: block; font-size: .74rem; color: var(--text-muted); text-decoration: none; margin-top: .1rem; }
        @media (max-width: 1000px) { .sop-check__groups { grid-template-columns: 1fr; } }
      `}</style>

      <div className="sop-check__progress">
        <span className="sop-check__label">Today's SOP — {SOP_ROLES[sopRole]}</span>
        <div className="sop-check__bar"><span style={{ width: `${percent}%` }} /></div>
        <span className="sop-check__pct">{percent}%</span>
      </div>

      <div className="sop-check__groups">
        {SHIFTS.map((shift) => (
          <DashboardCard key={shift} title={shift}>
            {items.filter((item) => item.shift === shift).map((item) => {
              const done = completions[`${today}|${item.id}`]
              return (
                <label key={item.id} className={`sop-check__item ${done ? 'sop-check__item--done' : ''}`}>
                  <input type="checkbox" checked={Boolean(done)} onChange={() => toggle(item)} />
                  <span className="sop-check__text">
                    {item.text}
                    {done && <span className="sop-check__meta">Done by {done.by} at {formatTime(done.at)}</span>}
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
