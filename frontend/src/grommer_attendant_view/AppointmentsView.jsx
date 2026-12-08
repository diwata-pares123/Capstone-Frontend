import { useState, useEffect, useRef } from 'react'
import { MessageSquareText, ShieldAlert, Utensils, Scissors, ListPlus, Lightbulb, Phone, ChevronLeft } from 'lucide-react'
import { SERVICE_COLORS } from '../utils/serviceTypes.js'
import StatusBadge from '../dashboard/StatusBadge.jsx'

// Official service name (Pet Hotel, not the demo's "Hourly Stay")
const serviceName = (appt) => SERVICE_COLORS[appt.type]?.label || appt.service

// Matches the single-column breakpoint below (list and details stacked)
const NARROW_QUERY = '(max-width: 1000px)'
const useNarrowScreen = () => {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(NARROW_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(NARROW_QUERY)
    const onChange = () => setNarrow(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return narrow
}
import AppointmentDayFilter, { bookingsOnDay, dayLabel } from './AppointmentDayFilter.jsx'
import { useLocalStore, isoDay } from '../utils/localStore.js'
import { bookingRequestStore, findBookingRequest } from '../utils/operationsStore.js'
import { findGroomingReference, getGroomingRecommendations, subscribeToGrooming, petKeyFor } from '../utils/groomingStore.js'
import { computeFeedingGuide, effectiveFeeding, petAgeInYears } from '../utils/petCareStore.js'
import { getLatestWeighIn, getFeedingInstructions, resolveLatestWeight } from '../services/petCareService.js'

// "None", "N/A", empty → nothing to call out
const hasValue = (value) => value && !/^(none|n\/a|na|-|—)$/i.test(String(value).trim())

const HEALTH_FIELDS = [
  { key: 'allergies', label: 'Allergies', warn: true },
  { key: 'medications', label: 'Medications', warn: true },
  { key: 'disability', label: 'Condition / Disability', warn: true },
  { key: 'dietaryRestrictions', label: 'Dietary Restrictions', warn: true },
  { key: 'triggers', label: 'Triggers', warn: true },
  { key: 'temperament', label: 'Temperament' },
  { key: 'socialPreference', label: 'Social Preference' },
  { key: 'compatibility', label: 'Compatibility' },
]

// Grooming sessions only: diet doesn't matter to the groomer
const healthFieldsFor = (isGroomer) => (isGroomer ? HEALTH_FIELDS.filter((f) => f.key !== 'dietaryRestrictions') : HEALTH_FIELDS)

const formatDate = (d) => (d ? new Date(`${String(d).slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : '')
const formatShort = (iso) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

// Read-only, one appointment at a time: everything the client asked for and
// everything staff should know about the pet, laid out so nothing gets lost.
// Sending photos/videos to the owner is in the separate Live Updates tab.
const AppointmentsView = ({ appointments = [], isGroomer, findPet, token, loading = false, error = '', onRetry }) => {
  const requests = useLocalStore(bookingRequestStore)
  // Re-read grooming refs when staff elsewhere update them -- feeding/weight
  // now fetches fresh from the real backend inside AppointmentDetail itself.
  const [, setVersion] = useState(0)
  useEffect(() => {
    const offGrooming = subscribeToGrooming(() => setVersion((v) => v + 1))
    return () => offGrooming()
  }, [])

  const [day, setDay] = useState(isoDay(0))
  const visible = bookingsOnDay(appointments, day).filter((a) => a.status !== 'Cancelled')
  const [selectedId, setSelectedId] = useState(null)
  // Phones / narrow screens: show the list, and once a pet is tapped show only
  // its details (with Back), instead of the details stacked under the list
  const isNarrow = useNarrowScreen()
  const selected = visible.find((a) => a.id === selectedId) || (isNarrow ? null : visible[0]) || null
  const showList = !isNarrow || !selected
  const showDetail = Boolean(selected) && (!isNarrow || selected)
  // Phones: opening a pet (or going back) starts at the top, not wherever the list was scrolled
  const topRef = useRef(null)
  useEffect(() => {
    if (!isNarrow || !topRef.current) return
    // The dashboard scrolls inside its own container (with a sticky header), so reset that
    for (let el = topRef.current.parentElement; el; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) { el.scrollTop = 0; return }
    }
    window.scrollTo(0, 0)
  }, [selectedId, isNarrow])

  // GAP FIX: this used its own independent groomingStore.js (localStorage)
  // lookup for the style reference, same anti-pattern GroomingNotesPanel.jsx
  // had -- a real session now reads it straight off the booking object
  // itself (enriched server-side via booking/manage/list's resolveNames),
  // same token-gated fallback as that fix.
  const notesFor = (appt) => {
    const pet = findPet(appt)
    const request = findBookingRequest(requests, appt)
    const reference = appt.type !== 'grooming' ? null : token
      ? (appt.styleReferenceNotes || appt.styleReferenceImageUrl
        ? { notes: appt.styleReferenceNotes, image: appt.styleReferenceImageUrl }
        : null)
      : findGroomingReference({ bookingId: appt.id, petName: appt.pet, date: appt.date })
    const warnings = pet ? healthFieldsFor(isGroomer).filter((f) => f.warn && hasValue(pet[f.key])) : []
    return { pet, request, reference, warnings }
  }

  return (
    <>
      <style>{`
        .appts { display: grid; grid-template-columns: 300px 1fr; gap: 1.25rem; align-items: start; }
        .appts__list { display: flex; flex-direction: column; gap: .5rem; position: sticky; top: 0; }
        .appts__item { text-align: left; border: 1.5px solid var(--border); background: var(--white); border-radius: var(--radius-sm); padding: .8rem .9rem; cursor: pointer; font: inherit; display: flex; flex-direction: column; gap: .3rem; }
        .appts__item:hover { border-color: var(--gold); }
        .appts__item--active { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(11,60,63,.08); }
        .appts__item-top { display: flex; justify-content: space-between; align-items: center; gap: .5rem; }
        .appts__item-time { font-weight: 800; color: var(--teal); }
        .appts__item-pet { font-weight: 700; color: var(--text); }
        .appts__item-sub { font-size: .8rem; color: var(--text-muted); }
        .appts__flags { display: flex; gap: .3rem; flex-wrap: wrap; }
        .appts__flag { font-size: .68rem; font-weight: 700; border-radius: 999px; padding: .12rem .5rem; }
        .appts__flag--req { background: #e3f2fd; color: #1565c0; }
        .appts__flag--warn { background: #fff3e0; color: #ef6c00; }
        .appts__flag--ref { background: #f3e5f5; color: #6a1b9a; }
        .appts__detail { display: flex; flex-direction: column; gap: 1rem; }
        .appts__head { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: 1.25rem 1.4rem; }
        .appts__head h2 { margin: 0 0 .25rem; color: var(--teal); font-size: 1.45rem; }
        .appts__head-sub { color: var(--text-light); font-size: .95rem; }
        .appts__head-row { display: flex; align-items: center; gap: .75rem; flex-wrap: wrap; margin-top: .7rem; font-size: .9rem; color: var(--text); }
        .appts__head-row span { display: inline-flex; align-items: center; gap: .3rem; }
        .appts__section { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); padding: 1.1rem 1.3rem; }
        .appts__section h3 { display: flex; align-items: center; gap: .5rem; margin: 0 0 .75rem; font-size: 1rem; color: var(--teal); }
        .appts__request { font-size: 1.05rem; line-height: 1.7; color: var(--text); background: #f2f8ff; border-left: 4px solid #1565c0; border-radius: 10px; padding: .9rem 1.1rem; margin: 0; white-space: pre-wrap; }
        .appts__muted { color: var(--text-muted); font-size: .92rem; margin: 0; }
        .appts__fields { display: grid; grid-template-columns: 1fr 1fr; gap: .6rem; }
        .appts__field { border-radius: 10px; padding: .65rem .8rem; background: #f6f8f8; }
        .appts__field--warn { background: #fff3e0; }
        .appts__field strong { display: block; font-size: .72rem; text-transform: uppercase; letter-spacing: .4px; color: var(--text-muted); margin-bottom: .15rem; }
        .appts__field--warn strong { color: #ef6c00; }
        .appts__field span { font-size: .95rem; color: var(--text); line-height: 1.45; }
        .appts__ref { display: flex; gap: 1rem; flex-wrap: wrap; align-items: flex-start; }
        .appts__ref img { width: 220px; max-width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 12px; border: 1px solid var(--border); cursor: zoom-in; }
        .appts__ref p { flex: 1; min-width: 180px; margin: 0; font-size: 1rem; line-height: 1.6; color: var(--text); }
        .appts__chips { display: flex; gap: .4rem; flex-wrap: wrap; }
        .appts__chip { background: #e8f3f3; color: var(--teal); border-radius: 999px; padding: .35rem .8rem; font-size: .88rem; font-weight: 600; }
        .appts__feeding { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; }
        .appts__feeding div { background: #f2f8f8; border-radius: 10px; padding: .7rem .8rem; }
        .appts__feeding strong { display: block; font-size: 1.2rem; color: var(--teal); }
        .appts__feeding span { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .appts__recs { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: .5rem; }
        .appts__recs li { background: #f6f8f8; border-radius: 10px; padding: .65rem .8rem; font-size: .93rem; line-height: 1.5; }
        .appts__recs small { display: block; color: var(--text-muted); font-size: .76rem; margin-top: .15rem; }
        .appts__zoom { position: fixed; inset: 0; background: rgba(0,0,0,.8); display: flex; align-items: center; justify-content: center; z-index: 3000; padding: 1rem; cursor: zoom-out; }
        .appts__zoom img { max-width: 100%; max-height: 90vh; border-radius: 12px; }
        .appts__empty { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 2rem; text-align: center; color: var(--text-muted); }
        @media (max-width: 1000px) { .appts { grid-template-columns: 1fr; } .appts__list { position: static; } }
        .appts__back { display: inline-flex; align-items: center; gap: .25rem; margin-bottom: .75rem; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); border-radius: 999px; padding: .45rem .9rem .45rem .6rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        @media (max-width: 600px) { .appts__fields, .appts__feeding { grid-template-columns: 1fr; } }
      `}</style>

      <div ref={topRef} />
      <AppointmentDayFilter bookings={appointments.filter((a) => a.status !== 'Cancelled')} value={day} onChange={(d) => { setDay(d); setSelectedId(null) }} />

      {loading ? (
        <div className="appts__empty">Loading appointments…</div>
      ) : error ? (
        <div className="appts__empty" role="alert">
          {error}
          {onRetry && (
            <button type="button" className="appts__back" onClick={onRetry}>
              Try again
            </button>
          )}
        </div>
      ) : visible.length === 0 ? (
        <div className="appts__empty">No appointments assigned to you {dayLabel(day) === 'today' ? 'today' : `on ${dayLabel(day)}`}.</div>
      ) : (
        <div className="appts">
          {showList && <div className="appts__list">
            {visible.map((appt) => {
              const { request, reference, warnings } = notesFor(appt)
              return (
                <button key={appt.id} type="button" className={`appts__item ${selected?.id === appt.id ? 'appts__item--active' : ''}`} onClick={() => setSelectedId(appt.id)}>
                  <div className="appts__item-top">
                    <span className="appts__item-time">{appt.time}</span>
                    <StatusBadge status={appt.status === 'Checked Out' ? 'Completed' : appt.status} />
                  </div>
                  <span className="appts__item-pet">{appt.pet}</span>
                  <span className="appts__item-sub">{serviceName(appt)} · {appt.customer}</span>
                  {(request || reference || warnings.length > 0) && (
                    <div className="appts__flags">
                      {request && <span className="appts__flag appts__flag--req">Client request</span>}
                      {reference && <span className="appts__flag appts__flag--ref">Style photo</span>}
                      {warnings.length > 0 && <span className="appts__flag appts__flag--warn">{warnings.length} health note{warnings.length === 1 ? '' : 's'}</span>}
                    </div>
                  )}
                </button>
              )
            })}
          </div>}

          {showDetail && (
            <div className="appts__detail-wrap">
              {isNarrow && (
                <button type="button" className="appts__back" onClick={() => setSelectedId(null)}>
                  <ChevronLeft size={18} /> All appointments
                </button>
              )}
              <AppointmentDetail appt={selected} isGroomer={isGroomer} token={token} {...notesFor(selected)} />
            </div>
          )}
        </div>
      )}
    </>
  )
}

const AppointmentDetail = ({ appt, isGroomer, pet, request, reference, token }) => {
  const [zoomed, setZoomed] = useState(false)
  const [feeding, setFeeding] = useState(null)
  const addOns = Array.isArray(appt.addOns) ? appt.addOns : []
  const petKey = petKeyFor(pet?.id, appt.pet)
  const recommendations = isGroomer ? getGroomingRecommendations(petKey) : []

  useEffect(() => {
    setFeeding(null)
    if (isGroomer || !pet || !token) return
    Promise.all([
      getLatestWeighIn({ token, pet_id: pet.id }).catch(() => null),
      getFeedingInstructions({ token, pet_id: pet.id }).catch(() => null),
    ]).then(([weighInRes, instructionsRes]) => {
      const weighIn = weighInRes?.success ? weighInRes.data : null
      const instructions = instructionsRes?.success ? instructionsRes.data : null
      const weightKg = resolveLatestWeight(weighIn, pet)?.weightKg ?? null
      const guide = computeFeedingGuide({ type: pet.type, weightKg, ageYears: petAgeInYears(pet) })
      const ownerFood = instructions ? { foodName: instructions.food_name, gramsPerMeal: instructions.grams_per_meal, mealsPerDay: instructions.meals_per_day } : null
      setFeeding({ ownerFood, plan: effectiveFeeding(ownerFood, guide), weightKg })
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isGroomer, pet?.id, token])

  return (
    <div className="appts__detail">
      <div className="appts__head">
        <h2>{appt.pet}</h2>
        <div className="appts__head-sub">{serviceName(appt)}{pet?.breed ? ` · ${pet.breed}` : ''}</div>
        <div className="appts__head-row">
          <span><strong>{appt.time}</strong>{appt.date ? ` · ${formatDate(appt.date)}` : ''}</span>
          <StatusBadge status={appt.status === 'Checked Out' ? 'Completed' : appt.status} />
          <span>Owner: {appt.customer}</span>
          {pet?.contactNo && <span><Phone size={14} /> {pet.contactNo}</span>}
        </div>
      </div>

      <div className="appts__section">
        <h3><MessageSquareText size={18} /> Client's Requests</h3>
        {request ? <p className="appts__request">{request.text}</p> : <p className="appts__muted">The client didn't leave any special requests for this appointment.</p>}
      </div>

      {appt.type === 'grooming' && (
        <div className="appts__section">
          <h3><Scissors size={18} /> Style Reference</h3>
          {reference ? (
            <div className="appts__ref">
              {reference.image && <img src={reference.image} alt={`Requested style for ${appt.pet}`} onClick={() => setZoomed(true)} />}
              <p>{reference.notes || 'No extra notes with the photo.'}</p>
            </div>
          ) : <p className="appts__muted">No style photo uploaded — follow the service booked and the client's requests above.</p>}
        </div>
      )}

      <div className="appts__section">
        <h3><ListPlus size={18} /> Add-ons Availed</h3>
        {addOns.length > 0
          ? <div className="appts__chips">{addOns.map((a) => <span key={a} className="appts__chip">{a}</span>)}</div>
          : <p className="appts__muted">No add-ons for this appointment.</p>}
      </div>

      <div className="appts__section">
        <h3><ShieldAlert size={18} /> Health &amp; Behavior</h3>
        {pet ? (
          <div className="appts__fields">
            {healthFieldsFor(isGroomer).map((f) => (
              <div key={f.key} className={`appts__field ${f.warn && hasValue(pet[f.key]) ? 'appts__field--warn' : ''}`}>
                <strong>{f.label}</strong>
                <span>{hasValue(pet[f.key]) ? pet[f.key] : 'None'}</span>
              </div>
            ))}
          </div>
        ) : <p className="appts__muted">No pet profile found for this booking — check with Frontdesk.</p>}
      </div>

      {feeding && (
        <div className="appts__section">
          <h3><Utensils size={18} /> Feeding</h3>
          {feeding.plan ? (
            <>
              <div className="appts__feeding">
                <div><strong>{feeding.plan.gramsPerServing} g</strong><span>Per serving</span></div>
                <div><strong>{feeding.plan.mealsPerDay}×</strong><span>Meals per day</span></div>
                <div><strong>{feeding.plan.gramsPerDay} g</strong><span>Per day</span></div>
              </div>
              <p className="appts__muted" style={{ marginTop: '.6rem' }}>
                {feeding.plan.source === 'owner'
                  ? `Owner's instructions${feeding.ownerFood?.foodName ? ` · ${feeding.ownerFood.foodName}` : ''}.`
                  : `Standard guide for ${feeding.weightKg} kg — no owner instructions recorded yet (add them in Pet Profiles).`}
              </p>
            </>
          ) : <p className="appts__muted">No weight or owner instructions yet — record them in Pet Profiles.</p>}
        </div>
      )}

      {isGroomer && (
        <div className="appts__section">
          <h3><Lightbulb size={18} /> Past Groomer Recommendations</h3>
          {recommendations.length > 0 ? (
            <ul className="appts__recs">
              {recommendations.map((r) => (
                <li key={r.id}>{r.text}<small>{r.nextVisit ? `Next grooming in ${r.nextVisit} · ` : ''}{r.groomer} · {formatShort(r.createdAt)}</small></li>
              ))}
            </ul>
          ) : <p className="appts__muted">No recommendations from previous visits.</p>}
        </div>
      )}

      {zoomed && reference?.image && (
        <div className="appts__zoom" onClick={() => setZoomed(false)}>
          <img src={reference.image} alt={`Requested style for ${appt.pet}`} />
        </div>
      )}
    </div>
  )
}

export default AppointmentsView
