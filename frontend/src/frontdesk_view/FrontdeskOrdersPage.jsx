import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { updateOrderStatus } from '../services/shopService.js'

// GAP FIX, 2026-12-01: PATCH shop/orders/:order_id/status existed on the
// backend (role-gated to Business Owner/Front Desk) with zero real
// Frontend caller -- staff had no screen to view orders OR update them.
// This is that screen. delivery_notes (a manually-recordable courier/
// tracking reference -- distinct from inventory.delivery_slips, which is
// supplier restocking, not customer shop orders) is edited here too,
// independent of status.
export const toClientOrder = (o) => ({
  id: o.order_id,
  date: o.created_at,
  customer: o.owner_name || 'Customer',
  customerEmail: o.owner_email || '',
  items: (o.items || []).map((i) => ({ name: i.product?.name || `Item ID: ${i.item_id}`, quantity: i.quantity })),
  deliveryMethod: o.delivery_method,
  total: o.total,
  status: o.status,
  paymentStatus: o.payment_status,
  deliveryNotes: o.delivery_notes || '',
})

const STATUS_OPTIONS = ['pending', 'confirmed', 'ready', 'completed', 'cancelled']
const STATUS_FILTERS = ['All', ...STATUS_OPTIONS]
const PER_PAGE = 10

const formatDate = (date) => {
  if (!date) return '—'
  const parsed = new Date(date)
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

// readOnly: Manager / Business Owner oversight (no status/notes edits)
const FrontdeskOrdersPage = ({ orders, token, readOnly = false, onOrdersChanged }) => {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null) // { id, status, notes }
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return orders.filter((o) => {
      if (statusFilter !== 'All' && o.status !== statusFilter) return false
      if (!term) return true
      return [o.customer, o.customerEmail, o.deliveryNotes].some((v) => String(v || '').toLowerCase().includes(term))
    })
  }, [orders, search, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const startEdit = (order) => {
    setSaveError('')
    setEditing({ id: order.id, status: order.status, notes: order.deliveryNotes })
  }

  const saveEdit = () => {
    if (!editing) return
    setSaving(true)
    setSaveError('')
    updateOrderStatus({ token, order_id: editing.id, status: editing.status, delivery_notes: editing.notes })
      .then((res) => {
        if (res?.success) {
          setEditing(null)
          onOrdersChanged?.()
        } else {
          setSaveError(res?.message || 'Could not update this order. Please try again.')
        }
      })
      .catch((err) => setSaveError(err?.message || 'Could not update this order. Please try again.'))
      .finally(() => setSaving(false))
  }

  return (
    <DashboardCard title="Orders">
      <style>{`
        .fo-toolbar { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1rem; }
        .fo-search { flex: 1; min-width: 180px; border: 1.5px solid var(--border); border-radius: 8px; padding: 0.55rem 0.8rem; font: inherit; font-size: 0.88rem; }
        .fo-items { font-size: 0.85rem; color: var(--text-light); }
        .fo-notes { font-size: 0.82rem; color: var(--text-light); max-width: 220px; }
        .fo-edit-row { display: flex; flex-direction: column; gap: 0.4rem; min-width: 220px; }
        .fo-edit-row input { border: 1.5px solid var(--border); border-radius: 6px; padding: 0.4rem 0.6rem; font: inherit; font-size: 0.82rem; }
        .fo-actions { display: flex; gap: 0.4rem; }
        .fo-btn { border: 1.5px solid var(--teal); background: var(--teal); color: #fff; border-radius: 999px; padding: 0.4rem 0.9rem; font: inherit; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
        .fo-btn.ghost { background: none; color: var(--teal); }
        .fo-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .fo-error { color: #c62828; font-size: 0.78rem; font-weight: 600; }
        .fo-pagination { display: flex; justify-content: center; gap: 0.5rem; margin-top: 1rem; }
      `}</style>

      <div className="fo-toolbar">
        <input
          className="fo-search"
          type="text"
          placeholder="Search customer or delivery note"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
        />
        <CustomSelect value={statusFilter} options={STATUS_FILTERS} onChange={(v) => { setStatusFilter(v); setPage(1) }} hidePlaceholderOption />
      </div>

      <DashboardTable
        columns={['Date', 'Customer', 'Items', 'Total', 'Delivery', 'Status', 'Delivery Notes', readOnly ? null : 'Actions'].filter(Boolean)}
        data={paginated}
        emptyMessage="No orders match your search/filter."
        renderRow={(order) => {
          const isEditing = editing?.id === order.id
          return (
            <>
              <td>{formatDate(order.date)}</td>
              <td>{order.customer}</td>
              <td className="fo-items">{order.items.map((i) => `${i.name} (${i.quantity}x)`).join(', ') || '—'}</td>
              <td>₱{Number(order.total).toLocaleString()}</td>
              <td style={{ textTransform: 'capitalize' }}>{order.deliveryMethod}</td>
              <td>
                {isEditing ? (
                  <CustomSelect value={editing.status} options={STATUS_OPTIONS} onChange={(v) => setEditing((prev) => ({ ...prev, status: v }))} hidePlaceholderOption />
                ) : (
                  <StatusBadge status={order.status} />
                )}
              </td>
              <td>
                {isEditing ? (
                  <div className="fo-edit-row">
                    <input
                      type="text"
                      placeholder="e.g. Lalamove, rider Juan, ref #4821"
                      value={editing.notes}
                      onChange={(e) => setEditing((prev) => ({ ...prev, notes: e.target.value }))}
                    />
                    {saveError && <span className="fo-error">{saveError}</span>}
                  </div>
                ) : (
                  <span className="fo-notes">{order.deliveryNotes || '—'}</span>
                )}
              </td>
              {!readOnly && (
                <td>
                  {isEditing ? (
                    <div className="fo-actions">
                      <button type="button" className="fo-btn ghost" onClick={() => setEditing(null)} disabled={saving}>Cancel</button>
                      <button type="button" className="fo-btn" onClick={saveEdit} disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
                    </div>
                  ) : (
                    <button type="button" className="fo-btn ghost" onClick={() => startEdit(order)}>Update</button>
                  )}
                </td>
              )}
            </>
          )
        }}
      />

      {totalPages > 1 && (
        <div className="fo-pagination">
          <button type="button" className="fo-btn ghost" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
          <span>Page {page} of {totalPages}</span>
          <button type="button" className="fo-btn ghost" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
        </div>
      )}
    </DashboardCard>
  )
}

export default FrontdeskOrdersPage
