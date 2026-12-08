import { useState, useMemo, useEffect } from 'react'
import { Calendar, Cat, CheckCircle2, ClipboardList, Dog, Download, FileText, ImagePlus, Info, MessageSquareText, Paperclip, PawPrint, Sparkles, Wallet } from 'lucide-react'
import BackButton from '../components/BackButton.jsx'
import { submitBooking as submitBookingApi, submitWaiver, submitStyleReference, getBookingAvailability, getPricingCatalog } from '../services/bookingService.js'
import LiveCameraCapture from '../grommer_attendant_view/LiveCameraCapture.jsx'
import PaymentCountdown from '../components/PaymentCountdown.jsx'
import { imageFileToDataUrl, saveGroomingReference } from '../utils/groomingStore.js'
import { saveBookingRequest } from '../utils/operationsStore.js'
import { ADD_ON_GROUPS_BY_TYPE } from '../data/addOnCatalog.js'

const GROOMING_SIZES = [
  'Dog Small (7kg & Below)',
  'Dog Medium (7.01kg - 12kg)',
  'Dog Large (12.01 kg - 19kg)',
  'Dog XL (19.01kg- 25kg)',
  'Dog Giant (25.01kg - up)',
  'Cat',
]
const GROOMING_TYPES = ['Bath & Blow-Dry / Full Shave Only', 'Full Grooming']
const GROOMING_PRICING = {
  'Dog Small (7kg & Below)': { 'Bath & Blow-Dry / Full Shave Only': 330, 'Full Grooming': 600 },
  'Dog Medium (7.01kg - 12kg)': { 'Bath & Blow-Dry / Full Shave Only': 440, 'Full Grooming': 700 },
  'Dog Large (12.01 kg - 19kg)': { 'Bath & Blow-Dry / Full Shave Only': 550, 'Full Grooming': 940 },
  'Dog XL (19.01kg- 25kg)': { 'Bath & Blow-Dry / Full Shave Only': 660, 'Full Grooming': 1050 },
  'Dog Giant (25.01kg - up)': { 'Bath & Blow-Dry / Full Shave Only': 770, 'Full Grooming': 1150 },
  'Cat': { 'Bath & Blow-Dry / Full Shave Only': 550, 'Full Grooming': 820 },
}

const HOTEL_SIZES = GROOMING_SIZES
const HOTEL_STAY_TYPES = ['Hourly', 'Weekday', 'Weekend']
const HOTEL_PRICING = {
  'Dog Small (7kg & Below)': { Hourly: 110, Weekday: 770, Weekend: 830 },
  'Dog Medium (7.01kg - 12kg)': { Hourly: 130, Weekday: 880, Weekend: 940 },
  'Dog Large (12.01 kg - 19kg)': { Hourly: 170, Weekday: 990, Weekend: 1050 },
  'Dog XL (19.01kg- 25kg)': { Hourly: 280, Weekday: 1100, Weekend: 1160 },
  'Dog Giant (25.01kg - up)': { Hourly: 390, Weekday: 1200, Weekend: 1270 },
  'Cat': { Hourly: 110, Weekday: 880, Weekend: 940 },
}

// Guesses the matching "Pet Size" option for a pet based on its type/weight, so selecting a
// pet can pre-fill the size chip instead of leaving the customer to figure it out again.
const parseWeightKg = (weight) => {
  if (!weight) return null
  const match = String(weight).match(/(\d+(\.\d+)?)/)
  return match ? parseFloat(match[1]) : null
}

const getSizeForPet = (pet) => {
  if (!pet) return ''
  const type = (pet.type || '').toLowerCase()
  if (type.includes('cat')) return 'Cat'
  if (type.includes('dog')) {
    const kg = parseWeightKg(pet.weight)
    if (kg === null) return ''
    if (kg <= 7) return 'Dog Small (7kg & Below)'
    if (kg <= 12) return 'Dog Medium (7.01kg - 12kg)'
    if (kg <= 19) return 'Dog Large (12.01 kg - 19kg)'
    if (kg <= 25) return 'Dog XL (19.01kg- 25kg)'
    return 'Dog Giant (25.01kg - up)'
  }
  return ''
}

// The FE's internal config.type ('hotel', 'vet', ...) is used everywhere
// locally (tracking, dashboard, booked-time lookups). The backend's
// /api/booking/submit only accepts a fixed lowercase enum, so translate
// only at the API call boundary instead of renaming the internal values.
const BACKEND_SERVICE_TYPE = {
  hotel: 'boarding',
  vet: 'vet_consultations',
}

// Backend now sets amount_due_now itself as a fixed ₱100 reservation fee on
// EVERY booking, regardless of service type or price (it ignores a
// client-sent value entirely) -- so this is no longer a per-service choice
// the Pet Owner makes here. Used for the local "due now" display only; the
// real total (total_price) is still what's sent and what's shown elsewhere.
const RESERVATION_FEE_AMOUNT = 100
const RESERVATION_FEE_NOTE = 'A non-refundable ₱100 reservation fee is required now to confirm your booking. The remaining balance is settled at the time of service.'

