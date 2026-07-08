import { useState, useMemo } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'

const ManagerPetProfilesPage = ({ pets = [], onViewPet }) => {
  const [search, setSearch] = useState('')

  const filteredPets = useMemo(() => {
    const term = search.toLowerCase().trim()
    return pets.filter((pet) => {
      const matches =
        pet.name.toLowerCase().includes(term) ||
        pet.breed.toLowerCase().includes(term) ||
        pet.type.toLowerCase().includes(term) ||
        pet.ownerName.toLowerCase().includes(term)
      return matches
    })
  }, [pets, search])

  return (
    <>
      <style>{`
        .pet-profiles-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .pet-profiles-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .pet-profiles-search:focus { border-color: var(--gold); }
        .pet-profiles-view-btn { padding: 0.5rem 1rem; background: var(--teal); color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background 0.2s, transform 0.15s; }
        .pet-profiles-view-btn:hover { background: var(--teal-light); transform: translateY(-1px); }
      `}</style>

      <DashboardCard title="Pet Profiles">
        <div className="pet-profiles-controls">
          <input
            className="pet-profiles-search"
            type="text"
            placeholder="Search pet, breed, or owner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <DashboardTable
          columns={['Pet', 'Breed', 'Type', 'Owner', 'Contact', 'Actions']}
          data={filteredPets}
          renderRow={(pet) => (
            <>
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
      </DashboardCard>
    </>
  )
}

export default ManagerPetProfilesPage
