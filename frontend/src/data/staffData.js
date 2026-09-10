export const staffList = [
  {
    id: 'STF-001',
    name: 'Anna',
    role: 'Groomer',
    status: 'Active',
    email: 'anna.delacruz@pawsitive.com',
    contactNo: '0917 111 2222',
    hireDate: '2023-03-01',
    image: '',
  },
  {
    id: 'STF-002',
    name: 'Carlo',
    role: 'Attendant',
    status: 'Active',
    email: 'carlo.santos@pawsitive.com',
    contactNo: '0917 222 3333',
    hireDate: '2022-11-14',
    image: '',
  },
  {
    id: 'STF-003',
    name: 'Dr. Reyes',
    role: 'Veterinarian',
    status: 'Active',
    email: 'reyes.dvm@pawsitive.com',
    contactNo: '0917 333 4444',
    hireDate: '2021-06-20',
    image: '',
  },
  {
    id: 'STF-004',
    name: 'Mark',
    role: 'Trainer',
    status: 'Off',
    email: 'mark.trainer@pawsitive.com',
    contactNo: '0917 444 5555',
    hireDate: '2023-09-10',
    image: '',
  },
  {
    id: 'STF-005',
    name: 'Jen',
    role: 'Frontdesk',
    status: 'Active',
    email: 'jen.frontdesk@pawsitive.com',
    contactNo: '0917 555 6666',
    hireDate: '2024-01-08',
    image: '',
  },
]

// Weekly shift schedule, one row per staff per day.
export const staffSchedule = [
  // Anna - Groomer
  { staffId: 'STF-001', day: 'Monday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-001', day: 'Tuesday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-001', day: 'Wednesday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-001', day: 'Thursday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-001', day: 'Friday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-001', day: 'Saturday', shiftStart: '09:00 AM', shiftEnd: '03:00 PM' },
  { staffId: 'STF-001', day: 'Sunday', shiftStart: '', shiftEnd: '', dayOff: true },

  // Carlo - Attendant
  { staffId: 'STF-002', day: 'Monday', shiftStart: '07:30 AM', shiftEnd: '04:30 PM' },
  { staffId: 'STF-002', day: 'Tuesday', shiftStart: '07:30 AM', shiftEnd: '04:30 PM' },
  { staffId: 'STF-002', day: 'Wednesday', shiftStart: '', shiftEnd: '', dayOff: true },
  { staffId: 'STF-002', day: 'Thursday', shiftStart: '07:30 AM', shiftEnd: '04:30 PM' },
  { staffId: 'STF-002', day: 'Friday', shiftStart: '07:30 AM', shiftEnd: '04:30 PM' },
  { staffId: 'STF-002', day: 'Saturday', shiftStart: '07:30 AM', shiftEnd: '04:30 PM' },
  { staffId: 'STF-002', day: 'Sunday', shiftStart: '09:00 AM', shiftEnd: '01:00 PM' },

  // Dr. Reyes - Veterinarian
  { staffId: 'STF-003', day: 'Monday', shiftStart: '10:00 AM', shiftEnd: '06:00 PM' },
  { staffId: 'STF-003', day: 'Tuesday', shiftStart: '10:00 AM', shiftEnd: '06:00 PM' },
  { staffId: 'STF-003', day: 'Wednesday', shiftStart: '10:00 AM', shiftEnd: '06:00 PM' },
  { staffId: 'STF-003', day: 'Thursday', shiftStart: '', shiftEnd: '', dayOff: true },
  { staffId: 'STF-003', day: 'Friday', shiftStart: '10:00 AM', shiftEnd: '06:00 PM' },
  { staffId: 'STF-003', day: 'Saturday', shiftStart: '10:00 AM', shiftEnd: '02:00 PM' },
  { staffId: 'STF-003', day: 'Sunday', shiftStart: '', shiftEnd: '', dayOff: true },

  // Mark - Trainer
  { staffId: 'STF-004', day: 'Monday', shiftStart: '09:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-004', day: 'Tuesday', shiftStart: '09:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-004', day: 'Wednesday', shiftStart: '09:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-004', day: 'Thursday', shiftStart: '09:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-004', day: 'Friday', shiftStart: '', shiftEnd: '', dayOff: true },
  { staffId: 'STF-004', day: 'Saturday', shiftStart: '', shiftEnd: '', dayOff: true },
  { staffId: 'STF-004', day: 'Sunday', shiftStart: '', shiftEnd: '', dayOff: true },

  // Jen - Frontdesk
  { staffId: 'STF-005', day: 'Monday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-005', day: 'Tuesday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-005', day: 'Wednesday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-005', day: 'Thursday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-005', day: 'Friday', shiftStart: '08:00 AM', shiftEnd: '05:00 PM' },
  { staffId: 'STF-005', day: 'Saturday', shiftStart: '', shiftEnd: '', dayOff: true },
  { staffId: 'STF-005', day: 'Sunday', shiftStart: '', shiftEnd: '', dayOff: true },
]

