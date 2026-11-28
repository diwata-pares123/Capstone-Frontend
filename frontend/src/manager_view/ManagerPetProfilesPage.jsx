import { useState, useMemo, useEffect } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { CustomSelect, DOG_BREEDS, CAT_BREEDS } from '../components/PetFormFields.jsx'
import { registerPet } from '../services/qrTrackingService.js'
import { listAccounts } from '../services/accountsService.js'

const ManagerPetProfilesPage = ({ pets = [], onViewPet, token, onPetAdded }) => {
  const [search, setSearch] = useState('')
  const [activeType, setActiveType] = useState('All')
  const [page, setPage] = useState(1)
  const [showAddModal, setShowAddModal] = useState(false)

  // Derived from the real data, same pattern as Inventory's category tabs --
  // whatever species values actually exist, never a guessed/hardcoded list.
  // Confirmed live: real records have inconsistent casing ("Dog" and "dog"
  // both exist), so comparing/deduping case-insensitively keeps those as
  // one tab instead of silently splitting a species across two.
  const petTypes = useMemo(
    () => [...new Set(pets.map((pet) => (pet.type || '').trim()).filter(Boolean).map((t) => t[0].toUpperCase() + t.slice(1).toLowerCase()))].sort(),
    [pets]
  )

  const filteredPets = useMemo(() => {
    const term = search.toLowerCase().trim()
    return pets.filter((pet) => {
      const matchesType = activeType === 'All' || (pet.type || '').toLowerCase() === activeType.toLowerCase()
      const matchesSearch =
        pet.id.toLowerCase().includes(term) ||
        pet.name.toLowerCase().includes(term) ||
        pet.breed.toLowerCase().includes(term) ||
        pet.type.toLowerCase().includes(term) ||
        pet.ownerName.toLowerCase().includes(term)
      return matchesType && matchesSearch
    })
  }, [pets, search, activeType])

  const itemsPerPage = 10
  const totalPages = Math.max(1, Math.ceil(filteredPets.length / itemsPerPage))
  const clampedPage = Math.min(page, totalPages)
  const paginatedPets = filteredPets.slice((clampedPage - 1) * itemsPerPage, clampedPage * itemsPerPage)

  // GAP FIX: Front Desk/Manager had no way to register a pet for a walk-in
  // customer at the counter -- the backend's CreatePetDto already supports
  // this via on_behalf_of_owner_id (role 1/2/4 allowed, server-verifies the
  // target is a real Pet Owner account), this page just never had a form
  // for it. Owner accounts loaded once the modal opens, same GET /accounts
  // Staff Assignments already uses (role-filtered client-side, matching
  // that page's own role_id === 3 pattern).
  const [ownerAccounts, setOwnerAccounts] = useState([])
  const [ownerSearch, setOwnerSearch] = useState('')
  const [selectedOwnerId, setSelectedOwnerId] = useState('')
  const [newPet, setNewPet] = useState({ name: '', species: 'Dog', breed: '', age: '', weight: '', sex: '' })
  const [addError, setAddError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!showAddModal || !token) return
    listAccounts({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setOwnerAccounts(res.data.filter((acc) => acc.role_id === 4 && acc.is_active))
        }
      })
      .catch(() => {})
  }, [showAddModal, token])

  const ownerMatches = useMemo(() => {
    const term = ownerSearch.toLowerCase().trim()
    if (!term) return ownerAccounts
    return ownerAccounts.filter((acc) => acc.name.toLowerCase().includes(term) || (acc.email || '').toLowerCase().includes(term))
  }, [ownerAccounts, ownerSearch])

  const resetAddForm = () => {
    setSelectedOwnerId('')
    setOwnerSearch('')
    setNewPet({ name: '', species: 'Dog', breed: '', age: '', weight: '', sex: '' })
    setAddError('')
  }

  const submitNewPet = async () => {
    if (!selectedOwnerId) { setAddError('Please select the pet\'s owner.'); return }
    if (!newPet.name.trim()) { setAddError("Please enter the pet's name."); return }
    setSubmitting(true)
    setAddError('')
    try {
      const res = await registerPet({
        token,
        on_behalf_of_owner_id: selectedOwnerId,
        name: newPet.name.trim(),
        species: newPet.species,
        breed: newPet.breed || undefined,
        age: newPet.age ? Number(newPet.age) : undefined,
        weight: newPet.weight ? Number(newPet.weight) : undefined,
        sex: newPet.sex || undefined,
      })
      if (!res?.success) {
        setAddError(res?.message || 'Could not register this pet. Please try again.')
        return
      }
      setShowAddModal(false)
      resetAddForm()
      onPetAdded?.()
    } catch (err) {
      setAddError(err?.message || 'Could not register this pet. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <style>{`
        .pet-profiles-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .pet-profiles-view-btn { padding: 0.5rem 1rem; background: var(--teal); color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background 0.2s, transform 0.15s; }
        .pet-profiles-view-btn:hover { background: var(--teal-light); transform: translateY(-1px); }
        .pet-profiles-table .dashboard-table__head th { text-align: left; }
        .pet-profiles-table .dashboard-table__body td { text-align: left; }
        .pet-profiles-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
        .pet-profiles-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; transition: all 0.2s ease; }
        .pet-profiles-pagination__btn:hover:not(:disabled) { background: rgba(11,60,63,0.06); border-color: var(--teal); }
        .pet-profiles-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .pet-profiles-pagination__label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }
        .pet-profiles-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .pet-profiles-tab { padding: 0.5rem 1rem; border-radius: 999px; border: 1px solid var(--border); background: var(--white); color: var(--text); font-size: 0.85rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s ease; }
        .pet-profiles-tab:hover { border-color: var(--gold); }
        .pet-profiles-tab--active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .pet-profiles-add-btn { padding: 0.6rem 1.1rem; background: var(--teal); color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; white-space: nowrap; transition: background 0.2s, transform 0.15s; }
        .pet-profiles-add-btn:hover { background: var(--teal-light); transform: translateY(-1px); }
        .pet-profiles-modal { position: fixed; inset: 0; background: rgba(0,0,0,.45); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 1rem; }
        .pet-profiles-modal-card { background: var(--white); border-radius: var(--radius-md); padding: 1.4rem; width: 100%; max-width: 460px; max-height: 88vh; overflow-y: auto; }
        .pet-profiles-modal-card h3 { margin: 0 0 1rem; color: var(--teal); }
        .pet-profiles-field { margin-bottom: 0.9rem; }
        .pet-profiles-field label { display: block; font-size: 0.8rem; font-weight: 700; color: var(--text); margin-bottom: 0.35rem; }
        .pet-profiles-field input { width: 100%; box-sizing: border-box; padding: 0.6rem 0.75rem; border-radius: 9px; border: 1px solid var(--border); font: inherit; font-size: 0.9rem; }
        .pet-profiles-owner-list { max-height: 160px; overflow-y: auto; border: 1px solid var(--border); border-radius: 9px; margin-top: 0.5rem; }
        .pet-profiles-owner-row { display: block; width: 100%; text-align: left; padding: 0.55rem 0.75rem; border: none; background: none; cursor: pointer; font: inherit; font-size: 0.85rem; border-bottom: 1px solid var(--border); }
        .pet-profiles-owner-row:last-child { border-bottom: none; }
        .pet-profiles-owner-row:hover { background: var(--cream); }
        .pet-profiles-owner-row--selected { background: #e8f3f3; font-weight: 700; color: var(--teal); }
        .pet-profiles-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
        .pet-profiles-modal-actions { display: flex; justify-content: flex-end; gap: .4rem; margin-top: 1.1rem; }
        .pet-profiles-cancel-btn { padding: 0.6rem 1.1rem; background: var(--cream); color: var(--text); border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; }
        .pet-profiles-add-btn:disabled { opacity: 0.55; cursor: not-allowed; }
        .pet-profiles-error { color: #c62828; font-size: .82rem; margin: 0.5rem 0 0; }
      `}</style>

      <DashboardCard title="Pet Profiles">
        <div className="pet-profiles-controls">
          <SearchInput
            placeholder="Search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
          <button type="button" className="pet-profiles-add-btn" onClick={() => setShowAddModal(true)}>
            + Add Pet
          </button>
        </div>

        <div className="pet-profiles-tabs">
          {['All', ...petTypes].map((type) => (
            <button
              key={type}
              type="button"
              className={`pet-profiles-tab ${activeType === type ? 'pet-profiles-tab--active' : ''}`}
              onClick={() => { setActiveType(type); setPage(1) }}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="pet-profiles-table">
          <DashboardTable
            columns={['Pet ID', 'Pet Name', 'Breed', 'Type', 'Owner', 'Contact No.', 'Actions']}
            data={paginatedPets}
            renderRow={(pet) => (
              <>
                <td>{pet.id}</td>
                <td>{pet.name}</td>
                <td>{pet.breed}</td>
                <td>{pet.type}</td>
                <td>{pet.ownerName}</td>
                <td>{pet.contactNo}</td>
                <td>
                  <button className="pet-profiles-view-btn" onClick={() => onViewPet(pet)}>
                    View
                  </button>
                </td>
              </>
            )}
          />
        </div>
        {totalPages > 1 && (
          <div className="pet-profiles-pagination" aria-label="Pet profiles pages">
            <button
              className="pet-profiles-pagination__btn"
              type="button"
              disabled={clampedPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              aria-label="Previous page"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <span className="pet-profiles-pagination__label">{clampedPage} of {totalPages}</span>
            <button
              className="pet-profiles-pagination__btn"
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

      {showAddModal && (
        <div className="pet-profiles-modal" onClick={() => { setShowAddModal(false); resetAddForm() }}>
          <div className="pet-profiles-modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Register a Pet</h3>

            <div className="pet-profiles-field">
              <label>Owner</label>
              <SearchInput
                placeholder="Search owner by name or email"
                value={selectedOwnerId ? ownerAccounts.find((a) => a.user_id === selectedOwnerId)?.name || '' : ownerSearch}
                onChange={(e) => { setSelectedOwnerId(''); setOwnerSearch(e.target.value) }}
              />
              {!selectedOwnerId && ownerSearch.trim() && (
                <div className="pet-profiles-owner-list">
                  {ownerMatches.length === 0 && (
                    <div className="pet-profiles-owner-row" style={{ cursor: 'default', color: 'var(--text-muted)' }}>No matching pet owner accounts.</div>
                  )}
                  {ownerMatches.map((acc) => (
                    <button
                      key={acc.user_id}
                      type="button"
                      className="pet-profiles-owner-row"
                      onClick={() => { setSelectedOwnerId(acc.user_id); setOwnerSearch('') }}
                    >
                      {acc.name} <span style={{ color: 'var(--text-muted)' }}>· {acc.email}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="pet-profiles-field">
              <label>Pet Name</label>
              <input type="text" value={newPet.name} onChange={(e) => setNewPet({ ...newPet, name: e.target.value })} placeholder="e.g. Rocky" />
            </div>

            <div className="pet-profiles-row-2">
              <div className="pet-profiles-field">
                <label>Species</label>
                <CustomSelect
                  value={newPet.species}
                  options={['Dog', 'Cat']}
                  onChange={(species) => setNewPet({ ...newPet, species, breed: '' })}
                  hidePlaceholderOption
                />
              </div>
              <div className="pet-profiles-field">
                <label>Breed</label>
                <CustomSelect
                  value={newPet.breed}
                  options={newPet.species === 'Cat' ? CAT_BREEDS : DOG_BREEDS}
                  onChange={(breed) => setNewPet({ ...newPet, breed })}
                  placeholder="-- Select a Breed --"
                />
              </div>
            </div>

            <div className="pet-profiles-row-2">
              <div className="pet-profiles-field">
                <label>Age (years)</label>
                <input type="number" min="0" max="30" value={newPet.age} onChange={(e) => setNewPet({ ...newPet, age: e.target.value })} placeholder="Optional" />
              </div>
              <div className="pet-profiles-field">
                <label>Weight (kg)</label>
                <input type="number" min="0.1" max="200" step="0.1" value={newPet.weight} onChange={(e) => setNewPet({ ...newPet, weight: e.target.value })} placeholder="Optional" />
              </div>
            </div>

            <div className="pet-profiles-field">
              <label>Sex</label>
              <CustomSelect value={newPet.sex} options={['Male', 'Female']} onChange={(sex) => setNewPet({ ...newPet, sex })} placeholder="Optional" />
            </div>

            {addError && <p className="pet-profiles-error">{addError}</p>}

            <div className="pet-profiles-modal-actions">
              <button type="button" className="pet-profiles-cancel-btn" onClick={() => { setShowAddModal(false); resetAddForm() }}>Cancel</button>
              <button type="button" className="pet-profiles-add-btn" disabled={submitting} onClick={submitNewPet}>
                {submitting ? 'Saving...' : 'Register Pet'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ManagerPetProfilesPage

