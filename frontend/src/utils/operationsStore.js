// Demo data stores for Front Desk / Manager / Business Owner features that
// have no backend endpoint yet: staff assignments, cash tally, SOP
// checklists, the marketing calendar, and promo/discount approvals.
import { createLocalStore, isoDay } from './localStore.js'

const hoursAgo = (hours) => new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()

/* ─── Staff assignments (booking id → staff name) ─── */
export const staffAssignmentStore = createLocalStore('pawsitive_staff_assignments', {})

/* ─── Cash tally ───
   Cash transactions are what the system expects in the drawer; Front Desk
   counts the drawer at closing and the difference is over/short. */
const DEMO_CASH_TRANSACTIONS = () => [
  ...[-3, -2, -1, 0].flatMap((d, i) => [
    { id: `cash-${d}-1`, date: isoDay(d), time: '09:40 AM', type: 'Booking balance', reference: `BK-00${12 + i}`, customer: 'Irene Kim', amount: 850 },
    { id: `cash-${d}-2`, date: isoDay(d), time: '11:15 AM', type: 'Shop sale', reference: `OR-10${40 + i}`, customer: 'Walk-in', amount: 420 },
    { id: `cash-${d}-3`, date: isoDay(d), time: '02:30 PM', type: 'Booking balance', reference: `BK-00${20 + i}`, customer: 'Kevin Sy', amount: 1200 },
    { id: `cash-${d}-4`, date: isoDay(d), time: '04:05 PM', type: 'Shop sale', reference: `OR-10${50 + i}`, customer: 'Mei Huang', amount: 265 + i * 30 },
  ]),
]

const DEMO_TALLIES = () => [
  { id: 'tally-3', date: isoDay(-3), openingFloat: 2000, expectedCash: 4735, countedCash: 4735, countedBy: 'Jen', notes: '', reviewed: true, reviewedBy: 'Manager' },
  { id: 'tally-2', date: isoDay(-2), openingFloat: 2000, expectedCash: 4765, countedCash: 4715, countedBy: 'Jen', notes: '₱50 short — possible change error on a shop sale.', reviewed: false },
  { id: 'tally-1', date: isoDay(-1), openingFloat: 2000, expectedCash: 4795, countedCash: 4815, countedBy: 'Jen', notes: '₱20 over.', reviewed: false },
]

export const cashTransactionStore = createLocalStore('pawsitive_cash_transactions', DEMO_CASH_TRANSACTIONS)
export const cashTallyStore = createLocalStore('pawsitive_cash_tallies', DEMO_TALLIES)

/* ─── SOP checklists ─── */
export const SOP_ROLES = {
  frontdesk: 'Front Desk',
  pet_attendant: 'Pet Attendant',
  pet_groomer: 'Pet Groomer',
}

export const SOP_ITEMS = {
  frontdesk: [
    { id: 'fd-1', shift: 'Opening', text: 'Count opening cash float and record it' },
    { id: 'fd-2', shift: 'Opening', text: "Review today's bookings and confirm pending ones" },
    { id: 'fd-3', shift: 'Opening', text: 'Assign staff to confirmed bookings' },
    { id: 'fd-4', shift: 'During shift', text: 'Check vaccination records and waivers at check-in' },
    { id: 'fd-5', shift: 'During shift', text: "Record each pet's belongings and basket at check-in" },
    { id: 'fd-6', shift: 'During shift', text: 'Answer all client inquiries from PawBot' },
    { id: 'fd-7', shift: 'During shift', text: 'Call owners flagged for low pet food' },
    { id: 'fd-8', shift: 'Closing', text: 'Review payment proofs in the queue' },
    { id: 'fd-9', shift: 'Closing', text: 'Count cash drawer and submit cash tally' },
  ],
  pet_attendant: [
    { id: 'pa-1', shift: 'Opening', text: 'Check every boarding pet and kennel condition' },
    { id: 'pa-2', shift: 'Opening', text: "Weigh pets due for a weigh-in and confirm each pet's serving" },
    { id: 'pa-3', shift: 'During shift', text: 'Serve meals per feeding guide or owner instructions' },
    { id: 'pa-4', shift: 'During shift', text: 'Refill water and log distilled water use' },
    { id: 'pa-5', shift: 'During shift', text: 'Potty breaks, playtime and enrichment logged' },
    { id: 'pa-6', shift: 'During shift', text: "Update each owner's food count" },
    { id: 'pa-7', shift: 'Closing', text: 'Sanitize kennels and feeding bowls' },
    { id: 'pa-8', shift: 'Closing', text: 'Return guest items to their baskets' },
  ],
  pet_groomer: [
    { id: 'pg-1', shift: 'Opening', text: 'Sanitize grooming table, tub and tools' },
    { id: 'pg-2', shift: 'Opening', text: 'Check clippers, blades and dryers are working' },
    { id: 'pg-3', shift: 'During shift', text: "Check each pet's conditions and allergies before grooming" },
    { id: 'pg-4', shift: 'During shift', text: "Follow the client's style reference photo and notes" },
    { id: 'pg-5', shift: 'During shift', text: 'Log grooming supplies used' },
    { id: 'pg-6', shift: 'During shift', text: 'Leave a recommendation for each groomed pet' },
    { id: 'pg-7', shift: 'Closing', text: 'Clean and disinfect all tools and the grooming area' },
    { id: 'pg-8', shift: 'Closing', text: 'Request restock for low grooming supplies' },
  ],
}

