import { useState, useEffect, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { CustomSelect, FieldError } from '../components/PetFormFields.jsx'
import { createAccount, listAccounts, deactivateAccount, reactivateAccount } from '../services/accountsService.js'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'
import TablePagination, { paginate } from '../components/TablePagination.jsx'

const POLL_INTERVAL_MS = 30000

const titleCase = (str) =>
  str ? str.replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()) : str

// Same flat list/shape as the old MANAGEABLE_ROLES, now backed by the real
// numeric role_id (+ specialization for the two attendant/groomer options)
// instead of a fake string role. Business Owner was never offered here
// before and still isn't — server-side this list only ever contains
// role_id 2/3/4/5 anyway. "User" (role_id 4) isn't offered either: customers
// self-register through Sign Up, a Manager has no reason to create one.
const ROLE_OPTIONS = [
  { value: 'pet_attendant', label: 'Pet Attendant', role_id: 3, specialization: 'attendant' },
  { value: 'pet_groomer', label: 'Pet Groomer', role_id: 3, specialization: 'groomer' },
  { value: 'frontdesk', label: 'Frontdesk', role_id: 2 },
  { value: 'manager', label: 'Manager', role_id: 5 },
]

// The list endpoint doesn't return specialization, so role_id 3 can't be
// split into Attendant/Groomer here the way the add-account form can.
const ROLE_ID_LABEL = { 1: 'Business Owner', 2: 'Frontdesk', 3: 'Attendant/Groomer', 4: 'Pet Owner', 5: 'Manager' }
const formatRole = (acc) => ROLE_ID_LABEL[acc.role_id] || `Role ${acc.role_id}`

