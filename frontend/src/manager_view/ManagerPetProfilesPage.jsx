import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'

const ManagerPetProfilesPage = ({ pets = [], onViewPet }) => {
  const [search, setSearch] = useState('')
  const [activeType, setActiveType] = useState('All')
  const [page, setPage] = useState(1)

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

  return (
    <>
      <style>{`
        .pet-profiles-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .pet-profiles-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .pet-profiles-search:focus { border-color: var(--gold); }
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
      `}</style>

      <DashboardCard title="Pet Profiles">
        <div className="pet-profiles-controls">
          <input
            className="pet-profiles-search"
            type="text"
            placeholder="Search by Pet ID, name, breed, type, or owner..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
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
    </>
  )
}

export default ManagerPetProfilesPage