const serviceConfig = {
  pawlor: {
    title: 'Book a Grooming Session',
    service: 'Pet Grooming',
    type: 'grooming',
    waiver: {
      title: 'Pawlor Grooming Waiver',
      file: 'waivers/PAWLOR-WAIVER.docx.pdf',
    },
    sizeLabel: 'Pet Size',
    sizeOptions: GROOMING_SIZES,
    typeLabel: 'Grooming Type',
    typeOptions: GROOMING_TYPES,
    pricingTable: GROOMING_PRICING,
    inclusions: {
      showFor: 'Full Grooming',
      title: 'Full Grooming Inclusions',
      items: [
        'Full body cut', 'Bath & blow-dry', 'Nail clipping & filing', 'Ear cleaning',
        'Face trim', 'Paw pads shaving', 'Sanitary trim', 'Toothbrush service', 'Cologne',
      ],
    },
    addOnGroups: ADD_ON_GROUPS_BY_TYPE.grooming,
    policies: [
      {
        title: 'Friendly Reminders',
        items: [
          'Pets must be at least 6 months old with complete vaccinations',
          'Pets must be free from illness, injury, and parasites',
          'Walk-ins are not guaranteed',
          'A ₱100 non-refundable booking fee is required to secure your slot (deductible from final bill)',
        ],
      },
      {
        title: 'Emergency Protocols',
        items: [
          'In case of emergency, we will immediately contact you.',
          'If unreachable, your pet will be brought to a veterinarian to ensure their safety and wellbeing.',
          'Any related veterinary expenses will be added to the final bill unless caused by handling under our care.',
        ],
      },
    ],
  },
  pawtel: {
    title: 'Book a Pet Hotel Stay',
    service: 'Pet Hotel',
    type: 'hotel',
    waiver: {
      title: 'Boarding & Daycare Agreement',
      file: 'waivers/BOARDING-DAYCARE-AGREEMENT.docx.pdf',
    },
    sizeLabel: 'Pet Size',
    sizeOptions: HOTEL_SIZES,
    typeLabel: 'Stay Type',
    typeOptions: HOTEL_STAY_TYPES,
    pricingTable: HOTEL_PRICING,
    inclusions: {
      showFor: null,
      title: "What's Included",
      items: [
        '24/7 stay-in pet attendant', 'Shared CCTV access', 'Regular updates (photos/videos upon request)',
        'Air-conditioned facility', 'Daily sanitation + UV & ozone sterilization', 'Pet bed and feeding bowls',
        'Meal and water service', 'Routine potty breaks', 'Playtime and enrichment', 'Outdoor walks (upon approval)',
      ],
    },
    addOnGroups: ADD_ON_GROUPS_BY_TYPE.hotel,
    policies: [
      {
        title: 'Promos / Freebies',
        items: ['Complimentary bath & dry (3+ nights stay)', 'Complimentary full grooming (7+ nights stay)'],
      },
      {
        title: 'Requirements',
        items: [
          'Updated vaccination card', 'Meals + feeding instructions', 'Leash or carrier', 'Poop bags',
          "Highly recommended: pet's own bed, bowls, toys, and comfort items",
        ],
      },
      {
        title: 'Admission Policies',
        items: [
          'Pets must be healthy and parasite-free',
          'Not allowed: pets in heat or pregnant',
          'Senior pets (10+ years) subject to approval',
          'Vaccinations required (rabies, 5-in-1, bordetella, etc.)',
          '₱100 reservation fee required',
        ],
      },
      {
        title: 'Stay Terms',
        items: [
          'Standard hotel stay: 24 hours',
          'Early check-in before 9AM: +₱500',
          'Late check-out after 6PM: +₱500 + hourly rates',
          '5-minute grace period applies',
        ],
      },
      {
        title: 'Emergency Protocols',
        items: [
          'We will immediately contact you. If unreachable, your pet will be brought to a veterinarian to ensure their safety and well-being.',
          'When your pet experiences vomiting or diarrhea, veterinary assistance will be sought — no compromise.',
          'Any veterinary expenses will be billed accordingly unless caused by handling under our care.',
        ],
      },
    ],
  },
  pawcademy: {
    title: 'Book Pet Training',
    service: 'Pet Training',
    type: 'training',
    typeLabel: 'Training Type',
    trainingTypes: [
      { key: 'basic', label: 'Basic Obedience Training', price: 15500 },
      { key: 'advanced', label: 'Advanced Obedience Training', price: 15500 },
      { key: 'bundle', label: 'Basic + Advanced Obedience Training', price: 25000, note: 'Bundle offer — save ₱5,500' },
    ],
    addOnGroups: ADD_ON_GROUPS_BY_TYPE.training,
    policies: [
      {
        title: 'Training Focus Areas',
        items: ['Potty training', 'Excessive barking control', 'Leash walking / leash pulling', 'Basic and advanced commands'],
      },
      {
        title: 'Owner Participation',
        items: [
          'Owners are encouraged to attend sessions',
          'Final session includes command turnover',
          "Training adapts to owner's preferred commands & language",
        ],
      },
      {
        title: 'Requirements',
        items: [
          'Dogs must be healthy, fully vaccinated, and flea/tick-free',
          'Bring treats (for small dogs) or training leash (for large dogs)',
          'For potty training: bring potty tray or pee pads',
        ],
      },
      {
        title: 'Schedule Guide',
        items: ['Booking is by appointment only.', 'Sessions may be rescheduled if the dog is unwell.'],
      },
    ],
  },
  vet: {
    title: 'Book Vet Consultation',
    service: 'Vet Consultation',
    type: 'vet',
    addOnsCardTitle: 'Select Consultation Services',
    requireAtLeastOneAddOn: true,
    addOnGroups: ADD_ON_GROUPS_BY_TYPE.vet,
  },
  daycare: {
    title: 'Book Pet Daycare',
    service: 'Pet Daycare',
    type: 'daycare',
    waiver: {
      title: 'Daycare Waiver',
      file: 'waivers/BOARDING-DAYCARE-AGREEMENT.docx.pdf',
    },
    basePrice: 600,
    addOnGroups: ADD_ON_GROUPS_BY_TYPE.daycare,
  },
}

// Flattens all add-on groups into a single lookup of key -> option (with its group), used for
// price totals, single-select toggling, and rendering the selected labels in the summary.
const getAllOptions = (config) => {
  const map = new Map()
  ;(config.addOnGroups || []).forEach((group) => {
    group.options.forEach((option) => map.set(option.key, { ...option, group }))
  })
  return map
}

// Overlays the real GET /booking/pricing-catalog response onto a service's
// base config -- sizes/type_options/pricing tables/training+daycare prices/
// add-on prices become real backend data, while labels/groupings/notes
// (which the backend has no equivalent for) stay FE-owned. Falls back to
// the base config's own hardcoded values untouched if the catalog hasn't
// loaded yet or the fetch failed -- never breaks the form either way.
// add_ons is nested per service type (catalog.<key>.add_ons) specifically so
// a key shared by two services -- "medication" means boarding's unpriced
// "Medication Administration" (null) vs vet's own priced "Medication"
// (₱300) -- resolves correctly per service instead of colliding under one
// flat key. The deprecated flat catalog.add_ons root is never read here.
const CATALOG_KEY_BY_TYPE = { grooming: 'grooming', hotel: 'boarding', vet: 'vet_consultations', daycare: 'daycare' }

const applyLiveCatalog = (config, catalog) => {
  if (!catalog) return config
  const next = { ...config }
  const catalogEntry = catalog[CATALOG_KEY_BY_TYPE[config.type]]
  if (config.type === 'grooming' && catalogEntry) {
    next.sizeOptions = catalogEntry.sizes || config.sizeOptions
    next.typeOptions = catalogEntry.type_options || config.typeOptions
    next.pricingTable = catalogEntry.pricing_table || config.pricingTable
  } else if (config.type === 'hotel' && catalogEntry) {
    next.sizeOptions = catalogEntry.sizes || config.sizeOptions
    next.typeOptions = catalogEntry.type_options || config.typeOptions
    next.pricingTable = catalogEntry.pricing_table || config.pricingTable
  } else if (config.type === 'training' && catalog.training?.training_types) {
    next.trainingTypes = config.trainingTypes.map((t) => ({
      ...t,
      price: catalog.training.training_types[t.key] ?? t.price,
    }))
  } else if (config.type === 'daycare' && typeof catalogEntry?.base_price === 'number') {
    next.basePrice = catalogEntry.base_price
  }
  if (catalogEntry?.add_ons && config.addOnGroups) {
    next.addOnGroups = config.addOnGroups.map((group) => ({
      ...group,
      options: group.options.map((option) => {
        const livePrice = catalogEntry.add_ons[option.key]
        return livePrice === undefined ? option : { ...option, price: livePrice }
      }),
    }))
  }
  return next
}

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '01:00 PM', '01:30 PM',
  '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM',
]

const formatDateKey = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

const parseSlotTime = (date, time) => {
  const match = time.match(/^(\d{1,2}):(\d{2})\s?(AM|PM)$/i)
  if (!match) return new Date(date)
  let [, hours, minutes, meridiem] = match
  hours = parseInt(hours, 10)
  if (meridiem.toUpperCase() === 'PM' && hours !== 12) hours += 12
  if (meridiem.toUpperCase() === 'AM' && hours === 12) hours = 0
  const result = new Date(date)
  result.setHours(hours, parseInt(minutes, 10), 0, 0)
  return result
}

