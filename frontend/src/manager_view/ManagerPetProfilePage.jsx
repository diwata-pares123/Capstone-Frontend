import { useState, useMemo } from 'react'
import { PawPrint } from 'lucide-react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import { petTransactions } from '../data/petData.js'
import { PetIcon, getPetColor, getPetTypeStyle, formatPetAge } from '../utils/petIcons.jsx'
import LiveTrackingSection from '../components/LiveTrackingSection.jsx'

const IconHeart = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19.5 13.572 12 21l-7.5-7.428A5 5 0 1 1 12 7.006a5 5 0 1 1 7.5 6.572Z" />
  </svg>
)

const IconUser = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const IconReceipt = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7V4h16v3" />
    <path d="M4 11h16" />
    <path d="M4 15h16" />
    <path d="M4 19h16" />
  </svg>
)

const ManagerPetProfilePage = ({ pet, onBack, onTrackPet }) => {
  const [dateFilter, setDateFilter] = useState('')
  const [serviceFilter, setServiceFilter] = useState('')

  // Neither the demo seed data nor the live listAllPets endpoint carries a QR
  // image — that only exists once something explicitly calls POST
  // tracking/generate for a pet. Rather than show an empty placeholder box,
  // derive the same client-side QR MyPetPage already falls back to when
  // registering a pet, so there's always something scannable to show here.
  const qrCodeUrl = useMemo(() => {
    if (pet?.qrCode) return pet.qrCode
    if (!pet?.id) return ''
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`Pet ID: ${pet.id} | Name: ${pet.name}`)}`
  }, [pet?.qrCode, pet?.id, pet?.name])

  const serviceOptions = useMemo(() => {
    const services = new Set(petTransactions.map((txn) => txn.service))
    return Array.from(services).sort()
  }, [])

  const filteredTransactions = useMemo(() => {
    let txns = petTransactions.filter((txn) => txn.petId === pet.id)
    if (serviceFilter) txns = txns.filter((txn) => txn.service === serviceFilter)
    if (dateFilter) txns = txns.filter((txn) => txn.date === dateFilter)
    return txns.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [pet.id, serviceFilter, dateFilter])

  if (!pet) return null

  return (
    <>
      <style>{`
        @keyframes profileFadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .pet-profile-page { animation: profileFadeIn 0.4s ease; }
        .pet-profile-back { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.45rem 1rem; background: transparent; border: 1.5px solid var(--teal); color: var(--teal); border-radius: 999px; font-size: 0.9rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all 0.2s; margin-bottom: 1.25rem; }
        .pet-profile-back:hover { background: var(--teal); color: #fff; }
        .pet-profile-hero { position: relative; overflow: hidden; display: flex; align-items: center; gap: 1.5rem; padding: 2.25rem 2rem; margin-bottom: 1.5rem; border-radius: var(--radius-lg); color: var(--white); background: linear-gradient(120deg, var(--teal-dark) 0%, var(--teal) 55%, var(--teal-light) 100%); box-shadow: 0 12px 32px rgba(11, 60, 63, 0.25); }
        .pet-profile-hero::before, .pet-profile-hero::after { content: ''; position: absolute; border-radius: 50%; background: rgba(255,255,255,0.06); pointer-events: none; }
        .pet-profile-hero::before { width: 220px; height: 220px; top: -60px; right: -40px; }
        .pet-profile-hero::after { width: 140px; height: 140px; bottom: -40px; right: 100px; }
        .pet-profile-hero__image { position: relative; z-index: 1; width: 100px; height: 100px; border-radius: 50%; background: var(--white); border: 4px solid rgba(255,255,255,0.3); display: flex; align-items: center; justify-content: center; font-size: 3rem; flex-shrink: 0; box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
        .pet-profile-hero__image img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
        .pet-profile-hero__content { position: relative; z-index: 1; flex: 1; }
        .pet-profile-hero__qr { position: relative; z-index: 1; width: 100px; height: 100px; border-radius: var(--radius-sm); background: var(--white); border: 1px solid rgba(255,255,255,0.3); display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; }
        .pet-profile-hero__qr img { width: 100%; height: 100%; object-fit: contain; }
        .pet-profile-hero__qr-placeholder { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: repeating-linear-gradient(45deg, #f8f8f8, #f8f8f8 4px, #eeeeee 4px, #eeeeee 8px); color: var(--text-muted); }
        .pet-profile-hero__qr-placeholder svg { width: 40px; height: 40px; opacity: 0.5; }
        .pet-profile-hero__name { font-size: 2.25rem; font-weight: 800; margin: 0 0 0.35rem; letter-spacing: -0.02em; }
        .pet-profile-hero__meta { margin: 0; font-size: 1rem; opacity: 0.9; }
        .pet-profile-hero__chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.9rem; }
        .pet-profile-chip { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.85rem; border-radius: 999px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); font-size: 0.85rem; font-weight: 600; backdrop-filter: blur(4px); }
        .pet-profile-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; align-items: start; margin-top: 1.5rem; margin-bottom: 1.5rem; }
        .pet-profile-card { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); border: 1px solid var(--border); overflow: hidden; transition: transform 0.2s, box-shadow 0.2s; }
        .pet-profile-card:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(11,60,63,0.1); }
        .pet-profile-card__header { display: flex; align-items: center; gap: 0.6rem; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); }
        .pet-profile-card__icon { color: var(--gold); display: inline-flex; }
        .pet-profile-card__title { font-size: 0.95rem; font-weight: 700; color: var(--teal); margin: 0; text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-profile-card__body { padding: 1.25rem; }
        .pet-profile-fields { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
        .pet-profile-field { display: flex; flex-direction: column; gap: 0.25rem; }
        .pet-profile-field__label { font-size: 0.7rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-profile-field__value { font-size: 0.95rem; color: var(--text); font-weight: 500; line-height: 1.4; }
        .pet-profile-owner-card { min-height: 180px; }
        .pet-profile-owner-card .pet-profile-fields { grid-template-columns: 1fr; gap: 0.75rem; }
        .pet-profile-filters { display: flex; align-items: end; gap: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .pet-profile-filter { display: flex; flex-direction: column; gap: 0.25rem; flex: 1; min-width: 160px; }
        .pet-profile-filter label { font-size: 0.75rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-profile-filter input, .pet-profile-filter select { padding: 0.55rem 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-family: inherit; font-size: 0.9rem; color: var(--text); outline: none; background: var(--white); }
        .pet-profile-filter input:focus, .pet-profile-filter select:focus { border-color: var(--gold); }
        .pet-profile-clear-btn { padding: 0.55rem 1rem; background: transparent; border: 1.5px solid var(--teal); color: var(--teal); border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all 0.2s; }
        .pet-profile-clear-btn:hover { background: var(--teal); color: #fff; }
        .pet-profile-transactions { display: flex; flex-direction: column; gap: 1.25rem; position: relative; padding-left: 1rem; }
        .pet-profile-transaction { position: relative; background: #fafafa; border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.1rem 1.25rem; }
        .pet-profile-transaction::before { content: ''; position: absolute; left: -1.25rem; top: 1.6rem; width: 10px; height: 10px; border-radius: 50%; background: var(--gold); border: 2px solid var(--white); box-shadow: 0 0 0 2px var(--gold); }
        .pet-profile-transaction__header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.75rem; }
        .pet-profile-transaction__service { font-weight: 700; color: var(--teal); margin: 0; font-size: 1rem; }
        .pet-profile-transaction__date { font-size: 0.85rem; color: var(--text-muted); }
        .pet-profile-badges { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
        .pet-profile-badge { padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; }
        .pet-profile-badge--paid { background: #e8f5e9; color: #2e7d32; }
        .pet-profile-badge--pending { background: #fff3e0; color: #ef6c00; }
        .pet-profile-badge--waiver { background: #e3f2fd; color: #1565c0; }
        .pet-profile-timeline-line { position: absolute; left: 0; top: 1rem; bottom: 1rem; width: 2px; background: linear-gradient(180deg, var(--gold) 0%, rgba(201,169,110,0.2) 100%); border-radius: 2px; }
        .pet-profile-updates { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }
        .pet-profile-updates li { font-size: 0.9rem; color: var(--text); padding: 0.55rem 0.75rem; background: var(--white); border-radius: var(--radius-sm); border: 1px solid var(--border); }
        .pet-profile-updates li strong { color: var(--teal); }
        .pet-profile-empty { text-align: center; color: var(--text-muted); padding: 2rem; font-size: 0.95rem; }
        @media (max-width: 1024px) {
          .pet-profile-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 768px) {
          .pet-profile-grid { grid-template-columns: 1fr; }
          .pet-profile-fields { grid-template-columns: 1fr; }
          .pet-profile-hero { flex-direction: column; text-align: center; padding: 1.75rem; }
          .pet-profile-hero__image { width: 80px; height: 80px; font-size: 2.5rem; }
        }
      `}</style>

      <button className="pet-profile-back" onClick={onBack}>← Back to Pet Profiles</button>

      <div className="pet-profile-hero">
        <div className="pet-profile-hero__image" style={pet.image ? { background: '#ffffff' } : getPetTypeStyle(pet.type)}>
          {pet.image ? <img src={pet.image} alt={pet.name} /> : <PetIcon type={pet.type} breed={pet.breed} size={32} />}
        </div>
        <div className="pet-profile-hero__content">
          <h2 className="pet-profile-hero__name">{pet.name}</h2>
          <p className="pet-profile-hero__meta">{pet.breed} · ID: {pet.id}</p>
          <div className="pet-profile-hero__chips">
            <span className="pet-profile-chip">{pet.type}</span>
            <span className="pet-profile-chip">{pet.sex}</span>
            <span className="pet-profile-chip">{formatPetAge(pet.age)}</span>
          </div>
        </div>
        <div className="pet-profile-hero__qr">
          {qrCodeUrl ? (
            <img src={qrCodeUrl} alt="QR Code" />
          ) : (
            <div className="pet-profile-hero__qr-placeholder">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
            </div>
          )}
        </div>
      </div>

      <DashboardCard title="Live Tracking">
        <div style={{ padding: '0.5rem 0' }}>
          <LiveTrackingSection pet={pet} onTrack={onTrackPet} showTitle={false} />
        </div>
      </DashboardCard>

      <div className="pet-profile-grid">
        <div className="pet-profile-card">
          <div className="pet-profile-card__header">
            <span className="pet-profile-card__icon"><PawPrint size={20} /></span>
            <h3 className="pet-profile-card__title">Basic Information</h3>
          </div>
          <div className="pet-profile-card__body">
            <div className="pet-profile-fields">
              <div className="pet-profile-field"><span className="pet-profile-field__label">Type</span><span className="pet-profile-field__value">{pet.type}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Breed</span><span className="pet-profile-field__value">{pet.breed}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Birthdate</span><span className="pet-profile-field__value">{pet.birthdate}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Age</span><span className="pet-profile-field__value">{formatPetAge(pet.age)}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Sex</span><span className="pet-profile-field__value">{pet.sex}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Weight</span><span className="pet-profile-field__value">{pet.weight}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Vaccination</span><span className="pet-profile-field__value">{pet.vaccinationRecords}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Social Preference</span><span className="pet-profile-field__value">{pet.socialPreference}</span></div>
            </div>
          </div>
        </div>

        <div className="pet-profile-card">
          <div className="pet-profile-card__header">
            <span className="pet-profile-card__icon"><IconHeart /></span>
            <h3 className="pet-profile-card__title">Health & Behavior</h3>
          </div>
          <div className="pet-profile-card__body">
            <div className="pet-profile-fields">
              <div className="pet-profile-field"><span className="pet-profile-field__label">Dietary Restrictions</span><span className="pet-profile-field__value">{pet.dietaryRestrictions}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Allergies</span><span className="pet-profile-field__value">{pet.allergies}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Medications</span><span className="pet-profile-field__value">{pet.medications}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Disability</span><span className="pet-profile-field__value">{pet.disability}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Temperament</span><span className="pet-profile-field__value">{pet.temperament}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Triggers</span><span className="pet-profile-field__value">{pet.triggers}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Compatibility</span><span className="pet-profile-field__value">{pet.compatibility}</span></div>
            </div>
          </div>
        </div>

        <div className="pet-profile-card pet-profile-owner-card">
          <div className="pet-profile-card__header">
            <span className="pet-profile-card__icon"><IconUser /></span>
            <h3 className="pet-profile-card__title">Owner Information</h3>
          </div>
          <div className="pet-profile-card__body">
            <div className="pet-profile-fields">
              <div className="pet-profile-field"><span className="pet-profile-field__label">Owner Name</span><span className="pet-profile-field__value">{pet.ownerName}</span></div>
              <div className="pet-profile-field"><span className="pet-profile-field__label">Contact Number</span><span className="pet-profile-field__value">{pet.contactNo}</span></div>
            </div>
          </div>
        </div>
      </div>

      <DashboardCard title={
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
          <IconReceipt /> Transaction History
        </span>
      }>
        <div className="pet-profile-filters">
          <div className="pet-profile-filter">
            <label htmlFor="profile-txn-service">Service</label>
            <select
              id="profile-txn-service"
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
            >
              <option value="">All services</option>
              {serviceOptions.map((service) => (
                <option key={service} value={service}>{service}</option>
              ))}
            </select>
          </div>
          <div className="pet-profile-filter">
            <label htmlFor="profile-txn-date">Date</label>
            <input
              id="profile-txn-date"
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            />
          </div>
          <button
            className="pet-profile-clear-btn"
            onClick={() => {
              setServiceFilter('')
              setDateFilter('')
            }}
          >
            Clear Filters
          </button>
        </div>

        {filteredTransactions.length === 0 ? (
          <p className="pet-profile-empty">No transactions match the selected filters.</p>
        ) : (
          <div className="pet-profile-transactions">
            <div className="pet-profile-timeline-line" />
            {filteredTransactions.map((txn) => (
              <div key={txn.id} className="pet-profile-transaction">
                <div className="pet-profile-transaction__header">
                  <p className="pet-profile-transaction__service">{txn.service}</p>
                  <span className="pet-profile-transaction__date">{txn.date}</span>
                </div>
                <div className="pet-profile-fields" style={{ gridTemplateColumns: 'repeat(2, 1fr)', marginBottom: '0.75rem' }}>
                  <div className="pet-profile-field"><span className="pet-profile-field__label">Staff</span><span className="pet-profile-field__value">{txn.staff}</span></div>
                  <div className="pet-profile-field"><span className="pet-profile-field__label">Amount</span><span className="pet-profile-field__value">₱{txn.amount.toLocaleString()}</span></div>
                </div>
                <div className="pet-profile-badges">
                  <span className={`pet-profile-badge ${txn.paymentStatus === 'Paid' ? 'pet-profile-badge--paid' : 'pet-profile-badge--pending'}`}>
                    {txn.paymentStatus}
                  </span>
                  {txn.waiverSigned && <span className="pet-profile-badge pet-profile-badge--waiver">Waiver Signed</span>}
                </div>
                <ul className="pet-profile-updates">
                  {txn.updates.map((update, idx) => (
                    <li key={idx}><strong>{update.date}</strong> — {update.note}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </DashboardCard>
    </>
  )
}

export default ManagerPetProfilePage