// Clock in / clock out log. clockOut of null means the staff member is still clocked in.
export const staffAttendance = [
  // Anna
  { id: 'ATT-001', staffId: 'STF-001', date: '2026-08-28', clockIn: '07:55 AM', clockOut: '05:02 PM', status: 'On Time' },
  { id: 'ATT-002', staffId: 'STF-001', date: '2026-08-29', clockIn: '08:12 AM', clockOut: '05:05 PM', status: 'Late' },
  { id: 'ATT-003', staffId: 'STF-001', date: '2026-08-31', clockIn: '07:58 AM', clockOut: '05:00 PM', status: 'On Time' },
  { id: 'ATT-004', staffId: 'STF-001', date: '2026-09-01', clockIn: '07:50 AM', clockOut: '04:58 PM', status: 'On Time' },
  { id: 'ATT-005', staffId: 'STF-001', date: '2026-09-02', clockIn: '08:03 AM', clockOut: null, status: 'Clocked In' },

  // Carlo
  { id: 'ATT-006', staffId: 'STF-002', date: '2026-08-28', clockIn: '07:32 AM', clockOut: '04:31 PM', status: 'On Time' },
  { id: 'ATT-007', staffId: 'STF-002', date: '2026-08-29', clockIn: '07:29 AM', clockOut: '04:33 PM', status: 'On Time' },
  { id: 'ATT-008', staffId: 'STF-002', date: '2026-08-31', clockIn: '', clockOut: '', status: 'Absent' },
  { id: 'ATT-009', staffId: 'STF-002', date: '2026-09-01', clockIn: '07:45 AM', clockOut: '04:30 PM', status: 'On Time' },
  { id: 'ATT-010', staffId: 'STF-002', date: '2026-09-02', clockIn: '08:20 AM', clockOut: null, status: 'Late' },

  // Dr. Reyes
  { id: 'ATT-011', staffId: 'STF-003', date: '2026-08-28', clockIn: '09:58 AM', clockOut: '06:04 PM', status: 'On Time' },
  { id: 'ATT-012', staffId: 'STF-003', date: '2026-08-29', clockIn: '10:05 AM', clockOut: '06:00 PM', status: 'Late' },
  { id: 'ATT-013', staffId: 'STF-003', date: '2026-08-31', clockIn: '09:55 AM', clockOut: '06:02 PM', status: 'On Time' },
  { id: 'ATT-014', staffId: 'STF-003', date: '2026-09-01', clockIn: '', clockOut: '', status: 'On Leave' },
  { id: 'ATT-015', staffId: 'STF-003', date: '2026-09-02', clockIn: '10:00 AM', clockOut: null, status: 'On Time' },

  // Mark (currently Off)
  { id: 'ATT-016', staffId: 'STF-004', date: '2026-08-27', clockIn: '09:03 AM', clockOut: '05:01 PM', status: 'On Time' },
  { id: 'ATT-017', staffId: 'STF-004', date: '2026-08-28', clockIn: '09:15 AM', clockOut: '05:00 PM', status: 'Late' },
  { id: 'ATT-018', staffId: 'STF-004', date: '2026-08-31', clockIn: '09:00 AM', clockOut: '05:00 PM', status: 'On Time' },
  { id: 'ATT-019', staffId: 'STF-004', date: '2026-09-01', clockIn: '', clockOut: '', status: 'Absent' },

  // Jen
  { id: 'ATT-020', staffId: 'STF-005', date: '2026-08-28', clockIn: '07:57 AM', clockOut: '05:00 PM', status: 'On Time' },
  { id: 'ATT-021', staffId: 'STF-005', date: '2026-08-29', clockIn: '08:00 AM', clockOut: '05:03 PM', status: 'On Time' },
  { id: 'ATT-022', staffId: 'STF-005', date: '2026-08-31', clockIn: '07:59 AM', clockOut: '05:00 PM', status: 'On Time' },
  { id: 'ATT-023', staffId: 'STF-005', date: '2026-09-01', clockIn: '08:10 AM', clockOut: '05:00 PM', status: 'Late' },
  { id: 'ATT-024', staffId: 'STF-005', date: '2026-09-02', clockIn: '07:56 AM', clockOut: null, status: 'On Time' },
]

