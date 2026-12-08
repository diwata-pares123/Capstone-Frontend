import { useState, useEffect } from 'react'
import {
  findGroomingReference, getGroomingRecommendations, addGroomingRecommendation as addLocalGroomingRecommendation, subscribeToGrooming, petKeyFor,
} from '../utils/groomingStore.js'
import { addGroomingRecommendation, listGroomingRecommendations } from '../services/petCareService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { SERVICE_COLORS } from '../utils/serviceTypes.js'

const NEXT_VISIT_OPTIONS = ['', '2 weeks', '4 weeks', '4–6 weeks', '6–8 weeks', '3 months']

const formatDate = (iso) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

// "None", "N/A", empty → nothing the groomer needs to watch out for
const hasValue = (value) => value && !/^(none|n\/a|na|-|—)$/i.test(String(value).trim())

const CONDITION_FIELDS = [
  { key: 'allergies', label: 'Allergies' },
  { key: 'medications', label: 'Medications' },
  { key: 'disability', label: 'Condition / Disability' },
  { key: 'temperament', label: 'Temperament' },
  { key: 'triggers', label: 'Triggers' },
]

// GAP FIX: recommendations + the style reference photo/notes used to come
// entirely from groomingStore.js (localStorage) -- a real session now reads
// and writes the real backend (pet-care/:pet_id/grooming-recommendations;
// the style reference comes pre-enriched on the booking object itself from
// booking/manage/list). No token (demo accounts) keeps the original
// local-only behavior, same fallback pattern used throughout this codebase.
// Groomer-facing notes for one pet: health/behavior conditions to watch
// for, the client's style reference photo (for a specific booking), the
// pet's upcoming grooming schedule, and recommendations left by groomers.
const GroomingNotesPanel = ({ pet, booking, upcoming = [], userName, role, token }) => {
  const petKey = petKeyFor(pet?.id, pet?.name || booking?.pet)
  const [recommendations, setRecommendations] = useState(() => (token ? [] : getGroomingRecommendations(petKey)))
  const [draft, setDraft] = useState('')
  const [nextVisit, setNextVisit] = useState('')
  const [zoomed, setZoomed] = useState(false)

  const reference = token
    ? (booking?.styleReferenceNotes || booking?.styleReferenceImageUrl
      ? { notes: booking.styleReferenceNotes, image: booking.styleReferenceImageUrl }
      : null)
    : (booking ? findGroomingReference({ bookingId: booking.id, petName: booking.pet, date: booking.date }) : null)

  const refreshRecommendations = () => {
    if (token && pet?.id) {
      listGroomingRecommendations({ token, pet_id: pet.id }).then((res) => {
        if (res?.success) {
          setRecommendations((res.data || []).map((r) => ({
            id: r.recommendation_id,
            text: r.text,
            nextVisit: r.next_visit,
            groomer: r.groomer_name,
            createdAt: r.created_at,
          })))
        }
      }).catch(() => {})
    } else {
      setRecommendations(getGroomingRecommendations(petKey))
    }
  }

  useEffect(() => {
    refreshRecommendations()
    if (token) return undefined
    return subscribeToGrooming(() => setRecommendations(getGroomingRecommendations(petKey)))
  }, [petKey, token, pet?.id])

  const conditions = pet ? CONDITION_FIELDS.filter((f) => hasValue(pet[f.key])) : []

  const submit = async () => {
    if (!draft.trim()) return
    if (token && pet?.id) {
      const res = await addGroomingRecommendation({ token, pet_id: pet.id, text: draft, next_visit: nextVisit || undefined }).catch(() => null)
      if (!res?.success) return
      refreshRecommendations()
    } else {
      addLocalGroomingRecommendation(petKey, { text: draft, nextVisit, groomer: userName })
    }
    logAuditEvent({
      role,
      actor: userName,
      module: 'Grooming',
      action: 'Added grooming recommendation',
      details: `${pet?.name || booking?.pet}: "${draft.trim().slice(0, 60)}"`,
    })
    setDraft('')
    setNextVisit('')
  }

  return (
    <>
      <style>{`
        .grooming-notes { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.25rem; }
        .grooming-notes__label { font-size: .75rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: .4px; margin-bottom: .45rem; display: block; }
        .grooming-notes__optional { font-style: normal; font-weight: 500; text-transform: none; letter-spacing: 0; color: var(--text-muted); }
        .grooming-notes__conditions { display: grid; grid-template-columns: 1fr 1fr; gap: .5rem; }
        .grooming-notes__condition { background: #fff3e0; border-radius: 10px; padding: .55rem .7rem; font-size: .85rem; color: #6b3a00; line-height: 1.4; }
        .grooming-notes__condition strong { display: block; font-size: .72rem; text-transform: uppercase; letter-spacing: .3px; color: #ef6c00; }
        .grooming-notes__ok { background: #e6f6e8; color: #2e7d32; border-radius: 10px; padding: .55rem .7rem; font-size: .85rem; font-weight: 600; }
        .grooming-notes__empty { color: var(--text-muted); font-size: .85rem; margin: 0; }
        .grooming-notes__ref { display: flex; gap: .85rem; align-items: flex-start; flex-wrap: wrap; }
        .grooming-notes__ref img { width: 140px; height: 140px; object-fit: cover; border-radius: 12px; border: 1px solid #eaeaea; cursor: zoom-in; }
        .grooming-notes__ref p { flex: 1; min-width: 160px; margin: 0; font-size: .88rem; color: var(--text); line-height: 1.5; }
        .grooming-notes__zoom { position: fixed; inset: 0; background: rgba(0,0,0,.75); display: flex; align-items: center; justify-content: center; z-index: 3000; cursor: zoom-out; padding: 1rem; }
        .grooming-notes__zoom img { max-width: 100%; max-height: 90vh; border-radius: 12px; }
        .grooming-notes__list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .45rem; }
        .grooming-notes__list li { background: #f2f8f8; border-radius: 10px; padding: .55rem .75rem; font-size: .86rem; color: var(--text); line-height: 1.45; }
        .grooming-notes__list small { display: block; color: var(--text-muted); font-size: .74rem; margin-top: .15rem; }
        .grooming-notes__form { display: flex; flex-direction: column; gap: .5rem; margin-top: .6rem; }
        .grooming-notes__form textarea { border: 1px solid #e5e5e5; border-radius: 10px; padding: .55rem .7rem; font: inherit; font-size: .88rem; background: #fff; color: var(--text); }
        .grooming-notes__form textarea { min-height: 60px; resize: vertical; }
        .grooming-notes__form-row { display: flex; gap: .5rem; align-items: center; flex-wrap: wrap; }
        .grooming-notes__next-visit { flex: 1; min-width: 160px; }
        .grooming-notes__btn { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .55rem 1rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .grooming-notes__btn:disabled { opacity: .45; cursor: not-allowed; }
        @media (max-width: 520px) { .grooming-notes__conditions { grid-template-columns: 1fr; } }
      `}</style>

      <div className="grooming-notes">
        <div>
          <span className="grooming-notes__label">Pet Condition — check before grooming</span>
          {!pet ? (
            <p className="grooming-notes__empty">No pet profile found for this booking.</p>
          ) : conditions.length === 0 ? (
            <div className="grooming-notes__ok">No allergies, conditions or triggers on record.</div>
          ) : (
            <div className="grooming-notes__conditions">
              {conditions.map((f) => (
                <div key={f.key} className="grooming-notes__condition"><strong>{f.label}</strong>{pet[f.key]}</div>
              ))}
            </div>
          )}
        </div>

        {booking && (
          <div>
            <span className="grooming-notes__label">Style Reference from Client</span>
            {reference ? (
              <div className="grooming-notes__ref">
                {reference.image && <img src={reference.image} alt={`Requested style for ${booking.pet}`} onClick={() => setZoomed(true)} />}
                <p>{reference.notes || 'No extra notes from the client.'}</p>
              </div>
            ) : (
              <p className="grooming-notes__empty">The client didn't upload a reference photo for this booking.</p>
            )}
          </div>
        )}

        <div>
          <span className="grooming-notes__label">Upcoming Grooming Schedule</span>
          {upcoming.length === 0 ? (
            <p className="grooming-notes__empty">No other grooming appointments scheduled.</p>
          ) : (
            <ul className="grooming-notes__list">
              {upcoming.map((b) => (
                <li key={b.id}>{b.dateLabel || ''} {b.time} — {SERVICE_COLORS[b.type]?.label || b.service}<small>{b.status}</small></li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <span className="grooming-notes__label">Groomer Recommendations <em className="grooming-notes__optional">(optional)</em></span>
          {recommendations.length === 0 ? (
            <p className="grooming-notes__empty">No recommendations yet.</p>
          ) : (
            <ul className="grooming-notes__list">
              {recommendations.map((r) => (
                <li key={r.id}>
                  {r.text}
                  <small>
                    {r.nextVisit ? `Next grooming in ${r.nextVisit} · ` : ''}{r.groomer} · {formatDate(r.createdAt)}
                  </small>
                </li>
              ))}
            </ul>
          )}
          <div className="grooming-notes__form">
            <textarea
              placeholder="Optional — e.g. Skin looks dry, use oatmeal shampoo next time."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <div className="grooming-notes__form-row">
              <CustomSelect
                variant="compact"
                className="grooming-notes__next-visit"
                ariaLabel="Recommended next grooming"
                value={nextVisit}
                options={NEXT_VISIT_OPTIONS.map((opt) => ({ value: opt, label: opt ? `Next grooming in ${opt}` : 'Next grooming (optional)' }))}
                onChange={setNextVisit}
                hidePlaceholderOption
              />
              <button type="button" className="grooming-notes__btn" disabled={!draft.trim()} onClick={submit}>Add Recommendation</button>
            </div>
          </div>
        </div>
      </div>

      {zoomed && reference?.image && (
        <div className="grooming-notes__zoom" onClick={() => setZoomed(false)}>
          <img src={reference.image} alt={`Requested style for ${booking.pet}`} />
        </div>
      )}
    </>
  )
}

export default GroomingNotesPanel
