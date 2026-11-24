import { useState, useEffect } from 'react'
import { AlertTriangle, CheckCircle2, PackageOpen, Scissors, Search, Send, Minus, Wrench } from 'lucide-react'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { AI_INVENTORY_CSS, Pager } from './AttendantInventoryView.jsx'
import { groomerSupplyStatus } from '../utils/groomingStore.js'
import { listGroomingSupplies, useGroomingSupply, requestGroomingRestock, setGroomingSupplyCondition, toClientGroomingSupply, groomingSuppliesFromInventory } from '../services/groomingSupplyService.js'
import { setPurchaseRequest } from '../services/inventoryService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { isoDay } from '../utils/localStore.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

const CONDITIONS = ['Good', 'Needs Maintenance', 'Damaged']

// Filter chips, following the Grooming sheet's own sections
const GROUPS = [
  { key: 'Hydra', label: 'Hydra', color: '#1e7fd6', bg: '#e5f1fc' },
  { key: 'Hyponic', label: 'Hyponic', color: '#7b4fd6', bg: '#f0eafc' },
  { key: 'Scissors', label: 'Scissors', color: '#0b7f84', bg: '#e1f3f3' },
  { key: 'Blade', label: 'Blades', color: '#d9731a', bg: '#fff0e2' },
]
// Item tag in its section's color (Soap & Cleaner keeps the neutral teal)
const groupTagStyle = (sub) => {
  const g = GROUPS.find((x) => x.key === sub)
  return g ? { color: g.color, background: g.bg } : { color: 'var(--teal)', background: '#e8f3f3' }
}
const CONDITION_COLORS = {
  Good: { bg: '#e6f6e8', color: '#2e7d32' },
  'Needs Maintenance': { bg: '#fff3e0', color: '#ef6c00' },
  Damaged: { bg: '#ffebee', color: '#c62828' },
}