const DEMO_STAFF_BY_ROLE = { frontdesk: 'Jen', pet_attendant: 'Carlo', pet_groomer: 'Anna' }

// Deterministic demo history for the past 6 days (mostly done, a few misses)
const DEMO_SOP_COMPLETIONS = () => {
  const done = {}
  for (let d = -6; d <= -1; d++) {
    Object.entries(SOP_ITEMS).forEach(([role, items]) => {
      items.forEach((item, i) => {
        if ((i * 7 + d * 3 + role.length) % 9 !== 0) {
          done[`${isoDay(d)}|${item.id}`] = { by: DEMO_STAFF_BY_ROLE[role], at: hoursAgo(-d * 24 - 2) }
        }
      })
    })
  }
  return done
}

export const sopCompletionStore = createLocalStore('pawsitive_sop_completions', DEMO_SOP_COMPLETIONS)

/* ─── Marketing & digital content calendar ─── */
export const MARKETING_PLATFORMS = ['Facebook', 'Instagram', 'TikTok', 'Website', 'Email', 'In-store']
export const MARKETING_TYPES = ['Promo', 'Event', 'Educational', 'Pet Feature', 'Testimonial', 'Announcement']
export const MARKETING_STATUSES = ['Idea', 'Drafting', 'Scheduled', 'Posted']

const DEMO_MARKETING = () => [
  { id: 'mk-1', date: isoDay(-5), title: 'Customer of the week: Bella', platform: 'Instagram', type: 'Pet Feature', status: 'Posted', owner: 'Manager', notes: '' },
  { id: 'mk-2', date: isoDay(-2), title: '5 signs your dog needs grooming', platform: 'Facebook', type: 'Educational', status: 'Posted', owner: 'Manager', notes: '' },
  { id: 'mk-3', date: isoDay(1), title: 'Weekend daycare promo — 10% off', platform: 'Facebook', type: 'Promo', status: 'Scheduled', owner: 'Manager', notes: 'Waiting for promo approval.' },
  { id: 'mk-4', date: isoDay(3), title: 'Behind the scenes at Pawtel', platform: 'TikTok', type: 'Pet Feature', status: 'Drafting', owner: 'Front Desk', notes: 'Short video tour of the kennels.' },
  { id: 'mk-5', date: isoDay(6), title: 'Client review highlight', platform: 'Instagram', type: 'Testimonial', status: 'Idea', owner: 'Manager', notes: '' },
  { id: 'mk-6', date: isoDay(10), title: 'Training class schedule for next month', platform: 'Website', type: 'Announcement', status: 'Idea', owner: 'Manager', notes: '' },
]

export const marketingStore = createLocalStore('pawsitive_marketing_calendar', DEMO_MARKETING)

/* ─── Promo & discount approvals (Business Owner) ───
   Promotions live on the backend with no approval field, so approval is a
   local layer keyed by promotion_id (or heading for ones without an id).
   Promos with no record are treated as already approved (existing ones);
   anything a Manager creates or edits waits for the Business Owner. */
export const promoApprovalStore = createLocalStore('pawsitive_promo_approvals', {})