// Designated customers & pets per staff member.
export const staffAssignments = [
  { staffId: 'STF-001', petId: 'PET-20260101-080000-B3LL', petName: 'Bella', ownerName: 'Maria Santos', contactNo: '0917 123 4567', service: 'Pet Grooming' },
  { staffId: 'STF-001', petId: 'PET-20260101-080300-CK9R', petName: 'Coco', ownerName: 'Ana Reyes', contactNo: '0920 456 7890', service: 'Pet Grooming' },
  { staffId: 'STF-001', petId: 'PET-20260101-080700-CH0C', petName: 'Choco', ownerName: 'Liza Gomez', contactNo: '0924 890 1234', service: 'Pet Grooming' },
  { staffId: 'STF-001', petId: 'PET-20260101-080800-G1NG', petName: 'Ginger', ownerName: 'Tina Ramos', contactNo: '0925 901 2345', service: 'Pet Grooming' },

  { staffId: 'STF-002', petId: 'PET-20260101-080100-M4XX', petName: 'Max', ownerName: 'Juan Cruz', contactNo: '0918 234 5678', service: 'Daycare' },
  { staffId: 'STF-002', petId: 'PET-20260101-080400-BR7N', petName: 'Bruno', ownerName: 'Pedro Lim', contactNo: '0921 567 8901', service: 'Boarding' },
  { staffId: 'STF-002', petId: 'PET-20260101-080600-NL4A', petName: 'Nala', ownerName: 'Kevin Sy', contactNo: '0923 789 0123', service: 'Daycare' },
  { staffId: 'STF-002', petId: 'PET-20260101-080900-SC0T', petName: 'Scout', ownerName: 'Rico Dela Cruz', contactNo: '0926 012 3456', service: 'Boarding' },
  { staffId: 'STF-002', petId: 'PET-20260101-081000-T0FU', petName: 'Tofu', ownerName: 'Mei Huang', contactNo: '0927 123 4567', service: 'Daycare' },

  { staffId: 'STF-003', petId: 'PET-20260101-080200-LU5N', petName: 'Luna', ownerName: 'Sarah Lee', contactNo: '0919 345 6789', service: 'Vet Consultation' },
  { staffId: 'STF-003', petId: 'PET-20260101-080500-MC2H', petName: 'Mochi', ownerName: 'Grace Tan', contactNo: '0922 678 9012', service: 'Vet Consultation' },
  { staffId: 'STF-003', petId: 'PET-20260101-081100-PNUT', petName: 'Peanut', ownerName: 'Chris Vera', contactNo: '0928 234 5678', service: 'Vet Consultation' },
]
