import { useState, useEffect } from 'react'
import { ConciergeBell, PawPrint, Scissors } from 'lucide-react'
import DashboardCard from './DashboardCard.jsx'
import { isoDay } from '../utils/localStore.js'
import { SOP_ITEMS, SOP_ROLES, readLocalSopDay } from '../utils/operationsStore.js'
import { listSopCompletions } from '../services/sopService.js'
import { listAccounts } from '../services/accountsService.js'

const formatDay = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
const formatTime = (iso) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })

// Each role card gets its own icon and color
const ROLE_LOOK = {
  frontdesk: { Icon: ConciergeBell, color: '#1565c0', bg: '#e3f2fd' },
  pet_attendant: { Icon: PawPrint, color: '#ef6c00', bg: '#fff3e0' },
  pet_groomer: { Icon: Scissors, color: '#cc3f78', bg: '#fce8f0' },
}

const pctColor = (pct) => (pct >= 90 ? '#2e7d32' : pct >= 70 ? '#ef6c00' : '#c62828')

// GAP FIX: this used to be entirely local (sopCompletionStore) -- now reads
// the real GET /sop/completions, which already returns every role's
// completions for a date, not scoped to any one caller (confirmed live),
// so the same call that serves a staff member's own checklist also serves
// this cross-role oversight view. There's no date-range endpoint, so the
// 7-day history is built from 7 separate per-day calls.
//
// Manager / Business Owner view of whether each role followed its SOP:
// today's per-item status, plus a 7-day completion history per role.
const SopCompliancePage = ({ token }) => {
  const [selectedRole, setSelectedRole] = useState('frontdesk')
  const [selectedDay, setSelectedDay] = useState(isoDay(0))
  const days = Array.from({ length: 7 }, (_, i) => isoDay(i - 6))
  // { [day]: { [item_id]: { by, at } } }
  const [completionsByDay, setCompletionsByDay] = useState({})
  const [nameById, setNameById] = useState({})

  useEffect(() => {
    if (!token) {
      // Demo logins: staff ticks are kept in this browser
      setCompletionsByDay(Object.fromEntries(days.map((d) => [d, readLocalSopDay(d)])))
      return
    }
    Promise.all(days.map((d) => listSopCompletions({ token, date: d }).then((res) => [d, res]).catch(() => [d, null])))
      .then((results) => {
        setCompletionsByDay(Object.fromEntries(results.map(([d, res]) => [
          d,
          res?.success && Array.isArray(res.data) ? Object.fromEntries(res.data.map((c) => [c.item_id, { by: c.completed_by, at: c.completed_at }])) : {},
        ])))
      })
    listAccounts({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) setNameById(Object.fromEntries(res.data.map((a) => [a.user_id, a.name])))
      })
      .catch(() => {})
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const completionsFor = (day) => completionsByDay[day] || {}
  const rate = (roleKey, day) => {
    const items = SOP_ITEMS[roleKey]
    const completions = completionsFor(day)
    const done = items.filter((item) => completions[item.id]).length
    return Math.round((done / items.length) * 100)
  }
  const weekRate = (roleKey) => Math.round(days.reduce((sum, d) => sum + rate(roleKey, d), 0) / days.length)

  const items = SOP_ITEMS[selectedRole]
  const selectedCompletions = completionsFor(selectedDay)

  return (
    <>
      <style>{`
        .sop-comp__roles { display: grid; grid-template-columns: repeat(3, 1fr); gap: .85rem; margin-bottom: 1.25rem; }
        .sop-comp__role { text-align: left; background: var(--white); border: 1.5px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: 1rem 1.1rem; cursor: pointer; font: inherit; }
        .sop-comp__role--active { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(11,60,63,.08); }
        .sop-comp__role { display: flex; align-items: center; gap: .9rem; }
        .sop-comp__role-icon { width: 46px; height: 46px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .sop-comp__role-name { font-weight: 700; color: var(--teal); }
        .sop-comp__role-pct { font-size: 1.6rem; font-weight: 800; margin: .25rem 0; }
        .sop-comp__role-sub { font-size: .78rem; color: var(--text-light); }
        .sop-comp__grid-wrap { overflow-x: auto; }
        .sop-comp__grid { width: 100%; border-collapse: collapse; min-width: 560px; }
        .sop-comp__grid th, .sop-comp__grid td { padding: .6rem .5rem; text-align: center; font-size: .85rem; border-bottom: 1px solid var(--border); }
        .sop-comp__grid th { font-size: .72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: .4px; }
        .sop-comp__grid td:first-child, .sop-comp__grid th:first-child { text-align: left; font-weight: 600; color: var(--text); }
        .sop-comp__cell { border: 0; border-radius: 8px; padding: .3rem .55rem; font: inherit; font-weight: 700; cursor: pointer; background: transparent; }
        .sop-comp__cell--active { outline: 2px solid var(--teal); }
        .sop-comp__items { display: flex; flex-direction: column; }
        .sop-comp__item { display: flex; justify-content: space-between; gap: 1rem; padding: .6rem 0; border-bottom: 1px solid var(--border); font-size: .9rem; }
        .sop-comp__item:last-child { border-bottom: none; }
        .sop-comp__shift { font-size: .72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-right: .4rem; }
        .sop-comp__done { color: #2e7d32; font-weight: 600; white-space: nowrap; font-size: .82rem; }
        .sop-comp__missed { color: #c62828; font-weight: 700; white-space: nowrap; font-size: .82rem; }
        .sop-comp__note { color: var(--text-muted); font-size: .82rem; margin: 0 0 .75rem; }
        @media (max-width: 800px) { .sop-comp__roles { grid-template-columns: 1fr; } }
      `}</style>

      <div className="sop-comp__roles">
        {Object.entries(SOP_ROLES).map(([key, label]) => {
          const todayPct = rate(key, isoDay(0))
          const look = ROLE_LOOK[key] || ROLE_LOOK.frontdesk
          return (
            <button key={key} type="button" className={`sop-comp__role ${selectedRole === key ? 'sop-comp__role--active' : ''}`} onClick={() => setSelectedRole(key)}>
              <span className="sop-comp__role-icon" style={{ background: look.bg, color: look.color }}><look.Icon size={22} /></span>
              <span>
                <div className="sop-comp__role-name">{label}</div>
                <div className="sop-comp__role-pct" style={{ color: pctColor(weekRate(key)) }}>{weekRate(key)}%</div>
                <div className="sop-comp__role-sub">7-day average · today {todayPct}%</div>
              </span>
            </button>
          )
        })}
      </div>

      <DashboardCard title="Last 7 Days">
        <p className="sop-comp__note">Click a day to see which items were done or missed.</p>
        <div className="sop-comp__grid-wrap">
          <table className="sop-comp__grid">
            <thead>
              <tr>
                <th>Role</th>
                {days.map((d) => <th key={d}>{formatDay(d)}</th>)}
              </tr>
            </thead>
            <tbody>
              {Object.entries(SOP_ROLES).map(([key, label]) => (
                <tr key={key}>
                  <td>{label}</td>
                  {days.map((d) => {
                    const pct = rate(key, d)
                    return (
                      <td key={d}>
                        <button
                          type="button"
                          className={`sop-comp__cell ${selectedRole === key && selectedDay === d ? 'sop-comp__cell--active' : ''}`}
                          style={{ color: pctColor(pct), background: `${pctColor(pct)}14` }}
                          onClick={() => { setSelectedRole(key); setSelectedDay(d) }}
                        >
                          {pct}%
                        </button>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardCard>

      <div style={{ marginTop: '1.25rem' }}>
        <DashboardCard title={`${SOP_ROLES[selectedRole]} — ${formatDay(selectedDay)}`}>
          <div className="sop-comp__items">
            {items.map((item) => {
              const done = selectedCompletions[item.id]
              return (
                <div key={item.id} className="sop-comp__item">
                  <span><span className="sop-comp__shift">{item.shift}</span>{item.text}</span>
                  {done
                    ? <span className="sop-comp__done">✓ {nameById[done.by] || done.by} · {formatTime(done.at)}</span>
                    : <span className="sop-comp__missed">{selectedDay === isoDay(0) ? 'Not yet' : 'Missed'}</span>}
                </div>
              )
            })}
          </div>
        </DashboardCard>
      </div>
    </>
  )
}

export default SopCompliancePage
