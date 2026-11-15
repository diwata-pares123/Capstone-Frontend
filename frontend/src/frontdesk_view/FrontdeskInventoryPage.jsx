import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { CustomSelect, wholeNumbersOnlyKeyDown, numbersOnlyPaste } from '../components/PetFormFields.jsx'
import Toast from '../components/Toast.jsx'
import { notify } from '../utils/notificationStore.js'
import { INVENTORY_CATEGORIES, formatItemCategory, getInventoryStatus, orderInventoryCategories } from '../data/inventoryData.js'
import { USE_LOCAL_INVENTORY, setPurchaseRequest, clearPurchaseRequest, setDelivery, clearDelivery } from '../services/inventoryService.js'

// Maps the real backend's purchase_request/delivery_slip shape (snake_case,
// real ids) to this page's existing local camelCase shape -- same mapping
// FrontdeskView.jsx already does for the initial catalog load, needed again
// here since each mutation's response needs the same treatment.
const mapRequest = (r) => r && {
  id: r.request_id,
  quantityRequested: r.quantity_requested,
  requestedBy: r.requested_by,
  dateRequested: r.date_requested,
  status: r.status,
  notes: r.notes || '',
}
const mapDelivery = (d) => d && {
  id: d.delivery_id,
  quantityReceived: d.quantity_received,
  supplier: d.supplier,
  receivedBy: d.received_by,
  dateDelivered: d.date_delivered,
  status: d.status,
  notes: d.notes || '',
}

const todayISO = () => new Date().toISOString().slice(0, 10)

const daysUntil = (dateStr) => {
  if (!dateStr) return null
  const diff = new Date(dateStr) - new Date(todayISO())
  return Math.round(diff / (1000 * 60 * 60 * 24))
}

const isExpiringSoon = (item) => {
  const days = daysUntil(item.expiryDate)
  return days !== null && days >= 0 && days <= 30
}

const REQUEST_STATUSES = ['Pending', 'Approved', 'Rejected', 'Fulfilled']
const DELIVERY_STATUSES = ['Pending', 'Partial', 'Received']

const emptyRequestForm = { quantityRequested: '', requestedBy: '', dateRequested: '', status: 'Pending', notes: '' }
const capitalize = (s) => (s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : '—')

const emptyDeliveryForm = { quantityReceived: '', supplier: '', receivedBy: '', dateDelivered: '', status: 'Received', notes: '' }
const emptyItemForm = { name: '', category: '', stock: '', unit: '', lowStockThreshold: '', barcode: '', expiryDate: '' }

