import { useState } from 'react'
import DashboardCard from './DashboardCard.jsx'
import DashboardTable from './DashboardTable.jsx'
import StatusBadge from './StatusBadge.jsx'
import MetricCard from './MetricCard.jsx'
import { Boxes, ClipboardList, PackageCheck, TriangleAlert, Truck } from 'lucide-react'

const formatDate = (date) => (date
  ? new Date(`${String(date).slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  : '—')

const TALLY_COLORS = {
  'Awaiting Delivery': { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b' },
  Complete: { bg: '#e6f6e8', color: '#2e7d32' },
  'Short Delivery': { bg: '#ffebee', color: '#c62828' },
  'Over Delivery': { bg: '#e3f2fd', color: '#1565c0' },
  Rejected: { bg: 'rgba(200,200,200,0.2)', color: '#777' },
}

const tallyStatus = (row) => {
  if (row.requestStatus === 'Rejected') return 'Rejected'
  if (row.received == null) return 'Awaiting Delivery'
  if (row.received === row.requested) return 'Complete'
  return row.received < row.requested ? 'Short Delivery' : 'Over Delivery'
}

const FILTERS = ['All', 'Awaiting Delivery', 'Short Delivery', 'Over Delivery', 'Complete']

// Purchase request quantities vs what the delivery slip says was received,
// built from the purchase request / delivery slip Frontdesk records on each
// inventory item.
const InventoryDeliveryTallyPage = ({ inventory = [] }) => {
  const [filter, setFilter] = useState('All')

  const rows = inventory
    .filter((item) => item.purchaseRequest)
    .map((item) => {
      const row = {
        id: item.id,
        name: item.name,
        unit: item.unit || 'pcs',
        category: item.itemType || item.category,
        prId: item.purchaseRequest.id,
        requested: Number(item.purchaseRequest.quantityRequested) || 0,
        requestedBy: item.purchaseRequest.requestedBy,
        dateRequested: item.purchaseRequest.dateRequested,
        requestStatus: item.purchaseRequest.status,
        drId: item.deliverySlip?.id,
        received: item.deliverySlip ? Number(item.deliverySlip.quantityReceived) || 0 : null,
        supplier: item.deliverySlip?.supplier,
        dateDelivered: item.deliverySlip?.dateDelivered,
      }
      return { ...row, status: tallyStatus(row) }
    })
    .sort((a, b) => String(b.dateRequested).localeCompare(String(a.dateRequested)))

  const count = (status) => rows.filter((r) => r.status === status).length
  const totalRequested = rows.filter((r) => r.status !== 'Rejected').reduce((s, r) => s + r.requested, 0)
  const totalReceived = rows.reduce((s, r) => s + (r.received || 0), 0)
  const visible = filter === 'All' ? rows : rows.filter((r) => r.status === filter)

  return (
    <>
      <style>{`
        .inv-tally__stats { display: grid; grid-template-columns: repeat(5, 1fr); gap: .75rem; margin-bottom: 1.25rem; }
        .inv-tally__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .85rem 1rem; }
        .inv-tally__stat-value { font-size: 1.4rem; font-weight: 800; color: var(--teal); }
        .inv-tally__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .inv-tally__filters { display: flex; gap: .45rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .inv-tally__filter { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .35rem .85rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .inv-tally__filter--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .inv-tally__name { font-weight: 600; color: var(--text); }
        .inv-tally__sub { display: block; font-size: .75rem; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 210px; }
        .inv-tally__table td { white-space: nowrap; vertical-align: middle; }
        .inv-tally__table td:first-child { white-space: normal; min-width: 180px; }
        .inv-tally__table .status-badge { white-space: nowrap; }
        .inv-tally__stats .metric-card { padding: 1rem; gap: .75rem; }
        .inv-tally__variance--short { color: #c62828; font-weight: 700; }
        .inv-tally__variance--over { color: #1565c0; font-weight: 700; }
        @media (max-width: 1000px) { .inv-tally__stats { grid-template-columns: repeat(2, 1fr); } }
      `}</style>

      <div className="inv-tally__stats">
        <MetricCard label="Purchase Requests" value={rows.length} iconType="node" iconColor="blue" icon={<ClipboardList size={22} />} />
        <MetricCard label="Awaiting Delivery" value={count('Awaiting Delivery')} iconType="node" iconColor="yellow" icon={<Truck size={22} />} />
        <MetricCard label="Delivery Mismatches" value={count('Short Delivery') + count('Over Delivery')} iconType="node" iconColor="red" icon={<TriangleAlert size={22} />} />
        <MetricCard label="Completed" value={count('Complete')} iconType="node" iconColor="green" icon={<PackageCheck size={22} />} />
        <MetricCard label="Units Delivered / Requested" value={`${totalReceived}/${totalRequested}`} iconType="node" iconColor="purple" icon={<Boxes size={22} />} />
      </div>

      <DashboardCard title="Requested vs Delivered">
        <div className="inv-tally__filters">
          {FILTERS.map((f) => (
            <button key={f} type="button" className={`inv-tally__filter ${filter === f ? 'inv-tally__filter--active' : ''}`} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <div className="inv-tally__table">
        <DashboardTable
          columns={['Item', 'Purchase Request', 'Requested', 'Delivery Slip', 'Delivered', 'Difference', 'Status']}
          data={visible}
          renderRow={(r) => {
            const diff = r.received == null ? null : r.received - r.requested
            return (
              <>
                <td><span className="inv-tally__name">{r.name}</span><span className="inv-tally__sub">{r.category}</span></td>
                <td>{r.prId}<span className="inv-tally__sub">{formatDate(r.dateRequested)} · {r.requestedBy || '—'}</span></td>
                <td>{r.requested} {r.unit}</td>
                <td>{r.drId || '—'}<span className="inv-tally__sub" title={r.supplier || undefined}>{r.dateDelivered ? `${formatDate(r.dateDelivered)} · ${r.supplier || ''}` : 'Not delivered yet'}</span></td>
                <td>{r.received == null ? '—' : `${r.received} ${r.unit}`}</td>
                <td>
                  {diff == null || diff === 0
                    ? '—'
                    : <span className={diff < 0 ? 'inv-tally__variance--short' : 'inv-tally__variance--over'}>{diff > 0 ? '+' : ''}{diff} {r.unit}</span>}
                </td>
                <td><StatusBadge status={r.status} colorOverride={TALLY_COLORS[r.status]} /></td>
              </>
            )
          }}
        />
        </div>
      </DashboardCard>
    </>
  )
}

export default InventoryDeliveryTallyPage
