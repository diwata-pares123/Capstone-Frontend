import { useState, useEffect } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { buildGroomerSupplies, getGroomerSupplyDetails, updateGroomerSupply, groomerSupplyStatus, subscribeToGrooming } from '../utils/groomingStore.js'
import { formatStock } from '../data/inventoryData.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { CustomSelect } from '../components/PetFormFields.jsx'

const CONDITIONS = ['Good', 'Needs Maintenance', 'Damaged']
const CONDITION_COLORS = {
  Good: { bg: '#e6f6e8', color: '#2e7d32' },
  'Needs Maintenance': { bg: '#fff3e0', color: '#ef6c00' },
  Damaged: { bg: '#ffebee', color: '#c62828' },
}

// Pet Groomer's own supplies — used during grooming, never sold in the shop.
// Consumables are used up (shampoo, wipes); equipment is reused (clippers,
// dryers) and tracked by condition instead of stock running out.
const GroomerInventoryView = ({ userName, role, inventory = [], onAdjustInventoryStock }) => {
  const [section, setSection] = useState('consumable')
  const [details, setDetails] = useState(getGroomerSupplyDetails)
  const supplies = buildGroomerSupplies(inventory, details)

  useEffect(() => subscribeToGrooming(() => setDetails(getGroomerSupplyDetails())), [])

  const consumables = supplies.filter((s) => s.kind === 'consumable')
  const equipment = supplies.filter((s) => s.kind === 'equipment')
  const lowCount = consumables.filter((s) => groomerSupplyStatus(s) !== 'In Stock').length
  const attentionCount = equipment.filter((s) => s.condition !== 'Good').length

  const log = (action, details) => logAuditEvent({ role, actor: userName, module: 'Grooming Inventory', action, details })

  const consumeOne = (item) => {
    if (item.stock <= 0) return
    onAdjustInventoryStock(item.id, -1)
    log('Used grooming supply', `${item.name} (${formatStock(item.stock - 1, item.unit)} left)`)
  }

  const requestRestock = (item) => {
    updateGroomerSupply(item.id, { restockRequestedAt: new Date().toISOString(), restockRequestedBy: userName })
    log('Requested restock', item.name)
  }

  const setCondition = (item, condition) => {
    updateGroomerSupply(item.id, { condition })
    log('Updated equipment condition', `${item.name} → ${condition}`)
  }

  return (
    <>
      <style>{`
        .groomer-inv__intro { color: var(--text-muted); margin: 0 0 1rem; line-height: 1.6; }
        .groomer-inv__tabs { display: flex; gap: .5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .groomer-inv__tab { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .45rem 1rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .groomer-inv__tab--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .groomer-inv__count { display: inline-block; margin-left: .35rem; background: #ef6c00; color: #fff; border-radius: 999px; padding: 0 .45rem; font-size: .72rem; }
        .groomer-inv__actions { display: flex; gap: .4rem; flex-wrap: wrap; align-items: center; }
        .groomer-inv__btn { border: 0; border-radius: 999px; padding: .35rem .75rem; font: inherit; font-size: .75rem; font-weight: 700; cursor: pointer; white-space: nowrap; background: var(--teal); color: #fff; }
        .groomer-inv__btn--ghost { background: #e8f3f3; color: var(--teal); }
        .groomer-inv__btn:disabled { opacity: .45; cursor: not-allowed; }
        .groomer-inv__requested { font-size: .75rem; color: #1565c0; font-weight: 600; }
        .groomer-inv__select { min-width: 190px; text-align: left; }
      `}</style>

      <DashboardCard title="Grooming Supplies (Not for Sale)">
        <p className="groomer-inv__intro">Supplies used during grooming sessions only. Shop items are managed separately by Front Desk.</p>
        <div className="groomer-inv__tabs">
          <button type="button" className={`groomer-inv__tab ${section === 'consumable' ? 'groomer-inv__tab--active' : ''}`} onClick={() => setSection('consumable')}>
            Consumables{lowCount > 0 && <span className="groomer-inv__count">{lowCount}</span>}
          </button>
          <button type="button" className={`groomer-inv__tab ${section === 'equipment' ? 'groomer-inv__tab--active' : ''}`} onClick={() => setSection('equipment')}>
            Tools &amp; Equipment{attentionCount > 0 && <span className="groomer-inv__count">{attentionCount}</span>}
          </button>
        </div>

        {section === 'consumable' && (
          <DashboardTable
            columns={['Item', 'Stock', 'Reorder At', 'Status', 'Actions']}
            data={consumables}
            renderRow={(item) => (
              <>
                <td>{item.name}</td>
                <td>{formatStock(item.stock, item.unit)}</td>
                <td>{formatStock(item.lowStockThreshold, item.unit)}</td>
                <td><StatusBadge status={groomerSupplyStatus(item)} /></td>
                <td>
                  <div className="groomer-inv__actions">
                    <button type="button" className="groomer-inv__btn" disabled={item.stock <= 0} onClick={() => consumeOne(item)}>Use 1</button>
                    {item.restockRequestedAt ? (
                      <span className="groomer-inv__requested">Restock requested</span>
                    ) : (
                      <button type="button" className="groomer-inv__btn groomer-inv__btn--ghost" onClick={() => requestRestock(item)}>Request Restock</button>
                    )}
                  </div>
                </td>
              </>
            )}
          />
        )}

        {section === 'equipment' && (
          <DashboardTable
            columns={['Item', 'Quantity', 'Condition', 'Update Condition']}
            data={equipment}
            renderRow={(item) => (
              <>
                <td>{item.name}</td>
                <td>{formatStock(item.stock, item.unit)}</td>
                <td><StatusBadge status={item.condition} colorOverride={CONDITION_COLORS[item.condition]} /></td>
                <td>
                  <CustomSelect
                    variant="compact"
                    className="groomer-inv__select"
                    ariaLabel={`Condition of ${item.name}`}
                    value={item.condition}
                    options={CONDITIONS}
                    onChange={(condition) => setCondition(item, condition)}
                    hidePlaceholderOption
                  />
                </td>
              </>
            )}
          />
        )}
      </DashboardCard>
    </>
  )
}

export default GroomerInventoryView
