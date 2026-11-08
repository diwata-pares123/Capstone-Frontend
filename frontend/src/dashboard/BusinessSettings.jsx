import { useState } from 'react'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { useLocalStore } from '../utils/localStore.js'
import { businessSettingsStore } from '../utils/operationsStore.js'

const SECTIONS = [
  {
    title: 'Branch Details',
    fields: [
      { key: 'branchName', label: 'Branch Name' },
      { key: 'address', label: 'Address' },
      { key: 'phone', label: 'Phone' },
      { key: 'email', label: 'Email', type: 'email' },
    ],
  },
  {
    title: 'Operating Hours',
    fields: [
      { key: 'hoursHotel', label: 'Pet Hotel (Pawtel)' },
      { key: 'hoursGrooming', label: 'Pet Grooming (Pawlor)' },
      { key: 'hoursDaycare', label: 'Pet Daycare (Pawtect)' },
      { key: 'hoursTraining', label: 'Pet Training (Pawcademy)' },
      { key: 'hoursVet', label: 'Vet Consultation' },
      { key: 'hoursStore', label: 'Pet Essentials (Pawvide)' },
    ],
  },
  {
    title: 'Tax Information',
    fields: [
      { key: 'registeredName', label: 'Registered Business Name' },
      { key: 'tin', label: 'TIN' },
      { key: 'vatStatus', label: 'VAT Status', options: ['VAT Registered', 'Non-VAT Registered'] },
    ],
  },
]

// The Business Owner's Business tab in Settings. Same read/edit layout as User
// Information, and saved locally like the app's other no-backend settings.
const BusinessSettings = ({ onSaved }) => {
  const saved = useLocalStore(businessSettingsStore)
  const [draft, setDraft] = useState(null) // null while not editing
  const values = draft || saved
  const setField = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }))

  const handleSave = (e) => {
    e.preventDefault()
    const clean = Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.trim()]))
    businessSettingsStore.set(clean)
    setDraft(null)
    onSaved('Business information has been updated.')
  }

  return (
    <form onSubmit={handleSave}>
      <div className="inline-settings__header">
        <h2 className="inline-settings__title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          Business
        </h2>
        {draft ? (
          <button type="submit" className="inline-settings__btn inline-settings__btn--gold">Save Changes</button>
        ) : (
          <button type="button" className="inline-settings__btn" onClick={(e) => { e.preventDefault(); setDraft(saved) }}>Edit</button>
        )}
      </div>

      {SECTIONS.map((section, index) => (
        <div key={section.title}>
          <h3 className="inline-settings__title inline-settings__subheader" style={index === 0 ? { marginTop: 0 } : undefined}>{section.title}</h3>
          {section.fields.map((field) => (
            <div key={field.key} className="inline-settings__field--inline">
              <span className="inline-settings__label">{field.label}</span>
              {!draft && <span className="inline-settings__value">{values[field.key] || '—'}</span>}
              {draft && field.options && (
                <CustomSelect
                  ariaLabel={field.label}
                  value={values[field.key]}
                  options={field.options}
                  onChange={(value) => setField(field.key, value)}
                  placeholder="Select"
                  hidePlaceholderOption
                />
              )}
              {draft && !field.options && (
                <input
                  className="inline-settings__input"
                  type={field.type || 'text'}
                  aria-label={field.label}
                  value={values[field.key]}
                  onChange={(e) => setField(field.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      ))}
    </form>
  )
}

export default BusinessSettings
