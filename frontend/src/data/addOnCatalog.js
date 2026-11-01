// Single source of truth for add-on catalogs (key/label/price per service
// type), shared between ServiceBookingPage.jsx (where a Pet Owner picks
// add-ons while booking) and anywhere that needs to turn a booking's real
// add_on_keys back into display labels (My Bookings / Booking Details).
// Keyed by the FE's internal service type ('hotel', 'vet', ...), not the
// backend's wire enum -- see BACKEND_SERVICE_TYPE in ServiceBookingPage.jsx.
export const ADD_ON_GROUPS_BY_TYPE = {
  grooming: [
    {
      key: 'upgrades',
      title: 'Upgrades',
      type: 'single',
      note: 'Avail of upgrades at the salon.',
      options: [
        { key: 'styled_cut', label: 'Styled Cut', price: 200, note: 'Puppy cut, poodle feet, bear cut, full body, lion cut, summer cut with round face' },
        { key: 'creative_cut', label: 'Creative Cut', price: 500, note: 'Breed-specific haircut, Asian fusion, style of choice (reference photo required)' },
      ],
    },
    {
      key: 'alacarte',
      title: 'A la Carte Services',
      type: 'multi',
      options: [
        { key: 'nail_trim_file', label: 'Nail Trim & File', price: 100 },
        { key: 'ear_cleaning', label: 'Ear Cleaning', price: 100 },
        { key: 'paw_pads_trim', label: 'Paw Pads Trim', price: 100 },
        { key: 'face_head_trim', label: 'Face/Head Trim', price: 150 },
        { key: 'sanitary_trim', label: 'Sanitary Trim', price: 150 },
        { key: 'anal_sac', label: 'Anal Sac Draining', price: 150 },
        { key: 'toothbrush_service', label: 'Toothbrush Service', price: 100 },
        { key: 'toothbrush', label: 'Toothbrush', price: 30 },
      ],
    },
    {
      key: 'detangling',
      title: 'Detangling / Deshedding',
      type: 'single',
      options: [
        { key: 'detangle_light', label: 'Light', price: 300 },
        { key: 'detangle_moderate', label: 'Moderate', price: 400 },
        { key: 'detangle_heavy', label: 'Heavy', price: 600 },
        { key: 'detangle_extreme', label: 'Extreme', price: null, note: 'For shaving — please consult staff for pricing' },
      ],
    },
    {
      key: 'coat',
      title: 'Coat Care & Treatments',
      type: 'multi',
      options: [
        { key: 'keratin', label: 'Keratin Treatment', price: 200, note: 'Hydra Professional System' },
        { key: 'volumizing', label: 'Volumizing Treatment', price: 200, note: 'Hydra Professional System' },
        { key: 'detox_mud', label: 'Detox Mud Treatment', price: 500, note: 'Hydra Professional System' },
        { key: 'whitening', label: 'Whitening Treatment', price: 200, note: 'Hyponic Hypoallergenic System' },
        { key: 'medicated_bath', label: 'Medicated Bath', price: 300, note: 'Vet Expert Specialist' },
      ],
    },
    {
      key: 'spa',
      title: 'Spa Add-ons',
      type: 'multi',
      options: [
        { key: 'aromatherapy', label: 'Aromatherapy Spa Ritual', price: 1000 },
        { key: 'hand_massage', label: 'Relaxation Hand Massage', price: 200 },
        { key: 'cozy_dryer', label: 'Low Noise Cozy Dryer Box', price: 200 },
        { key: 'hydro_spa', label: 'Hydro Spa Bath (Jacuzzi Massage)', price: 500 },
      ],
    },
    {
      key: 'dye',
      title: 'Hair Dye',
      type: 'single',
      options: [
        { key: 'dye_one_partial', label: 'One Color — Ears / Tail / Paws', price: 300 },
        { key: 'dye_one_full', label: 'One Color — Ears + Tail + Paws', price: 600 },
        { key: 'dye_ombre_partial', label: 'Ombre — Ears / Tail / Paws', price: 600 },
        { key: 'dye_ombre_full', label: 'Ombre — Full Set', price: 1000 },
        { key: 'dye_creative', label: 'Creative Styling', price: null, note: 'For inquiry — please consult staff for pricing' },
      ],
    },
  ],
  hotel: [
    {
      key: 'addons',
      title: 'Add-ons',
      type: 'multi',
      options: [
        { key: 'wet_food_refrigeration', label: 'Wet Food Refrigeration', price: 50, note: 'per day' },
        { key: 'food_reheating', label: 'Food Reheating', price: 50, note: 'per meal' },
        { key: 'vitamins', label: 'Vitamins / Supplements', price: 0, note: 'No charge' },
        { key: 'medication', label: 'Medication Administration', price: null, note: 'For approval' },
        { key: 'inhouse_food', label: 'In-house Human-grade Pet Food', price: null, note: 'Upon request' },
      ],
    },
  ],
  training: [],
  vet: [
    {
      key: 'services',
      title: 'Services',
      type: 'multi',
      note: 'Select all the services you need for this visit — the total updates automatically.',
      options: [
        { key: 'general_consult', label: 'General Consultation', price: 500 },
        { key: 'routine_exam', label: 'Routine Physical Exam', price: 600 },
        { key: 'vaccination', label: 'Vaccination (per shot)', price: 300 },
        { key: 'health_certificate', label: 'Health Certificate', price: 400 },
        { key: 'lab_tests', label: 'Laboratory Tests (Blood Work)', price: 1200 },
        { key: 'xray', label: 'X-rays', price: 800 },
        { key: 'dental_cleaning', label: 'Dental Cleaning', price: 2000 },
        { key: 'medication', label: 'Medication', price: 300, note: 'Base price — varies by type up to ₱1,500, final cost confirmed at consultation' },
        { key: 'minor_procedures', label: 'Minor Procedures', price: 1000, note: 'Base price — varies by procedure up to ₱3,000, final cost confirmed at consultation' },
      ],
    },
  ],
  daycare: [
    {
      key: 'addons',
      title: 'Add-on Services',
      type: 'multi',
      options: [
        { key: 'extended_hours', label: 'Extended Hours', price: 200 },
        { key: 'lunch_meal', label: 'Lunch Meal', price: 150 },
        { key: 'group_play', label: 'Group Play Session', price: 100 },
        { key: 'nap_time', label: 'Premium Nap Time', price: 100 },
      ],
    },
  ],
}

// Backend wire enum -> FE internal type, same mapping as
// BACKEND_SERVICE_TYPE in ServiceBookingPage.jsx (reversed).
const FRONTEND_SERVICE_TYPE = { boarding: 'hotel', vet_consultations: 'vet' }

// Turns a real booking's add_on_keys (raw catalog keys, e.g.
// "nail_trim_file") into display labels (e.g. "Nail Trim & File"), falling
// back to the raw key if it's ever not found in the catalog.
export const getAddOnLabels = (serviceType, addOnKeys) => {
  if (!Array.isArray(addOnKeys) || addOnKeys.length === 0) return []
  const type = FRONTEND_SERVICE_TYPE[serviceType] || serviceType
  const groups = ADD_ON_GROUPS_BY_TYPE[type] || []
  const labelByKey = new Map()
  groups.forEach((group) => group.options.forEach((option) => labelByKey.set(option.key, option.label)))
  return addOnKeys.map((key) => labelByKey.get(key) || key)
}