export const promoApprovalKey = (promo) => (promo?.promotion_id ? `id:${promo.promotion_id}` : `h:${(promo?.heading || '').trim().toLowerCase()}`)

export const getPromoApproval = (promo, approvals = promoApprovalStore.get()) => (
  approvals[promoApprovalKey(promo)]
  || approvals[`h:${(promo?.heading || '').trim().toLowerCase()}`]
  || { status: 'approved', legacy: true }
)

export const setPromoApproval = (promo, record) => {
  promoApprovalStore.update((all) => {
    const next = { ...all, [`h:${(promo.heading || '').trim().toLowerCase()}`]: record }
    if (promo.promotion_id) next[`id:${promo.promotion_id}`] = record
    return next
  })
}

export const isPromoLive = (promo, approvals) => getPromoApproval(promo, approvals).status === 'approved'

const DEMO_DISCOUNTS = () => [
  { id: 'disc-1', customer: 'Irene Kim', pet: 'Bella', booking: 'BK-0001', service: 'Pet Grooming', amount: 1200, percent: 10, reason: 'Loyal client — 10th grooming visit', requestedBy: 'Jen', requestedAt: hoursAgo(3), status: 'pending' },
  { id: 'disc-2', customer: 'Kevin Sy', pet: 'Nala', booking: 'BK-0007', service: 'Pet Daycare', amount: 900, percent: 15, reason: 'Booked daycare for 2 dogs', requestedBy: 'Jen', requestedAt: hoursAgo(20), status: 'pending' },
  { id: 'disc-3', customer: 'Mei Huang', pet: 'Tofu', booking: 'BK-0011', service: 'Pet Daycare', amount: 900, percent: 20, reason: 'Service delay last visit', requestedBy: 'Jen', requestedAt: hoursAgo(50), status: 'approved', decidedBy: 'Business Owner', decidedAt: hoursAgo(46) },
]

export const discountRequestStore = createLocalStore('pawsitive_discount_requests', DEMO_DISCOUNTS)

/* ─── Waivers ───
   The signed waiver a client uploads when booking (no backend upload yet).
   Front Desk verifies it at check-in; Manager can review. */
const DEMO_WAIVERS = () => [
  { id: 'wv-1', bookingId: 1, reference: 'BK-0001', customer: 'Irene Kim', pet: 'Bella', service: 'Pet Grooming', date: isoDay(0), fileName: 'Bella_signed_waiver.pdf', fileUrl: '', uploadedAt: hoursAgo(30), status: 'verified', reviewedBy: 'Jen', reviewedAt: hoursAgo(26), note: '' },
  { id: 'wv-2', bookingId: 3, reference: 'BK-0003', customer: 'Sam Dela Cruz', pet: 'Luna', service: 'Pet Hotel', date: isoDay(0), fileName: 'waiver_luna.jpg', fileUrl: '', uploadedAt: hoursAgo(8), status: 'pending' },
  { id: 'wv-3', bookingId: 5, reference: 'BK-0005', customer: 'Pedro Lim', pet: 'Bruno', service: 'Pet Hotel', date: isoDay(0), fileName: 'IMG_2231.png', fileUrl: '', uploadedAt: hoursAgo(5), status: 'pending' },
  { id: 'wv-4', bookingId: 6, reference: 'BK-0006', customer: 'Grace Tan', pet: 'Mochi', service: 'Pet Daycare', date: isoDay(0), fileName: 'scan.pdf', fileUrl: '', uploadedAt: hoursAgo(20), status: 'rejected', reviewedBy: 'Jen', reviewedAt: hoursAgo(18), note: 'Signature missing on page 2 — please re-upload.' },
]

export const waiverStore = createLocalStore('pawsitive_waivers', DEMO_WAIVERS)

/* ─── Booking availability ───
   Closed dates (whole day, for one service or all) and individually
   blocked time slots. The client booking calendar respects both. */
const DEMO_AVAILABILITY = () => ({
  closedDates: [
    { id: 'cd-1', date: isoDay(5), service: 'all', reason: 'Facility deep cleaning' },
    { id: 'cd-2', date: isoDay(9), service: 'training', reason: 'Trainer on leave' },
  ],
  blockedSlots: {
    [`${isoDay(1)}|grooming`]: ['01:00 PM', '01:30 PM'],
  },
})

export const availabilityStore = createLocalStore('pawsitive_booking_availability', DEMO_AVAILABILITY)

