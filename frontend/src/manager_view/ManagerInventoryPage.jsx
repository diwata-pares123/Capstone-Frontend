import { useState, useMemo, useEffect, useCallback } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import PinModal from '../components/PinModal.jsx'
import Toast from '../components/Toast.jsx'
import { CustomSelect, FieldError } from '../components/PetFormFields.jsx'
import { INVENTORY_CATEGORIES, formatItemCategory, getInventoryStatus, orderInventoryCategories } from '../data/inventoryData.js'
import { USE_LOCAL_INVENTORY, registerProduct, restockItem, updateProduct, getLowStockAlerts, deactivateProduct, reactivateProduct } from '../services/inventoryService.js'
import { login } from '../services/authService.js'
import { SESSION_EXPIRED_PATTERN } from '../services/apiClient.js'
import { demoAccounts } from '../utils/accounts.js'
import { Printer } from 'lucide-react'
import { generateUpcA, isValidUpcA, isPrintableBarcode, barcodeSvg, printUpcLabel, printUpcLabels, upcASvg } from '../utils/upcBarcode.js'

// UPC-A / GTIN-12 — the standard 12-digit retail barcode format, and what
// every barcode in this catalog (src/data/inventoryData.js) already uses.
const BARCODE_LENGTH = 12

// Title-cases every word (e.g. "non-perishable" -> "Non-Perishable"), not just
// the first letter of the whole string — matters for multi-word units/categories.
const capitalize = (str) =>
  str ? str.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) : str

// type="number" still lets the browser accept "e", "+", "-", "." — none of
// which make sense for a stock count — so block them outright on keydown.
const blockNonIntegerKeys = (e) => {
  if (['e', 'E', '+', '-', '.'].includes(e.key)) e.preventDefault()
}

// Only the backend sends is_active; the bundled catalog's items are active unless
// someone deactivates them.
const isItemActive = (item) => item.is_active !== false

