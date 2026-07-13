import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import PinModal from '../components/PinModal.jsx'
import { INVENTORY_CATEGORIES, getInventoryStatus } from '../data/inventoryData.js'

const ManagerInventoryPage = ({ inventory, onAddItem, onAdjustStock }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isPinOpen, setIsPinOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState(null)
  const [editingItem, setEditingItem] = useState(null)
  const [editStock, setEditStock] = useState('')
  const [editError, setEditError] = useState('')

  const [form, setForm] = useState({
    name: '',
    category: INVENTORY_CATEGORIES[0],
    stock: '',
    unit: '',
    lowStockThreshold: '',
  })

  const [formError, setFormError] = useState('')

  const filteredItems = useMemo(() => {
    const term = search.toLowerCase().trim()
    return inventory.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory
      const matchesSearch = item.name.toLowerCase().includes(term) || item.category.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [inventory, activeCategory, search])

  const totalSkus = inventory.length
  const inStockCount = inventory.filter((i) => getInventoryStatus(i) === 'In Stock').length
  const lowStockCount = inventory.filter((i) => getInventoryStatus(i) === 'Low Stock').length
  const outOfStockCount = inventory.filter((i) => getInventoryStatus(i) === 'Out of Stock').length

  const requestPin = (action) => {
    setPendingAction(() => action)
    setIsPinOpen(true)
  }

  const handlePinConfirm = (code) => {
    if (code === '123456') {
      if (pendingAction) pendingAction()
      setPendingAction(null)
      setIsPinOpen(false)
    }
  }

  const resetForm = () => {
    setForm({
      name: '',
      category: INVENTORY_CATEGORIES[0],
      stock: '',
      unit: '',
      lowStockThreshold: '',
    })
    setFormError('')
  }

  const handleOpenAdd = () => {
    resetForm()
    requestPin(() => setIsAddOpen(true))
  }

  const handleCloseAdd = () => {
    setIsAddOpen(false)
  }

  const handleSubmitAdd = (e) => {
    e.preventDefault()
    const stockNum = parseInt(form.stock, 10)
    const thresholdNum = parseInt(form.lowStockThreshold, 10)

    if (!form.name.trim() || !form.unit.trim() || Number.isNaN(stockNum) || Number.isNaN(thresholdNum)) {
      setFormError('Please fill in all fields with valid values.')
      return
    }

    const existing = inventory.find(
      (i) => i.name.trim().toLowerCase() === form.name.trim().toLowerCase() && i.category === form.category
    )

    if (existing) {
      onAdjustStock(existing.id, stockNum)
      setIsAddOpen(false)
    } else {
      onAddItem({
        name: form.name.trim(),
        category: form.category,
        stock: Math.max(0, stockNum),
        unit: form.unit.trim(),
        lowStockThreshold: Math.max(0, thresholdNum),
      })
      setIsAddOpen(false)
    }
  }

  const handleOpenEdit = (item) => {
    requestPin(() => {
      setEditingItem(item)
      setEditStock(item.stock)
      setEditError('')
      setIsEditOpen(true)
    })
  }

  const handleCloseEdit = () => {
    setIsEditOpen(false)
    setEditingItem(null)
    setEditStock('')
    setEditError('')
  }

  const handleSaveEdit = (e) => {
    e.preventDefault()
    if (!editingItem) return

    const newStock = parseInt(editStock, 10)
    if (Number.isNaN(newStock) || newStock < 0) {
      setEditError('Please enter a valid stock quantity.')
      return
    }

    const delta = newStock - editingItem.stock
    if (delta !== 0) {
      onAdjustStock(editingItem.id, delta)
    }
    setIsEditOpen(false)
    setEditingItem(null)
    setEditStock('')
    setEditError('')
  }

  return (
    <>
      <style>{`
        .inventory-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .inventory-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .inventory-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .inventory-search:focus { border-color: var(--gold); }
        .inventory-add-btn { padding: 0.75rem 1.25rem; background: var(--gold); color: var(--teal-dark); border: none; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; white-space: nowrap; }
        .inventory-add-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .inventory-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .inventory-tab { padding: 0.5rem 1rem; background: transparent; border: 1.5px solid var(--border); border-radius: 999px; color: var(--text); font-size: 0.85rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s; white-space: nowrap; }
        .inventory-tab:hover { border-color: var(--gold); color: var(--teal); }
        .inventory-tab--active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .inventory-tab--active:hover { background: var(--teal-light); border-color: var(--teal-light); color: var(--white); }
        .inventory-action-btn { width: 28px; height: 28px; border-radius: 50%; border: none; background: var(--teal); color: var(--white); font-size: 1rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: background 0.2s; }
        .inventory-action-btn:hover { background: var(--teal-light); }
        .inventory-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: pinFadeIn 0.2s ease; }
        .inventory-modal { background: var(--white); border-radius: var(--radius-md); width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg); animation: pinSlideUp 0.25s ease; }
        .inventory-modal__header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .inventory-modal__title { margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--teal); }
        .inventory-modal__close { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center; }
        .inventory-modal__close:hover { color: var(--text); }
        .inventory-modal__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
        .inventory-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .inventory-field label { font-size: 0.85rem; font-weight: 600; color: var(--teal); }
        .inventory-field input, .inventory-field select { padding: 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.95rem; color: var(--text); font-family: inherit; outline: none; }
        .inventory-field input:focus, .inventory-field select:focus { border-color: var(--gold); }
        .inventory-field input:disabled { background: #f5f5f5; color: var(--text-muted); cursor: not-allowed; }
        .inventory-field__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .inventory-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
        .inventory-modal__btn { padding: 0.75rem 1.5rem; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; border: none; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .inventory-modal__btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .inventory-modal__btn--primary { background: var(--gold); color: var(--teal-dark); }
        .inventory-modal__btn--secondary { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .inventory-form-error { color: #c62828; font-size: 0.85rem; }
        @keyframes pinFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pinSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 900px) {
          .inventory-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .inventory-metrics { grid-template-columns: 1fr; }
          .inventory-controls { flex-direction: column; align-items: stretch; }
          .inventory-field__row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="inventory-metrics">
        <MetricCard label="Total SKUs" value={totalSkus} icon={<path d="M20 7l-8-4-8 4v10l8 4 8-4V7z" />} />
        <MetricCard label="In Stock" value={inStockCount} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
        <MetricCard label="Low Stock" value={lowStockCount} icon={<path d="M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75" />} />
        <MetricCard label="Out of Stock" value={outOfStockCount} icon={<path d="M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75" />} />
      </div>

      <DashboardCard title="Inventory List">
        <div className="inventory-controls">
          <input
            className="inventory-search"
            type="text"
            placeholder="Search item or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="inventory-add-btn" onClick={handleOpenAdd}>
            + Add Supply
          </button>
        </div>

        <div className="inventory-tabs">
          {['All', ...INVENTORY_CATEGORIES].map((cat) => (
            <button
              key={cat}
              className={`inventory-tab ${activeCategory === cat ? 'inventory-tab--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <DashboardTable
          columns={['Item', 'Category', 'Stock', 'Unit', 'Status', 'Actions']}
          data={filteredItems}
          renderRow={(item) => {
            const status = getInventoryStatus(item)
            return (
              <>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock}</td>
                <td>{item.unit}</td>
                <td><StatusBadge status={status} /></td>
                <td>
                  <button
                    className="inventory-action-btn"
                    onClick={() => handleOpenEdit(item)}
                    title="Edit supply"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                </td>
              </>
            )
          }}
        />
      </DashboardCard>

      {isAddOpen && (
        <div className="inventory-modal-overlay" onClick={handleCloseAdd}>
          <div className="inventory-modal" onClick={(e) => e.stopPropagation()}>
            <div className="inventory-modal__header">
              <h3 className="inventory-modal__title">Add Supply</h3>
              <button className="inventory-modal__close" onClick={handleCloseAdd} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmitAdd} className="inventory-modal__body">
              <div className="inventory-field">
                <label htmlFor="inv-name">Item Name</label>
                <input
                  id="inv-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Blue Wilderness Treats"
                  required
                />
              </div>
              <div className="inventory-field">
                <label htmlFor="inv-category">Category</label>
                <select
                  id="inv-category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  required
                >
                  {INVENTORY_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="inventory-field__row">
                <div className="inventory-field">
                  <label htmlFor="inv-stock">Quantity</label>
                  <input
                    id="inv-stock"
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    placeholder="0"
                    required
                  />
                </div>
                <div className="inventory-field">
                  <label htmlFor="inv-unit">Unit</label>
                  <input
                    id="inv-unit"
                    type="text"
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    placeholder="e.g. pcs, bottles"
                    required
                  />
                </div>
              </div>
              <div className="inventory-field">
                <label htmlFor="inv-threshold">Low Stock Threshold</label>
                <input
                  id="inv-threshold"
                  type="number"
                  min="0"
                  value={form.lowStockThreshold}
                  onChange={(e) => setForm({ ...form, lowStockThreshold: e.target.value })}
                  placeholder="0"
                  required
                />
              </div>
              {formError && <div className="inventory-form-error">{formError}</div>}
              <div className="inventory-modal__actions">
                <button type="button" className="inventory-modal__btn inventory-modal__btn--secondary" onClick={handleCloseAdd}>
                  Cancel
                </button>
                <button type="submit" className="inventory-modal__btn inventory-modal__btn--primary">
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isEditOpen && editingItem && (
        <div className="inventory-modal-overlay" onClick={handleCloseEdit}>
          <div className="inventory-modal" onClick={(e) => e.stopPropagation()}>
            <div className="inventory-modal__header">
              <h3 className="inventory-modal__title">Edit Supply</h3>
              <button className="inventory-modal__close" onClick={handleCloseEdit} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSaveEdit} className="inventory-modal__body">
              <div className="inventory-field">
                <label htmlFor="edit-name">Item Name</label>
                <input id="edit-name" type="text" value={editingItem.name} disabled />
              </div>
              <div className="inventory-field__row">
                <div className="inventory-field">
                  <label htmlFor="edit-category">Category</label>
                  <input id="edit-category" type="text" value={editingItem.category} disabled />
                </div>
                <div className="inventory-field">
                  <label htmlFor="edit-unit">Unit</label>
                  <input id="edit-unit" type="text" value={editingItem.unit} disabled />
                </div>
              </div>
              <div className="inventory-field">
                <label htmlFor="edit-stock">Stock Quantity</label>
                <input
                  id="edit-stock"
                  type="number"
                  min="0"
                  value={editStock}
                  onChange={(e) => {
                    setEditStock(e.target.value)
                    setEditError('')
                  }}
                  placeholder="0"
                  required
                />
              </div>
              {editError && <div className="inventory-form-error">{editError}</div>}
              <div className="inventory-modal__actions">
                <button type="button" className="inventory-modal__btn inventory-modal__btn--secondary" onClick={handleCloseEdit}>
                  Cancel
                </button>
                <button type="submit" className="inventory-modal__btn inventory-modal__btn--primary">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <PinModal
        isOpen={isPinOpen}
        onClose={() => setIsPinOpen(false)}
        onConfirm={handlePinConfirm}
        title="Manager Authorization"
        description="Enter the 6-digit code to confirm this inventory change."
        expectedCode="123456"
      />
    </>
  )
}

export default ManagerInventoryPage