// null when open, otherwise the closure (its reason is shown to clients)
export const closureFor = (availability, date, service) => (availability.closedDates || [])
  .find((c) => c.date === date && (c.service === 'all' || c.service === service)) || null

export const isSlotBlocked = (availability, date, service, time) => Boolean(closureFor(availability, date, service))
  || ((availability.blockedSlots || {})[`${date}|${service}`] || []).includes(time)

/* ─── Client special requests ───
   Free-text instructions the client writes when booking (no backend field
   yet). Keyed by booking id, and by pet + date for bookings made without
   one, same as grooming style references. */
const requestDateKey = (petName, date) => `pet:${String(petName || '').trim().toLowerCase()}|${String(date || '').slice(0, 10)}`

const DEMO_REQUESTS = () => ({
  'booking:1': { text: 'Please keep her ears long and fluffy — only trim the paws and sanitary area. She gets nervous with the dryer, so low heat and breaks please.', savedAt: hoursAgo(28) },
  'booking:4': { text: 'Coco has a small hot spot on her left hind leg. Please avoid shaving or scrubbing that area.', savedAt: hoursAgo(20) },
  'booking:2': { text: 'Max can only have the treats I packed (grain-free). He pulls on the leash, so please use the harness in his bag.', savedAt: hoursAgo(26) },
  'booking:9': { text: 'Scout gets separation anxiety for the first hour — his blanket helps. Please send me a photo once he has settled in.', savedAt: hoursAgo(6) },
})

export const bookingRequestStore = createLocalStore('pawsitive_booking_requests', DEMO_REQUESTS)

export const saveBookingRequest = ({ bookingId, petName, date, text }) => {
  const entry = { text: text.trim(), savedAt: new Date().toISOString() }
  bookingRequestStore.update((all) => ({
    ...all,
    ...(bookingId ? { [`booking:${bookingId}`]: entry } : {}),
    [requestDateKey(petName, date)]: entry,
  }))
}

export const findBookingRequest = (requests, booking) => (
  (booking?.id != null && requests[`booking:${booking.id}`]) || requests[requestDateKey(booking?.pet, booking?.date)] || null
)

/* ─── Booking progress (Front Desk flow) ───
   Pending → Confirmed (Front Desk confirms) → In Progress (checked in) →
   Completed (checked out). Front Desk records each step here so every
   other view (Attendant/Groomer, Manager) follows the same flow even
   before the backend is connected. A recorded step only ever moves a
   booking forward, never back to an earlier status. */
export const bookingProgressStore = createLocalStore('pawsitive_booking_progress', {})

const PROGRESS_RANK = { Pending: 0, Upcoming: 0, Confirmed: 1, 'In Progress': 2, 'Checked In': 2, Completed: 3, 'Checked Out': 3 }

export const recordBookingProgress = (bookingId, status) => {
  bookingProgressStore.update((all) => ({ ...all, [bookingId]: { status, at: new Date().toISOString() } }))
}

// The later of the booking's own status and what Front Desk recorded
export const applyBookingProgress = (booking, progress = bookingProgressStore.get()) => {
  const recorded = progress[booking.id]
  if (!recorded || booking.status === 'Cancelled') return booking
  return (PROGRESS_RANK[recorded.status] ?? -1) > (PROGRESS_RANK[booking.status] ?? -1)
    ? { ...booking, status: recorded.status }
    : booking
}

/* Business Owner's Settings → Business. Starts from the details published on the
   About Us page; the tax fields aren't published anywhere, so they start blank. */
export const businessSettingsStore = createLocalStore('pawsitive_business_settings', {
  branchName: 'Pawsitive Makati City',
  address: '3rd Floor, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St., Legazpi Village, Makati City',
  phone: '0956 274 8619',
  email: 'pawsitivemakati@gmail.com',
  hoursHotel: 'Open 24 hours daily, including holidays · Walk-ins 9:00 AM – 6:00 PM',
  hoursGrooming: 'Daily, including holidays · 10:00 AM – 7:00 PM',
  hoursDaycare: 'By appointment or reservation',
  hoursTraining: 'By appointment only',
  hoursVet: 'By appointment',
  hoursStore: '9:00 AM – 6:00 PM',
  registeredName: '',
  tin: '',
  vatStatus: '',
})
