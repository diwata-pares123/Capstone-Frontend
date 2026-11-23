import { useState, useEffect } from 'react'
import {
  parseWeightKg, petAgeInYears, computeFeedingGuide,
  effectiveFeeding, projectedFoodLeft, projectedDaysLeft, FOOD_ALERT_DAYS,
} from '../utils/petCareStore.js'
import {
  recordWeighIn, getLatestWeighIn, setFeedingInstructions, getFeedingInstructions,
  setFoodSupply, getFoodSupply, resolveLatestWeight,
} from '../services/petCareService.js'
import { listAccounts } from '../services/accountsService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

const STAGE_LABEL = { young: 'puppy/kitten (under 1 yr)', adult: 'adult', senior: 'senior (7+ yrs)' }

const formatWhen = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })

// GAP FIX: this used to be entirely local (petCareStore's WEIGHTS_KEY/
// OWNER_FOOD_KEY/FOOD_KEY) -- a weigh-in or food count recorded on one
// browser was invisible everywhere else, including the owner's own pet
// profile and Frontdesk's low-food alerts. Real POST/GET
// /pet-care/:pet_id/weigh-in, /feeding-instructions and /food-supply are
// now wired in. Confirmed live: Attendant/Groomer gets a real 201 on all
// three writes; the feeding-guide math itself (computeFeedingGuide,
// effectiveFeeding) has no backend equivalent and stays local -- it's a
// deterministic formula, not data to persist.
//
// Pet Attendant's weigh-in, the owner's own food + serving instructions
// (falling back to a standard weight-based guide), and a count of the
// owner-supplied food left. Food projected to run out in FOOD_ALERT_DAYS
// days or fewer shows up on Frontdesk's dashboard so they can ask the
// owner to bring more.
const FeedingGuidePanel = ({ pet, userName, role, token }) => {
  const petId = pet.id
  const [weightRecord, setWeightRecord] = useState(null)
  const [ownerFood, setOwnerFoodState] = useState(null)
  const [supply, setSupply] = useState(null)
  const [nameById, setNameById] = useState({})
  const [weightDraft, setWeightDraft] = useState('')
  const [foodForm, setFoodForm] = useState({ foodName: '', gramsPerMeal: '', mealsPerDay: '2' })
  const [foodDraft, setFoodDraft] = useState('')

  const refetch = () => {
    if (!token || !petId) return
    getLatestWeighIn({ token, pet_id: petId }).then((res) => setWeightRecord(res?.success ? res.data : null)).catch(() => {})
    getFeedingInstructions({ token, pet_id: petId }).then((res) => {
      const d = res?.success ? res.data : null
      setOwnerFoodState(d)
      setFoodForm({
        foodName: d?.food_name || '',
        gramsPerMeal: d?.grams_per_meal ? String(d.grams_per_meal) : '',
        mealsPerDay: d?.meals_per_day ? String(d.meals_per_day) : '2',
      })
    }).catch(() => {})
    getFoodSupply({ token, pet_id: petId }).then((res) => setSupply(res?.success ? res.data : null)).catch(() => {})
  }
  useEffect(() => { refetch() }, [token, petId])

  // GAP FIX: same PAWBOT_DATA_CHANGED_EVENT already wired elsewhere -- a
  // chat-recorded weigh-in/feeding-instructions/food-supply write left an
  // already-open pet profile reading its own stale fetch from mount.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, petId])

  useEffect(() => {
    if (!token) return
    listAccounts({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setNameById(Object.fromEntries(res.data.map((a) => [a.user_id, a.name]))) })
      .catch(() => {})
  }, [token])

  const latest = resolveLatestWeight(weightRecord, pet)
  const weightKg = latest?.weightKg ?? null
  const guide = computeFeedingGuide({ type: pet.type, weightKg, ageYears: petAgeInYears(pet) })
  const ownerFoodClient = ownerFood ? { foodName: ownerFood.food_name, gramsPerMeal: ownerFood.grams_per_meal, mealsPerDay: ownerFood.meals_per_day } : null
  const feeding = effectiveFeeding(ownerFoodClient, guide)
  const ownerName = pet.ownerName || (pet.owner || '').replace('Pet Owner: ', '')
  // Flag owner instructions far off the standard guide so the attendant can double-check
  const offGuide = feeding?.source === 'owner' && guide
    && Math.abs(feeding.gramsPerDay - guide.gramsPerDay) / guide.gramsPerDay > 0.3

  const saveWeight = () => {
    const value = parseWeightKg(weightDraft)
    if (!value) return
    recordWeighIn({ token, pet_id: petId, weight_kg: value })
      .then(() => {
        refetch()
        setWeightDraft('')
        logAuditEvent({ role, actor: userName, module: 'Pet Profiles', action: 'Recorded pet weight', details: `${pet.name} — ${value} kg` })
      })
      .catch(() => {})
  }

  const saveOwnerFood = () => {
    const gramsPerMeal = Number.parseFloat(foodForm.gramsPerMeal)
    const mealsPerDay = Number.parseInt(foodForm.mealsPerDay, 10)
    if (!foodForm.foodName.trim() && !gramsPerMeal) return
    setFeedingInstructions({
      token,
      pet_id: petId,
      food_name: foodForm.foodName.trim() || undefined,
      grams_per_meal: Number.isFinite(gramsPerMeal) && gramsPerMeal > 0 ? gramsPerMeal : undefined,
      meals_per_day: Number.isFinite(mealsPerDay) && mealsPerDay > 0 ? mealsPerDay : undefined,
    })
      .then(() => {
        refetch()
        logAuditEvent({
          role,
          actor: userName,
          module: 'Pet Profiles',
          action: "Recorded owner's food instructions",
          details: `${pet.name} — ${foodForm.foodName.trim() || 'owner food'}${gramsPerMeal ? `, ${gramsPerMeal} g × ${mealsPerDay}/day` : ''}`,
        })
      })
      .catch(() => {})
  }

  const saveFoodCount = () => {
    const grams = Number.parseFloat(foodDraft)
    if (!Number.isFinite(grams) || grams < 0 || !feeding) return
    setFoodSupply({
      token,
      pet_id: petId,
      food_name: ownerFood?.food_name || undefined,
      food_left_grams: grams,
      grams_per_day: feeding.gramsPerDay,
    })
      .then(() => {
        refetch()
        setFoodDraft('')
        logAuditEvent({ role, actor: userName, module: 'Pet Profiles', action: 'Recorded food supply', details: `${pet.name} — ${grams} g left` })
      })
      .catch(() => {})
  }

  const supplyClient = supply ? { foodLeftGrams: supply.food_left_grams, gramsPerDay: supply.grams_per_day, recordedAt: supply.recorded_at } : null
  const daysLeft = supplyClient ? projectedDaysLeft(supplyClient) : null
  const isLow = daysLeft != null && daysLeft <= FOOD_ALERT_DAYS

  return (
    <>
      <style>{`
        .feeding-panel { display: flex; flex-direction: column; gap: .85rem; margin-bottom: 1.25rem; }
        .feeding-panel__row { display: flex; gap: .5rem; align-items: flex-end; flex-wrap: wrap; }
        .feeding-panel__field { display: flex; flex-direction: column; gap: .3rem; flex: 1; min-width: 130px; }
        .feeding-panel__field label { font-size: .75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: .3px; }
        .feeding-panel__field input { border: 1px solid var(--border, #e5e5e5); border-radius: 10px; padding: .55rem .7rem; font: inherit; font-size: .9rem; background: #fff; }
        .feeding-panel__field input:focus { outline: none; border-color: var(--gold); }
        .feeding-panel__btn { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .6rem 1rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .feeding-panel__btn:disabled { opacity: .45; cursor: not-allowed; }
        .feeding-panel__hint { font-size: .78rem; color: var(--text-muted); margin: 0; line-height: 1.5; }
        .feeding-panel__subhead { font-size: .78rem; font-weight: 700; color: var(--teal); margin: .25rem 0 0; }
        .feeding-panel__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; }
        .feeding-panel__stat { background: #f2f8f8; border-radius: 10px; padding: .7rem .8rem; }
        .feeding-panel__stat strong { display: block; font-size: 1.2rem; color: var(--teal); }
        .feeding-panel__stat span { font-size: .75rem; color: var(--text-light); font-weight: 600; }
        .feeding-panel__source { display: inline-block; font-size: .72rem; font-weight: 700; border-radius: 999px; padding: .2rem .6rem; background: #e8f3f3; color: var(--teal); }
        .feeding-panel__warn { font-size: .8rem; color: #8a4a00; background: #fff3e0; border-radius: 10px; padding: .5rem .7rem; }
        .feeding-panel__supply { border-radius: 10px; padding: .7rem .85rem; font-size: .88rem; background: #f2f8f8; color: var(--text); line-height: 1.5; }
        .feeding-panel__supply--low { background: #fff3e0; color: #8a4a00; }
        @media (max-width: 520px) { .feeding-panel__stats { grid-template-columns: 1fr; } }
      `}</style>

      <h4 className="pet-modal-section-title">WEIGHT &amp; FEEDING</h4>
      <div className="feeding-panel">
        <div className="feeding-panel__row">
          <div className="feeding-panel__field">
            <label htmlFor={`fp-weight-${petId}`}>Current Weight: {weightKg ? `${weightKg} kg` : 'not recorded'}</label>
            <input
              id={`fp-weight-${petId}`}
              type="number"
              min="0"
              step="0.1"
              placeholder="New weigh-in (kg)"
              value={weightDraft}
              onChange={(e) => setWeightDraft(e.target.value)}
            />
          </div>
          <button type="button" className="feeding-panel__btn" disabled={!parseWeightKg(weightDraft)} onClick={saveWeight}>Save Weight</button>
        </div>
        {weightRecord && <p className="feeding-panel__hint">Last weighed {formatWhen(weightRecord.recorded_at)} by {nameById[weightRecord.recorded_by] || weightRecord.recorded_by || 'staff'}.</p>}

        <p className="feeding-panel__subhead">Owner's Food &amp; Instructions</p>
        <div className="feeding-panel__row">
          <div className="feeding-panel__field" style={{ flex: 2 }}>
            <label htmlFor={`fp-food-name-${petId}`}>Food from Owner</label>
            <input
              id={`fp-food-name-${petId}`}
              type="text"
              placeholder="e.g. Royal Canin Mini Adult"
              value={foodForm.foodName}
              onChange={(e) => setFoodForm((f) => ({ ...f, foodName: e.target.value }))}
            />
          </div>
          <div className="feeding-panel__field">
            <label htmlFor={`fp-gpm-${petId}`}>Grams per Meal</label>
            <input
              id={`fp-gpm-${petId}`}
              type="number"
              min="0"
              step="5"
              placeholder="Owner's amount"
              value={foodForm.gramsPerMeal}
              onChange={(e) => setFoodForm((f) => ({ ...f, gramsPerMeal: e.target.value }))}
            />
          </div>
          <div className="feeding-panel__field">
            <label>Meals / Day</label>
            <CustomSelect
              variant="compact"
              ariaLabel="Meals per day"
              value={foodForm.mealsPerDay}
              options={['1', '2', '3', '4']}
              onChange={(mealsPerDay) => setFoodForm((f) => ({ ...f, mealsPerDay }))}
              hidePlaceholderOption
            />
          </div>
          <button type="button" className="feeding-panel__btn" onClick={saveOwnerFood}>Save</button>
        </div>
        <p className="feeding-panel__hint">Leave Grams per Meal blank if the owner didn't give an amount — the standard guide below will be used.</p>

        {feeding ? (
          <>
            <div>
              <span className="feeding-panel__source">
                {feeding.source === 'owner' ? `Serving: owner's instructions${ownerFood?.food_name ? ` · ${ownerFood.food_name}` : ''}` : 'Serving: standard guide (based on weight)'}
              </span>
            </div>
            <div className="feeding-panel__stats">
              <div className="feeding-panel__stat"><strong>{feeding.gramsPerServing} g</strong><span>Per serving</span></div>
              <div className="feeding-panel__stat"><strong>{feeding.mealsPerDay}×</strong><span>Meals per day</span></div>
              <div className="feeding-panel__stat"><strong>{feeding.gramsPerDay} g</strong><span>Food per day</span></div>
            </div>
            {guide && (
              <p className="feeding-panel__hint">
                Standard guide for a {weightKg} kg {STAGE_LABEL[guide.stage]} {guide.species}: about {guide.gramsPerServing} g × {guide.mealsPerDay} meals ({guide.gramsPerDay} g dry food/day, ~{guide.kcalPerDay} kcal).
              </p>
            )}
            {offGuide && (
              <div className="feeding-panel__warn">
                The owner's amount is quite different from the standard guide for this weight — double-check with the owner or Frontdesk.
              </div>
            )}
          </>
        ) : (
          <p className="feeding-panel__hint">Record the pet's weight or the owner's serving amount to see how much to serve.</p>
        )}

        <div className="feeding-panel__row">
          <div className="feeding-panel__field">
            <label htmlFor={`fp-left-${petId}`}>Owner's Food Left (grams)</label>
            <input
              id={`fp-left-${petId}`}
              type="number"
              min="0"
              step="10"
              placeholder="e.g. 1500"
              value={foodDraft}
              onChange={(e) => setFoodDraft(e.target.value)}
              disabled={!feeding}
            />
          </div>
          <button type="button" className="feeding-panel__btn" disabled={!feeding || foodDraft === ''} onClick={saveFoodCount}>Update Food Count</button>
        </div>

        {supply && (
          <div className={`feeding-panel__supply ${isLow ? 'feeding-panel__supply--low' : ''}`}>
            About <strong>{Math.round(projectedFoodLeft(supplyClient))} g</strong> left — enough for <strong>{daysLeft.toFixed(1)} day(s)</strong> at {supply.grams_per_day} g/day
            {' '}(counted {formatWhen(supply.recorded_at)}).
            {isLow && (supply.customer_notified_at
              ? ` Frontdesk notified the owner on ${formatWhen(supply.customer_notified_at)}.`
              : ' Frontdesk has been alerted to ask the owner to bring more food.')}
          </div>
        )}
      </div>
    </>
  )
}

export default FeedingGuidePanel
