export const bookings = [
  {
    id: 1,
    service: 'Pet Grooming',
    pet: 'Bella',
    customer: 'Maria Santos',
    time: '09:00 AM',
    status: 'In Progress',
    staff: 'Anna',
    type: 'grooming',
  },
  {
    id: 2,
    service: 'Daycare',
    pet: 'Max',
    customer: 'Juan Cruz',
    time: '10:30 AM',
    status: 'Checked In',
    staff: 'Carlo',
    type: 'daycare',
  },
  {
    id: 3,
    service: 'Vet Consultation',
    pet: 'Luna',
    customer: 'Sarah Lee',
    time: '11:00 AM',
    status: 'Upcoming',
    staff: 'Dr. Reyes',
    type: 'vet',
  },
  {
    id: 4,
    service: 'Pet Grooming',
    pet: 'Coco',
    customer: 'Emma Garcia',
    time: '01:00 PM',
    status: 'Upcoming',
    staff: 'Anna',
    type: 'grooming',
  },
  {
    id: 5,
    service: 'Hotel Stay',
    pet: 'Rocky',
    customer: 'Mike Tan',
    time: '02:00 PM',
    status: 'Checked In',
    staff: 'Carlo',
    type: 'hotel',
  },
  {
    id: 6,
    service: 'Pet Training',
    pet: 'Daisy',
    customer: 'Lisa Park',
    time: '03:30 PM',
    status: 'Upcoming',
    staff: 'Mark',
    type: 'training',
  },
]

export const staff = [
  { id: 1, name: 'Anna', role: 'Groomer', status: 'Active' },
  { id: 2, name: 'Carlo', role: 'Attendant', status: 'Active' },
  { id: 3, name: 'Dr. Reyes', role: 'Veterinarian', status: 'Active' },
  { id: 4, name: 'Mark', role: 'Trainer', status: 'Off' },
  { id: 5, name: 'Jen', role: 'Frontdesk', status: 'Active' },
]

export const monthlyRevenue = [
  { month: 'Jan', amount: 125000 },
  { month: 'Feb', amount: 132000 },
  { month: 'Mar', amount: 145000 },
  { month: 'Apr', amount: 138000 },
  { month: 'May', amount: 155000 },
  { month: 'Jun', amount: 162000 },
]

export const revenueBreakdown = [
  { category: 'Grooming', value: 35, color: '#0b3c3f' },
  { category: 'Hotel', value: 30, color: '#164f52' },
  { category: 'Vet', value: 20, color: '#c9a96e' },
  { category: 'Shop', value: 15, color: '#d4b87e' },
]

export const topProducts = [
  { id: 1, name: 'Blue Wilderness Treats', sold: 42, revenue: 756 },
  { id: 2, name: 'Whimzees Dental Chews', sold: 38, revenue: 684 },
  { id: 3, name: 'Premium Wet Food Tub', sold: 29, revenue: 580 },
]

export const alerts = [
  { id: 1, type: 'warning', message: 'Low stock: Blue Wilderness Treats (3 left)' },
  { id: 2, type: 'critical', message: 'Overdue checkout: Max (Juan Cruz)' },
  { id: 3, type: 'info', message: 'New booking from Sarah Lee for Luna' },
]

export const tasks = [
  { id: 1, label: 'Prep grooming station', completed: true },
  { id: 2, label: 'Bath Bella', completed: true },
  { id: 3, label: 'Trim Coco', completed: false },
  { id: 4, label: 'Clean kennels', completed: false },
]