// GAP FIX: this used to be entirely local (groomingStore's SUPPLIES_KEY) --
// a used-up consumable or an equipment condition change on one browser was
// invisible everywhere else. Real GET /inventory/grooming-supplies +
// PATCH .../use, .../request-restock, .../condition are now wired in
// (backend seeded the real catalog from this file's own former DEMO_SUPPLIES
// list, confirmed live field-for-field, so zero remapping of names/units/
// thresholds was needed beyond snake_case -> camelCase).
//
// Pet Groomer's own supplies — used during grooming, never sold in the shop.
// Consumables are used up (shampoo, wipes); equipment is reused (clippers,
// dryers) and tracked by condition instead of stock running out.
const GroomerInventoryView = ({ userName, role, token, inventory = [], onAdjustInventoryStock, onUpdateInventoryItem }) => {
  const [section, setSection] = useState('consumable')
  const [search, setSearch] = useState('')
  const [group, setGroup] = useState('all')
  const [page, setPage] = useState(1)
  useEffect(() => { setPage(1) }, [section, search, group])
  // null = no backend list (demo sign-in, server down or empty): the
  // grooming items from the shared inventory are used instead
  const [apiSupplies, setApiSupplies] = useState(null)
  const [suppliesLoading, setSuppliesLoading] = useState(true)

  const refetch = () => {
    if (!token) { setSuppliesLoading(false); return }
    setSuppliesLoading(true)
    listGroomingSupplies({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data) && res.data.length) setApiSupplies(res.data.map(toClientGroomingSupply)) })
      .catch(() => {})
      .finally(() => setSuppliesLoading(false))
  }
  useEffect(() => { refetch() }, [token])

  // GAP FIX: same PAWBOT_DATA_CHANGED_EVENT already wired elsewhere -- a
  // chat-used/requested/condition-changed grooming supply left an
  // already-open Groomer Inventory tab reading its own stale fetch.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const supplies = token && suppliesLoading ? [] : (apiSupplies || groomingSuppliesFromInventory(inventory))

  const consumables = supplies.filter((s) => s.kind === 'consumable')
  const equipment = supplies.filter((s) => s.kind === 'equipment')
  const lowCount = consumables.filter((s) => groomerSupplyStatus(s) !== 'In Stock').length
  const attentionCount = equipment.filter((s) => s.condition !== 'Good').length

  const log = (action, details) => logAuditEvent({ role, actor: userName, module: 'Grooming Inventory', action, details })

  const consumeOne = (item) => {
    if (item.stock <= 0) return
    if (item.fromInventory) {
      onAdjustInventoryStock?.(item.id, -1)
      log('Used grooming supply', `${item.name} (${item.stock - 1} ${item.unit} left)`)
      return
    }
    useGroomingSupply({ token, supply_id: item.id })
      .then(() => { refetch(); log('Used grooming supply', `${item.name} (${item.stock - 1} ${item.unit} left)`) })
      .catch(() => {})
  }

  const requestRestock = (item) => {
    if (item.fromInventory) {
      // Filed as a purchase request on the inventory item, so Frontdesk,
      // Manager and Business Owner see it on their Inventory pages
      setPurchaseRequest({
        token,
        item_id: item.id,
        quantity_requested: Math.max(1, item.lowStockThreshold * 2 - item.stock),
        requested_by: userName || 'Pet Groomer',
        date_requested: isoDay(0),
        notes: 'Restock requested from the Groomer Inventory tab',
        status: 'Pending',
      })
        .then((res) => {
          const r = res?.data
          if (!res?.success || !r) return
          onUpdateInventoryItem?.(item.id, { purchaseRequest: { id: r.request_id, quantityRequested: r.quantity_requested, requestedBy: r.requested_by, dateRequested: r.date_requested, status: r.status || 'Pending', notes: r.notes || '' } })
          log('Requested restock', item.name)
          // GAP FIX: the real backend already fires its own new-purchase-request
          // notification to Manager/Business Owner for this -- this local one
          // only ever reached the groomer's own browser.
        })
        .catch(() => {})
      return
    }
    requestGroomingRestock({ token, supply_id: item.id })
      .then(() => { refetch(); log('Requested restock', item.name) })
      .catch(() => {})
  }

  const setCondition = (item, condition) => {
    if (item.fromInventory) {
      onUpdateInventoryItem?.(item.id, { condition })
      log('Updated equipment condition', `${item.name} → ${condition}`)
      return
    }
    setGroomingSupplyCondition({ token, supply_id: item.id, condition })
      .then(() => { refetch(); log('Updated equipment condition', `${item.name} → ${condition}`) })
      .catch(() => {})
  }

  const STATUS_COLOR = { 'In Stock': '#2e7d32', 'Low Stock': '#ef6c00', 'Out of Stock': '#c62828' }
  const term = search.trim().toLowerCase()
  const sectionItems = section === 'consumable' ? consumables : equipment
  // Only the chips this tab has items for (Hydra/Hyponic are supplies,
  // Blades are tools; Scissors has both)
  const groups = GROUPS.filter((g) => sectionItems.some((s) => s.subcategory === g.key))
  const activeGroup = groups.some((g) => g.key === group) ? group : 'all'
  const list = sectionItems
    .filter((s) => activeGroup === 'all' || s.subcategory === activeGroup)
    .filter((s) => !term || s.name.toLowerCase().includes(term) || String(s.subcategory || '').toLowerCase().includes(term))
  const PAGE_SIZE = section === 'consumable' ? 10 : 8
  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE))
  const pageNow = Math.min(page, pages)
  const paged = list.slice((pageNow - 1) * PAGE_SIZE, pageNow * PAGE_SIZE)
  const goodCount = equipment.filter((s) => s.condition === 'Good').length

  return (
    <div className="ai-root">
      <style>{AI_INVENTORY_CSS}</style>
      <style>{`
        .gi-row { grid-template-columns: minmax(0, 1.4fr) 150px minmax(0, 1.3fr) 200px; }
        .gi-row.ai-row--head span:last-child { text-align: right; }
        .gi-row .gi-actions { display: flex; gap: .4rem; justify-content: flex-end; flex-wrap: wrap; }
        .gi-row .gi-actions .ai-btn { white-space: nowrap; padding: .28rem .6rem; font-size: .7rem; gap: .3rem; border-width: 1px; }
        .gi-cond { display: grid; grid-template-columns: repeat(3, 1fr); gap: .35rem; }
        .gi-cond button { border: 1.5px solid var(--border); background: var(--white); border-radius: 8px; padding: .4rem .3rem; font: inherit; font-size: .7rem; font-weight: 700; color: var(--text-light); cursor: pointer; }
        .gi-cond button.on { color: #fff; }
        .gi-qty { font-size: .82rem; color: var(--text-light); }
        .gi-qty strong { color: var(--text); font-size: 1.05rem; }
        @media (max-width: 900px) {
          .gi-row { grid-template-columns: 1fr auto; }
          .gi-row .ai-level { grid-column: 1 / -1; grid-row: 2; }
          .gi-row .gi-actions { grid-column: 1 / -1; justify-content: flex-start; }
        }
      `}</style>

      {/* Summary */}
      <div className="ai-summary">
        <button type="button" className="ai-stat" onClick={() => setSection('consumable')}>
          <div className="ai-stat-icon" style={{ background: '#e8f3f3', color: 'var(--teal)' }}><PackageOpen size={22} /></div>
          <div><strong>{consumables.length}</strong><span>Grooming supplies</span></div>
        </button>
        <button type="button" className="ai-stat" onClick={() => setSection('consumable')}>
          <div className="ai-stat-icon" style={{ background: '#fff3e0', color: '#ef6c00' }}><AlertTriangle size={22} /></div>
          <div><strong>{lowCount}</strong><span>Supplies low / out</span></div>
        </button>
        <button type="button" className="ai-stat" onClick={() => setSection('equipment')}>
          <div className="ai-stat-icon" style={{ background: '#e6f6e8', color: '#2e7d32' }}><CheckCircle2 size={22} /></div>
          <div><strong>{goodCount}</strong><span>Tools in good condition</span></div>
        </button>
        <button type="button" className="ai-stat" onClick={() => setSection('equipment')}>
          <div className="ai-stat-icon" style={{ background: '#fce8f0', color: '#cc3f78' }}><Wrench size={22} /></div>
          <div><strong>{attentionCount}</strong><span>Tools needing repair</span></div>
        </button>
      </div>

      {/* Toolbar */}
      <div className="ai-toolbar">
        <div className="ai-seg" role="tablist">
          <button type="button" role="tab" aria-selected={section === 'consumable'} className={section === 'consumable' ? 'active' : ''} onClick={() => setSection('consumable')}>
            <PackageOpen size={16} /> Consumables
          </button>
          <button type="button" role="tab" aria-selected={section === 'equipment'} className={section === 'equipment' ? 'active' : ''} onClick={() => setSection('equipment')}>
            <Scissors size={16} /> Tools &amp; Equipment
          </button>
        </div>
        <div className="ai-filters">
          {groups.length > 0 && (
            <>
              <button type="button" className={`ai-chip ${activeGroup === 'all' ? 'active' : ''}`} onClick={() => setGroup('all')}>All</button>
              {groups.map((g) => (
                <button
                  key={g.key}
                  type="button"
                  className={`ai-chip ${activeGroup === g.key ? 'active' : ''}`}
                  style={activeGroup === g.key ? { background: g.color, borderColor: g.color } : undefined}
                  onClick={() => setGroup(g.key)}
                >
                  <span className="ai-dot" style={{ background: activeGroup === g.key ? '#fff' : g.color }} />{g.label}
                </button>
              ))}
            </>
          )}
          <label className="ai-search">
            <Search size={15} color="var(--text-muted)" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />
          </label>
        </div>
      </div>

      {section === 'consumable' && (
        <div className="ai-panel">
          <div className="ai-panel-head">
            <div>
              <h3>Consumables</h3>
              <p className="ai-muted">Supplies used up during grooming. Tap Use 1 each time you open one; running low? Request a restock and Frontdesk, the Manager and the Business Owner are notified.</p>
            </div>
          </div>
          {paged.length === 0 ? (
            <p className="ai-empty">No supplies match your filter.</p>
          ) : (
            <div className="ai-group">
              <div className="ai-row gi-row ai-row--head" aria-hidden="true">
                <span>Item</span><span>Type</span><span>Stock</span><span>Actions</span>
              </div>
              {paged.map((item) => {
                const status = groomerSupplyStatus(item)
                const pct = Math.min(100, (item.stock / Math.max(1, (item.lowStockThreshold || 1) * 2.5)) * 100)
                return (
                  <div key={item.id} className="ai-row gi-row">
                    <p className="ai-name">{item.name}</p>
                    <span className="ai-tags"><span className="ai-tag" style={groupTagStyle(item.subcategory)}>{item.subcategory || 'Grooming'}</span></span>
                    <div className="ai-level">
                      <div className="ai-level-top">
                        <strong>{item.stock} {item.unit}</strong>
                        <StatusBadge status={status} />
                      </div>
                      <div className="ai-bar"><span style={{ width: `${pct}%`, background: STATUS_COLOR[status] }} /></div>
                    </div>
                    <div className="gi-actions">
                      <button type="button" className="ai-btn ghost" disabled={item.stock <= 0} onClick={() => consumeOne(item)}>
                        <Minus size={13} /> Use 1
                      </button>
                      {item.restockRequestedAt ? (
                        <span className="ai-btn done"><Send size={13} /> Requested</span>
                      ) : (
                        <button type="button" className="ai-btn warn" onClick={() => requestRestock(item)}>
                          <Send size={13} /> Request restock
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
          <Pager page={pageNow} pages={pages} onChange={setPage} />
        </div>
      )}

      {section === 'equipment' && (
        <div className="ai-panel">
          <div className="ai-panel-head">
            <div>
              <h3>Tools &amp; Equipment</h3>
              <p className="ai-muted">Reusable tools are tracked by condition, not used up. Update the condition when a tool needs servicing or breaks.</p>
            </div>
          </div>
          {paged.length === 0 ? (
            <p className="ai-empty">No tools match your filter.</p>
          ) : (
            <div className="ai-cards">
              {paged.map((item) => (
                <div key={item.id} className="ai-card">
                  <div className="ai-card-head">
                    <div>
                      <p className="ai-name">{item.name}</p>
                      <span className="ai-tags"><span className="ai-tag" style={groupTagStyle(item.subcategory)}>{item.subcategory || 'Grooming'}</span></span>
                    </div>
                    <StatusBadge status={item.condition} colorOverride={CONDITION_COLORS[item.condition]} />
                  </div>
                  <div className="gi-qty"><strong>{item.stock}</strong> {item.unit}</div>
                  <div className="gi-cond" role="group" aria-label={`Condition of ${item.name}`}>
                    {CONDITIONS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={item.condition === c ? 'on' : ''}
                        style={item.condition === c ? { background: CONDITION_COLORS[c].color, borderColor: CONDITION_COLORS[c].color } : undefined}
                        onClick={() => item.condition !== c && setCondition(item, c)}
                      >
                        {c === 'Needs Maintenance' ? 'Needs repair' : c}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
          <Pager page={pageNow} pages={pages} onChange={setPage} />
        </div>
      )}
    </div>
  )
}

export default GroomerInventoryView