const ManagerAccountsPage = ({ token, currentUserEmail }) => {
  const [accounts, setAccounts] = useState([])
  const [search, setSearch] = useState('')
  const [activeRole, setActiveRole] = useState('All')
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [pageError, setPageError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ROLE_OPTIONS[0].value,
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')

  // The backend returns every account (2,000+, mostly old test accounts) in
  // one go -- the request itself is quick (~2s); drawing every row at once
  // was what made the page slow. So: 10 rows per page, and "Loading
  // accounts…" until the first response instead of "No data available".
  const [page, setPage] = useState(1)
  const [loaded, setLoaded] = useState(false)

  const refetchAccounts = () => {
    listAccounts({ token })
      .then((res) => { if (res?.success) setAccounts(res.data); setLoaded(true) })
      .catch(() => setLoaded(true))
  }

  useEffect(() => {
    refetchAccounts()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])
  useVisiblePolling(refetchAccounts, POLL_INTERVAL_MS)

  // role_id 1 (Business Owner) is excluded from this list entirely, same as
  // before -- so the filter tabs only ever offer roles that can actually
  // appear here (Frontdesk, Attendant/Groomer, User, Manager).
  const roleTabs = useMemo(
    () => [...new Set(accounts.filter((acc) => acc.role_id !== 1).map((acc) => formatRole(acc)))].sort(),
    [accounts]
  )

  const filteredAccounts = useMemo(() => {
    const term = search.toLowerCase().trim()
    return accounts.filter((acc) =>
      acc.role_id !== 1 &&
      (activeRole === 'All' || formatRole(acc) === activeRole) &&
      (acc.name.toLowerCase().includes(term) || acc.email.toLowerCase().includes(term) || formatRole(acc).toLowerCase().includes(term))
    )
  }, [accounts, search, activeRole])
  const { totalPages, current, pageItems } = paginate(filteredAccounts, page)

  // They'll only ever have the one manager — once an active account with
  // role_id 5 exists, drop "Manager" from the role list so a second one
  // can't be created by accident.
  const hasActiveManager = accounts.some((acc) => acc.role_id === 5 && acc.is_active)
  const availableRoleOptions = useMemo(
    () => ROLE_OPTIONS.filter((r) => r.value !== 'manager' || !hasActiveManager),
    [hasActiveManager]
  )

  const resetForm = () => {
    setForm({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: availableRoleOptions[0]?.value || ROLE_OPTIONS[0].value,
    })
    setFieldErrors({})
    setFormError('')
    setShowPassword(false)
    setShowConfirmPassword(false)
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
      name: titleCase(form.name.trim()),
      email: form.email.trim().toLowerCase(),
      password: form.password,
      role_id: roleOption.role_id,
      specialization: roleOption.specialization,
    }

    const errors = {}
    if (!trimmed.name) errors.name = 'Please enter a full name.'
    if (!trimmed.email) {
      errors.email = 'Please enter an email.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      errors.email = 'Please enter a valid email.'
    }
    if (!trimmed.password) {
      errors.password = 'Please create a password.'
    } else if (trimmed.password.length < 6) {
      errors.password = 'Password must be at least 6 characters.'
    } else if (trimmed.password.length > 20) {
      errors.password = 'Password must be 20 characters or less.'
    } else if (!/\d/.test(trimmed.password)) {
      errors.password = 'Password must contain at least one number.'
    }
    if (!form.confirmPassword) {
      errors.confirmPassword = 'Please confirm the password.'
    } else if (trimmed.password !== form.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match.'
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }
    setFieldErrors({})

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
    // A failure closes this confirm dialog so the error, which shows on the
    // Add Account form underneath, can actually be seen.
    const showFailure = (message) => {
      setConfirm(null)
      setFormError(message)
    }
    createAccount({ token, ...confirm.data })
      .then((res) => {
        if (!res?.success) {
          showFailure(res?.message || 'Could not create this account. Please try again.')
          return
        }
        // GAP FIX (backend): POST /auth/accounts now returns the full
        // created record, so the new row can be pushed straight into local
        // state instead of re-fetching the entire (now 600+ row) accounts
        // list just to pick up one addition.
        if (res.data) setAccounts((prev) => [res.data, ...prev])
        else refetchAccounts()
        setConfirm(null)
        setIsAddOpen(false)
        resetForm()
      })
      .catch((err) => showFailure(err?.message || 'Could not create this account. Please try again.'))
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
    if (!confirm) return
    const action = confirm.type === 'deactivate' ? deactivateAccount : reactivateAccount
    action({ token, user_id: confirm.data.user_id })
      .then((res) => {
        if (!res?.success) {
          setPageError(res?.message || 'Could not update this account. Please try again.')
          setConfirm(null)
          return
        }
        // GAP FIX (backend): deactivate/reactivate now also return the full
        // updated record -- swap just that one row in place instead of
        // re-fetching the whole list.
        if (res.data) {
          setAccounts((prev) => prev.map((acc) => (acc.user_id === res.data.user_id ? res.data : acc)))
        } else {
          refetchAccounts()
        }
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
        .accounts-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .accounts-tab { padding: 0.5rem 1rem; border-radius: 999px; border: 1px solid var(--border); background: var(--white); color: var(--text); font-size: 0.85rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s ease; }
        .accounts-tab:hover { border-color: var(--gold); }
        .accounts-tab--active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .accounts-add-btn { padding: 0.75rem 1.25rem; background: var(--gold); color: var(--teal-dark); border: none; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; white-space: nowrap; }
        .accounts-add-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-delete-btn { padding: 0.5rem 1rem; background: #c62828; color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .accounts-delete-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-delete-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .accounts-delete-btn--reactivate { background: var(--teal); }
        .accounts-table .dashboard-table__head th { text-align: left; }
        .accounts-table .dashboard-table__body td { text-align: left; }
        .accounts-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: accountFadeIn 0.2s ease; }
        .accounts-modal { background: var(--white); border-radius: var(--radius-md); width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg); animation: accountSlideUp 0.25s ease; }
        .accounts-modal__header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .accounts-modal__title { margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--teal); }
        .accounts-modal__close { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center; }
        .accounts-modal__close:hover { color: var(--text); }
        .accounts-modal__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
        .accounts-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .accounts-field label { font-size: 0.85rem; font-weight: 600; color: var(--teal); }
        .accounts-required { color: #e53e3e; margin-left: 0.15rem; }
        .accounts-field input, .accounts-field select { padding: 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.95rem; color: var(--text); font-family: inherit; outline: none; width: 100%; box-sizing: border-box; }
        .accounts-field input:focus, .accounts-field select:focus { border-color: var(--gold); }
        .accounts-field.has-error input, .accounts-field.has-error .custom-select__trigger { border-color: #e53e3e; background: #fff5f5; }
        .accounts-password-wrap { position: relative; display: flex; align-items: center; }
        .accounts-password-wrap input { padding-right: 2.75rem; }
        .accounts-password-eye { position: absolute; right: 0.75rem; background: none; border: none; color: #999; cursor: pointer; display: flex; align-items: center; padding: 0; }
        .accounts-password-eye:hover { color: var(--teal); }
        .accounts-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
        .accounts-modal__btn { padding: 0.75rem 1.5rem; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; border: none; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .accounts-modal__btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-modal__btn--primary { background: var(--gold); color: var(--teal-dark); }
        .accounts-modal__btn--secondary { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .accounts-form-error { color: #c62828; font-size: 0.85rem; }
        .pet-form-field-error { display: inline-flex; align-items: center; gap: 0.35rem; color: #e53e3e; font-size: 0.8rem; font-weight: 600; margin-top: 0.3rem; }
        .pet-form-field-error-icon { width: 14px; height: 14px; flex-shrink: 0; }
        @keyframes accountFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes accountSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          .accounts-controls { flex-direction: column; align-items: stretch; }
        }
      `}</style>

      <DashboardCard title="Accounts">
        <div className="accounts-controls">
          <SearchInput
            className="accounts-search"
            placeholder="Search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
          <button className="accounts-add-btn" onClick={handleOpenAdd}>
            + Add Account
          </button>
        </div>
        <div className="accounts-tabs">
          {['All', ...roleTabs].map((role) => (
            <button
              key={role}
              type="button"
              className={`accounts-tab ${activeRole === role ? 'accounts-tab--active' : ''}`}
              onClick={() => { setActiveRole(role); setPage(1) }}
            >
              {role}
            </button>
          ))}
        </div>
        {pageError && <p className="accounts-form-error">{pageError}</p>}

        <div className="accounts-table">
          <DashboardTable
            columns={['Full Name', 'Email', 'Role', 'Actions']}
            data={pageItems}
            emptyMessage={loaded ? 'No accounts found.' : 'Loading accounts…'}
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
        <TablePagination page={current} totalPages={totalPages} onChange={setPage} />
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
              <div className={`accounts-field ${fieldErrors.name ? 'has-error' : ''}`}>
                <label htmlFor="acc-name">Full Name<span className="accounts-required">*</span></label>
                <input
                  id="acc-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => { setForm({ ...form, name: e.target.value }); setFieldErrors({ ...fieldErrors, name: '' }) }}
                  placeholder="e.g. Jane Doe"
                />
                <FieldError message={fieldErrors.name} />
              </div>
              <div className={`accounts-field ${fieldErrors.email ? 'has-error' : ''}`}>
                <label htmlFor="acc-email">Email<span className="accounts-required">*</span></label>
                <input
                  id="acc-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => { setForm({ ...form, email: e.target.value }); setFieldErrors({ ...fieldErrors, email: '' }) }}
                  placeholder="e.g. staff@gmail.com"
                />
                <FieldError message={fieldErrors.email} />
              </div>
              <div className={`accounts-field ${fieldErrors.password ? 'has-error' : ''}`}>
                <label htmlFor="acc-password">Password<span className="accounts-required">*</span></label>
                <div className="accounts-password-wrap">
                  <input
                    id="acc-password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => { setForm({ ...form, password: e.target.value }); setFieldErrors({ ...fieldErrors, password: '' }) }}
                    placeholder="At least 6 characters"
                  />
                  <button type="button" className="accounts-password-eye" onClick={() => setShowPassword((v) => !v)} aria-label="Toggle password visibility">
                    {showPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </svg>
                    )}
                  </button>
                </div>
                <FieldError message={fieldErrors.password} />
              </div>
              <div className={`accounts-field ${fieldErrors.confirmPassword ? 'has-error' : ''}`}>
                <label htmlFor="acc-confirm">Confirm Password<span className="accounts-required">*</span></label>
                <div className="accounts-password-wrap">
                  <input
                    id="acc-confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => { setForm({ ...form, confirmPassword: e.target.value }); setFieldErrors({ ...fieldErrors, confirmPassword: '' }) }}
                    placeholder="Re-enter password"
                  />
                  <button type="button" className="accounts-password-eye" onClick={() => setShowConfirmPassword((v) => !v)} aria-label="Toggle password visibility">
                    {showConfirmPassword ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </svg>
                    )}
                  </button>
                </div>
                <FieldError message={fieldErrors.confirmPassword} />
              </div>
              <div className="accounts-field">
                <label htmlFor="acc-role">Role<span className="accounts-required">*</span></label>
                <CustomSelect
                  variant="field"
                  value={availableRoleOptions.find((r) => r.value === form.role)?.label || ''}
                  options={availableRoleOptions.map((r) => r.label)}
                  onChange={(label) => {
                    const match = availableRoleOptions.find((r) => r.label === label)
                    if (match) setForm({ ...form, role: match.value })
                  }}
                  placeholder="Select a role"
                  hidePlaceholderOption
                />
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
