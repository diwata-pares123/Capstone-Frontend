import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import { MANAGEABLE_ROLES } from '../utils/accounts.js'

const formatRole = (raw) => {
  if (!raw) return ''
  return raw
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

const ManagerAccountsPage = ({ accounts, onAddAccount, onDeleteAccount, managerEmail }) => {
  const [search, setSearch] = useState('')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: MANAGEABLE_ROLES[0],
  })
  const [formError, setFormError] = useState('')

  const filteredAccounts = useMemo(() => {
    const term = search.toLowerCase().trim()
    return accounts.filter((acc) => acc.role !== 'bussowner' && (acc.name.toLowerCase().includes(term) || acc.email.toLowerCase().includes(term) || acc.role.toLowerCase().includes(term)))
  }, [accounts, search])

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: MANAGEABLE_ROLES[0],
    })
    setFormError('')
  }

  const handleOpenAdd = () => {
    resetForm()
    setIsAddOpen(true)
  }

  const handleCloseAdd = () => {
    setIsAddOpen(false)
  }

  const handleSubmitAdd = (e) => {
    e.preventDefault()
    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      role: form.role,
    }

    if (!trimmed.name || !trimmed.email || !trimmed.password) {
      setFormError('Please fill in all fields.')
      return
    }
    if (trimmed.password !== form.confirmPassword) {
      setFormError('Passwords do not match.')
      return
    }
    if (accounts.some((acc) => acc.email.toLowerCase() === trimmed.email)) {
      setFormError('An account with this email already exists.')
      return
    }

    setConfirm({
      type: 'add',
      data: trimmed,
      title: 'Confirm Add Account',
      message: `Are you sure you want to add the account for ${trimmed.email}?`,
      confirmText: 'Add Account',
    })
  }

  const handleConfirmAdd = () => {
    if (!confirm || confirm.type !== 'add') return
    onAddAccount(confirm.data)
    setConfirm(null)
    setIsAddOpen(false)
    resetForm()
  }

  const handleDeleteClick = (acc) => {
    setConfirm({
      type: 'delete',
      data: acc,
      title: 'Confirm Delete Account',
      message: `Are you sure you want to delete the account for ${acc.email}? This action cannot be undone.`,
      confirmText: 'Delete Account',
    })
  }

  const handleConfirmDelete = () => {
    if (!confirm || confirm.type !== 'delete') return
    onDeleteAccount(confirm.data.email)
    setConfirm(null)
  }

  const closeConfirm = () => {
    setConfirm(null)
  }

  return (
    <>
      <style>{`
        .accounts-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .accounts-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .accounts-search:focus { border-color: var(--gold); }
        .accounts-add-btn { padding: 0.75rem 1.25rem; background: var(--gold); color: var(--teal-dark); border: none; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; white-space: nowrap; }
        .accounts-add-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-delete-btn { padding: 0.5rem 1rem; background: #c62828; color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .accounts-delete-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-delete-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .accounts-table .dashboard-table__head th { text-align: center; }
        .accounts-table .dashboard-table__body td { text-align: center; }
        .accounts-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: accountFadeIn 0.2s ease; }
        .accounts-modal { background: var(--white); border-radius: var(--radius-md); width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg); animation: accountSlideUp 0.25s ease; }
        .accounts-modal__header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .accounts-modal__title { margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--teal); }
        .accounts-modal__close { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center; }
        .accounts-modal__close:hover { color: var(--text); }
        .accounts-modal__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
        .accounts-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .accounts-field label { font-size: 0.85rem; font-weight: 600; color: var(--teal); }
        .accounts-field input, .accounts-field select { padding: 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.95rem; color: var(--text); font-family: inherit; outline: none; }
        .accounts-field input:focus, .accounts-field select:focus { border-color: var(--gold); }
        .accounts-field__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .accounts-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
        .accounts-modal__btn { padding: 0.75rem 1.5rem; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; border: none; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .accounts-modal__btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-modal__btn--primary { background: var(--gold); color: var(--teal-dark); }
        .accounts-modal__btn--secondary { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .accounts-form-error { color: #c62828; font-size: 0.85rem; }
        @keyframes accountFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes accountSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          .accounts-controls { flex-direction: column; align-items: stretch; }
          .accounts-field__row { grid-template-columns: 1fr; }
        }
      `}</style>

      <DashboardCard title="Accounts">
        <div className="accounts-controls">
          <input
            className="accounts-search"
            type="text"
            placeholder="Search account..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="accounts-add-btn" onClick={handleOpenAdd}>
            + Add Account
          </button>
        </div>

        <div className="accounts-table">
          <DashboardTable
            columns={['Name', 'Email', 'Role', 'Actions']}
            data={filteredAccounts}
            renderRow={(acc) => (
              <>
                <td>{acc.name}</td>
                <td>{acc.email}</td>
                <td>{formatRole(acc.role)}</td>
                <td>
                  <button
                    className="accounts-delete-btn"
                    onClick={() => handleDeleteClick(acc)}
                    disabled={acc.email.toLowerCase() === (managerEmail || '').toLowerCase()}
                  >
                    Delete
                  </button>
                </td>
              </>
            )}
          />
        </div>
      </DashboardCard>

      {isAddOpen && (
        <div className="accounts-modal-overlay" onClick={handleCloseAdd}>
          <div className="accounts-modal" onClick={(e) => e.stopPropagation()}>
            <div className="accounts-modal__header">
              <h3 className="accounts-modal__title">Add Account</h3>
              <button className="accounts-modal__close" onClick={handleCloseAdd} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmitAdd} className="accounts-modal__body">
              <div className="accounts-field">
                <label htmlFor="acc-name">Full Name</label>
                <input
                  id="acc-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Jane Doe"
                  required
                />
              </div>
              <div className="accounts-field">
                <label htmlFor="acc-email">Email</label>
                <input
                  id="acc-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. staff@gmail.com"
                  required
                />
              </div>
              <div className="accounts-field__row">
                <div className="accounts-field">
                  <label htmlFor="acc-password">Password</label>
                  <input
                    id="acc-password"
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="••••••"
                    required
                  />
                </div>
                <div className="accounts-field">
                  <label htmlFor="acc-confirm">Confirm Password</label>
                  <input
                    id="acc-confirm"
                    type="password"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    placeholder="••••••"
                    required
                  />
                </div>
              </div>
              <div className="accounts-field">
                <label htmlFor="acc-role">Role</label>
                <select
                  id="acc-role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  required
                >
                  {MANAGEABLE_ROLES.map((r) => (
                    <option key={r} value={r}>{formatRole(r)}</option>
                  ))}
                </select>
              </div>
              {formError && <div className="accounts-form-error">{formError}</div>}
              <div className="accounts-modal__actions">
                <button type="button" className="accounts-modal__btn accounts-modal__btn--secondary" onClick={handleCloseAdd}>
                  Cancel
                </button>
                <button type="submit" className="accounts-modal__btn accounts-modal__btn--primary">
                  Add Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!confirm}
        onClose={closeConfirm}
        onConfirm={confirm?.type === 'delete' ? handleConfirmDelete : handleConfirmAdd}
        title={confirm?.title || 'Confirm'}
        message={confirm?.message || ''}
        confirmText={confirm?.confirmText || 'Confirm'}
      />
    </>
  )
}

export default ManagerAccountsPage