// GET /booking/availability returns 24-hour "HH:MM" strings; this app's own
// slot grid is "hh:mm AM/PM" -- convert to compare the two.
const to24Hour = (date, time) => {
  const d = parseSlotTime(date, time)
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

const HOTEL_HOURLY_CUTOFF_HOUR = 18 // 6:00 PM — hourly stays must end by this time

// How many hours a pet can stay if dropped off at the given time, without going past 6:00 PM.
const getMaxHourlyDuration = (date, time) => {
  if (!time) return 9
  const start = parseSlotTime(date, time)
  const cutoff = new Date(date)
  cutoff.setHours(HOTEL_HOURLY_CUTOFF_HOUR, 0, 0, 0)
  const diffHours = Math.floor((cutoff - start) / (1000 * 60 * 60))
  return Math.max(1, diffHours)
}

const CUSTOMER_NAME_FALLBACK = 'Irene Kim'

const ServiceBookingPage = ({ token, serviceType = 'pawlor', pets = [], existingBookings = [], userName = '', onBack, onAddPet, onGoToBookings, onBookingSubmitted }) => {
  const customerName = userName || CUSTOMER_NAME_FALLBACK
  const baseConfig = serviceConfig[serviceType] || serviceConfig.pawlor

  // Real source of truth for prices/valid options -- fetched once, falls
  // back to the hardcoded config above if it hasn't loaded yet or fails.
  const [catalog, setCatalog] = useState(null)
  useEffect(() => {
    if (!token) return
    getPricingCatalog({ token })
      .then((res) => { if (res?.success && res.data) setCatalog(res.data) })
      .catch(() => {})
  }, [token])

  const config = useMemo(() => applyLiveCatalog(baseConfig, catalog), [baseConfig, catalog])

  const today = new Date()

  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()

  const isBeforeToday = (date) => {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    const t = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    return d < t
  }

  const getCalendarDays = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const startDayOfWeek = firstDay.getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const days = []
    for (let i = 0; i < startDayOfWeek; i++) days.push(null)
    for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i))
    return days
  }

  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [selectedDate, setSelectedDate] = useState(today)
  const [selectedTime, setSelectedTime] = useState('')
  const [selectedPetId, setSelectedPetId] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedTypeOption, setSelectedTypeOption] = useState('')
  const [hourlyDuration, setHourlyDuration] = useState(1)
  const [selectedTrainingType, setSelectedTrainingType] = useState('')
  const [selectedAddOns, setSelectedAddOns] = useState([])
  const [waiverAccepted, setWaiverAccepted] = useState(false)
  // GAP FIX: the backend now supports both paths for real -- upload a real
  // scanned/photographed signed waiver now, or sign manually at check-in
  // (no waiver row submitted at all; confirmed live, a rejected upload also
  // falls back to this same manual path automatically, check-in is never
  // blocked by it). Previously uploading was the only option offered.
  const [waiverMode, setWaiverMode] = useState('upload')
  const [signedWaiverFile, setSignedWaiverFile] = useState(null)
  const [waiverSubmitError, setWaiverSubmitError] = useState('')
  // Grooming only: optional photo of the style the owner wants copied,
  // shown to the groomer on this booking's details.
  const [styleRefImage, setStyleRefImage] = useState('')
  const [styleRefNotes, setStyleRefNotes] = useState('')
  const [styleRefError, setStyleRefError] = useState('')
  // Any service: instructions the assigned attendant/groomer reads in their Appointments tab
  const [specialRequests, setSpecialRequests] = useState('')
  const [showBookingConfirmed, setShowBookingConfirmed] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(10)
  // GAP FIX: the real backend response now flags any selected add-on that
  // has no fixed price (same "consult staff" items as the picker's own
  // note) -- shown here too, on the confirmation popup, since the backend
  // is the one that actually knows the final set after validation.
  const [unpricedAddons, setUnpricedAddons] = useState([])
  // GAP FIX: real 15-minute payment-proof-upload window -- backend now
  // returns this immediately on submit (SubmitBookingResponseDto), no extra
  // round-trip needed to start the countdown shown on this confirmation popup.
  const [paymentDeadline, setPaymentDeadline] = useState(null)

  const allOptions = useMemo(() => getAllOptions(config), [config])

  const trainingSelection = config.trainingTypes?.find((t) => t.key === selectedTrainingType)

  const isHourlyStay = Boolean(config.pricingTable) && selectedTypeOption === 'Hourly'
  const maxHourlyDuration = getMaxHourlyDuration(selectedDate, selectedTime)

  const basePrice = config.trainingTypes
    ? (trainingSelection ? trainingSelection.price : 0)
    : config.pricingTable
      ? (config.pricingTable[selectedSize]?.[selectedTypeOption] ?? 0) * (isHourlyStay ? hourlyDuration : 1)
      : (config.basePrice || 0)

  const pricingComplete = config.trainingTypes
    ? Boolean(selectedTrainingType)
    : config.pricingTable
      ? Boolean(selectedSize && selectedTypeOption) && (!isHourlyStay || hourlyDuration >= 1)
      : config.requireAtLeastOneAddOn
        ? selectedAddOns.length > 0
        : true

  const bookedTimesByDate = useMemo(() => {
    const map = new Map()
    existingBookings.forEach((b) => {
      if (b.date && b.time && b.type) {
        map.set(`${b.date}__${b.time}__${b.type}`, true)
      }
    })
    return map
  }, [existingBookings])

  // Backup for isSlotAvailable below, independent of the real
  // GET /booking/availability fetch: if a submit is rejected as "already
  // booked" anyway (a race against another owner, or the availability
  // fetch failing/being stale), remember that slot for the rest of this
  // session so it's crossed out immediately instead of staying clickable.
  const [rejectedSlots, setRejectedSlots] = useState(new Set())

  const dateKey = formatDateKey(selectedDate)
  const backendServiceType = BACKEND_SERVICE_TYPE[config.type] || config.type

  // Real system-wide availability (any pet owner, not just this one) --
  // null while unknown/unloaded so isSlotAvailable falls back to only the
  // signals it already had (this owner's own bookings, past-time cutoff)
  // instead of wrongly blocking every slot on a slow network or an error.
  const [availableSlots, setAvailableSlots] = useState(null)
  // Whole-day closure for the selected date, set by Frontdesk/Manager --
  // comes from the same real availability call, no extra request needed.
  const [closure, setClosure] = useState(null)
  useEffect(() => {
    if (!token) { setAvailableSlots(null); setClosure(null); return }
    let cancelled = false
    getBookingAvailability({ token, date: dateKey, service_type: backendServiceType })
      .then((res) => {
        if (cancelled) return
        if (res?.success && Array.isArray(res.available_slots)) {
          setAvailableSlots(new Set(res.available_slots))
          setClosure(res.closed ? { reason: res.closure_reason } : null)
        } else {
          setAvailableSlots(null)
          setClosure(null)
        }
      })
      .catch(() => { if (!cancelled) { setAvailableSlots(null); setClosure(null) } })
    return () => { cancelled = true }
  }, [token, dateKey, backendServiceType])

  const isSlotAvailable = (time) => {
    const slotKey = `${dateKey}__${time}__${config.type}`
    if (bookedTimesByDate.get(slotKey)) return false
    if (rejectedSlots.has(slotKey)) return false
    if (availableSlots && !availableSlots.has(to24Hour(selectedDate, time))) return false
    if (isSameDay(selectedDate, today) && parseSlotTime(selectedDate, time) < today) return false
    return true
  }

  const toggleAddOn = (key) => {
    const option = allOptions.get(key)
    if (!option) return
    setSelectedAddOns((prev) => {
      const withoutGroup = prev.filter((k) => {
        const opt = allOptions.get(k)
        return !opt || opt.group.key !== option.group.key
      })
      if (option.group.type === 'single') {
        return prev.includes(key) ? withoutGroup : [...withoutGroup, key]
      }
      return prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    })
  }

  const selectedPet = pets.find((p) => p.id === selectedPetId)
  const autoDetectedSize = config.pricingTable ? getSizeForPet(selectedPet) : ''
  const sizeLocked = Boolean(autoDetectedSize)

  useEffect(() => {
    if (!autoDetectedSize) return
    setSelectedSize(autoDetectedSize)
  }, [selectedPetId, autoDetectedSize])

  useEffect(() => {
    if (hourlyDuration > maxHourlyDuration) setHourlyDuration(maxHourlyDuration)
  }, [maxHourlyDuration])

  const addOnTotal = selectedAddOns.reduce((sum, key) => {
    const option = allOptions.get(key)
    return sum + (option && typeof option.price === 'number' ? option.price : 0)
  }, 0)
  const total = basePrice + addOnTotal

  // Always the fixed ₱100 fee -- see RESERVATION_FEE_AMOUNT above. Capped
  // at `total` so this never displays "due now" as more than the total
  // itself (e.g. before any pricing selection is made and total is still 0).
  const amountDueNow = Math.min(RESERVATION_FEE_AMOUNT, total)
  const balanceDue = Math.max(0, total - amountDueNow)

  const pricingSummaryLabel = config.trainingTypes
    ? trainingSelection?.label || ''
    : config.pricingTable
      ? [selectedSize, selectedTypeOption, isHourlyStay ? `${hourlyDuration} hr${hourlyDuration > 1 ? 's' : ''}` : null]
          .filter(Boolean)
          .join(' — ')
      : ''

  const generateWaiverText = () => {
    const addOnLabels = selectedAddOns.map((key) => allOptions.get(key)?.label || key)
    return `TEMPORARY WAIVER

Service: ${config.service}${pricingSummaryLabel ? ` (${pricingSummaryLabel})` : ''}
Date: ${months[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}
Time: ${selectedTime || '—'}
Pet: ${selectedPet ? selectedPet.name : '—'}
Customer: ${customerName}
Add-ons: ${addOnLabels.length > 0 ? addOnLabels.join(', ') : 'None'}
Total: ₱${total.toLocaleString()}
Payment: Reservation fee now (₱${amountDueNow.toLocaleString()}), balance ₱${balanceDue.toLocaleString()} due at service

I, the undersigned, acknowledge that I have read and understood the terms and conditions for the above service. I release the facility from any liability arising from the service, except in cases of proven negligence. I confirm that the information provided is accurate and that I will bring my pet in good health condition.

Signature: ___________________________
Date Signed: _______________________
`
  }

  const handleDownloadWaiver = () => {
    if (config.waiver) {
      const a = document.createElement('a')
      a.href = `${import.meta.env.BASE_URL}${config.waiver.file}`
      a.download = config.waiver.file.split('/').pop()
      document.body.appendChild(a)
      a.click()
      a.remove()
      return
    }

    const text = generateWaiverText()
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `TemporaryWaiver_${config.type}_${dateKey}.txt`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  const handleFileChange = (e) => {
    setSignedWaiverFile(e.target.files?.[0] || null)
  }

  // GAP FIX, 2026-12-01: waiver upload was gallery-only (plain file input,
  // no in-app camera affordance), despite a real, working camera component
  // already existing for Live Updates (LiveCameraCapture.jsx) -- reused
  // here rather than built from scratch. Converts the captured data URL
  // into a real File so nothing downstream (recordBookingExtras' own
  // FileReader read of signedWaiverFile) needs to change at all.
  const [waiverCameraOpen, setWaiverCameraOpen] = useState(false)
  const handleWaiverPhotoCapture = async (shot) => {
    const blob = await (await fetch(shot.mediaUrl)).blob()
    setSignedWaiverFile(new File([blob], `signed-waiver-${Date.now()}.jpg`, { type: shot.mime }))
    setWaiverCameraOpen(false)
  }

  const handleStyleRefChange = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setStyleRefError('')
    try {
      setStyleRefImage(await imageFileToDataUrl(file))
    } catch (err) {
      setStyleRefError(err?.message || 'Could not use this image.')
    }
  }

  // GAP FIX: this used to always write to groomingStore.js (localStorage),
  // so the groomer never actually saw a style reference a Pet Owner
  // uploaded. Real session + real booking now goes to the backend instead
  // (same upload pattern as the waiver scan above); demo accounts (no
  // token) keep the local-only fallback since there's no real booking row
  // to attach it to.
  const saveStyleReference = async (bookingId) => {
    if (config.type !== 'grooming' || (!styleRefImage && !styleRefNotes.trim())) return
    if (token && bookingId) {
      try {
        const [header, base64] = styleRefImage ? styleRefImage.split(',') : [null, undefined]
        const mime_type = header?.match(/data:(.*?);base64/)?.[1]
        const res = await submitStyleReference({
          token,
          booking_id: bookingId,
          pet_id: selectedPet.id,
          notes: styleRefNotes.trim() || undefined,
          image_base64: base64,
          mime_type,
        })
        if (!res?.success) {
          setStyleRefError(res?.message || 'Your booking was saved, but the style reference could not be saved.')
        }
      } catch (err) {
        setStyleRefError(err?.message || 'Your booking was saved, but the style reference could not be saved.')
      }
      return
    }
    saveGroomingReference({ bookingId, petName: selectedPet.name, date: dateKey, image: styleRefImage, notes: styleRefNotes })
  }

  // GAP FIX: the signed waiver is now really uploaded to the backend
  // (POST /booking/waiver, scan_base64 + mime_type) when the owner chose
  // "upload now" -- only reachable with a real session/booking, same as
  // every other real call in this form. Choosing "sign manually at
  // check-in" submits no waiver at all, which is exactly what manual means
  // server-side. Either way the Frontdesk "new booking" notice still fires.
  const recordBookingExtras = async (bookingId) => {
    if (token && waiverMode === 'upload' && signedWaiverFile) {
      try {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader()
          reader.onload = () => resolve(reader.result)
          reader.onerror = () => reject(new Error('Could not read the waiver file.'))
          reader.readAsDataURL(signedWaiverFile)
        })
        const [header, base64] = dataUrl.split(',')
        const mime_type = header?.match(/data:(.*?);base64/)?.[1] || signedWaiverFile.type
        const res = await submitWaiver({
          token,
          booking_id: bookingId,
          pet_id: selectedPet.id,
          waiver_content: generateWaiverText(),
          scan_base64: base64,
          mime_type,
        })
        if (!res?.success) {
          setWaiverSubmitError(res?.message || 'Your booking was saved, but the waiver upload failed — you can sign it manually at check-in instead.')
        }
      } catch (err) {
        setWaiverSubmitError(err?.message || 'Your booking was saved, but the waiver upload failed — you can sign it manually at check-in instead.')
      }
    }
    if (specialRequests.trim()) {
      saveBookingRequest({ bookingId, petName: selectedPet.name, date: dateKey, text: specialRequests })
    }
    // GAP FIX: the real backend already fires its own new-booking-request
    // notification to Front Desk -- this local one only ever reached the
    // customer's own browser.
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setWaiverSubmitError('')
    if (!selectedTime || !selectedPet || !waiverAccepted || !pricingComplete) return
    if (waiverMode === 'upload' && !signedWaiverFile) return

    const isRealPetId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(selectedPet.id)
    if (token && !isRealPetId) {
      alert('Please select one of your registered pets to book.')
      return
    }

    if (token) {
      try {
        const response = await submitBookingApi({
          token,
          pet_id: selectedPet.id,
          service_type: backendServiceType,
          booking_date: dateKey,
          time_slot: selectedTime,
          // GAP FIX: total_price used to be required and client-computed.
          // The backend now computes the real total itself from these
          // fields (confirmed live, field-for-field against GET
          // /booking/pricing-catalog) -- sending it was the required change,
          // not optional. amount_due_now is still never sent; the backend
          // always sets its own fixed ₱100 reservation fee.
          size: config.pricingTable ? selectedSize : undefined,
          type_option: config.pricingTable ? selectedTypeOption : undefined,
          hourly_duration: isHourlyStay ? hourlyDuration : undefined,
          training_type: config.trainingTypes ? selectedTrainingType : undefined,
          add_on_keys: selectedAddOns.length ? selectedAddOns : undefined,
        })
        if (response?.success && response.booking_id) {
          setUnpricedAddons((response.unpriced_addons || []).map((key) => allOptions.get(key)?.label || key))
          setPaymentDeadline(response.payment_deadline || null)
          await saveStyleReference(response.booking_id)
          await recordBookingExtras(response.booking_id)
          if (onBookingSubmitted) onBookingSubmitted()
        } else {
          if (/already booked/i.test(response?.message || '')) {
            setRejectedSlots((prev) => new Set(prev).add(`${dateKey}__${selectedTime}__${config.type}`))
            setSelectedTime(null)
          }
          alert(response?.message || 'Could not submit your booking. Please try again.')
          return
        }
      } catch (err) {
        if (/already booked/i.test(err?.message || '')) {
          setRejectedSlots((prev) => new Set(prev).add(`${dateKey}__${selectedTime}__${config.type}`))
          setSelectedTime(null)
        }
        alert(err?.message || 'Could not submit your booking. Please try again.')
        return
      }
    } else {
      await saveStyleReference(null)
      await recordBookingExtras(null)
    }

    // GAP FIX: this used to also add a cart line (category: 'Service') and
    // rely on the shop checkout flow to "place" the booking -- a relic from
    // before real bookings existed, when there was nothing else to show the
    // user had booked something. Now that submitBooking above is the real,
    // complete action (and payment is handled separately via the proof-upload
    // flow on My Bookings), routing through the cart/checkout at all caused a
    // real booking to also surface as a fake local "order" -- confirmed live:
    // it showed up on the Orders tab instead of Bookings, and Frontdesk's
    // Payments queue treated it as reference_type "order" instead of
    // "booking". A booking is complete and real the moment submitBooking
    // succeeds; nothing downstream should route it through Orders at all.
    setShowBookingConfirmed(true)
    setSecondsLeft(10)
  }

  useEffect(() => {
    if (!showBookingConfirmed) return
    if (secondsLeft <= 0) {
      if (onGoToBookings) onGoToBookings()
      return
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [showBookingConfirmed, secondsLeft, onGoToBookings])

  const handleStayHere = () => {
    setShowBookingConfirmed(false)
    setSecondsLeft(10)
  }

  const goToPrevMonth = () => {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }

  const handleSelectDate = (date) => {
    if (!date || isBeforeToday(date)) return
    setSelectedDate(date)
    setSelectedTime('')
  }

  const calendarDays = useMemo(() => getCalendarDays(currentMonth), [currentMonth])

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  return (
    <>
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .booking-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        .booking-header {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
          border: none;
        }
        .booking-header__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }
        .booking-header__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }
        .booking-header__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }
        .booking-header__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }
        .booking-header__title { font-size: 3.2rem; font-weight: 800; margin: 0 0 1rem; letter-spacing: -1px; }
        .booking-header__subtitle { font-size: 1.2rem; color: rgba(255,255,255,0.8); line-height: 1.6; }
        .booking-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .booking-header__title { font-size: 2.4rem; }
          .booking-content { padding: 1.5rem 1rem; }
        }
        @media (max-width: 480px) {
          .booking-header__title { font-size: 1.85rem; }
          .booking-content { padding: 1.25rem 0.75rem; }
        }
        .booking-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          padding: 1.5rem;
        }
        .booking-card__title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .datetime-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .datetime-card { grid-template-columns: 1fr; gap: 1.5rem; }
        }
        .calendar-section { display: flex; flex-direction: column; gap: 1rem; }
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .calendar-header__label {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal);
          text-transform: capitalize;
        }
        .calendar-nav {
          background: var(--cream);
          border: 1px solid var(--border);
          color: var(--teal);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .calendar-nav:hover { background: var(--cream); border-color: var(--gold); }
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
          text-align: center;
        }
        .calendar-weekday {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.5rem 0;
        }
        .calendar-cell { aspect-ratio: 1; }
        .calendar-day {
          width: 100%;
          height: 100%;
          border: 2px solid transparent;
          border-radius: 50%;
          background: transparent;
          color: var(--text);
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .calendar-day:hover:not(:disabled):not(.calendar-day--selected) {
          border-color: var(--gold);
          color: var(--teal);
        }
        .calendar-day--selected {
          background: var(--teal);
          border-color: var(--teal);
          color: var(--white);
        }
        .calendar-day--disabled {
          color: var(--border);
          cursor: not-allowed;
        }
        .calendar-day--empty { visibility: hidden; }
        .slots-section { display: flex; flex-direction: column; gap: 1rem; }
        .slots-section__title {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal);
        }
        .slots-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
          gap: 0.75rem;
        }
        @media (max-width: 480px) {
          .slots-grid { grid-template-columns: repeat(auto-fill, minmax(70px, 1fr)); }
          .slot-btn { padding: 0.55rem 0.25rem; font-size: 0.85rem; }
        }
        .slot-btn {
          border: 2px solid var(--border);
          background: var(--white);
          color: var(--text);
          padding: 0.65rem 0.5rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.2s;
        }
        .slot-btn:hover:not(:disabled) { border-color: var(--gold); color: var(--teal); }
        .slot-btn--selected { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .slot-btn--selected:hover:not(:disabled) { border-color: var(--gold); color: var(--white); }
        .slot-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          text-decoration: line-through;
        }
        .pets-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 1rem;
        }
        .pet-card {
          border: 2px solid var(--border);
          border-radius: var(--radius-md);
          padding: 1rem;
          cursor: pointer;
          transition: all 0.2s;
          text-align: center;
        }
        .pet-card:hover { border-color: var(--gold); }
        .pet-card--selected { border-color: var(--teal); background: rgba(11, 60, 63, 0.04); }
        .pet-card__avatar {
          width: 56px; height: 56px; border-radius: 50%;
          background: var(--gold-light); color: var(--teal);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem; margin: 0 auto 0.75rem;
        }
        .pet-card__name { font-weight: 700; color: var(--teal); }
        .pet-card__breed { font-size: 0.85rem; color: var(--text-light); }
        .add-ons-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 0.75rem;
        }
        .add-on-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .add-on-item:hover { border-color: var(--gold); }
        .add-on-item input { accent-color: var(--teal); width: 18px; height: 18px; flex-shrink: 0; }
        .add-on-item__label { flex: 1; display: flex; flex-direction: column; gap: 0.15rem; font-weight: 600; color: var(--teal); }
        .add-on-item__note { font-size: 0.78rem; font-weight: 500; color: var(--text-light); }
        .add-on-item__price { font-size: 0.85rem; color: var(--text-light); white-space: nowrap; }
        .add-on-group { margin-bottom: 1.5rem; }
        .add-on-group:last-child { margin-bottom: 0; }
        .add-on-group__title {
          font-size: 0.95rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.35rem;
        }
        .add-on-group__note { font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.6rem; }
        .pricing-selects { display: flex; flex-direction: column; gap: 1.25rem; }
        .pricing-field { display: flex; flex-direction: column; gap: 0.6rem; }
        .pricing-field__label {
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: var(--text-light);
        }
        .pricing-options { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .pricing-chip {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.15rem;
          border: 2px solid var(--border);
          background: var(--white);
          color: var(--text);
          padding: 0.6rem 0.9rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-weight: 600;
          font-size: 0.9rem;
          transition: all 0.2s;
          text-align: left;
        }
        .pricing-chip:hover { border-color: var(--gold); }
        .pricing-chip--selected { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .pricing-chip--locked:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
        .pricing-chip--locked:disabled:hover { border-color: var(--border); }
        .pricing-chip--locked.pricing-chip--selected {
          cursor: default;
        }
        .pricing-chip__price { font-size: 0.85rem; font-weight: 700; opacity: 0.85; }
        .pricing-chip__note { font-size: 0.75rem; font-weight: 500; opacity: 0.75; max-width: 220px; white-space: normal; }
        .pricing-hint { font-size: 0.85rem; color: var(--text-light); font-style: italic; }
        .inclusions-box {
          margin-top: 1.25rem;
          background: var(--cream);
          border-radius: var(--radius-sm);
          padding: 1rem 1.25rem;
        }
        .inclusions-box__title { font-weight: 800; color: var(--teal); margin-bottom: 0.6rem; }
        .inclusions-box__list { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 0.4rem 1rem; }
        .inclusions-box__list li { font-size: 0.9rem; color: var(--text); position: relative; padding-left: 1.25rem; }
        .inclusions-box__list li::before { content: '✔'; position: absolute; left: 0; color: var(--teal); font-weight: 700; }
        .payment-note { font-size: 0.9rem; color: var(--text-light); margin-bottom: 1rem; }
        .payment-options { display: flex; flex-direction: column; gap: 0.75rem; }
        .payment-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border: 2px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 0.9rem 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .payment-option:hover { border-color: var(--gold); }
        .payment-option--selected { border-color: var(--teal); background: rgba(11, 60, 63, 0.04); }
        .payment-option input { accent-color: var(--teal); width: 18px; height: 18px; flex-shrink: 0; }
        .payment-option__label { flex: 1; font-weight: 700; color: var(--teal); }
        .payment-option__amount { font-weight: 800; color: var(--teal); }
        .payment-balance { margin-top: 0.85rem; font-size: 0.9rem; color: var(--text-light); }
        .policy-section { margin-bottom: 1.25rem; }
        .policy-section:last-child { margin-bottom: 0; }
        .policy-section__title { font-size: 0.95rem; font-weight: 800; color: var(--teal); margin-bottom: 0.5rem; }
        .policy-section__list { list-style: disc; padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.3rem; }
        .policy-section__list li { font-size: 0.88rem; color: var(--text-light); line-height: 1.5; }
        .waiver-box {
          background: #fff8e1;
          border: 1px solid #ffecb3;
          border-radius: var(--radius-sm);
          padding: 1rem;
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        .waiver-box input { accent-color: var(--teal); width: 18px; height: 18px; margin-top: 0.2rem; }
        .waiver-box__text { font-size: 0.95rem; color: var(--text); line-height: 1.5; }
        .waiver-download-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: var(--teal);
          color: var(--white);
          border: 2px solid var(--teal);
          border-radius: 999px;
          padding: 0.75rem 1rem;
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 1rem;
        }
        .waiver-download-btn:hover { background: var(--teal-light); border-color: var(--teal-light); }
        .waiver-upload-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          /* Same size and pill shape as the Download Temporary Waiver button */
          border: 2px dashed #d6d6d6;
          border-radius: 999px;
          padding: 0.75rem 1rem;
          text-align: center;
          cursor: pointer;
          color: var(--text-light);
          font-size: 0.95rem;
          font-weight: 600;
          transition: all 0.2s;
        }
        .waiver-upload-label:hover { border-color: var(--gold); color: var(--teal); }
        .waiver-upload-input { display: none; }
        /* A signed waiver is attached: solid green so it's clearly done */
        .waiver-upload-label--done { border-style: solid; border-color: #2e7d32; background: #e6f6e8; color: #2e7d32; }
        .waiver-upload-label--done:hover { border-color: #2e7d32; color: #1b5e20; }
        .waiver-upload-row { display: flex; gap: 0.6rem; flex-wrap: wrap; }
        .waiver-upload-row .waiver-upload-label { flex: 1; min-width: 180px; margin: 0; }
        .waiver-camera-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: 2px solid var(--teal);
          border-radius: 999px;
          padding: 0.75rem 1rem;
          background: var(--white);
          color: var(--teal);
          font: inherit;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }
        .waiver-camera-btn:hover { background: var(--teal); color: var(--white); }
        .slots-closed { margin: 0 0 0.75rem; padding: 0.6rem 0.85rem; border-radius: var(--radius-sm); background: #fff3e0; color: #8a4a00; font-size: 0.88rem; font-weight: 600; }
        .style-ref-hint { margin: 0 0 0.85rem; font-size: 0.9rem; color: var(--text-light); }
        .style-ref-preview { display: flex; align-items: flex-end; gap: 0.85rem; flex-wrap: wrap; }
        .style-ref-preview img { width: 160px; height: 160px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border); }
        .style-ref-remove { background: none; border: none; color: #c62828; font-weight: 600; cursor: pointer; font-size: 0.85rem; padding: 0; }
        .style-ref-error { margin-top: 0.5rem; font-size: 0.85rem; color: #c62828; }
        .style-ref-notes { width: 100%; box-sizing: border-box; margin-top: 0.85rem; min-height: 70px; resize: vertical; border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 0.7rem 0.85rem; font: inherit; font-size: 0.9rem; }
        .style-ref-notes:focus { outline: none; border-color: var(--gold); }
        .waiver-file-name {
          margin-top: 0.75rem;
          font-size: 0.9rem;
          color: var(--teal);
          word-break: break-all;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 0.6rem 0;
          border-bottom: 1px solid var(--border);
        }
        .summary-row:last-child { border-bottom: none; }
        .summary-row__label { color: var(--text-light); }
        .summary-row__value { font-weight: 700; color: var(--teal); }
        .summary-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--teal);
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 2px solid var(--teal);
        }
        .submit-btn {
          width: 100%;
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 1rem;
          font-size: 1.05rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 1.5rem;
        }
        .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .empty-state { text-align: center; padding: 2rem; color: var(--text-light); }
        .add-pet-link {
          color: var(--teal);
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
        }
        .popup-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }
        .popup-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 2rem;
          max-width: 420px;
          width: 100%;
          text-align: center;
        }
        .popup-card__title { font-size: 1.25rem; font-weight: 800; color: var(--teal); margin-bottom: 0.75rem; }
        .popup-card__text { color: var(--text-light); margin-bottom: 1.5rem; line-height: 1.5; }
        .popup-card__payment-window { color: #8a4a00; font-weight: 600; }
        .popup-actions { display: flex; flex-direction: column; gap: 0.75rem; }
        .popup-btn {
          width: 100%;
          padding: 0.85rem 1rem;
          border-radius: 999px;
          border: none;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }
        .popup-btn--primary { background: var(--teal); color: var(--white); }
        .popup-btn--primary:hover { background: var(--teal-light); }
        .popup-btn--secondary { background: var(--cream); color: var(--text); border: 1px solid var(--border); }
        .popup-btn--secondary:hover { border-color: var(--teal); color: var(--teal); }
        @media (max-width: 768px) {
          .booking-content { padding: 1.5rem 1rem; }
        }
      `}</style>

      <div className="booking-page">
        <header className="booking-header">
          <div className="booking-header__blob booking-header__blob--1" />
          <div className="booking-header__blob booking-header__blob--2" />
          <BackButton onClick={onBack} />
          <div className="booking-header__content">
            <h1 className="booking-header__title">{config.title}</h1>
            <p className="booking-header__subtitle">Choose a date, time, and pet for your appointment</p>
          </div>
        </header>

        <form className="booking-content" onSubmit={handleSubmit}>
          {/* Date & Time */}
          <div className="booking-card">
            <div className="booking-card__title"><Calendar size={20} /> Select Date & Time</div>
            <div className="datetime-card">
              <div className="calendar-section">
                <div className="calendar-header">
                  <button type="button" className="calendar-nav" onClick={goToPrevMonth}>←</button>
                  <span className="calendar-header__label">
                    {months[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                  </span>
                  <button type="button" className="calendar-nav" onClick={goToNextMonth}>→</button>
                </div>
                <div className="calendar-grid">
                  {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                    <div key={idx} className="calendar-weekday">{day}</div>
                  ))}
                  {calendarDays.map((date, idx) => {
                    if (!date) {
                      return <div key={`empty-${idx}`} className="calendar-cell calendar-day--empty" />
                    }
                    // Only the selected date's closure is known up front (one real
                    // API call per selection) -- other calendar days aren't
                    // pre-greyed-out for a closure; picking one still shows the
                    // "Closed on this day" message and blocks every slot.
                    const disabled = isBeforeToday(date)
                    const selected = isSameDay(date, selectedDate)
                    return (
                      <div key={date.toISOString()} className="calendar-cell">
                        <button
                          type="button"
                          disabled={disabled}
                          className={`calendar-day ${selected ? 'calendar-day--selected' : ''} ${disabled ? 'calendar-day--disabled' : ''}`}
                          onClick={() => handleSelectDate(date)}
                        >
                          {date.getDate()}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="slots-section">
                <div className="slots-section__title">
                  {weekDays[selectedDate.getDay()]}, {months[selectedDate.getMonth()]} {selectedDate.getDate()}, {selectedDate.getFullYear()}
                </div>
                {closure && (
                  <p className="slots-closed">Closed on this day{closure.reason ? ` — ${closure.reason}` : ''}. Please pick another date.</p>
                )}
                <div className="slots-grid">
                  {timeSlots.map((time) => {
                    const available = isSlotAvailable(time)
                    return (
                      <button
                        key={time}
                        type="button"
                        disabled={!available}
                        className={`slot-btn ${selectedTime === time ? 'slot-btn--selected' : ''}`}
                        onClick={() => available && setSelectedTime(time)}
                      >
                        {time}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Pet selection */}
          <div className="booking-card">
            <div className="booking-card__title"><PawPrint size={20} /> Select Pet</div>
            {pets.length === 0 ? (
              <div className="empty-state">
                <p>No pets found. Please <span className="add-pet-link" onClick={onAddPet}>add a pet</span> first.</p>
              </div>
            ) : (
              <div className="pets-grid">
                {pets.map((pet) => (
                  <div
                    key={pet.id}
                    className={`pet-card ${selectedPetId === pet.id ? 'pet-card--selected' : ''}`}
                    onClick={() => setSelectedPetId(pet.id)}
                  >
                    <div className="pet-card__avatar">{pet.type === 'Cat' ? <Cat size={24} /> : <Dog size={24} />}</div>
                    <div className="pet-card__name">{pet.name}</div>
                    <div className="pet-card__breed">{pet.breed}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Pricing details: pet size + type, or training type */}
          {(config.pricingTable || config.trainingTypes) && (
            <div className="booking-card">
              <div className="booking-card__title"><ClipboardList size={20} /> Service Details</div>
              {config.pricingTable ? (
                <div className="pricing-selects">
                  <div className="pricing-field">
                    <label className="pricing-field__label">{config.sizeLabel}</label>
                    <div className="pricing-options">
                      {config.sizeOptions.map((size) => (
                        <button
                          type="button"
                          key={size}
                          className={`pricing-chip ${selectedSize === size ? 'pricing-chip--selected' : ''} ${sizeLocked ? 'pricing-chip--locked' : ''}`}
                          onClick={() => !sizeLocked && setSelectedSize(size)}
                          disabled={sizeLocked && selectedSize !== size}
                          title={sizeLocked ? "Set automatically from your pet's profile" : undefined}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    {sizeLocked && (
                      <p className="pricing-hint">Automatically set based on {selectedPet.name}'s profile.</p>
                    )}
                  </div>
                  <div className="pricing-field">
                    <label className="pricing-field__label">{config.typeLabel}</label>
                    <div className="pricing-options">
                      {config.typeOptions.map((typeOpt) => (
                        <button
                          type="button"
                          key={typeOpt}
                          className={`pricing-chip ${selectedTypeOption === typeOpt ? 'pricing-chip--selected' : ''}`}
                          onClick={() => setSelectedTypeOption(typeOpt)}
                        >
                          {typeOpt}
                          {selectedSize && (
                            <span className="pricing-chip__price">₱{config.pricingTable[selectedSize]?.[typeOpt]?.toLocaleString() ?? '—'}</span>
                          )}
                        </button>
                      ))}
                    </div>
                    {!selectedSize && <p className="pricing-hint">Select a pet size to see prices.</p>}
                  </div>

                  {isHourlyStay && (
                    <div className="pricing-field">
                      <label className="pricing-field__label">Duration (Hours)</label>
                      <div className="pricing-options">
                        {Array.from({ length: maxHourlyDuration }, (_, i) => i + 1).map((hrs) => (
                          <button
                            type="button"
                            key={hrs}
                            className={`pricing-chip ${hourlyDuration === hrs ? 'pricing-chip--selected' : ''}`}
                            onClick={() => setHourlyDuration(hrs)}
                          >
                            {hrs} {hrs === 1 ? 'hour' : 'hours'}
                            {selectedSize && (
                              <span className="pricing-chip__price">₱{((config.pricingTable[selectedSize]?.[selectedTypeOption] ?? 0) * hrs).toLocaleString()}</span>
                            )}
                          </button>
                        ))}
                      </div>
                      <p className="pricing-hint">
                        {selectedTime
                          ? `Hourly stays must end by 6:00 PM, so drop-off at ${selectedTime} allows up to ${maxHourlyDuration} hour${maxHourlyDuration > 1 ? 's' : ''}.`
                          : 'Select a drop-off time above to see the maximum available hours (stays must end by 6:00 PM).'}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="pricing-field">
                  <label className="pricing-field__label">{config.typeLabel}</label>
                  <div className="pricing-options">
                    {config.trainingTypes.map((t) => (
                      <button
                        type="button"
                        key={t.key}
                        className={`pricing-chip ${selectedTrainingType === t.key ? 'pricing-chip--selected' : ''}`}
                        onClick={() => setSelectedTrainingType(t.key)}
                      >
                        {t.label}
                        <span className="pricing-chip__price">₱{t.price.toLocaleString()}</span>
                        {t.note && <span className="pricing-chip__note">{t.note}</span>}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {config.inclusions && (!config.inclusions.showFor || config.inclusions.showFor === selectedTypeOption) && (
                <div className="inclusions-box">
                  <div className="inclusions-box__title">{config.inclusions.title}</div>
                  <ul className="inclusions-box__list">
                    {config.inclusions.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Add-ons */}
          {config.addOnGroups && config.addOnGroups.length > 0 && (
            <div className="booking-card">
              <div className="booking-card__title"><Sparkles size={20} /> {config.addOnsCardTitle || 'Inclusions, Upgrades & Add-ons'}</div>
              {config.addOnGroups.map((group) => (
                <div key={group.key} className="add-on-group">
                  <div className="add-on-group__title">{group.title}</div>
                  {group.note && <p className="add-on-group__note">{group.note}</p>}
                  <div className="add-ons-list">
                    {group.options.map((option) => (
                      <label key={option.key} className="add-on-item">
                        <input
                          type="checkbox"
                          checked={selectedAddOns.includes(option.key)}
                          onChange={() => toggleAddOn(option.key)}
                        />
                        <span className="add-on-item__label">
                          {option.label}
                          {option.note && <span className="add-on-item__note">{option.note}</span>}
                        </span>
                        <span className="add-on-item__price">
                          {typeof option.price === 'number'
                            ? (option.price === 0 ? 'Free' : `${config.requireAtLeastOneAddOn ? '' : '+'}₱${option.price.toLocaleString()}`)
                            : 'Inquire'}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Payment -- always just the fixed ₱100 reservation fee now (see
              RESERVATION_FEE_AMOUNT above); there's no longer a "pay in
              full now" choice since the backend only ever resolves ₱100 as
              amount_due_now regardless of what's selected here. */}
          <div className="booking-card">
            <div className="booking-card__title"><Wallet size={20} /> Payment</div>
            <p className="payment-note">{RESERVATION_FEE_NOTE}</p>
            <p className="payment-balance">Balance of ₱{balanceDue.toLocaleString()} due at the time of service.</p>
          </div>

          {/* Policies */}
          {config.policies && config.policies.length > 0 && (
            <div className="booking-card">
              <div className="booking-card__title"><Info size={20} /> Service Details & Policies</div>
              {config.policies.map((section) => (
                <div key={section.title} className="policy-section">
                  <div className="policy-section__title">{section.title}</div>
                  <ul className="policy-section__list">
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Special requests (any service) */}
          <div className="booking-card">
            <div className="booking-card__title"><MessageSquareText size={20} /> Special Requests (Optional)</div>
            <p className="style-ref-hint">Anything our team should know? Your assigned {config.type === 'grooming' ? 'groomer' : 'pet attendant'} will read this before your appointment.</p>
            <textarea
              className="style-ref-notes"
              style={{ marginTop: 0 }}
              maxLength={800}
              placeholder="e.g. Only use the treats I packed, she's scared of loud dryers, please send a photo after lunch"
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
            />
          </div>

          {/* Style reference (grooming only) */}
          {config.type === 'grooming' && (
            <div className="booking-card">
              <div className="booking-card__title"><ImagePlus size={20} /> Style Reference (Optional)</div>
              <p className="style-ref-hint">Have a haircut style in mind? Upload a photo and our groomer will use it as a guide.</p>
              {styleRefImage ? (
                <div className="style-ref-preview">
                  <img src={styleRefImage} alt="Requested grooming style" />
                  <button type="button" className="style-ref-remove" onClick={() => setStyleRefImage('')}>Remove photo</button>
                </div>
              ) : (
                <label className="waiver-upload-label">
                  <ImagePlus size={18} /> Upload Style Photo
                  <input type="file" className="waiver-upload-input" accept="image/*" onChange={handleStyleRefChange} />
                </label>
              )}
              {styleRefError && <div className="style-ref-error">{styleRefError}</div>}
              <textarea
                className="style-ref-notes"
                placeholder="Notes for the groomer (e.g. keep the ears long, short on the body)"
                value={styleRefNotes}
                onChange={(e) => setStyleRefNotes(e.target.value)}
              />
            </div>
          )}

          {/* Waiver */}
          <div className="booking-card">
            <div className="booking-card__title"><FileText size={20} /> {config.waiver?.title || 'Temporary Waiver'}</div>
            <label className="waiver-box">
              <input
                type="checkbox"
                checked={waiverAccepted}
                onChange={(e) => setWaiverAccepted(e.target.checked)}
              />
              <span className="waiver-box__text">
                I understand that I need to sign {config.waiver ? `the ${config.waiver.title}` : 'the temporary waiver'} before the appointment. I agree to the terms and conditions for {config.service.toLowerCase()} services.
              </span>
            </label>

            <label className="waiver-box">
              <input
                type="radio"
                name="waiverMode"
                checked={waiverMode === 'upload'}
                onChange={() => setWaiverMode('upload')}
              />
              <span className="waiver-box__text">Upload my signed waiver now</span>
            </label>
            <label className="waiver-box">
              <input
                type="radio"
                name="waiverMode"
                checked={waiverMode === 'manual'}
                onChange={() => setWaiverMode('manual')}
              />
              <span className="waiver-box__text">I'll sign it manually at check-in instead</span>
            </label>

            {waiverMode === 'upload' && (
              <>
                <button type="button" className="waiver-download-btn" onClick={handleDownloadWaiver}>
                  <Download size={18} /> Download {config.waiver?.title || 'Temporary Waiver'}
                </button>

                <div className="waiver-upload-row">
                  <label className={`waiver-upload-label ${signedWaiverFile ? 'waiver-upload-label--done' : ''}`}>
                    {signedWaiverFile ? <><CheckCircle2 size={18} /> Signed Waiver Uploaded · Click to Replace</> : <><Paperclip size={18} /> Upload Signed Waiver</>}
                    <input
                      type="file"
                      className="waiver-upload-input"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                    />
                  </label>
                  <button type="button" className="waiver-camera-btn" onClick={() => setWaiverCameraOpen(true)}>
                    <ImagePlus size={18} /> Take Photo
                  </button>
                </div>
                {signedWaiverFile && (
                  <div className="waiver-file-name">Selected file: {signedWaiverFile.name}</div>
                )}
                {waiverCameraOpen && (
                  <LiveCameraCapture onCapture={handleWaiverPhotoCapture} onClose={() => setWaiverCameraOpen(false)} />
                )}
              </>
            )}
            {waiverSubmitError && <div className="style-ref-error">{waiverSubmitError}</div>}
          </div>

          {/* Summary & submit */}
          <div className="booking-card">
            <div className="booking-card__title"><ClipboardList size={20} /> Booking Summary</div>
            <div className="summary-row">
              <span className="summary-row__label">Service</span>
              <span className="summary-row__value">{config.service}{pricingSummaryLabel ? ` — ${pricingSummaryLabel}` : ''}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">Date</span>
              <span className="summary-row__value">{months[selectedDate.getMonth()]} {selectedDate.getDate()}, {selectedDate.getFullYear()}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">Time</span>
              <span className="summary-row__value">{selectedTime || '—'}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">Pet</span>
              <span className="summary-row__value">{selectedPet ? selectedPet.name : '—'}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">{config.requireAtLeastOneAddOn ? 'Classification/s' : 'Add-ons'}</span>
              <span className="summary-row__value">
                {selectedAddOns.length === 0
                  ? 'None'
                  : selectedAddOns.map((key) => allOptions.get(key)?.label || key).join(', ')}
              </span>
            </div>
          </div>

          {/* Costing Summary */}
          <div className="booking-card">
            <div className="booking-card__title"><Wallet size={20} /> Costing Summary</div>
            {basePrice > 0 && (
              <div className="summary-row">
                <span className="summary-row__label">
                  {config.trainingTypes
                    ? trainingSelection?.label || config.service
                    : config.pricingTable
                      ? `${config.service}${pricingSummaryLabel ? ` — ${pricingSummaryLabel}` : ''}`
                      : `${config.service} Base Rate`}
                </span>
                <span className="summary-row__value">₱{basePrice.toLocaleString()}</span>
              </div>
            )}
            {selectedAddOns.map((key) => {
              const option = allOptions.get(key)
              if (!option) return null
              return (
                <div className="summary-row" key={key}>
                  <span className="summary-row__label">{option.label}</span>
                  <span className="summary-row__value">
                    {typeof option.price === 'number' ? (option.price === 0 ? 'Free' : `₱${option.price.toLocaleString()}`) : 'Inquire'}
                  </span>
                </div>
              )
            })}
            {basePrice === 0 && selectedAddOns.length === 0 && (
              <div className="summary-row">
                <span className="summary-row__label">Nothing selected yet</span>
                <span className="summary-row__value">₱0</span>
              </div>
            )}
            <div className="summary-row">
              <span className="summary-row__label">Total Service Cost</span>
              <span className="summary-row__value">₱{total.toLocaleString()}</span>
            </div>
            <div className="summary-total">
              <span>Due Now (Reservation)</span>
              <span>₱{amountDueNow.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span className="summary-row__label">Balance at Service</span>
              <span className="summary-row__value">₱{balanceDue.toLocaleString()}</span>
            </div>
            <button
              type="submit"
              className="submit-btn"
              disabled={!selectedTime || !selectedPet || !waiverAccepted || (waiverMode === 'upload' && !signedWaiverFile) || !pricingComplete}
            >
              Confirm Booking
            </button>
          </div>
        </form>

        {showBookingConfirmed && (
          <div className="popup-overlay">
            <div className="popup-card">
              <div className="popup-card__title"><Calendar size={20} /> Booking Confirmed</div>
              <p className="popup-card__text">
                Your booking is confirmed. Redirecting to My Bookings in <strong>{secondsLeft}</strong> second{secondsLeft !== 1 ? 's' : ''}...
              </p>
              {paymentDeadline && (
                <p className="popup-card__text popup-card__payment-window">
                  <PaymentCountdown deadline={paymentDeadline} />
                </p>
              )}
              {unpricedAddons.length > 0 && (
                <p className="popup-card__text">
                  Please note: {unpricedAddons.join(', ')} {unpricedAddons.length === 1 ? 'has' : 'have'} no fixed price — our staff will follow up with you to confirm the cost.
                </p>
              )}
              <div className="popup-actions">
                <button className="popup-btn popup-btn--primary" onClick={onGoToBookings}>
                  View My Bookings Now
                </button>
                <button className="popup-btn popup-btn--secondary" onClick={handleStayHere}>
                  Stay Here
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default ServiceBookingPage
