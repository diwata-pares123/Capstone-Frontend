import { useState, useEffect } from 'react'
import { ConciergeBell, PawPrint, Scissors, Pencil, Trash2, Plus } from 'lucide-react'
import DashboardCard from './DashboardCard.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { isoDay } from '../utils/localStore.js'
import { SOP_ITEMS, SOP_ROLES, readLocalSopDay } from '../utils/operationsStore.js'
import { listSopCompletions, listSopItems, createSopItem, updateSopItem, deactivateSopItem } from '../services/sopService.js'
import { listAccounts } from '../services/accountsService.js'

const SHIFTS = ['Opening', 'During shift', 'Closing']
const toRow = (row) => ({ id: row.item_id, shift: row.shift, text: row.text })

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
  // GAP FIX: task content (which items exist) used to be the hardcoded
  // SOP_ITEMS constant -- now the real managed list, fetched once (no role
  // filter returns every active task across all 3 roles) and grouped
  // client-side, same shape SOP_ITEMS already had so rate()/the items list
  // below work unchanged.
  const [itemsByRole, setItemsByRole] = useState(() => (token ? { frontdesk: [], pet_attendant: [], pet_groomer: [] } : SOP_ITEMS))
  const refetchItems = () => {
    if (!token) return
    listSopItems({ token })
      .then((res) => {
        if (!res?.success || !Array.isArray(res.data)) return
        const grouped = { frontdesk: [], pet_attendant: [], pet_groomer: [] }
        res.data.map(toRow).forEach((row, i) => {
          const role = res.data[i].role
          if (grouped[role]) grouped[role].push(row)
        })
        setItemsByRole(grouped)
      })
      .catch(() => {})
  }
  useEffect(refetchItems, [token])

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
    const items = itemsByRole[roleKey] || []
    const completions = completionsFor(day)
    if (!items.length) return 0
    const done = items.filter((item) => completions[item.id]).length
    return Math.round((done / items.length) * 100)
  }
  const weekRate = (roleKey) => Math.round(days.reduce((sum, d) => sum + rate(roleKey, d), 0) / days.length)

  const items = itemsByRole[selectedRole] || []
  const selectedCompletions = completionsFor(selectedDay)

  // ─── Manager/BO task editor (add/edit/remove) ───
  const [showItemModal, setShowItemModal] = useState(false)
  const [editingItemId, setEditingItemId] = useState(null)
  const [itemShift, setItemShift] = useState('Opening')
  const [itemText, setItemText] = useState('')
  const [itemError, setItemError] = useState('')
  const [savingItem, setSavingItem] = useState(false)

  const openAddItem = () => { setEditingItemId(null); setItemShift('Opening'); setItemText(''); setItemError(''); setShowItemModal(true) }
  const openEditItem = (item) => { setEditingItemId(item.id); setItemShift(item.shift); setItemText(item.text); setItemError(''); setShowItemModal(true) }

  const saveItem = async () => {
    if (!itemText.trim()) { setItemError('Please enter the task text.'); return }
    setSavingItem(true)
    setItemError('')
    try {
      const res = editingItemId
        ? await updateSopItem({ token, item_id: editingItemId, shift: itemShift, text: itemText.trim() })
        : await createSopItem({ token, role: selectedRole, shift: itemShift, text: itemText.trim() })
      if (!res?.success) { setItemError(res?.message || 'Could not save this task. Please try again.'); return }
      setShowItemModal(false)
      refetchItems()
    } catch (err) {
      setItemError(err?.message || 'Could not save this task. Please try again.')
    } finally {
      setSavingItem(false)
    }
  }

  const removeItem = (item) => {
    if (!window.confirm(`Remove "${item.text}"? Past compliance history for it is kept.`)) return
    deactivateSopItem({ token, item_id: item.id })
      .then((res) => { if (res?.success) refetchItems(); else alert(res?.message || 'Could not remove this task.') })
      .catch((err) => alert(err?.message || 'Could not remove this task.'))
  }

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
        .sop-comp__assignment-note { color: var(--text-light); font-size: .82rem; line-height: 1.5; margin: 0 0 .85rem; padding: .7rem .8rem; border-radius: var(--radius-sm); background: #f3f7f6; }
        .sop-comp__item-right { display: flex; align-items: center; gap: .4rem; flex-shrink: 0; }
        .sop-comp__add-btn { display: inline-flex; align-items: center; gap: .3rem; border: none; background: var(--teal); color: #fff; border-radius: 999px; padding: .4rem .8rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .sop-comp__icon-btn { display: inline-flex; align-items: center; justify-content: center; width: 26px; height: 26px; border: 1px solid var(--border); background: var(--white); color: var(--teal); border-radius: 7px; cursor: pointer; }
        .sop-comp__icon-btn:hover { border-color: var(--teal); }
        .sop-comp__icon-btn--danger { color: #c62828; }
        .sop-comp__icon-btn--danger:hover { border-color: #c62828; }
        .sop-comp__modal { position: fixed; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 1rem; }
        .sop-comp__modal-card { background: var(--white); border-radius: var(--radius-md); padding: 1.4rem; width: 100%; max-width: 420px; }
        .sop-comp__modal-card h3 { margin: 0 0 1rem; color: var(--teal); }
        .sop-comp__field { margin-bottom: .9rem; }
        .sop-comp__field label { display: block; font-size: .8rem; font-weight: 700; color: var(--text); margin-bottom: .35rem; }
        .sop-comp__field textarea { width: 100%; box-sizing: border-box; padding: .6rem .75rem; border-radius: 9px; border: 1px solid var(--border); font: inherit; font-size: .9rem; resize: vertical; min-height: 70px; }
        .sop-comp__modal-actions { display: flex; justify-content: flex-end; gap: .4rem; margin-top: 1.1rem; }
        .sop-comp__cancel-btn { padding: .55rem 1rem; background: var(--cream); color: var(--text); border: none; border-radius: 999px; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .sop-comp__save-btn { padding: .55rem 1rem; background: var(--teal); color: #fff; border: none; border-radius: 999px; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .sop-comp__save-btn:disabled { opacity: .55; cursor: not-allowed; }
        .sop-comp__error { color: #c62828; font-size: .82rem; margin: .5rem 0 0; }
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
        <DashboardCard
          title={`${SOP_ROLES[selectedRole]} — ${formatDay(selectedDay)}`}
          headerRight={<button type="button" className="sop-comp__add-btn" onClick={openAddItem}><Plus size={14} /> Add Task</button>}
        >
          <p className="sop-comp__assignment-note" role="note">
            These active tasks are required for the {SOP_ROLES[selectedRole]} role. Adding a task here assigns it to that role. Completion is shared per task and day; incomplete items are flagged for compliance review without blocking other work.
          </p>
          <div className="sop-comp__items">
            {items.length === 0 && <p className="sop-comp__note" style={{ margin: 0 }}>No tasks yet for this role.</p>}
            {items.map((item) => {
              const done = selectedCompletions[item.id]
              return (
                <div key={item.id} className="sop-comp__item">
                  <span><span className="sop-comp__shift">{item.shift}</span>{item.text}</span>
                  <span className="sop-comp__item-right">
                    {done
                      ? <span className="sop-comp__done">✓ {nameById[done.by] || done.by} · {formatTime(done.at)}</span>
                      : <span className="sop-comp__missed">{selectedDay === isoDay(0) ? 'Not yet' : 'Missed'}</span>}
                    <button type="button" className="sop-comp__icon-btn" onClick={() => openEditItem(item)} aria-label={`Edit ${item.text}`}><Pencil size={13} /></button>
                    <button type="button" className="sop-comp__icon-btn sop-comp__icon-btn--danger" onClick={() => removeItem(item)} aria-label={`Remove ${item.text}`}><Trash2 size={13} /></button>
                  </span>
                </div>
              )
            })}
          </div>
        </DashboardCard>
      </div>

      {showItemModal && (
        <div className="sop-comp__modal" onClick={() => setShowItemModal(false)}>
          <div className="sop-comp__modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{editingItemId ? 'Edit Task' : `Add Task — ${SOP_ROLES[selectedRole]}`}</h3>
            <div className="sop-comp__field">
              <label>Shift</label>
              <CustomSelect value={itemShift} options={SHIFTS} onChange={setItemShift} hidePlaceholderOption />
            </div>
            <div className="sop-comp__field">
              <label>Task</label>
              <textarea value={itemText} onChange={(e) => setItemText(e.target.value)} placeholder="e.g. Count opening cash float and record it" />
            </div>
            {itemError && <p className="sop-comp__error">{itemError}</p>}
            <div className="sop-comp__modal-actions">
              <button type="button" className="sop-comp__cancel-btn" onClick={() => setShowItemModal(false)}>Cancel</button>
              <button type="button" className="sop-comp__save-btn" disabled={savingItem} onClick={saveItem}>
                {savingItem ? 'Saving...' : editingItemId ? 'Save Changes' : 'Add Task'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default SopCompliancePage