const FrontdeskInventoryPage = ({ token, inventory, onAddInventoryItem, onUpdateInventoryItem, userName }) => {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [page, setPage] = useState(1)

  const [requestItem, setRequestItem] = useState(null)
  const [requestForm, setRequestForm] = useState(emptyRequestForm)
  const [requestError, setRequestError] = useState('')

  const [deliveryItem, setDeliveryItem] = useState(null)
  const [deliveryForm, setDeliveryForm] = useState(emptyDeliveryForm)
  const [deliveryError, setDeliveryError] = useState('')

  const [isAddItemOpen, setIsAddItemOpen] = useState(false)
  const [itemForm, setItemForm] = useState(emptyItemForm)
  const [itemError, setItemError] = useState('')

  const matchesSearch = (item) => {
    const term = search.toLowerCase().trim()
    if (!term) return true
    return (
      item.name.toLowerCase().includes(term) ||
      (item.barcode || '').toLowerCase().includes(term) ||
      formatItemCategory(item).toLowerCase().includes(term)
    )
  }

  const categories = useMemo(() => orderInventoryCategories(inventory), [inventory])

  const visibleItems = useMemo(
    () => inventory.filter((i) => (activeCategory === 'All' || i.category === activeCategory) && matchesSearch(i)),
    [inventory, activeCategory, search]
  )

  const itemsPerPage = 10
  const totalPages = Math.max(1, Math.ceil(visibleItems.length / itemsPerPage))
  const clampedPage = Math.min(page, totalPages)
  const paginatedItems = visibleItems.slice((clampedPage - 1) * itemsPerPage, clampedPage * itemsPerPage)

  const totalItems = inventory.length
  const lowOrOutCount = inventory.filter((i) => getInventoryStatus(i) !== 'In Stock').length
  const pendingRequestCount = inventory.filter((i) => i.purchaseRequest?.status === 'Pending').length
  const expiringSoonCount = inventory.filter(isExpiringSoon).length

  // ── Purchase Request modal ──
  const openRequestModal = (item) => {
    setRequestItem(item)
    setRequestForm(item.purchaseRequest ? {
      quantityRequested: item.purchaseRequest.quantityRequested,
      requestedBy: item.purchaseRequest.requestedBy,
      dateRequested: item.purchaseRequest.dateRequested,
      status: item.purchaseRequest.status,
      notes: item.purchaseRequest.notes || '',
    } : { ...emptyRequestForm, requestedBy: userName || '', dateRequested: todayISO() })
    setRequestError('')
  }

  const closeRequestModal = () => {
    setRequestItem(null)
    setRequestError('')
  }

  const handleSubmitRequest = (e) => {
    e.preventDefault()
    const qty = parseInt(requestForm.quantityRequested, 10)
    if (Number.isNaN(qty) || qty <= 0 || !requestForm.requestedBy.trim() || !requestForm.dateRequested) {
      setRequestError('Please fill in all required fields with valid values.')
      return
    }
    // status only applies to local inventory -- the real backend manages it itself
    // (Pending on create, auto-flips to Fulfilled when a matching delivery is
    // marked Received), no approval-gate concept to set from here.
    setPurchaseRequest({
      token,
      item_id: requestItem.id,
      quantity_requested: qty,
      requested_by: requestForm.requestedBy.trim(),
      date_requested: requestForm.dateRequested,
      notes: requestForm.notes.trim(),
      status: requestForm.status,
    })
      .then((res) => {
        if (!res?.success) {
          setRequestError(res?.message || 'Could not save this request. Please try again.')
          return
        }
        onUpdateInventoryItem(requestItem.id, { purchaseRequest: mapRequest(res.data) })
        // A new request (not an edit) goes to the people who buy
        if (!requestItem.purchaseRequest) {
          ;['manager', 'bussowner'].forEach((audience) => notify({
            audience,
            title: 'New purchase request',
            body: `${requestForm.requestedBy.trim()} requested ${qty} ${requestItem.unit || ''} of ${requestItem.name} (${requestItem.stock} left).`.replace(/ {2,}/g, ' '),
            link: 'Inventory',
          }))
        }
        closeRequestModal()
      })
      .catch((err) => setRequestError(err?.message || 'Could not save this request. Please try again.'))
  }

  const handleClearRequest = () => {
    clearPurchaseRequest({ token, item_id: requestItem.id })
      .then((res) => {
        if (!res?.success) {
          setRequestError(res?.message || 'Could not clear this request. Please try again.')
          return
        }
        onUpdateInventoryItem(requestItem.id, { purchaseRequest: null })
        closeRequestModal()
      })
      .catch((err) => setRequestError(err?.message || 'Could not clear this request. Please try again.'))
  }

  // ── Delivery Slip modal ──
  const openDeliveryModal = (item) => {
    setDeliveryItem(item)
    setDeliveryForm(item.deliverySlip ? {
      quantityReceived: item.deliverySlip.quantityReceived,
      supplier: item.deliverySlip.supplier,
      receivedBy: item.deliverySlip.receivedBy,
      dateDelivered: item.deliverySlip.dateDelivered,
      status: item.deliverySlip.status,
      notes: item.deliverySlip.notes || '',
    } : { ...emptyDeliveryForm, receivedBy: userName || '', dateDelivered: todayISO() })
    setDeliveryError('')
  }

  const closeDeliveryModal = () => {
    setDeliveryItem(null)
    setDeliveryError('')
  }

  const handleSubmitDelivery = (e) => {
    e.preventDefault()
    const qty = parseInt(deliveryForm.quantityReceived, 10)
    if (Number.isNaN(qty) || qty < 0 || !deliveryForm.supplier.trim() || !deliveryForm.receivedBy.trim() || !deliveryForm.dateDelivered) {
      setDeliveryError('Please fill in all required fields with valid values.')
      return
    }
    // quantityReceived is the total so far, not an increment -- the real
    // backend moves stock by the delta against whatever was previously
    // saved (same math this page already did locally), and auto-fulfills a
    // matching open purchase request when status is Received (returned as
    // fulfilled_request -- real server truth, not a local guess).
    const previousQty = deliveryItem.deliverySlip?.quantityReceived || 0
    const delta = qty - previousQty
    setDelivery({
      token,
      item_id: deliveryItem.id,
      quantity_received: qty,
      supplier: deliveryForm.supplier.trim(),
      received_by: deliveryForm.receivedBy.trim(),
      date_delivered: deliveryForm.dateDelivered,
      status: deliveryForm.status,
      notes: deliveryForm.notes.trim(),
    })
      .then((res) => {
        if (!res?.success) {
          setDeliveryError(res?.message || 'Could not save this delivery. Please try again.')
          return
        }
        // With local inventory, do what the backend does: a Received delivery fulfills the open request
        const openRequest = deliveryItem.purchaseRequest
        const fulfillsOffline = USE_LOCAL_INVENTORY && deliveryForm.status === 'Received' && ['Pending', 'Approved'].includes(openRequest?.status)
        onUpdateInventoryItem(deliveryItem.id, {
          deliverySlip: mapDelivery(res.data),
          stock: Math.max(0, deliveryItem.stock + delta),
          ...(res.fulfilled_request ? { purchaseRequest: mapRequest(res.fulfilled_request) } : {}),
          ...(fulfillsOffline ? { purchaseRequest: { ...openRequest, status: 'Fulfilled' } } : {}),
        })
        closeDeliveryModal()
      })
      .catch((err) => setDeliveryError(err?.message || 'Could not save this delivery. Please try again.'))
  }

  const handleClearDelivery = () => {
    clearDelivery({ token, item_id: deliveryItem.id })
      .then((res) => {
        if (!res?.success) {
          setDeliveryError(res?.message || 'Could not clear this delivery. Please try again.')
          return
        }
        onUpdateInventoryItem(deliveryItem.id, { deliverySlip: null })
        closeDeliveryModal()
      })
      .catch((err) => setDeliveryError(err?.message || 'Could not clear this delivery. Please try again.'))
  }

  // ── Add new item modal ──
  const openAddItem = () => {
    setItemForm(emptyItemForm)
    setItemError('')
    setIsAddItemOpen(true)
  }

  const closeAddItem = () => setIsAddItemOpen(false)
  const [toast, setToast] = useState(null)

  const handleSubmitItem = (e) => {
    e.preventDefault()
    const stockNum = parseInt(itemForm.stock, 10) || 0
    const thresholdNum = parseInt(itemForm.lowStockThreshold, 10)
    if (!itemForm.name.trim() || !itemForm.category.trim() || !itemForm.unit.trim() || !itemForm.barcode.trim() || Number.isNaN(thresholdNum)) {
      setItemError('Please fill in all fields with valid values.')
      return
    }
    onAddInventoryItem({
      name: itemForm.name.trim(),
      category: itemForm.category.trim(),
      stock: Math.max(0, stockNum),
      unit: itemForm.unit.trim(),
      lowStockThreshold: Math.max(0, thresholdNum),
      barcode: itemForm.barcode.trim(),
      expiryDate: itemForm.expiryDate || null,
      purchaseRequest: null,
      deliverySlip: null,
    })
    closeAddItem()
    setToast({ message: `${itemForm.name.trim()} was added to the inventory.`, type: 'success' })
  }

  const renderSlipCell = (label, slip, onOpen) => (
    <div className="fd-inv-slip-cell">
      <StatusBadge status={slip?.status || `No ${label}`} />
      <button type="button" className="fd-inv-slip-btn" onClick={onOpen}>
        {slip ? 'View / Edit' : `New ${label}`}
      </button>
    </div>
  )

  const renderTable = (items) => (
    <DashboardTable
      columns={['Item', 'Barcode ID', 'Category', 'Stock', 'Unit', 'Status', 'Expiry', 'Purchase Request', 'Delivery Slip']}
      data={items}
      renderRow={(item) => {
        const status = getInventoryStatus(item)
        const expiring = isExpiringSoon(item)
        return (
          <>
            <td>{item.name}</td>
            <td>{item.barcode || '—'}</td>
            <td>{formatItemCategory(item)}</td>
            <td>{item.stock}</td>
            <td>{capitalize(item.unit)}</td>
            <td><StatusBadge status={status} /></td>
            <td>
              {item.expiryDate ? (
                <span className={expiring ? 'fd-inv-expiry fd-inv-expiry--soon' : 'fd-inv-expiry'}>
                  {item.expiryDate}
                </span>
              ) : '—'}
            </td>
            <td>{renderSlipCell('Request', item.purchaseRequest, () => openRequestModal(item))}</td>
            <td>{renderSlipCell('Delivery', item.deliverySlip, () => openDeliveryModal(item))}</td>
          </>
        )
      }}
    />
  )

  return (
    <>
      <style>{`
        .fd-inv-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .fd-inv-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .fd-inv-search-wrap { position: relative; flex: 1; min-width: 200px; display: flex; align-items: center; }
        .fd-inv-search-icon { position: absolute; left: 0.9rem; color: var(--text-muted); pointer-events: none; display: flex; }
        .fd-inv-search { width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .fd-inv-search:focus { border-color: var(--gold); }
        .fd-inv-add-btn { padding: 0.75rem 1.25rem; background: var(--gold); color: var(--teal-dark); border: none; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; white-space: nowrap; }
        .fd-inv-add-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .fd-inv-section { margin-bottom: 1.5rem; }
        .fd-inv-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .fd-inv-tab { padding: 0.5rem 1rem; background: transparent; border: 1.5px solid var(--border); border-radius: 999px; color: var(--text); font-size: 0.85rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s; white-space: nowrap; }
        .fd-inv-tab:hover { border-color: var(--gold); color: var(--teal); }
        .fd-inv-tab--active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .fd-inv-tab--active:hover { background: var(--teal-light); border-color: var(--teal-light); color: var(--white); }
        .fd-inv-table .dashboard-table__head th { text-align: left; }
        .fd-inv-table .dashboard-table__body td { text-align: left; }
        .fd-inv-expiry--soon { color: #c62828; font-weight: 700; }
        .fd-inv-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
        .fd-inv-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; transition: all 0.2s ease; }
        .fd-inv-pagination__btn:hover:not(:disabled) { background: rgba(11,60,63,0.06); border-color: var(--teal); }
        .fd-inv-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .fd-inv-pagination__label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }
        .fd-inv-slip-cell { display: flex; flex-direction: column; align-items: center; gap: 0.4rem; }
        .fd-inv-slip-btn { background: none; border: none; color: var(--teal); font-size: 0.78rem; font-weight: 700; cursor: pointer; font-family: inherit; text-decoration: underline; padding: 0; }
        .fd-inv-slip-btn:hover { color: var(--teal-light); }

        .fd-inv-modal-overlay { position: fixed; inset: 0; background: rgba(11,21,22,0.55); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 1.5rem; animation: fdInvFadeIn 0.15s ease; }
        .fd-inv-modal { background: var(--white); border-radius: var(--radius-md); width: 100%; max-width: 420px; max-height: 85vh; display: flex; flex-direction: column; box-shadow: var(--shadow-lg); animation: fdInvSlideUp 0.2s ease; }
        .fd-inv-modal__header { padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); display: flex; align-items: flex-start; justify-content: space-between; gap: 0.75rem; flex-shrink: 0; }
        .fd-inv-modal__title { margin: 0; font-size: 1rem; font-weight: 700; color: var(--teal); }
        .fd-inv-modal__sub { margin: 0.15rem 0 0; font-size: 0.78rem; color: var(--text-muted); }
        .fd-inv-modal__close { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center; border-radius: 50%; flex-shrink: 0; transition: background 0.15s, color 0.15s; }
        .fd-inv-modal__close:hover { color: var(--text); background: var(--bg, #f4f6f8); }
        .fd-inv-modal__form { display: flex; flex-direction: column; flex: 1; min-height: 0; }
        .fd-inv-modal__body { padding: 1.1rem 1.25rem; display: flex; flex-direction: column; gap: 0.75rem; overflow-y: auto; overflow-x: hidden; flex: 1; min-height: 0; }
        .fd-inv-field { display: flex; flex-direction: column; gap: 0.25rem; min-width: 0; }
        .fd-inv-field label { font-size: 0.72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.4px; }
        .fd-inv-field .custom-select__trigger { border-color: #dcdcdc; }
        .fd-inv-field input, .fd-inv-field select, .fd-inv-field textarea { width: 100%; min-width: 0; box-sizing: border-box; padding: 0.55rem 0.65rem; border: 1px solid #dcdcdc; border-radius: var(--radius-sm); font-size: 0.88rem; color: var(--text); font-family: inherit; outline: none; transition: border-color 0.15s; }
        .fd-inv-field input:focus, .fd-inv-field select:focus, .fd-inv-field textarea:focus { border-color: var(--gold); }
        .fd-inv-field input[type="date"]::-webkit-calendar-picker-indicator {
          cursor: pointer;
          border-radius: 6px;
          padding: 2px;
          filter: invert(20%) sepia(28%) saturate(1000%) hue-rotate(140deg) brightness(90%);
        }
        .fd-inv-field input[type="date"]::-webkit-calendar-picker-indicator:hover { background: rgba(11,60,63,0.08); }
        .fd-inv-field textarea { resize: vertical; min-height: 44px; }
        .fd-inv-field__row { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
        .fd-inv-modal__actions { display: flex; align-items: center; gap: 0.5rem; justify-content: flex-end; padding: 0.85rem 1.25rem; border-top: 1px solid var(--border); flex-wrap: wrap; flex-shrink: 0; }
        .fd-inv-modal__btn { padding: 0.55rem 1.1rem; border-radius: 999px; font-size: 0.82rem; font-weight: 700; cursor: pointer; border: none; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .fd-inv-modal__btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .fd-inv-modal__btn--primary { background: var(--gold); color: var(--teal-dark); }
        .fd-inv-modal__btn--secondary { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .fd-inv-modal__btn--danger { background: transparent; border: 1.5px solid #c62828; color: #c62828; margin-right: auto; }
        .fd-inv-form-error { color: #c62828; font-size: 0.8rem; }
        .fd-inv-modal__body::-webkit-scrollbar { width: 8px; }
        .fd-inv-modal__body::-webkit-scrollbar-thumb { background: var(--border); border-radius: 999px; }
        @keyframes fdInvFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fdInvSlideUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

        @media (max-width: 900px) {
          .fd-inv-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .fd-inv-metrics { grid-template-columns: 1fr; }
          .fd-inv-controls { flex-direction: column; align-items: stretch; }
          .fd-inv-field__row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="fd-inv-metrics">
        <MetricCard
          label="Total Items"
          value={totalItems}
          iconColor="blue"
          icon={<><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M8 7v10" /><path d="M12 7v10" /><path d="M17 7v10" /></>}
        />
        <MetricCard
          label="Low / Out of Stock"
          value={lowOrOutCount}
          iconColor="amber"
          icon={<><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></>}
        />
        <MetricCard
          label="Pending Requests"
          value={pendingRequestCount}
          iconColor="gray"
          icon={<><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>}
        />
        <MetricCard
          label="Expiring Soon (30d)"
          value={expiringSoonCount}
          iconColor="red"
          icon={<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>}
        />
      </div>

      <div className="fd-inv-controls">
        <div className="fd-inv-search-wrap">
          <span className="fd-inv-search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            className="fd-inv-search"
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
        </div>
        <button className="fd-inv-add-btn" onClick={openAddItem}>+ Add New Item</button>
      </div>

      <div className="fd-inv-section">
        <DashboardCard title="Inventory List">
          <div className="fd-inv-tabs">
            {['All', ...categories].map((tab) => (
              <button
                key={tab}
                className={`fd-inv-tab ${activeCategory === tab ? 'fd-inv-tab--active' : ''}`}
                onClick={() => { setActiveCategory(tab); setPage(1) }}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="fd-inv-table">{renderTable(paginatedItems)}</div>
          {totalPages > 1 && (
            <div className="fd-inv-pagination" aria-label="Inventory pages">
              <button className="fd-inv-pagination__btn" type="button" disabled={clampedPage === 1} onClick={() => setPage(clampedPage - 1)} aria-label="Previous page">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
              <span className="fd-inv-pagination__label">{clampedPage} of {totalPages}</span>
              <button className="fd-inv-pagination__btn" type="button" disabled={clampedPage >= totalPages} onClick={() => setPage(clampedPage + 1)} aria-label="Next page">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
              </button>
            </div>
          )}
        </DashboardCard>
      </div>

      {/* ── Purchase Request modal ── */}
      {requestItem && (
        <div className="fd-inv-modal-overlay" onClick={closeRequestModal}>
          <div className="fd-inv-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fd-inv-modal__header">
              <div>
                <h3 className="fd-inv-modal__title">Purchase Request Slip</h3>
                <p className="fd-inv-modal__sub">{requestItem.name}</p>
              </div>
              <button className="fd-inv-modal__close" onClick={closeRequestModal} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmitRequest} className="fd-inv-modal__form">
              <div className="fd-inv-modal__body">
                <div className="fd-inv-field__row">
                  <div className="fd-inv-field">
                    <label htmlFor="req-qty">Quantity Requested</label>
                    <input id="req-qty" type="number" inputMode="numeric" onKeyDown={wholeNumbersOnlyKeyDown} onPaste={numbersOnlyPaste} min="1" value={requestForm.quantityRequested} onChange={(e) => setRequestForm({ ...requestForm, quantityRequested: e.target.value })} required />
                  </div>
                  <div className="fd-inv-field">
                    <label htmlFor="req-date">Date Requested</label>
                    <input id="req-date" type="date" value={requestForm.dateRequested} onChange={(e) => setRequestForm({ ...requestForm, dateRequested: e.target.value })} required />
                  </div>
                </div>
                <div className="fd-inv-field__row">
                  <div className="fd-inv-field">
                    <label htmlFor="req-by">Requested By</label>
                    <input id="req-by" type="text" value={requestForm.requestedBy} onChange={(e) => setRequestForm({ ...requestForm, requestedBy: e.target.value })} required />
                  </div>
                  <div className="fd-inv-field">
                    <label>Status</label>
                    <CustomSelect
                      variant="compact"
                      ariaLabel="Status"
                      value={requestForm.status}
                      options={REQUEST_STATUSES}
                      onChange={(status) => setRequestForm({ ...requestForm, status })}
                      hidePlaceholderOption
                    />
                  </div>
                </div>
                <div className="fd-inv-field">
                  <label htmlFor="req-notes">Notes</label>
                  <textarea id="req-notes" rows={2} value={requestForm.notes} onChange={(e) => setRequestForm({ ...requestForm, notes: e.target.value })} />
                </div>
                {requestError && <div className="fd-inv-form-error">{requestError}</div>}
              </div>
              <div className="fd-inv-modal__actions">
                {requestItem.purchaseRequest && (
                  <button type="button" className="fd-inv-modal__btn fd-inv-modal__btn--danger" onClick={handleClearRequest}>Clear Request</button>
                )}
                <button type="button" className="fd-inv-modal__btn fd-inv-modal__btn--secondary" onClick={closeRequestModal}>Cancel</button>
                <button type="submit" className="fd-inv-modal__btn fd-inv-modal__btn--primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Delivery Slip modal ── */}
      {deliveryItem && (
        <div className="fd-inv-modal-overlay" onClick={closeDeliveryModal}>
          <div className="fd-inv-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fd-inv-modal__header">
              <div>
                <h3 className="fd-inv-modal__title">Delivery Slip</h3>
                <p className="fd-inv-modal__sub">{deliveryItem.name}</p>
              </div>
              <button className="fd-inv-modal__close" onClick={closeDeliveryModal} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmitDelivery} className="fd-inv-modal__form">
              <div className="fd-inv-modal__body">
                <div className="fd-inv-field__row">
                  <div className="fd-inv-field">
                    <label htmlFor="del-qty">Quantity Received</label>
                    <input id="del-qty" type="number" inputMode="numeric" onKeyDown={wholeNumbersOnlyKeyDown} onPaste={numbersOnlyPaste} min="0" value={deliveryForm.quantityReceived} onChange={(e) => setDeliveryForm({ ...deliveryForm, quantityReceived: e.target.value })} required />
                  </div>
                  <div className="fd-inv-field">
                    <label htmlFor="del-date">Date Delivered</label>
                    <input id="del-date" type="date" value={deliveryForm.dateDelivered} onChange={(e) => setDeliveryForm({ ...deliveryForm, dateDelivered: e.target.value })} required />
                  </div>
                </div>
                <div className="fd-inv-field__row">
                  <div className="fd-inv-field">
                    <label htmlFor="del-supplier">Supplier</label>
                    <input id="del-supplier" type="text" value={deliveryForm.supplier} onChange={(e) => setDeliveryForm({ ...deliveryForm, supplier: e.target.value })} required />
                  </div>
                  <div className="fd-inv-field">
                    <label htmlFor="del-by">Received By</label>
                    <input id="del-by" type="text" value={deliveryForm.receivedBy} onChange={(e) => setDeliveryForm({ ...deliveryForm, receivedBy: e.target.value })} required />
                  </div>
                </div>
                <div className="fd-inv-field">
                  <label>Status</label>
                  <CustomSelect
                    variant="compact"
                    ariaLabel="Status"
                    value={deliveryForm.status}
                    options={DELIVERY_STATUSES}
                    onChange={(status) => setDeliveryForm({ ...deliveryForm, status })}
                    hidePlaceholderOption
                  />
                </div>
                <div className="fd-inv-field">
                  <label htmlFor="del-notes">Notes</label>
                  <textarea id="del-notes" rows={2} value={deliveryForm.notes} onChange={(e) => setDeliveryForm({ ...deliveryForm, notes: e.target.value })} />
                </div>
                {deliveryError && <div className="fd-inv-form-error">{deliveryError}</div>}
              </div>
              <div className="fd-inv-modal__actions">
                {deliveryItem.deliverySlip && (
                  <button type="button" className="fd-inv-modal__btn fd-inv-modal__btn--danger" onClick={handleClearDelivery}>Clear Delivery</button>
                )}
                <button type="button" className="fd-inv-modal__btn fd-inv-modal__btn--secondary" onClick={closeDeliveryModal}>Cancel</button>
                <button type="submit" className="fd-inv-modal__btn fd-inv-modal__btn--primary">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Toast toast={toast} onClose={() => setToast(null)} />

      {/* ── Add new item modal ── */}
      {isAddItemOpen && (
        <div className="fd-inv-modal-overlay" onClick={closeAddItem}>
          <div className="fd-inv-modal" onClick={(e) => e.stopPropagation()}>
            <div className="fd-inv-modal__header">
              <h3 className="fd-inv-modal__title">Add New Item</h3>
              <button className="fd-inv-modal__close" onClick={closeAddItem} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmitItem} className="fd-inv-modal__form">
              <div className="fd-inv-modal__body">
                <div className="fd-inv-field">
                  <label htmlFor="item-name">Item Name</label>
                  <input id="item-name" type="text" value={itemForm.name} onChange={(e) => setItemForm({ ...itemForm, name: e.target.value })} required />
                </div>
                <div className="fd-inv-field">
                  <label>Category</label>
                  <CustomSelect
                    variant="compact"
                    ariaLabel="Category"
                    value={itemForm.category}
                    options={[...new Set([...INVENTORY_CATEGORIES, ...categories])]}
                    onChange={(category) => setItemForm({ ...itemForm, category })}
                    placeholder="Select a category"
                    hidePlaceholderOption
                  />
                </div>
                <div className="fd-inv-field__row">
                  <div className="fd-inv-field">
                    <label htmlFor="item-stock">Starting Stock</label>
                    <input id="item-stock" type="number" inputMode="numeric" onKeyDown={wholeNumbersOnlyKeyDown} onPaste={numbersOnlyPaste} min="0" value={itemForm.stock} onChange={(e) => setItemForm({ ...itemForm, stock: e.target.value })} placeholder="0" />
                  </div>
                  <div className="fd-inv-field">
                    <label htmlFor="item-unit">Unit</label>
                    <input id="item-unit" type="text" value={itemForm.unit} onChange={(e) => setItemForm({ ...itemForm, unit: e.target.value })} placeholder="e.g. pieces, sets" required />
                  </div>
                </div>
                <div className="fd-inv-field__row">
                  <div className="fd-inv-field">
                    <label htmlFor="item-threshold">Low Stock Threshold</label>
                    <input id="item-threshold" type="number" inputMode="numeric" onKeyDown={wholeNumbersOnlyKeyDown} onPaste={numbersOnlyPaste} min="0" value={itemForm.lowStockThreshold} onChange={(e) => setItemForm({ ...itemForm, lowStockThreshold: e.target.value })} placeholder="0" required />
                  </div>
                  <div className="fd-inv-field">
                    <label htmlFor="item-expiry">Expiry Date (optional)</label>
                    <input id="item-expiry" type="date" value={itemForm.expiryDate} onChange={(e) => setItemForm({ ...itemForm, expiryDate: e.target.value })} />
                  </div>
                </div>
                <div className="fd-inv-field">
                  <label htmlFor="item-barcode">Barcode</label>
                  <input id="item-barcode" type="text" value={itemForm.barcode} onChange={(e) => setItemForm({ ...itemForm, barcode: e.target.value })} required />
                </div>
                {itemError && <div className="fd-inv-form-error">{itemError}</div>}
              </div>
              <div className="fd-inv-modal__actions">
                <button type="button" className="fd-inv-modal__btn fd-inv-modal__btn--secondary" onClick={closeAddItem}>Cancel</button>
                <button type="submit" className="fd-inv-modal__btn fd-inv-modal__btn--primary">Add Item</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default FrontdeskInventoryPage
