import { useState, useEffect, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import { createAccount, listAccounts, deactivateAccount, reactivateAccount } from '../services/accountsService.js'

// Same flat list/shape as the old MANAGEABLE_ROLES, now backed by the real
// numeric role_id (+ specialization for the two attendant/groomer options)
// instead of a fake string role. Business Owner was never offered here
// before and still isn't — server-side this list only ever contains
// role_id 2/3/4/5 anyway.
const ROLE_OPTIONS = [
  { value: 'user', label: 'User', role_id: 4 },
  { value: 'pet_attendant', label: 'Pet Attendant', role_id: 3, specialization: 'attendant' },
  { value: 'pet_groomer', label: 'Pet Groomer', role_id: 3, specialization: 'groomer' },
  { value: 'frontdesk', label: 'Frontdesk', role_id: 2 },
  { value: 'manager', label: 'Manager', role_id: 5 },
]

// The list endpoint doesn't return specialization, so role_id 3 can't be
// split into Attendant/Groomer here the way the add-account form can.
const ROLE_ID_LABEL = { 1: 'Business Owner', 2: 'Frontdesk', 3: 'Attendant/Groomer', 4: 'User', 5: 'Manager' }
const formatRole = (acc) => ROLE_ID_LABEL[acc.role_id] || `Role ${acc.role_id}`

const ManagerAccountsPage = ({ token, currentUserEmail }) => {
  const [accounts, setAccounts] = useState([])
  const [search, setSearch] = useState('')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [pageError, setPageError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ROLE_OPTIONS[0].value,
  })
  const [formError, setFormError] = useState('')

  const refetchAccounts = () => {
    if (!token) return
    listAccounts({ token })
      .then((res) => { if (res?.success) setAccounts(res.data) })
      .catch(() => {})
  }

  useEffect(() => {
    refetchAccounts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const filteredAccounts = useMemo(() => {
    const term = search.toLowerCase().trim()
    return accounts.filter((acc) => acc.role_id !== 1 && (acc.name.toLowerCase().includes(term) || acc.email.toLowerCase().includes(term) || formatRole(acc).toLowerCase().includes(term)))
  }, [accounts, search])

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: ROLE_OPTIONS[0].value,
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
    const roleOption = ROLE_OPTIONS.find((r) => r.value === form.role)
    const trimmed = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      role_id: roleOption.role_id,
      specialization: roleOption.specialization,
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
    if (!confirm || confirm.type !== 'add' || !token) return
    createAccount({ token, ...confirm.data })
      .then((res) => {
        if (!res?.success) {
          setFormError(res?.message || 'Could not create this account. Please try again.')
          return
        }
        refetchAccounts()
        setConfirm(null)
        setIsAddOpen(false)
        resetForm()
      })
      .catch((err) => setFormError(err?.message || 'Could not create this account. Please try again.'))
  }

  const handleDeleteClick = (acc) => {
    if (acc.is_active) {
      setConfirm({
        type: 'deactivate',
        data: acc,
        title: 'Confirm Deactivate Account',
        message: `Are you sure you want to deactivate the account for ${acc.email}? They will no longer be able to log in, but their data will be kept and this can be undone later.`,
        confirmText: 'Deactivate',
      })
    } else {
      setConfirm({
        type: 'reactivate',
        data: acc,
        title: 'Confirm Reactivate Account',
        message: `Are you sure you want to reactivate the account for ${acc.email}? They will be able to log in again.`,
        confirmText: 'Reactivate',
      })
    }
  }

  const handleConfirmDelete = () => {
    if (!confirm || !token) return
    const action = confirm.type === 'deactivate' ? deactivateAccount : reactivateAccount
    action({ token, user_id: confirm.data.user_id })
      .then((res) => {
        if (!res?.success) {
          setPageError(res?.message || 'Could not update this account. Please try again.')
          setConfirm(null)
          return
        }
        refetchAccounts()
        setConfirm(null)
      })
      .catch((err) => {
        setPageError(err?.message || 'Could not update this account. Please try again.')
        setConfirm(null)
      })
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
        .accounts-delete-btn--reactivate { background: var(--teal); }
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
        {pageError && <p className="accounts-form-error">{pageError}</p>}

        <div className="accounts-table">
          <DashboardTable
            columns={['Name', 'Email', 'Role', 'Actions']}
            data={filteredAccounts}
            renderRow={(acc) => (
              <>
                <td>{acc.name}</td>
                <td>{acc.email}</td>
                <td>{formatRole(acc)}</td>
                <td>
                  <button
                    className={`accounts-delete-btn ${!acc.is_active ? 'accounts-delete-btn--reactivate' : ''}`}
                    onClick={() => handleDeleteClick(acc)}
                    disabled={acc.is_active && acc.email.toLowerCase() === (currentUserEmail || '').toLowerCase()}
                  >
                    {acc.is_active ? 'Deactivate' : 'Reactivate'}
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
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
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
        onConfirm={confirm?.type === 'add' ? handleConfirmAdd : handleConfirmDelete}
        title={confirm?.title || 'Confirm'}
        message={confirm?.message || ''}
        confirmText={confirm?.confirmText || 'Confirm'}
      />
    </>
  )
}

export default ManagerAccountsPage
