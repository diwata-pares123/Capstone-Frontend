import { useState, useMemo, useEffect } from 'react'
import { Calendar, Cat, ClipboardList, Dog, Download, FileText, Paperclip, PawPrint, ShoppingCart, Sparkles } from 'lucide-react'
import BackButton from '../components/BackButton.jsx'
import { submitBooking as submitBookingApi } from '../services/bookingService.js'

const serviceConfig = {
  pawlor: {
    title: 'Book a Grooming Session',
    service: 'Pet Grooming',
    type: 'grooming',
    basePrice: 1250,
    addOns: [
      { key: 'nail_trim', label: 'Nail Trimming', price: 200 },
      { key: 'teeth_brush', label: 'Teeth Brushing', price: 250 },
      { key: 'deshed', label: 'De-shedding Treatment', price: 450 },
      { key: 'premium_shampoo', label: 'Premium Shampoo', price: 300 },
      { key: 'ear_cleaning', label: 'Ear Cleaning', price: 200 },
      { key: 'facial', label: 'Pet Facial Scrub', price: 250 },
    ],
  },
  pawtel: {
    title: 'Book a Pet Hotel Stay',
    service: 'Pet Hotel',
    type: 'hotel',
    basePrice: 1500,
    addOns: [
      { key: 'extra_night', label: 'Extra Night', price: 1200 },
      { key: 'premium_suite', label: 'Premium Suite Upgrade', price: 800 },
      { key: 'playtime', label: 'Extra Playtime', price: 300 },
      { key: 'pickup_dropoff', label: 'Pick-up / Drop-off', price: 300 },
    ],
  },
  pawcademy: {
    title: 'Book Pet Training',
    service: 'Pet Training',
    type: 'training',
    basePrice: 1800,
    addOns: [
      { key: 'private_session', label: 'Private Session', price: 500 },
      { key: 'obedience_kit', label: 'Obedience Kit', price: 350 },
      { key: 'agility_course', label: 'Agility Course', price: 450 },
      { key: 'certification', label: 'Certification', price: 600 },
    ],
  },
  vet: {
    title: 'Book Vet Consultation',
    service: 'Vet Consultation',
    type: 'vet',
    basePrice: 800,
    addOns: [
      { key: 'vaccination', label: 'Vaccination', price: 300 },
      { key: 'blood_test', label: 'Blood Test', price: 1200 },
      { key: 'xray', label: 'X-ray', price: 800 },
      { key: 'health_certificate', label: 'Health Certificate', price: 400 },
    ],
  },
  daycare: {
    title: 'Book Pet Daycare',
    service: 'Pet Daycare',
    type: 'daycare',
    basePrice: 600,
    addOns: [
      { key: 'extended_hours', label: 'Extended Hours', price: 200 },
      { key: 'lunch_meal', label: 'Lunch Meal', price: 150 },
      { key: 'group_play', label: 'Group Play Session', price: 100 },
      { key: 'nap_time', label: 'Premium Nap Time', price: 100 },
    ],
  },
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

const ServiceBookingPage = ({ token, serviceType = 'pawlor', pets = [], existingBookings = [], userName = '', onBack, onBook, onAddPet, onAddToCart, onGoToCart }) => {
  const config = serviceConfig[serviceType] || serviceConfig.pawlor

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
  const [selectedAddOns, setSelectedAddOns] = useState([])
  const [waiverAccepted, setWaiverAccepted] = useState(false)
  const [signedWaiverFile, setSignedWaiverFile] = useState(null)
  const [showCartPopup, setShowCartPopup] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(10)

  const bookedTimesByDate = useMemo(() => {
    const map = new Map()
    existingBookings.forEach((b) => {
      if (b.date && b.time) {
        map.set(`${b.date}__${b.time}`, true)
      }
    })
    return map
  }, [existingBookings])

  const dateKey = formatDateKey(selectedDate)

  const isSlotAvailable = (time) => {
    if (bookedTimesByDate.get(`${dateKey}__${time}`)) return false
    if (isSameDay(selectedDate, today) && parseSlotTime(selectedDate, time) < today) return false
    return true
  }

  const toggleAddOn = (key) => {
    setSelectedAddOns((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  const selectedPet = pets.find((p) => p.id === selectedPetId)

  const addOnTotal = selectedAddOns.reduce((sum, key) => {
    const option = config.addOns.find((o) => o.key === key)
    return sum + (option ? option.price : 0)
  }, 0)
  const total = config.basePrice + addOnTotal

  const generateWaiverText = () => {
    const addOnLabels = selectedAddOns.map((key) => {
      const option = config.addOns.find((o) => o.key === key)
      return option ? option.label : key
    })
    return `TEMPORARY WAIVER

Service: ${config.service}
Date: ${months[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}
Time: ${selectedTime || '—'}
Pet: ${selectedPet ? selectedPet.name : '—'}
Customer: ${userName || '—'}
Add-ons: ${addOnLabels.length > 0 ? addOnLabels.join(', ') : 'None'}
Total: ₱${total.toLocaleString()}

I, the undersigned, acknowledge that I have read and understood the terms and conditions for the above service. I release the facility from any liability arising from the service, except in cases of proven negligence. I confirm that the information provided is accurate and that I will bring my pet in good health condition.

Signature: ___________________________
Date Signed: _______________________
`
  }

  const handleDownloadWaiver = () => {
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

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!selectedTime || !selectedPet || !waiverAccepted || !signedWaiverFile) return

    if (token && selectedPet.id) {
      try {
        const response = await submitBookingApi({
          token,
          pet_id: selectedPet.id,
          service_type: config.type,
          booking_date: dateKey,
          time_slot: selectedTime,
        })
        if (response?.success) {
          // continue to local cart flow
        }
      } catch (err) {
        // Continue with local demo flow on API failure
      }
    }

    const bookingId = `BK-${Date.now()}`
    const booking = {
      id: bookingId,
      service: config.service,
      pet: selectedPet.name,
      customer: userName,
      date: dateKey,
      time: selectedTime,
      status: 'Upcoming',
      staff: 'TBD',
      type: config.type,
      addOns: selectedAddOns.map((key) => config.addOns.find((o) => o.key === key).label),
      waiverSigned: true,
      waiverFileName: signedWaiverFile.name,
    }
    if (onBook) onBook(booking)
    if (onAddToCart) {
      onAddToCart({
        id: bookingId,
        name: `${config.service} Booking`,
        price: total,
        quantity: 1,
        category: 'Service',
      })
    }
    setShowCartPopup(true)
    setSecondsLeft(10)
  }

  useEffect(() => {
    if (!showCartPopup) return
    if (secondsLeft <= 0) {
      if (onGoToCart) onGoToCart()
      return
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [showCartPopup, secondsLeft, onGoToCart])

  const handleStayHere = () => {
    setShowCartPopup(false)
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
        .add-on-item input { accent-color: var(--teal); width: 18px; height: 18px; }
        .add-on-item__label { flex: 1; font-weight: 600; color: var(--teal); }
        .add-on-item__price { font-size: 0.85rem; color: var(--text-light); }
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
          border: none;
          border-radius: 999px;
          padding: 0.75rem 1rem;
          font-family: inherit;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 1rem;
        }
        .waiver-download-btn:hover { background: var(--teal-light); }
        .waiver-upload-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: 2px dashed var(--border);
          border-radius: var(--radius-sm);
          padding: 1rem;
          text-align: center;
          cursor: pointer;
          color: var(--text-light);
          font-size: 0.95rem;
          font-weight: 600;
          transition: all 0.2s;
        }
        .waiver-upload-label:hover { border-color: var(--gold); color: var(--teal); }
        .waiver-upload-input { display: none; }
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

          {/* Add-ons */}
          <div className="booking-card">
            <div className="booking-card__title"><Sparkles size={20} /> Add-on Services</div>
            <div className="add-ons-list">
              {config.addOns.map((option) => (
                <label key={option.key} className="add-on-item">
                  <input
                    type="checkbox"
                    checked={selectedAddOns.includes(option.key)}
                    onChange={() => toggleAddOn(option.key)}
                  />
                  <span className="add-on-item__label">{option.label}</span>
                  <span className="add-on-item__price">₱{option.price}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Waiver */}
          <div className="booking-card">
            <div className="booking-card__title"><FileText size={20} /> Temporary Waiver</div>
            <label className="waiver-box">
              <input
                type="checkbox"
                checked={waiverAccepted}
                onChange={(e) => setWaiverAccepted(e.target.checked)}
              />
              <span className="waiver-box__text">
                I understand that I need to sign the temporary waiver before the appointment. I agree to the terms and conditions for {config.service.toLowerCase()} services.
              </span>
            </label>

            <button type="button" className="waiver-download-btn" onClick={handleDownloadWaiver}>
              <Download size={18} /> Download Temporary Waiver
            </button>

            <label className="waiver-upload-label">
              {signedWaiverFile ? <><FileText size={18} /> Replace Signed Waiver</> : <><Paperclip size={18} /> Upload Signed Waiver</>}
              <input
                type="file"
                className="waiver-upload-input"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                onChange={handleFileChange}
              />
            </label>
            {signedWaiverFile && (
              <div className="waiver-file-name">Selected file: {signedWaiverFile.name}</div>
            )}
          </div>

          {/* Summary & submit */}
          <div className="booking-card">
            <div className="booking-card__title"><ClipboardList size={20} /> Booking Summary</div>
            <div className="summary-row">
              <span className="summary-row__label">Service</span>
              <span className="summary-row__value">{config.service}</span>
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
              <span className="summary-row__label">Add-ons</span>
              <span className="summary-row__value">
                {selectedAddOns.length === 0
                  ? 'None'
                  : selectedAddOns
                      .map((key) => config.addOns.find((o) => o.key === key).label)
                      .join(', ')}
              </span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₱{total.toLocaleString()}</span>
            </div>
            <button
              type="submit"
              className="submit-btn"
              disabled={!selectedTime || !selectedPet || !waiverAccepted || !signedWaiverFile}
            >
              Add to Cart
            </button>
          </div>
        </form>

        {showCartPopup && (
          <div className="popup-overlay">
            <div className="popup-card">
              <div className="popup-card__title"><ShoppingCart size={20} /> Added to Cart</div>
              <p className="popup-card__text">
                Your booking has been added to the cart. Redirecting to cart in <strong>{secondsLeft}</strong> second{secondsLeft !== 1 ? 's' : ''}...
              </p>
              <div className="popup-actions">
                <button className="popup-btn popup-btn--primary" onClick={onGoToCart}>
                  Go to Cart Now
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