const ManagerInventoryPage = ({ token, userEmail, inventory, onAddItem, onAdjustStock, onUpdateItem, onRefresh }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [showInactive, setShowInactive] = useState(false)
  const [page, setPage] = useState(1)
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isPinOpen, setIsPinOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState(null) // { type: 'add' | 'edit' | 'delete', payload }
  const [authError, setAuthError] = useState('')
  // GAP FIX: a stale-token 401 on this confirm (apiClient.js's own
  // retry-once already handles the common case silently; this is only the
  // rare remaining one where the refresh_token itself is also dead) isn't a
  // wrong password -- PinModal shouldn't count it toward its lockout.
  const [authErrorIsSessionIssue, setAuthErrorIsSessionIssue] = useState(false)
  const [authSubmitting, setAuthSubmitting] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [editStock, setEditStock] = useState('')
  const [editError, setEditError] = useState('')
  const [editBarcode, setEditBarcode] = useState('')
  const [editBarcodeError, setEditBarcodeError] = useState('')

  const [form, setForm] = useState({
    name: '',
    category: '',
    stock: '',
    unit: '',
    lowStockThreshold: '',
    barcode: '',
  })

  const [fieldErrors, setFieldErrors] = useState({})
  const [lowStockAlerts, setLowStockAlerts] = useState([])
  const [toast, setToast] = useState(null)
  const closeToast = useCallback(() => setToast(null), [])

  useEffect(() => {
    if (!token) return
    getLowStockAlerts({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setLowStockAlerts(res.data)
        }
      })
      .catch(() => {})
  }, [token])

  // GAP FIX: the real backend has no fixed category enum -- category is
  // just whatever free-text string was typed in at creation (confirmed
  // live: real values include "Grooming", "Merch", "consumables", "General
  // Inventory", "Food", "Booster", "Treats"). The old hardcoded tab list
  // ('Pet Food', 'Shampoo', 'Soap', 'Essentials', 'Medicine', 'Vaccine')
  // never matched any of them, so every non-"All" tab silently filtered to
  // nothing. Deriving the tabs from the real data means they can never
  // drift out of sync with it again.
  // Respects showInactive too: a category with zero active items (e.g.
  // "x", a junk value from a handful of inactive test rows) shouldn't
  // appear as a clickable tab at all while inactive items are hidden --
  // clicking it would just land on an empty list. Toggling "Show inactive
  // items" back on brings it back, same as any other now-visible category.
  const realCategories = useMemo(
    () => orderInventoryCategories(inventory.filter((item) => (showInactive ? !isItemActive(item) : isItemActive(item)))),
    [inventory, showInactive]
  )
  const categoryOptions = [...new Set([...INVENTORY_CATEGORIES, ...realCategories])]

  const filteredItems = useMemo(() => {
    const term = search.toLowerCase().trim()
    // GAP FIX: with no sort applied, items rendered in whatever order the
    // backend happened to return (effectively creation order) -- confirmed
    // live, several categories are now dominated by inactive test items
    // (e.g. "consumables": 1,845 inactive vs 0 active), so real active
    // stock could be buried pages deep or not visible at all without
    // scrolling past a wall of deactivated test rows. Active items first
    // means a staff member looking at any category sees real, actionable
    // stock before anything deactivated.
    return inventory
      .filter((item) => {
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory
        const matchesSearch =
          item.name.toLowerCase().includes(term) ||
          formatItemCategory(item).toLowerCase().includes(term) ||
          (item.barcode || '').toLowerCase().includes(term)
        // Checked: only the inactive items (the table says "No data
        // available" when there are none); unchecked: only active ones
        const matchesActive = showInactive ? !isItemActive(item) : isItemActive(item)
        return matchesCategory && matchesSearch && matchesActive
      })
      .sort((a, b) => Number(isItemActive(b)) - Number(isItemActive(a)))
  }, [inventory, activeCategory, search, showInactive])

  const itemsPerPage = 10
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage))
  const clampedPage = Math.min(page, totalPages)
  const paginatedItems = filteredItems.slice((clampedPage - 1) * itemsPerPage, clampedPage * itemsPerPage)

  const totalSkus = inventory.length
  const inStockCount = inventory.filter((i) => getInventoryStatus(i) === 'In Stock').length
  const lowStockCount = inventory.filter((i) => getInventoryStatus(i) === 'Low Stock').length
  const outOfStockCount = inventory.filter((i) => getInventoryStatus(i) === 'Out of Stock').length

  const handleAuthClose = () => {
    setIsPinOpen(false)
    setPendingAction(null)
    setAuthError('')
    setAuthErrorIsSessionIssue(false)
  }

  const completeAction = () => {
    setToast({ message: pendingAction.successMessage })
    handleAuthClose()
  }

  // Against the backend catalog, the password travels WITH the register/restock
  // call and is verified server-side — the real action can never be called
  // without it. With local inventory (USE_LOCAL_INVENTORY) there's no such call,
  // so the password is checked here and the change is then applied locally: an
  // offline/demo account against the same demoAccounts list Change Password
  // falls back to, any other signed-in account by signing in again. Either way,
  // this modal always has to be gone through first — it's never silently skipped.
  const verifyPasswordLocally = async (password) => {
    const account = demoAccounts.find((a) => a.email.toLowerCase() === (userEmail || '').toLowerCase())
    if (account) return password === account.password
    if (!token) return false
    const response = await login({ email: userEmail, password }).catch(() => null)
    return Boolean(response?.success)
  }

  const closeEdit = () => {
    setIsEditOpen(false)
    setEditingItem(null)
    setEditStock('')
    setEditError('')
    setEditBarcode('')
    setEditBarcodeError('')
  }

  const saveBarcodeLocally = () => {
    if (onUpdateItem) onUpdateItem(pendingAction.local.id, { barcode: pendingAction.local.barcode })
    completeAction()
    closeEdit()
  }

  const handlePasswordConfirm = async (password) => {
    if (!pendingAction) return
    setAuthSubmitting(true)
    setAuthError('')
    setAuthErrorIsSessionIssue(false)

    if (USE_LOCAL_INVENTORY) {
      if (!(await verifyPasswordLocally(password))) {
        setAuthError('Incorrect password. Please try again.')
        setAuthSubmitting(false)
        return
      }
      if (pendingAction.type === 'add') {
        onAddItem(pendingAction.local)
        completeAction()
        setIsAddOpen(false)
      } else if (pendingAction.type === 'edit') {
        onAdjustStock(pendingAction.local.id, pendingAction.local.delta)
        completeAction()
        setIsAddOpen(false)
        setIsEditOpen(false)
        setEditingItem(null)
        setEditStock('')
        setEditError('')
      } else if (pendingAction.type === 'deactivate' || pendingAction.type === 'reactivate') {
        if (onUpdateItem) onUpdateItem(pendingAction.local.id, { is_active: pendingAction.local.is_active })
        completeAction()
      } else if (pendingAction.type === 'barcode') {
        saveBarcodeLocally()
      }
      setAuthSubmitting(false)
      return
    }

    // A no-token (demo) account's inventory lives entirely in the browser,
    // so a barcode change there is saved locally instead of via the real
    // PATCH /inventory/:item_id below.
    if (pendingAction.type === 'barcode' && !token) {
      if (!(await verifyPasswordLocally(password))) {
        setAuthError('Incorrect password. Please try again.')
        setAuthSubmitting(false)
        return
      }
      saveBarcodeLocally()
      setAuthSubmitting(false)
      return
    }

    // Inventory is saved on the server, which checks the password itself.
    // A local/demo sign-in (e.g. manager@gmail.com) has no server session, so
    // every confirm used to come back as "Incorrect password" even when the
    // password was right. Check it here first and say what's really wrong.
    if (!token) {
      const correct = await verifyPasswordLocally(password)
      setAuthErrorIsSessionIssue(correct)
      setAuthError(correct
        ? "Your password is correct, but this account isn't connected to the server, so inventory changes can't be saved. Sign in with a Manager account registered on the server."
        : 'Incorrect password. Please try again.')
      setAuthSubmitting(false)
      return
    }

    try {
      if (pendingAction.type === 'add') {
        const response = await registerProduct({ token, confirm_password: password, ...pendingAction.payload })
        if (response?.success) {
          if (onRefresh) onRefresh()
          completeAction()
          setIsAddOpen(false)
        } else {
          setAuthError(response?.message || 'Could not confirm. Please try again.')
        }
      } else if (pendingAction.type === 'edit') {
        const response = await restockItem({ token, confirm_password: password, ...pendingAction.payload })
        if (response?.success) {
          if (onRefresh) onRefresh()
          completeAction()
          setIsAddOpen(false)
          setIsEditOpen(false)
          setEditingItem(null)
          setEditStock('')
          setEditError('')
        } else {
          setAuthError(response?.message || 'Could not confirm. Please try again.')
        }
      } else if (pendingAction.type === 'deactivate' || pendingAction.type === 'reactivate') {
        const call = pendingAction.type === 'deactivate' ? deactivateProduct : reactivateProduct
        const response = await call({ token, confirm_password: password, item_id: pendingAction.payload.item_id })
        if (response?.success) {
          if (onRefresh) onRefresh()
          completeAction()
        } else {
          setAuthError(response?.message || 'Could not confirm. Please try again.')
        }
      } else if (pendingAction.type === 'barcode') {
        const response = await updateProduct({ token, confirm_password: password, ...pendingAction.payload })
        if (response?.success) {
          if (onRefresh) onRefresh()
          completeAction()
          closeEdit()
        } else {
          setAuthError(response?.message || 'Could not confirm. Please try again.')
        }
      }
    } catch (err) {
      // GAP FIX: a stale token (not a wrong password) also reaches this
      // catch block as a plain 401 -- apiClient.js now retries the call
      // itself once after a silent refresh, so this only fires for the rare
      // case where the refresh_token has also gone stale. Tell the user
      // what actually happened instead of a generic password error, and
      // flag it so PinModal doesn't count it as a wrong-password attempt.
      const isSessionIssue = SESSION_EXPIRED_PATTERN.test(err?.message || '')
      setAuthErrorIsSessionIssue(isSessionIssue)
      setAuthError(isSessionIssue ? 'Your session needed to refresh — please try again.' : (err?.message || 'Incorrect password. Please try again.'))
    } finally {
      setAuthSubmitting(false)
    }
  }

  const resetForm = () => {
    setForm({
      name: '',
      category: '',
      stock: '',
      unit: '',
      lowStockThreshold: '',
      barcode: '',
    })
    setFieldErrors({})
  }

  // "No barcode? Generate one" — fills the Barcode ID with a new in-store
  // UPC-A that no other catalog item uses.
  const handleGenerateBarcode = () => {
    try {
      const barcode = generateUpcA(inventory.map((i) => i.barcode))
      setForm((prev) => ({ ...prev, barcode }))
      setFieldErrors((prev) => ({ ...prev, barcode: '' }))
    } catch (err) {
      setFieldErrors((prev) => ({ ...prev, barcode: err.message }))
    }
  }

  const handlePrintBarcode = () => {
    if (!printUpcLabel(form.barcode, form.name.trim())) {
      setToast({ type: 'error', message: 'Allow pop-ups for this site to print the barcode label.' })
    }
  }

  const handleOpenAdd = () => {
    resetForm()
    setIsAddOpen(true)
  }

  const handleCloseAdd = () => {
    setIsAddOpen(false)
  }

  const handleSubmitAdd = async (e) => {
    e.preventDefault()
    const stockNum = parseInt(form.stock, 10)
    const thresholdNum = parseInt(form.lowStockThreshold, 10)

    const errors = {}
    if (!form.name.trim()) errors.name = 'Please enter an item name.'
    if (!form.barcode.trim()) {
      errors.barcode = 'Please enter a barcode ID.'
    } else if (form.barcode.trim().length !== BARCODE_LENGTH || !/^\d+$/.test(form.barcode.trim())) {
      errors.barcode = `Barcode ID must be exactly ${BARCODE_LENGTH} digits.`
    }
    if (!form.category) errors.category = 'Please select a category.'
    if (!form.unit.trim()) errors.unit = 'Please enter a unit.'
    if (Number.isNaN(stockNum) || stockNum < 0) errors.stock = 'Please enter a valid quantity.'
    if (Number.isNaN(thresholdNum) || thresholdNum < 0) errors.lowStockThreshold = 'Please enter a valid threshold.'

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }
    setFieldErrors({})

    const existing = inventory.find(
      (i) => i.name.trim().toLowerCase() === form.name.trim().toLowerCase() && i.category === form.category
    )

    if (existing) {
      // Restocking an existing item through the Add form is still a stock
      // change, so it goes through the same password confirmation as Edit
      // Supply — reusing the 'edit'/restock payload shape since that's what
      // this actually is. The Add modal stays open behind the password
      // modal (same as every other pending action here) and only closes
      // once handlePasswordConfirm succeeds.
      if (stockNum === 0) {
        setIsAddOpen(false)
        return
      }
      setPendingAction({
        type: 'edit',
        payload: { item_id: existing.id, quantity_added: stockNum },
        local: { id: existing.id, delta: stockNum },
        successMessage: `Added ${stockNum} to ${existing.name}.`,
      })
      setAuthError('')
      setIsPinOpen(true)
      return
    }

    // Always confirm with the account password first — handlePasswordConfirm
    // decides whether that means a real server-verified call or a local check.
    setPendingAction({
      type: 'add',
      successMessage: `${form.name.trim()} was added to the inventory.`,
      payload: {
        barcode: form.barcode.trim(),
        item_name: form.name.trim(),
        category: form.category,
        stock_quantity: Math.max(0, stockNum),
        reorder_level: Math.max(0, thresholdNum),
        unit_price: 0,
      },
      local: {
        name: form.name.trim(),
        category: form.category,
        stock: Math.max(0, stockNum),
        unit: form.unit.trim(),
        lowStockThreshold: Math.max(0, thresholdNum),
        barcode: form.barcode.trim(),
      },
    })
    setAuthError('')
    setIsPinOpen(true)
  }

  const handleOpenEdit = (item) => {
    setEditingItem(item)
    setEditStock(item.stock)
    setEditError('')
    setEditBarcode(item.barcode || '')
    setEditBarcodeError('')
    setIsEditOpen(true)
  }

  const handleCloseEdit = closeEdit

  // Generate on Edit, for an existing item that has no barcode (or needs a new one).
  const handleGenerateEditBarcode = () => {
    try {
      setEditBarcode(generateUpcA(inventory.map((i) => i.barcode)))
      setEditBarcodeError('')
    } catch (err) {
      setEditBarcodeError(err.message)
    }
  }

  const handlePrintEditBarcode = () => {
    if (!printUpcLabel(editBarcode, editingItem?.name || '')) {
      setToast({ type: 'error', message: 'Allow pop-ups for this site to print the barcode label.' })
    }
  }

  // Print all: one sheet with every active item's barcode, like the kennel QR sheet.
  const handlePrintAllBarcodes = () => {
    const active = inventory.filter(isItemActive).filter((i) => i.barcode)
    const printable = active.filter((i) => isPrintableBarcode(i.barcode))
    const result = printUpcLabels(
      printable
        .slice()
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((i) => ({ barcode: i.barcode, name: i.name, sub: formatItemCategory(i) })),
    )
    if (result === 'blocked') {
      setToast({ type: 'error', message: 'Allow pop-ups for this site to print the barcodes.' })
    } else if (result === 'empty') {
      setToast({ type: 'error', message: 'No items have a barcode yet. Open Edit on an item to generate one.' })
    } else if (printable.length < active.length) {
      const skipped = active.length - printable.length
      setToast({ message: `Printing ${printable.length} barcodes. ${skipped} skipped because their barcode is too long or has unsupported characters.` })
    }
  }

  const handleSaveEdit = async (e) => {
    e.preventDefault()
    if (!editingItem) return

    const newStock = parseInt(editStock, 10)
    if (Number.isNaN(newStock) || newStock < 0) {
      setEditError('Please enter a valid stock quantity.')
      return
    }

    const delta = newStock - editingItem.stock
    const barcodeChanged = editBarcode !== (editingItem.barcode || '')

    if (barcodeChanged) {
      if (delta !== 0) {
        setEditError(token
          ? 'Stock changes are saved separately from barcode changes. Put the stock back to save just the barcode.'
          : "Demo accounts can't save stock changes. Put the stock back to save just the barcode.")
        return
      }
      setPendingAction({
        type: 'barcode',
        payload: { item_id: editingItem.id, barcode: editBarcode },
        local: { id: editingItem.id, barcode: editBarcode },
        successMessage: `${editingItem.name} barcode saved as ${editBarcode}.`,
      })
      setAuthError('')
      setIsPinOpen(true)
      return
    }

    if (delta === 0) {
      closeEdit()
      return
    }

    // Any stock change — up or down — goes through the password modal now;
    // it previously only gated increases, and only when a token was set.
    setPendingAction({
      type: 'edit',
      payload: { item_id: editingItem.id, quantity_added: delta },
      local: { id: editingItem.id, delta },
      successMessage: `${editingItem.name} stock updated to ${newStock}.`,
    })
    setAuthError('')
    setIsPinOpen(true)
  }

  // GAP FIX (backend): there used to be no delete/retire endpoint at all, so
  // this was local-only with just an "are you sure" confirm. The backend now
  // has a real soft-delete (is_active toggle), password-gated the same way
  // restock already is — routed through the same PinModal as add/edit.
  const handleToggleActive = (item) => {
    setPendingAction({
      type: isItemActive(item) ? 'deactivate' : 'reactivate',
      payload: { item_id: item.id },
      local: { id: item.id, is_active: !isItemActive(item) },
      successMessage: `${item.name} was ${isItemActive(item) ? 'deactivated' : 'reactivated'}.`,
    })
    setAuthError('')
    setIsPinOpen(true)
  }

  return (
    <>
      <Toast toast={toast} onClose={closeToast} />
      <style>{`
        .inventory-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .inventory-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .inventory-inactive-toggle { display: inline-flex; align-items: center; gap: 0.45rem; font-size: 0.85rem; color: var(--text-light); cursor: pointer; white-space: nowrap; }
        .inventory-inactive-toggle input { width: 16px; height: 16px; accent-color: var(--teal); cursor: pointer; }
        .inventory-search-wrap { position: relative; flex: 1; min-width: 200px; display: flex; align-items: center; }
        .inventory-search-icon { position: absolute; left: 0.9rem; color: var(--text-muted); pointer-events: none; display: flex; }
        .inventory-search { width: 100%; padding: 0.75rem 1rem 0.75rem 2.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .inventory-search:focus { border-color: var(--gold); }
        .inventory-required { color: #c62828; margin-left: 0.15rem; }
        .inventory-table .dashboard-table__head th { text-align: left; }
        .inventory-table .dashboard-table__body td { text-align: left; }
        .inventory-add-btn { padding: 0.75rem 1.25rem; background: var(--gold); color: var(--teal-dark); border: none; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; white-space: nowrap; }
        .inventory-add-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .inventory-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .inventory-tab { padding: 0.5rem 1rem; background: transparent; border: 1.5px solid var(--border); border-radius: 999px; color: var(--text); font-size: 0.85rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s; white-space: nowrap; }
        .inventory-tab:hover { border-color: var(--gold); color: var(--teal); }
        .inventory-tab--active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .inventory-tab--active:hover { background: var(--teal-light); border-color: var(--teal-light); color: var(--white); }
        .inventory-action-btn { width: 28px; height: 28px; border-radius: 50%; border: none; background: var(--teal); color: var(--white); font-size: 1rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: background 0.2s; margin-right: 0.4rem; }
        .inventory-action-btn:last-child { margin-right: 0; }
        .inventory-actions { display: inline-flex; flex-wrap: nowrap; align-items: center; gap: 0.4rem; }
        .inventory-actions .inventory-action-btn { margin-right: 0; flex-shrink: 0; }
        .inventory-action-btn:hover { background: var(--teal-light); }
        .inventory-action-btn--danger { background: #c62828; }
        .inventory-action-btn--danger:hover { background: #a91d2a; }
        .inventory-inactive-tag { display: inline-block; margin-left: 0.5rem; font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.3px; padding: 0.15rem 0.5rem; border-radius: 999px; background: rgba(198,40,40,0.1); color: #c62828; }
        .inventory-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: pinFadeIn 0.2s ease; }
        .inventory-modal { background: var(--white); border-radius: var(--radius-md); width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg); animation: pinSlideUp 0.25s ease; }
        .inventory-modal__header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .inventory-modal__title { margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--teal); }
        .inventory-modal__close { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center; }
        .inventory-modal__close:hover { color: var(--text); }
        .inventory-modal__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
        .inventory-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .inventory-field label { font-size: 0.85rem; font-weight: 600; color: var(--teal); }
        .inventory-field input, .inventory-field select { width: 100%; box-sizing: border-box; padding: 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.95rem; color: var(--text); font-family: inherit; outline: none; }
        .inventory-field input:focus, .inventory-field select:focus { border-color: var(--gold); }
        .inventory-field input:disabled { background: #f5f5f5; color: var(--text-muted); cursor: not-allowed; }
        .inventory-field__row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
        .inventory-barcode-row { display: flex; gap: 0.5rem; align-items: stretch; }
        .inventory-barcode-row input { flex: 1; min-width: 0; }
        .inventory-barcode-generate { flex-shrink: 0; padding: 0 1rem; border-radius: var(--radius-sm); border: 1.5px solid var(--teal); background: transparent; color: var(--teal); font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background 0.2s, color 0.2s; }
        .inventory-barcode-generate:hover:not(:disabled) { background: var(--teal); color: var(--white); }
        .inventory-barcode-generate:disabled { opacity: 0.45; cursor: not-allowed; }
        .inventory-print-all-btn { display: inline-flex; align-items: center; gap: 0.4rem; border: 1.5px solid var(--teal); background: var(--teal); color: #fff; border-radius: 10px; padding: 0.5rem 0.9rem; font: inherit; font-size: 0.82rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .inventory-print-all-btn:hover { opacity: 0.92; }
        .inventory-field__hint { font-size: 0.78rem; color: var(--text-muted); }
        .inventory-barcode-preview { display: flex; flex-direction: column; align-items: center; gap: 0.5rem; padding: 0.75rem; border: 1px dashed var(--border); border-radius: var(--radius-sm); background: #fff; }
        .inventory-barcode-preview__svg svg { display: block; max-width: 100%; height: auto; }
        .inventory-barcode-print { display: inline-flex; align-items: center; gap: 0.35rem; border: 1px solid var(--border); background: var(--white); color: var(--teal); border-radius: 8px; padding: 0.3rem 0.7rem; font: inherit; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
        .inventory-barcode-print:hover { border-color: var(--teal); }
        .inventory-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
        .inventory-modal__btn { padding: 0.75rem 1.5rem; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; border: none; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .inventory-modal__btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .inventory-modal__btn--primary { background: var(--gold); color: var(--teal-dark); }
        .inventory-modal__btn--secondary { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .inventory-form-error { color: #c62828; font-size: 0.85rem; }
        .pet-form-field-error { display: inline-flex; align-items: center; gap: 0.35rem; color: #e53e3e; font-size: 0.8rem; font-weight: 600; margin-top: 0.3rem; }
        .pet-form-field-error-icon { width: 14px; height: 14px; flex-shrink: 0; }
        .inventory-field.has-error input, .inventory-field.has-error .custom-select__trigger { border-color: #e53e3e; background: #fff5f5; }
        .inventory-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
        .inventory-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; transition: all 0.2s ease; }
        .inventory-pagination__btn:hover:not(:disabled) { background: rgba(11,60,63,0.06); border-color: var(--teal); }
        .inventory-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .inventory-pagination__label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }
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
        <MetricCard
          label="Total SKUs"
          value={totalSkus}
          iconColor="blue"
          icon={
            <>
              <path d="M3 7V5a2 2 0 0 1 2-2h2" />
              <path d="M17 3h2a2 2 0 0 1 2 2v2" />
              <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
              <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
              <path d="M8 7v10" />
              <path d="M12 7v10" />
              <path d="M17 7v10" />
            </>
          }
        />
        <MetricCard
          label="In Stock"
          value={inStockCount}
          iconColor="green"
          icon={
            <>
              <path d="M12 22V12" />
              <path d="m16 17 2 2 4-4" />
              <path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" />
              <path d="M3.29 7 12 12l8.71-5" />
              <path d="m7.5 4.27 8.997 5.148" />
            </>
          }
        />
        <MetricCard
          label="Low Stock"
          value={lowStockCount}
          iconColor="amber"
          icon={
            <>
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
            </>
          }
        />
        <MetricCard
          label="Out of Stock"
          value={outOfStockCount}
          iconColor="red"
          icon={
            <>
              <path d="M12 22V12" />
              <path d="m16.5 14.5 5 5" />
              <path d="m16.5 19.5 5-5" />
              <path d="M21 10.5V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l.13-.074" />
              <path d="M3.29 7 12 12l8.71-5" />
              <path d="m7.5 4.27 8.997 5.148" />
            </>
          }
        />
      </div>

      <DashboardCard title="Inventory List">
        <div className="inventory-controls">
          <div className="inventory-search-wrap">
            <span className="inventory-search-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </span>
            <input
              className="inventory-search"
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            />
          </div>
          <label className="inventory-inactive-toggle">
            <input
              type="checkbox"
              checked={showInactive}
              onChange={(e) => { setShowInactive(e.target.checked); setActiveCategory('All'); setPage(1) }}
            />
            Show inactive items
          </label>
          <button type="button" className="inventory-print-all-btn" onClick={handlePrintAllBarcodes}>
            <Printer size={15} /> Print all barcodes
          </button>
          <button className="inventory-add-btn" onClick={handleOpenAdd}>
            + Add Supply
          </button>
        </div>

        <div className="inventory-tabs">
          {['All', ...realCategories].map((cat) => (
            <button
              key={cat}
              className={`inventory-tab ${activeCategory === cat ? 'inventory-tab--active' : ''}`}
              onClick={() => { setActiveCategory(cat); setPage(1) }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inventory-table">
          <DashboardTable
            columns={['Item Name', 'Barcode ID', 'Category', 'Stock', 'Unit', 'Status', 'Actions']}
            data={paginatedItems}
            renderRow={(item) => {
              const status = getInventoryStatus(item)
              return (
                <>
                  <td>{item.name}{!isItemActive(item) && <span className="inventory-inactive-tag">Inactive</span>}</td>
                  <td>{item.barcode || '—'}</td>
                  <td>{formatItemCategory(item)}</td>
                  <td>{item.stock}</td>
                  <td>{capitalize(item.unit)}</td>
                  <td><StatusBadge status={status} /></td>
                  <td>
                    {/* One row: on phones the narrow column stacked them */}
                    <div className="inventory-actions">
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
                    {!isItemActive(item) ? (
                      <button
                        className="inventory-action-btn"
                        onClick={() => handleToggleActive(item)}
                        title="Reactivate product"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </button>
                    ) : (
                      <button
                        className="inventory-action-btn inventory-action-btn--danger"
                        onClick={() => handleToggleActive(item)}
                        title="Deactivate product"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <line x1="8" y1="12" x2="16" y2="12" />
                        </svg>
                      </button>
                    )}
                    </div>
                  </td>
                </>
              )
            }}
          />
        </div>
        {totalPages > 1 && (
          <div className="inventory-pagination" aria-label="Inventory pages">
            <button
              className="inventory-pagination__btn"
              type="button"
              disabled={clampedPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="inventory-pagination__label">{clampedPage} of {totalPages}</span>
            <button
              className="inventory-pagination__btn"
              type="button"
              disabled={clampedPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Next page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
            </button>
          </div>
        )}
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
              <div className={`inventory-field ${fieldErrors.name ? 'has-error' : ''}`}>
                <label htmlFor="inv-name">Item Name<span className="inventory-required">*</span></label>
                <input
                  id="inv-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => { setForm({ ...form, name: e.target.value }); setFieldErrors({ ...fieldErrors, name: '' }) }}
                  placeholder="e.g. Bowl Booster"
                />
                <FieldError message={fieldErrors.name} />
              </div>
              <div className={`inventory-field ${fieldErrors.barcode ? 'has-error' : ''}`}>
                <label htmlFor="inv-barcode">Barcode ID<span className="inventory-required">*</span></label>
                <div className="inventory-barcode-row">
                <input
                  id="inv-barcode"
                  type="text"
                  inputMode="numeric"
                  maxLength={BARCODE_LENGTH}
                  value={form.barcode}
                  onChange={(e) => {
                    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, BARCODE_LENGTH)
                    setForm({ ...form, barcode: digitsOnly })
                    setFieldErrors({ ...fieldErrors, barcode: '' })
                  }}
                  placeholder={`${BARCODE_LENGTH}-digit barcode, e.g. 840123400011`}
                />
                <button type="button" className="inventory-barcode-generate" onClick={handleGenerateBarcode}>
                  {form.barcode ? 'Regenerate' : 'Generate'}
                </button>
                </div>
                {!form.barcode && !fieldErrors.barcode && (
                  <span className="inventory-field__hint">No barcode on the product? Click Generate to create one.</span>
                )}
                <FieldError message={fieldErrors.barcode} />
                {isValidUpcA(form.barcode) && (
                  <div className="inventory-barcode-preview">
                    <div className="inventory-barcode-preview__svg" dangerouslySetInnerHTML={{ __html: upcASvg(form.barcode) }} />
                    <button type="button" className="inventory-barcode-print" onClick={handlePrintBarcode}>
                      <Printer size={14} /> Print label
                    </button>
                  </div>
                )}
              </div>
              <div className={`inventory-field ${fieldErrors.category ? 'has-error' : ''}`}>
                <label>Category<span className="inventory-required">*</span></label>
                <CustomSelect
                  variant="field"
                  ariaLabel="Category"
                  value={form.category}
                  options={categoryOptions}
                  onChange={(category) => { setForm({ ...form, category }); setFieldErrors({ ...fieldErrors, category: '' }) }}
                  placeholder="Select a category"
                  hidePlaceholderOption
                />
                <FieldError message={fieldErrors.category} />
              </div>
              <div className="inventory-field__row">
                <div className={`inventory-field ${fieldErrors.stock ? 'has-error' : ''}`}>
                  <label htmlFor="inv-stock">Quantity<span className="inventory-required">*</span></label>
                  <input
                    id="inv-stock"
                    type="number"
                    min="0"
                    inputMode="numeric"
                    onKeyDown={blockNonIntegerKeys}
                    value={form.stock}
                    onChange={(e) => { setForm({ ...form, stock: e.target.value }); setFieldErrors({ ...fieldErrors, stock: '' }) }}
                    placeholder="0"
                  />
                  <FieldError message={fieldErrors.stock} />
                </div>
                <div className={`inventory-field ${fieldErrors.unit ? 'has-error' : ''}`}>
                  <label htmlFor="inv-unit">Unit<span className="inventory-required">*</span></label>
                  <input
                    id="inv-unit"
                    type="text"
                    value={form.unit}
                    onChange={(e) => { setForm({ ...form, unit: e.target.value }); setFieldErrors({ ...fieldErrors, unit: '' }) }}
                    placeholder="e.g. pieces, bottles"
                  />
                  <FieldError message={fieldErrors.unit} />
                </div>
              </div>
              <div className={`inventory-field ${fieldErrors.lowStockThreshold ? 'has-error' : ''}`}>
                <label htmlFor="inv-threshold">Low Stock Threshold<span className="inventory-required">*</span></label>
                <input
                  id="inv-threshold"
                  type="number"
                  min="0"
                  inputMode="numeric"
                  onKeyDown={blockNonIntegerKeys}
                  value={form.lowStockThreshold}
                  onChange={(e) => { setForm({ ...form, lowStockThreshold: e.target.value }); setFieldErrors({ ...fieldErrors, lowStockThreshold: '' }) }}
                  placeholder="0"
                />
                <FieldError message={fieldErrors.lowStockThreshold} />
              </div>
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
                  <input id="edit-category" type="text" value={capitalize(editingItem.category)} disabled />
                </div>
                <div className="inventory-field">
                  <label htmlFor="edit-unit">Unit</label>
                  <input id="edit-unit" type="text" value={capitalize(editingItem.unit)} disabled />
                </div>
              </div>
              <div className={`inventory-field ${editBarcodeError ? 'has-error' : ''}`}>
                <label htmlFor="edit-barcode">Barcode ID</label>
                <div className="inventory-barcode-row">
                  <input id="edit-barcode" type="text" value={editBarcode} placeholder="No barcode yet" disabled />
                  <button
                    type="button"
                    className="inventory-barcode-generate"
                    onClick={handleGenerateEditBarcode}
                  >
                    {editBarcode ? 'Regenerate' : 'Generate'}
                  </button>
                </div>
                {editBarcode !== (editingItem.barcode || '') ? (
                  <span className="inventory-field__hint">New barcode. Click Save to keep it.</span>
                ) : !editBarcode && (
                  <span className="inventory-field__hint">This item has no barcode. Click Generate to create one.</span>
                )}
                <FieldError message={editBarcodeError} />
                {editBarcode && !isPrintableBarcode(editBarcode) && (
                  <span className="inventory-field__hint">This barcode is too long or has unsupported characters, so it can&apos;t be printed here.</span>
                )}
                {isPrintableBarcode(editBarcode) && (
                  <div className="inventory-barcode-preview">
                    <div className="inventory-barcode-preview__svg" dangerouslySetInnerHTML={{ __html: barcodeSvg(editBarcode) }} />
                    <button type="button" className="inventory-barcode-print" onClick={handlePrintEditBarcode}>
                      <Printer size={14} /> Print label
                    </button>
                  </div>
                )}
              </div>
              <div className={`inventory-field ${editError ? 'has-error' : ''}`}>
                <label htmlFor="edit-stock">Stock Quantity</label>
                <input
                  id="edit-stock"
                  type="number"
                  min="0"
                  inputMode="numeric"
                  onKeyDown={blockNonIntegerKeys}
                  value={editStock}
                  onChange={(e) => {
                    setEditStock(e.target.value)
                    setEditError('')
                  }}
                  placeholder="0"
                />
                <FieldError message={editError} />
              </div>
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
        onClose={handleAuthClose}
        onConfirm={handlePasswordConfirm}
        title="Confirm Your Password"
        description="Re-enter your account password to confirm this inventory change."
        error={authError}
        submitting={authSubmitting}
        countTowardLockout={!authErrorIsSessionIssue}
      />
    </>
  )
}

export default ManagerInventoryPage
