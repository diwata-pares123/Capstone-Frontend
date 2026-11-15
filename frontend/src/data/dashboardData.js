export const bookings = [
  {
    id: 1,
    service: 'Bath & Blow-Dry / Full Shave Only',
    pet: 'Bella',
    customer: 'Irene Kim',
    date: '2026-08-21',
    time: '09:00 AM',
    status: 'Checked Out',
    staff: 'Pet Groomer',
    type: 'grooming',
    addOns: ['Nail Trim & File', 'Ear Cleaning'],
  },
  {
    id: 2,
    service: 'Pet Daycare',
    pet: 'Max',
    customer: 'Irene Kim',
    date: '2026-08-21',
    time: '10:30 AM',
    status: 'Checked In',
    staff: 'Pet Attendant',
    type: 'daycare',
    addOns: ['Group Play Session'],
  },
  {
    id: 3,
    service: 'Vet Consultation',
    pet: 'Luna',
    customer: 'Sarah Lee',
    date: '2026-08-21',
    time: '11:00 AM',
    status: 'Upcoming',
    staff: 'Dr. Reyes',
    type: 'vet',
    addOns: ['Vaccination'],
  },
  {
    id: 4,
    service: 'Bath & Blow-Dry / Full Shave Only',
    pet: 'Coco',
    customer: 'Ana Reyes',
    date: '2026-08-21',
    time: '11:30 AM',
    status: 'Checked In',
    staff: 'Pet Groomer',
    type: 'grooming',
    addOns: [],
  },
  {
    id: 5,
    service: 'Weekday Stay',
    pet: 'Bruno',
    customer: 'Pedro Lim',
    date: '2026-08-21',
    time: '01:00 PM',
    status: 'Upcoming',
    staff: 'Pet Attendant',
    type: 'hotel',
    addOns: [],
  },
  {
    id: 6,
    service: 'Vet Consultation',
    pet: 'Mochi',
    customer: 'Grace Tan',
    date: '2026-08-21',
    time: '02:00 PM',
    status: 'Upcoming',
    staff: 'Dr. Reyes',
    type: 'vet',
    addOns: ['Deworming'],
  },
  {
    id: 7,
    service: 'Pet Daycare',
    pet: 'Nala',
    customer: 'Kevin Sy',
    date: '2026-08-21',
    time: '08:00 AM',
    status: 'Checked Out',
    staff: 'Pet Attendant',
    type: 'daycare',
    addOns: [],
  },
  {
    id: 8,
    service: 'Bath & Blow-Dry / Full Shave Only',
    pet: 'Choco',
    customer: 'Liza Gomez',
    date: '2026-08-21',
    time: '03:00 PM',
    status: 'Upcoming',
    staff: 'Pet Groomer',
    type: 'grooming',
    addOns: ['Toothbrush Service'],
  },
  {
    id: 9,
    service: 'Hourly Stay',
    pet: 'Scout',
    customer: 'Rico Dela Cruz',
    date: '2026-08-21',
    time: '07:30 AM',
    status: 'In Progress',
    staff: 'Pet Attendant',
    type: 'hotel',
    addOns: ['Wet food refrigeration', 'Food reheating'],
  },
  {
    id: 10,
    service: 'Pet Daycare',
    pet: 'Tofu',
    customer: 'Mei Huang',
    date: '2026-08-21',
    time: '08:30 AM',
    status: 'Checked Out',
    staff: 'Pet Attendant',
    type: 'daycare',
    addOns: ['Group Play Session'],
  },
  {
    id: 11,
    service: 'Vet Consultation',
    pet: 'Peanut',
    customer: 'Chris Vera',
    date: '2026-08-21',
    time: '04:00 PM',
    status: 'Upcoming',
    staff: 'Dr. Reyes',
    type: 'vet',
    addOns: ['Blood Panel Test'],
  },
  {
    id: 12,
    service: 'Full Grooming',
    pet: 'Ginger',
    customer: 'Tina Ramos',
    date: '2026-08-21',
    time: '04:30 PM',
    status: 'Upcoming',
    staff: 'Pet Groomer',
    type: 'grooming',
    addOns: ['Nail Trim & File'],
  },
]

// Same people as the staff accounts (Staff page / Accounts), so every view
// names them the same way
export const staff = [
  { id: 1, name: 'Pet Groomer', role: 'Groomer', status: 'Active' },
  { id: 2, name: 'Pet Attendant', role: 'Attendant', status: 'Active' },
  { id: 3, name: 'Frontdesk', role: 'Frontdesk', status: 'Active' },
  { id: 4, name: 'Manager', role: 'Manager', status: 'Active' },
]

// Demo revenue for the past 12 months, ending with the current month, so the
// Revenue Trend always reads as "recent" instead of a fixed Jan–Jun window.
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DEMO_MONTHLY_AMOUNTS = [118000, 121000, 134000, 125000, 132000, 145000, 138000, 155000, 162000, 149000, 158000, 171000]
export const monthlyRevenue = (() => {
  const now = new Date()
  return DEMO_MONTHLY_AMOUNTS.map((amount, idx) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (DEMO_MONTHLY_AMOUNTS.length - 1 - idx), 1)
    return { month: MONTH_LABELS[d.getMonth()], year: d.getFullYear(), amount }
  })
})()

// Share of revenue per service, keyed by the official service types in
// utils/serviceTypes.js (names and colors come from there).
export const revenueBreakdown = [
  { type: 'grooming', value: 30 },
  { type: 'hotel', value: 22 },
  { type: 'daycare', value: 15 },
  { type: 'training', value: 8 },
  { type: 'vet', value: 13 },
  { type: 'essentials', value: 12 },
]

// Best sellers per period, by product id in data/shopData.js so they're
// always items the shop actually carries (revenue is derived from its price).
export const topProductsByPeriod = {
  thisWeek: [
    { productId: 10, sold: 11 },
    { productId: 4, sold: 9 },
    { productId: 13, sold: 7 },
  ],
  thisMonth: [
    { productId: 9, sold: 42 },
    { productId: 10, sold: 38 },
    { productId: 3, sold: 29 },
  ],
}

export const alerts = [
  { id: 2, type: 'critical', title: 'Overdue Checkout', detail: 'Max (owner: Irene Kim) is past checkout time' },
  { id: 3, type: 'info', title: 'New Booking', detail: 'Sarah Lee booked a service for Luna' },
]

export const tasks = [
  { id: 1, label: 'Prep grooming station', completed: true },
  { id: 2, label: 'Bath Bella', completed: true },
  { id: 3, label: 'Trim Coco', completed: false },
  { id: 4, label: 'Clean kennels', completed: false },
]

export const attendantTasks = [
  { id: 1, label: 'Morning feeding & water rounds', completed: true },
  { id: 2, label: 'Potty break — Kennel A', completed: true },
  { id: 3, label: 'Daily sanitation (UV & ozone cycle)', completed: false },
  { id: 4, label: 'CCTV check-in for boarders', completed: false },
]
