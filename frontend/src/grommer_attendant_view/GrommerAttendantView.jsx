import { useState, useRef, useEffect, useCallback } from 'react'
import jsQR from 'jsqr'
import { BrowserMultiFormatReader, BarcodeFormat, DecodeHintType } from '@zxing/library'
import { PetIcon, PetProfilesNavIcon, getPetColor, getPetTypeStyle, getPetAge, formatPetWeight } from '../utils/petIcons.jsx'
import { QrCode, CalendarClock, Package, SprayCan, ListChecks, Camera, ClipboardList, Activity } from 'lucide-react'
import AppointmentsView from './AppointmentsView.jsx'
import LiveUpdatesView from './LiveUpdatesView.jsx'
import SopChecklistPage from '../dashboard/SopChecklistPage.jsx'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import ScheduleView from './ScheduleView.jsx'
import AttendantInventoryView from './AttendantInventoryView.jsx'
import FacilityCarePage from '../dashboard/FacilityCarePage.jsx'
import FeedingGuidePanel from './FeedingGuidePanel.jsx'
import GroomingNotesPanel from './GroomingNotesPanel.jsx'
import GroomerInventoryView from './GroomerInventoryView.jsx'
import { listGroomingSupplies, toClientGroomingSupply, groomingSuppliesFromInventory } from '../services/groomingSupplyService.js'
import { getLatestWeighIn, resolveLatestWeight } from '../services/petCareService.js'
import { staffAudience } from '../utils/notificationStore.js'
import { buildFocusTarget } from '../hooks/useFocusHighlight.js'
import { isoDay } from '../utils/localStore.js'
import { getScannerMode, setScannerMode as saveScannerMode, subscribeToScannerMode } from '../utils/scannerModeStore.js'
import { useStaffDemoBookings, demoStaffName, bookingsForRole } from '../hooks/useStaffBookings.js'
import { useLiveUpdateReminders } from '../hooks/useLiveUpdateReminders.js'
import { bookings } from '../data/dashboardData.js'
import { demoPets } from '../data/petData.js'
import { ATTENDANT_SUPPLY_CATEGORIES, formatStock, getInventoryStatus } from '../data/inventoryData.js'
import { scanBarcode } from '../services/posService.js'
import { scanKennel, logActivity } from '../services/trackingService.js'
import { getCatalog } from '../services/inventoryService.js'
import { listBookings, listAllBookings } from '../services/bookingService.js'
import { listAllPets, lookupQrCode } from '../services/qrTrackingService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { SERVICE_COLORS } from '../utils/serviceTypes.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'

// Real booking/manage/list returns the backend's lowercase service_type
// enum — maps to the same display labels ServiceBookingPage.jsx uses, and
// to the short internal type keys (hotel/grooming/etc.) the booking-details
// modal below already branches on.
const SERVICE_TYPE_LABEL = { grooming: 'Pet Grooming', boarding: 'Pet Hotel', training: 'Pet Training', vet_consultations: 'Vet Consultation', daycare: 'Pet Daycare' }
const SERVICE_TYPE_KEY = { grooming: 'grooming', boarding: 'hotel', training: 'training', vet_consultations: 'vet', daycare: 'daycare' }
// Dashboard lists show the official service name (Pet Hotel, not the demo
// data's "Hourly Stay" / "Weekday Stay" package names).
const officialServiceName = (booking) => SERVICE_COLORS[booking.type]?.label || booking.service
const SERVICE_REQUEST_STATUS_LABEL ={ pending: 'Upcoming', checked_in: 'In Progress', 'Under Care': 'In Progress', 'Closed': 'Completed', completed: 'Completed' }

// Real appointment_time comes back as raw 24-hour "HH:MM:SS" (Postgres time
// type) — reformat to the same "H:MM AM/PM" style the rest of the UI uses.
const formatApptTime = (time) => {
  const match = /^(\d{1,2}):(\d{2})/.exec(String(time || ''))
  if (!match) return time || ''
  const h24 = Number.parseInt(match[1], 10)
  const period = h24 >= 12 ? 'PM' : 'AM'
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12
  return `${h12}:${match[2]} ${period}`
}

const mapStaffBooking = (b) => ({
  id: b.booking_id,
  petId: b.pet_id,
  date: b.booking_date,
  time: formatApptTime(b.appointment_time),
  service: SERVICE_TYPE_LABEL[b.service_type] || b.service_type,
  type: SERVICE_TYPE_KEY[b.service_type] || b.service_type,
  addOns: [],
  pet: b.pet_name,
  customer: b.owner_name || 'Customer',
  // GAP FIX: style reference notes/photo used to only ever come from
  // groomingStore.js (localStorage) -- booking/manage/list now returns
  // these directly, enriched server-side, same passthrough as waiver_status.
  styleReferenceNotes: b.style_reference_notes || null,
  styleReferenceImageUrl: b.style_reference_image_url || null,
  // Not yet confirmed by Frontdesk → 'Pending' (filtered out of staff lists)
  status: b.status === 'cancelled'
    ? 'Cancelled'
    : SERVICE_REQUEST_STATUS_LABEL[b.service_request_status] || (b.status === 'confirmed' ? 'Upcoming' : 'Pending'),
})

/* ─── static data for tabs ─── */
const appointments = [
  { serviceId: 'PAW-350', petName: 'Choco', customer: 'Liza Gomez',     status: 'In Progress', date: 'April 5, 2026' },
  { serviceId: 'PAW-351', petName: 'Chuu',  customer: 'Divine Ortiz',   status: 'In Progress', date: 'April 12, 2026' },
  { serviceId: 'PAW-352', petName: 'Kirby', customer: 'Mark Villanueva',status: 'Pending',     date: 'April 18, 2026' },
  { serviceId: 'PAW-353', petName: 'Mochi', customer: 'Grace Tan',      status: 'Completed',   date: 'April 22, 2026' },
  { serviceId: 'PAW-354', petName: 'Oreo',  customer: 'Cathy Lim',      status: 'Pending',     date: 'April 28, 2026' },
  { serviceId: 'PAW-355', petName: 'Lily',  customer: 'Joseph Tan',     status: 'Pending',     date: 'May 3, 2026' },
  { serviceId: 'PAW-356', petName: 'Snow',  customer: 'Bea Santos',     status: 'Pending',     date: 'May 9, 2026' },
  { serviceId: 'PAW-357', petName: 'Max',   customer: 'Irene Kim',      status: 'Completed',   date: 'May 15, 2026' },
  { serviceId: 'PAW-358', petName: 'Bella', customer: 'Irene Kim',      status: 'In Progress', date: 'May 21, 2026' },
  { serviceId: 'PAW-359', petName: 'Coco',  customer: 'Ana Reyes',      status: 'Pending',     date: 'May 27, 2026' },
  { serviceId: 'PAW-360', petName: 'Rocky', customer: 'Paolo Mendoza',  status: 'Completed',   date: 'June 2, 2026' },
  { serviceId: 'PAW-361', petName: 'Luna',  customer: 'Sarah Lee',      status: 'In Progress', date: 'June 8, 2026' },
]

const canonicalBella = demoPets.find((p) => p.name === 'Bella')

// Latest booking status per pet (from dashboardData bookings) mapped to a Pet Profiles status
const BOOKING_STATUS_TO_PROFILE_STATUS = {
  'Checked In': 'Checked In',
  'In Progress': 'Checked In',
  'Upcoming': 'Upcoming Stay',
  'Checked Out': 'Inactive',
}
const profileStatusForPet = (petName) => {
  const booking = bookings.find((b) => b.pet === petName)
  return (booking && BOOKING_STATUS_TO_PROFILE_STATUS[booking.status]) || 'Inactive'
}

const demoPetProfiles = demoPets.map((pet) => ({
  id: pet.id,
  name: pet.name,
  owner: `Pet Owner: ${pet.ownerName}`,
  breed: pet.breed,
  age: pet.age,
  color: getPetColor(pet.name),
  type: pet.type,
  status: profileStatusForPet(pet.name),
  missingQr: false,
  missingVax: false,
}))

const petProfiles = [
  ...demoPetProfiles,
  { id: 'PET-0013', name: 'Kimchi', owner: 'Pet Owner: Mhae Regaliza',  breed: 'Poodle',      age: '3 years old', color: '#0b3c3f', type: 'Dog', status: 'Upcoming Stay', missingQr: true, missingVax: false },
  { id: 'PET-0014', name: 'Buddy',  owner: 'Pet Owner: Trish Morgan',   breed: 'Husky',       age: '4 years old', color: '#164f52', type: 'Dog', status: 'Inactive', missingQr: false, missingVax: false },
  { id: 'PET-0015', name: 'Snow',   owner: 'Pet Owner: Sasha Cruz',     breed: 'Persian Cat', age: '1 year old',  color: '#8a9bb0', type: 'Cat', status: 'Checked In', missingQr: false, missingVax: true },
  { id: 'PET-0016', name: 'Mocha',  owner: 'Pet Owner: Jun Hernandez',  breed: 'Corgi',       age: '5 years old', color: '#b87333', type: 'Dog', status: 'Upcoming Stay', missingQr: false, missingVax: false },
  { id: 'PET-0017', name: 'Spike',  owner: 'Pet Owner: Levi Dela Cruz', breed: 'Dalmatian',   age: '3 years old', color: '#333333', type: 'Dog', status: 'Checked In', missingQr: true, missingVax: true },
  { id: 'PET-0018', name: 'Leon',   owner: 'Pet Owner: Tony Bernardo',  breed: 'Maine Coon',  age: '2 years old', color: '#6b4f3a', type: 'Cat', status: 'Inactive', missingQr: false, missingVax: false },
]

/* ─── Tab nav icons ─── */
const TAB_ICONS = {
  Dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Schedule: <CalendarClock size={20} strokeWidth={2} />,
  Scanner: <QrCode size={20} strokeWidth={2} />,
  Inventory: <Package size={20} strokeWidth={2} />,
  'Facility Care': <SprayCan size={20} strokeWidth={2} />,
  'SOP Checklist': <ListChecks size={20} strokeWidth={2} />,
  Appointments: <ClipboardList size={20} strokeWidth={2} />,
  'Live Updates': <Camera size={20} strokeWidth={2} />,
  Records: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="16" y2="17" />
    </svg>
  ),
  'Pet Profiles': <PetProfilesNavIcon />,
  Settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  ),
}

const SCANNER_TITLE = { pet: 'Pet QR Scanner', kennel: 'Kennel Scanner', product: 'Product Barcode Scanner' }

/* ─── Real camera QR Scanner component ─── */
const QRScannerView = ({ onScanSuccess, subject = 'pet', autoStart = false }) => {
  const videoRef   = useRef(null)
  const canvasRef  = useRef(null)
  const rafRef     = useRef(null)
  const streamRef  = useRef(null)

  const [status, setStatus]     = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [torchOn, setTorchOn]   = useState(false)
  const [hasTorch, setHasTorch] = useState(false)

  const stopCamera = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    rafRef.current = null
  }, [])

  const scanFrame = useCallback(() => {
    const video  = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas || video.readyState < 2) {
      rafRef.current = requestAnimationFrame(scanFrame)
      return
    }
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    canvas.width  = video.videoWidth
    canvas.height = video.videoHeight
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: 'dontInvert',
    })
    if (code) {
      stopCamera()
      setStatus('found')
      if (onScanSuccess) onScanSuccess(code.data)
      return
    }
    rafRef.current = requestAnimationFrame(scanFrame)
  }, [stopCamera, onScanSuccess])

  const startCamera = useCallback(async () => {
    setStatus('requesting')
    setErrorMsg('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      })
      streamRef.current = stream
      const video = videoRef.current
      video.srcObject = stream
      await video.play()
      const track = stream.getVideoTracks()[0]
      const caps  = track.getCapabilities ? track.getCapabilities() : {}
      setHasTorch(!!caps.torch)
      setStatus('active')
      rafRef.current = requestAnimationFrame(scanFrame)
    } catch (err) {
      const denied = err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError'
      setErrorMsg(
        denied
          ? 'Camera permission denied. Please allow camera access in your browser settings and try again.'
          : `Camera error: ${err.message}`
      )
      setStatus('error')
    }
  }, [scanFrame])

  const toggleTorch = async () => {
    if (!streamRef.current) return
    const track = streamRef.current.getVideoTracks()[0]
    try {
      await track.applyConstraints({ advanced: [{ torch: !torchOn }] })
      setTorchOn(v => !v)
    } catch (_) { /* not supported */ }
  }

  useEffect(() => stopCamera, [stopCamera])

  // startCamera fully handles its own errors internally (sets errorMsg via
  // its own try/catch), so it's intentionally not awaited here.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (autoStart) void startCamera() }, [])

  const isActive = status === 'active'

  return (
    <div className="scanner-view">
      <div className="scanner-viewport-wrap">
        <video ref={videoRef} className="scanner-video" muted playsInline
          style={{ display: isActive ? 'block' : 'none' }} />
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {isActive && (
          <div className="scanner-overlay">
            <div className="scanner-bracket scanner-bracket--tl" />
            <div className="scanner-bracket scanner-bracket--tr" />
            <div className="scanner-bracket scanner-bracket--bl" />
            <div className="scanner-bracket scanner-bracket--br" />
            <div className="scanner-laser" />
          </div>
        )}

        {!isActive && status !== 'found' && (
          <div className="scanner-placeholder">
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--teal)', opacity: .5 }}>
              <path d="M 8 4 H 6 C 4.895 4 4 4.895 4 6 V 8" />
              <path d="M 16 4 H 18 C 19.105 4 20 4.895 20 6 V 8" />
              <path d="M 8 20 H 6 C 4.895 20 4 19.105 4 18 V 16" />
              <path d="M 16 20 H 18 C 19.105 20 20 19.105 20 18 V 16" />
              <path d="M 4 12 H 20" />
            </svg>
          </div>
        )}

        {status === 'found' && (
          <div className="scanner-success-overlay">
            <div className="scanner-success-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
          </div>
        )}

        {isActive && hasTorch && (
          <button className={`scanner-torch-btn ${torchOn ? 'on' : ''}`} onClick={toggleTorch} title="Toggle flashlight">
            <svg width="18" height="18" viewBox="0 0 24 24" fill={torchOn ? 'currentColor' : 'none'}
              stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 2h6l-1 7h-4L9 2z" /><path d="M10 9l-4 13h12L14 9" />
            </svg>
          </button>
        )}
      </div>

      {status === 'idle' && (
        <>
          <p className="scanner-hint">Ready to scan?</p>
          <p className="scanner-sub">Point camera at a {subject}&apos;s QR code</p>
        </>
      )}
      {status === 'requesting' && (
        <>
          <p className="scanner-hint">Requesting camera…</p>
          <p className="scanner-sub">Please allow camera access when prompted</p>
        </>
      )}
      {isActive && (
        <>
          <p className="scanner-hint scanner-hint--active">Scanning…</p>
          <p className="scanner-sub">Hold the {subject}&apos;s QR code steady in frame</p>
        </>
      )}
      {status === 'found' && (
        <p className="scanner-hint scanner-hint--active">QR detected — verifying…</p>
      )}
      {status === 'error' && (
        <>
          <p className="scanner-hint scanner-hint--error">Camera unavailable</p>
          <p className="scanner-sub scanner-sub--error">{errorMsg}</p>
        </>
      )}

      <div className="scanner-actions">
        {(status === 'idle' || status === 'error') && (
          <button className="scanner-btn" onClick={startCamera}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 7l-7 5 7 5V7z" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
            Open Camera
          </button>
        )}
        {status === 'requesting' && (
          <button className="scanner-btn" disabled>
            <span className="scanner-btn-spinner" />Waiting for permission…
          </button>
        )}
      </div>
    </div>
  )
}

/* ─── Real camera Barcode Scanner component ─── */
const BarcodeScannerView = ({ onScanSuccess, autoStart = false }) => {
  const videoRef = useRef(null)
  const readerRef = useRef(null)
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const stopCamera = useCallback(() => {
    if (readerRef.current) {
      readerRef.current.reset()
      readerRef.current = null
    }
  }, [])

  const startCamera = useCallback(async () => {
    setStatus('requesting')
    setErrorMsg('')
    try {
      const hints = new Map()
      const formats = [
        BarcodeFormat.CODE_128,
        BarcodeFormat.CODE_39,
        BarcodeFormat.EAN_13,
        BarcodeFormat.EAN_8,
        BarcodeFormat.UPC_A,
        BarcodeFormat.UPC_E,
      ]
      hints.set(DecodeHintType.POSSIBLE_FORMATS, formats)
      const reader = new BrowserMultiFormatReader(hints)
      readerRef.current = reader
      
      const devices = await reader.listVideoInputDevices()
      if (!devices || devices.length === 0) {
        throw new Error('No video devices found.')
      }
      // Pick back camera if possible
      const deviceId = devices.length > 1 
        ? devices.find(d => d.label.toLowerCase().includes('back'))?.deviceId || devices.at(-1).deviceId
        : devices[0].deviceId
      
      setStatus('active')
      await reader.decodeFromVideoDevice(deviceId, videoRef.current, (result, err) => {
        if (result) {
          setStatus('found')
          if (onScanSuccess) onScanSuccess(result.getText())
          stopCamera()
        }
      })
    } catch (err) {
      const denied = err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError' || err.message.includes('Permission')
      setErrorMsg(
        denied
          ? 'Camera permission denied. Please allow camera access in your browser settings and try again.'
          : `Camera error: ${err.message}`
      )
      setStatus('error')
    }
  }, [onScanSuccess, stopCamera])

  useEffect(() => {
    return () => stopCamera()
  }, [stopCamera])

  // startCamera fully handles its own errors internally (sets errorMsg via
  // its own try/catch), so it's intentionally not awaited here.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (autoStart) void startCamera() }, [])

  const isActive = status === 'active'

  return (
    <div className="scanner-view">
      <div className="scanner-viewport-wrap" style={{ aspectRatio: '16/9', maxWidth: '480px' }}>
        <video ref={videoRef} className="scanner-video" muted playsInline
          style={{ display: isActive ? 'block' : 'none' }} />
        
        {isActive && (
          <div className="scanner-overlay">
            <div className="scanner-laser" />
          </div>
        )}

        {!isActive && status !== 'found' && (
          <div className="scanner-placeholder">
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--teal)', opacity: .5 }}>
              <rect x="3" y="7" width="18" height="10" rx="2" />
              <path d="M7 12h.01M11 12h.01M17 12h.01" />
            </svg>
          </div>
        )}

        {status === 'found' && (
          <div className="scanner-success-overlay">
            <div className="scanner-success-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {status === 'idle' && (
        <>
          <p className="scanner-hint">Ready to scan?</p>
          <p className="scanner-sub">Point camera at a product&apos;s barcode</p>
        </>
      )}
      {status === 'requesting' && (
        <>
          <p className="scanner-hint">Requesting camera…</p>
          <p className="scanner-sub">Please allow camera access when prompted</p>
        </>
      )}
      {isActive && (
        <>
          <p className="scanner-hint scanner-hint--active">Scanning Barcode…</p>
          <p className="scanner-sub">Hold the product barcode steady in frame</p>
        </>
      )}
      {status === 'found' && (
        <p className="scanner-hint scanner-hint--active">Barcode detected — verifying…</p>
      )}
      {status === 'error' && (
        <>
          <p className="scanner-hint scanner-hint--error">Camera unavailable</p>
          <p className="scanner-sub scanner-sub--error">{errorMsg}</p>
        </>
      )}

      <div className="scanner-actions">
        {(status === 'idle' || status === 'error') && (
          <button className="scanner-btn" onClick={startCamera}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M23 7l-7 5 7 5V7z" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
            </svg>
            Open Camera
          </button>
        )}
        {status === 'requesting' && (
          <button className="scanner-btn" disabled>
            <span className="scanner-btn-spinner" />Waiting for permission…
          </button>
        )}
      </div>
    </div>
  )
}

/* ─── Records tab ─── */
const RecordsView = ({ token }) => {
  const [filter, setFilter] = useState('All')
  const [apiRecords, setApiRecords] = useState(null)
  const [recordsLoading, setRecordsLoading] = useState(true)
  const [monthOpen, setMonthOpen] = useState(false)
  const monthRef = useRef(null)

  // Real booking/manage/list, same RLS-scoped endpoint as Dashboard/Schedule
  // — no date filter, so this covers the full history, not just today.
  useEffect(() => {
    if (!token) { setRecordsLoading(false); return }
    setRecordsLoading(true)
    listBookings({ token, page_size: 200 })
      .then((res) => {
        if (res?.success && Array.isArray(res.bookings)) {
          setApiRecords(res.bookings.map((b) => ({
            serviceId: b.booking_id,
            petName: b.pet_name,
            customer: b.owner_name || 'Customer',
            date: b.booking_date,
            month: b.booking_date ? new Date(`${b.booking_date}T00:00:00`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : '',
            status: SERVICE_REQUEST_STATUS_LABEL[b.service_request_status] || (b.status === 'cancelled' ? 'Cancelled' : 'Upcoming'),
          })))
        }
      })
      .catch(() => {})
      .finally(() => setRecordsLoading(false))
  }, [token])

  const recordsList = token ? (apiRecords || []) : appointments.map((a) => ({ ...a, month: a.date }))
  const months = ['All', ...new Set(recordsList.map((r) => r.month).filter(Boolean))]
  const filtered = filter === 'All' ? recordsList : recordsList.filter((a) => a.month === filter)

  const [recordsPage, setRecordsPage] = useState(1)
  const recordsPerPage = 10
  const totalRecordsPages = Math.max(1, Math.ceil(filtered.length / recordsPerPage))
  const paginatedRecords = filtered.slice((recordsPage - 1) * recordsPerPage, recordsPage * recordsPerPage)

  useEffect(() => {
    setRecordsPage(1)
  }, [filter])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (monthRef.current && !monthRef.current.contains(event.target)) setMonthOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="records-view">
      <div className="records-header">
        <h2 className="records-section-title">Appointments</h2>
        <div className={`records-filter-container ${monthOpen ? 'open' : ''}`} ref={monthRef}>
          <button type="button" className="records-filter-trigger" onClick={() => setMonthOpen(o => !o)}>
            <svg className="dropdown-arrow-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
            {filter}
          </button>
          {monthOpen && (
            <ul className="records-filter-menu">
              {months.map(m => (
                <li key={m}>
                  <button
                    type="button"
                    className={`records-filter-option ${filter === m ? 'selected' : ''}`}
                    onClick={() => { setFilter(m); setMonthOpen(false) }}
                  >
                    {m}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      {token && recordsLoading ? (
        <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>Loading appointments…</p>
      ) : (
      <>
      <div className="records-table-wrap">
        <table className="records-table">
          <thead>
            <tr>
              <th>Service ID</th>
              <th>Pet Name</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRecords.map((row) => (
              <tr key={row.serviceId}>
                <td className="records-id">{apiRecords ? row.serviceId.slice(0, 8) : row.serviceId}</td>
                <td>{row.petName}</td>
                <td>{row.customer}</td>
                <td className="records-date">{row.date}</td>
                <td>
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalRecordsPages > 1 && (
        <div className="records-pagination" aria-label="Records pages">
          <button
            className="records-pagination__btn"
            type="button"
            disabled={recordsPage === 1}
            onClick={() => setRecordsPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <span className="records-pagination__label">{recordsPage} of {totalRecordsPages}</span>
          <button
            className="records-pagination__btn"
            type="button"
            disabled={recordsPage >= totalRecordsPages}
            onClick={() => setRecordsPage((p) => Math.min(totalRecordsPages, p + 1))}
            aria-label="Next page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      )}
      </>
      )}
    </div>
  )
}

/* ─── Pet Profiles tab ─── */
const PetProfilesView = ({ pets, isGroomer, userName, role, token }) => {
  const [search, setSearch] = useState('')
  const [selectedPet, setSelectedPet] = useState(null)
  // GAP FIX: pulled from the real backend now (GET /pet-care/:pet_id/
  // weigh-in), not the local-only petCareStore -- backs the read-only
  // Weight field in this modal (FeedingGuidePanel below fetches its own
  // copy for its own write/display needs).
  const [selectedPetWeighIn, setSelectedPetWeighIn] = useState(null)
  useEffect(() => {
    if (!token || !selectedPet?.id) { setSelectedPetWeighIn(null); return }
    getLatestWeighIn({ token, pet_id: selectedPet.id }).then((res) => setSelectedPetWeighIn(res?.success ? res.data : null)).catch(() => {})
  }, [token, selectedPet?.id])

  const [filterOpen, setFilterOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Active filter state
  // GAP FIX: a "FILTER BY STATUS" section (Currently Checked-In / Upcoming
  // Stay / Inactive) used to live here too, but every real pet's `status`
  // is hardcoded to 'Active' (see the real Pet Profiles mapping above) --
  // there's no real-time service-request/kennel data joined in to know
  // which pets are actually checked in right now. That made 2 of the 3
  // checkboxes permanently unable to match anything and the 3rd unable to
  // ever fire -- removed rather than left looking functional while
  // silently broken. Missing QR/Missing Vax below are both real fields and
  // still work.
  const [activeSort, setActiveSort] = useState('Newest Added')
  const [activeAttentionFilters, setActiveAttentionFilters] = useState({
    missingQr: false,
    missingVax: false
  })

  // Temporary filter state (inside dropdown inputs)
  const [tempSort, setTempSort] = useState('Newest Added')
  const [tempAttentionFilters, setTempAttentionFilters] = useState({
    missingQr: false,
    missingVax: false
  })

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setFilterOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleApply = () => {
    setActiveSort(tempSort)
    setActiveAttentionFilters({ ...tempAttentionFilters })
    setFilterOpen(false)
  }

  const handleClear = () => {
    const defaultSort = 'Newest Added'
    const defaultAttention = { missingQr: false, missingVax: false }

    setTempSort(defaultSort)
    setTempAttentionFilters({ ...defaultAttention })

    setActiveSort(defaultSort)
    setActiveAttentionFilters({ ...defaultAttention })
    setFilterOpen(false)
  }

  // Filtering and sorting logic
  const filtered = pets
    .filter(p => {
      // Search text filter
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                            p.owner.toLowerCase().includes(search.toLowerCase()) ||
                            (p.breed || '').toLowerCase().includes(search.toLowerCase()) ||
                            (p.type || '').toLowerCase().includes(search.toLowerCase())
      if (!matchesSearch) return false

      // Attention/Need Attention filters
      if (activeAttentionFilters.missingQr && !p.missingQr) return false
      if (activeAttentionFilters.missingVax && !p.missingVax) return false

      return true
    })
    .sort((a, b) => {
      if (activeSort === 'Pet Name (A-Z)') {
        return a.name.localeCompare(b.name)
      }
      if (activeSort === 'Pet Name (Z-A)') {
        return b.name.localeCompare(a.name)
      }
      if (activeSort === 'Owner Name (A-Z)') {
        const nameA = a.owner.replace('Pet Owner: ', '')
        const nameB = b.owner.replace('Pet Owner: ', '')
        return nameA.localeCompare(nameB)
      }
      if (activeSort === 'Newest Added') {
        return b.id - a.id // higher IDs are newer
      }
      return 0
    })

  const [profilesPage, setProfilesPage] = useState(1)
  const profilesPerPage = 10
  const totalProfilesPages = Math.max(1, Math.ceil(filtered.length / profilesPerPage))
  const paginatedProfiles = filtered.slice((profilesPage - 1) * profilesPerPage, profilesPage * profilesPerPage)

  useEffect(() => {
    setProfilesPage(1)
  }, [search, activeSort, activeAttentionFilters])

  return (
    <div className="petprofiles-view">
      <div className="petprofiles-search-row">
        <div className="petprofiles-search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="petprofiles-search"
            placeholder="Search"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        
        <div className={`petprofiles-filter-dropdown-container ${filterOpen ? 'open' : ''}`} ref={dropdownRef}>
          <button className="petprofiles-dropdown-trigger" onClick={() => setFilterOpen(!filterOpen)}>
            <svg className="dropdown-arrow-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
            Filters
          </button>
          
          {filterOpen && (
            <div className="petprofiles-filter-dropdown">
              {/* SORT BY */}
              <div className="filter-section">
                <div className="filter-section-title">SORT BY</div>
                <label className="filter-option-radio">
                  <input
                    type="radio"
                    name="sortBy"
                    value="Pet Name (A-Z)"
                    checked={tempSort === 'Pet Name (A-Z)'}
                    onChange={() => setTempSort('Pet Name (A-Z)')}
                  />Pet Name (A-Z)
                </label>
                <label className="filter-option-radio">
                  <input
                    type="radio"
                    name="sortBy"
                    value="Pet Name (Z-A)"
                    checked={tempSort === 'Pet Name (Z-A)'}
                    onChange={() => setTempSort('Pet Name (Z-A)')}
                  />Pet Name (Z-A)
                </label>
                <label className="filter-option-radio">
                  <input
                    type="radio"
                    name="sortBy"
                    value="Owner Name (A-Z)"
                    checked={tempSort === 'Owner Name (A-Z)'}
                    onChange={() => setTempSort('Owner Name (A-Z)')}
                  />Owner Name (A-Z)
                </label>
                <label className="filter-option-radio">
                  <input
                    type="radio"
                    name="sortBy"
                    value="Newest Added"
                    checked={tempSort === 'Newest Added'}
                    onChange={() => setTempSort('Newest Added')}
                  />Newest Added
                </label>
              </div>

              <div className="filter-divider"></div>

              {/* NEEDS ATTENTION */}
              <div className="filter-section">
                <div className="filter-section-title">NEEDS ATTENTION</div>
                <label className="filter-option-checkbox">
                  <input
                    type="checkbox"
                    checked={tempAttentionFilters.missingQr}
                    onChange={(e) => setTempAttentionFilters({ ...tempAttentionFilters, missingQr: e.target.checked })}
                  />Missing QR Code
                </label>
                <label className="filter-option-checkbox">
                  <input
                    type="checkbox"
                    checked={tempAttentionFilters.missingVax}
                    onChange={(e) => setTempAttentionFilters({ ...tempAttentionFilters, missingVax: e.target.checked })}
                  />Missing Vax Records
                </label>
              </div>

              <div className="filter-divider"></div>

              {/* ACTIONS */}
              <div className="filter-actions">
                <button className="filter-action-btn clear" onClick={handleClear}>Clear</button>
                <button className="filter-action-btn apply" onClick={handleApply}>Apply</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="petprofiles-list">
        {paginatedProfiles.map(pet => (
          <div key={pet.id} className="petprofile-card">
            <div className="petprofile-avatar" style={pet.image ? { border: '1px solid #eaeaea' } : { ...getPetTypeStyle(pet.type), border: '1px solid #eaeaea' }}>
              {pet.image ? <img src={pet.image} alt="Pet Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <PetIcon type={pet.type} breed={pet.breed} size={28} />}
            </div>
            <div className="petprofile-info">
              <div className="petprofile-name">{pet.name} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: '#eaeaea', padding: '0.15rem 0.4rem', borderRadius: '4px', marginLeft: '0.5rem', fontWeight: 'normal' }}>ID: {pet.id}</span></div>
              <div className="petprofile-meta">{pet.breed} · {getPetAge(pet)}</div>
              <div className="petprofile-owner">{pet.owner}</div>
            </div>
            <button className="petprofile-view-btn" onClick={() => setSelectedPet(pet)}>View Profile</button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No pets found.</p>
        )}
      </div>

      {/* Wraps around: Next on the last page goes back to the first records */}
      {totalProfilesPages > 1 && (
        <div className="records-pagination" aria-label="Pet profile pages">
          <button
            className="records-pagination__btn"
            type="button"
            onClick={() => setProfilesPage((p) => (p <= 1 ? totalProfilesPages : p - 1))}
            aria-label="Previous page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <span className="records-pagination__label">{profilesPage} of {totalProfilesPages}</span>
          <button
            className="records-pagination__btn"
            type="button"
            onClick={() => setProfilesPage((p) => (p >= totalProfilesPages ? 1 : p + 1))}
            aria-label="Next page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
        </div>
      )}

      {selectedPet && (
        <div className="pet-modal-overlay" onClick={() => setSelectedPet(null)}>
          <div className="pet-modal-content" onClick={e => e.stopPropagation()}>
            <button className="pet-modal-close" onClick={() => setSelectedPet(null)}>✕</button>
            <div className="pet-modal-scroll">
            <div className="pet-modal-header">
              <div className="pet-modal-avatar" style={selectedPet.image ? { border: '1px solid #eaeaea' } : { ...getPetTypeStyle(selectedPet.type), border: '1px solid #eaeaea' }}>
                {selectedPet.image ? <img src={selectedPet.image} alt="Pet Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <PetIcon type={selectedPet.type} breed={selectedPet.breed} size={36} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 className="pet-modal-title">{selectedPet.name} <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', background: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '6px', marginLeft: '0.25rem', fontWeight: 'normal' }}>ID: {selectedPet.id}</span></h3>
                <p className="pet-modal-subtitle">{selectedPet.breed} • {getPetAge(selectedPet)}</p>
              </div>
              <div className="pet-modal-qr-row">
                {selectedPet.qrCode ? (
                  <div className="pet-modal-qr">
                    <img src={selectedPet.qrCode} alt="QR Code" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  </div>
                ) : (
                  <div className="pet-modal-qr pet-modal-qr--placeholder">
                    <QrCode size={28} style={{ opacity: 0.35 }} />
                    <span className="pet-modal-qr-label">No QR</span>
                  </div>
                )}
                <span className="pet-modal-qr-caption">QR Code</span>
              </div>
            </div>
            <div className="pet-modal-body">
              {isGroomer ? (
                <>
                  <h4 className="pet-modal-section-title">GROOMING NOTES</h4>
                  <GroomingNotesPanel pet={selectedPet} userName={userName} role={role} token={token} />
                </>
              ) : (
                <FeedingGuidePanel pet={selectedPet} userName={userName} role={role} token={token} />
              )}

              <h4 className="pet-modal-section-title">PHYSICAL &amp; HEALTH RECORDS</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label htmlFor="pm-pet-id">Pet ID</label>
                  <input id="pm-pet-id" type="text" readOnly value={selectedPet.id} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-pet-name">Pet Name</label>
                  <input id="pm-pet-name" type="text" readOnly value={selectedPet.name} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-breed">Breed</label>
                  <input id="pm-breed" type="text" readOnly value={selectedPet.breed} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-birthdate">Birthdate</label>
                  <input id="pm-birthdate" type="text" readOnly value={selectedPet.birthdate || '10/12/2023'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-age">Age</label>
                  <input id="pm-age" type="text" readOnly value={getPetAge(selectedPet)} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-sex">Sex</label>
                  <input id="pm-sex" type="text" readOnly value={selectedPet.sex || 'Male'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-weight">Weight</label>
                  <input id="pm-weight" type="text" readOnly value={formatPetWeight(resolveLatestWeight(selectedPetWeighIn, selectedPet)?.weightKg ?? selectedPet.weight) || '—'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-vax">Vaccination Records</label>
                  <input id="pm-vax" type="text" readOnly value={selectedPet.vaccinationRecords || 'Up to date'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-diet">Dietary Restrictions</label>
                  <input id="pm-diet" type="text" readOnly value={selectedPet.dietaryRestrictions || 'None'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-allergies">Allergies</label>
                  <input id="pm-allergies" type="text" readOnly value={selectedPet.allergies || 'None'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-disability">Disability</label>
                  <input id="pm-disability" type="text" readOnly value={selectedPet.disability || 'None'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-meds">Medications</label>
                  <input id="pm-meds" type="text" readOnly value={selectedPet.medications || 'Vitamins'} />
                </div>
              </div>

              <h4 className="pet-modal-section-title">BEHAVIORAL &amp; CONFLICT-AWARE</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label htmlFor="pm-temperament">Temperament</label>
                  <input id="pm-temperament" type="text" readOnly value={selectedPet.temperament || 'Friendly'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-triggers">Triggers</label>
                  <input id="pm-triggers" type="text" readOnly value={selectedPet.triggers || 'Loud Noises'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-social">Social Preference</label>
                  <input id="pm-social" type="text" readOnly value={selectedPet.socialPreference || 'Social'} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-compat">Compatibility</label>
                  <input id="pm-compat" type="text" readOnly value={selectedPet.compatibility || 'Dogs, Cats'} />
                </div>
              </div>

              <h4 className="pet-modal-section-title">CONTACT DETAILS</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label htmlFor="pm-owner-name">Owner's Name</label>
                  <input id="pm-owner-name" type="text" readOnly value={selectedPet.owner ? selectedPet.owner.replace('Pet Owner: ', '') : (selectedPet.ownerName || '')} />
                </div>
                <div className="pet-modal-field">
                  <label htmlFor="pm-contact">Contact No.</label>
                  <input id="pm-contact" type="text" readOnly value={selectedPet.contactNo || '09123456789'} />
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── Main component ─── */
const GrommerAttendantView = ({ token, userId, userName, userEmail, userPhone, userCountry, memberSince, role, specialization, onLogout, inventory, onAdjustInventoryStock, onUpdateInventoryItem, onUpdateProfile }) => {
  // Real accounts only ever carry the combined 'grommer_attendant' role
  // string — specialization (from the real login response) is what
  // actually distinguishes them. role === 'pet_groomer' is kept as a
  // fallback for local/demo-only accounts that never go through the real
  // backend and so never get a specialization value at all.
  const isGroomer = specialization === 'groomer' || role === 'pet_groomer'

  const [activeTab, setActiveTab]     = useState('Dashboard')
  // GAP FIX: a notification click used to only ever switch tabs -- a
  // no-op when already on the matching tab. Carries which specific row
  // (if any) the clicked notification was about; see
  // hooks/useFocusHighlight.js for how a page consumes it.
  const [focusTarget, setFocusTarget] = useState(null)
  const [scanMode, setScanMode]       = useState(getScannerMode)
  const [apiPetProfiles, setApiPetProfiles] = useState(null)
  const [petProfilesLoading, setPetProfilesLoading] = useState(true)
  const [scannedPet, setScannedPet]   = useState(null)   // pet data after successful scan
  const [scanError, setScanError]     = useState('')      // failure message for the result panel
  const [successMessage, setSuccessMessage] = useState('') // success message for non-pet scans (product/kennel)
  const [kennelInfo, setKennelInfo] = useState('')         // routine "this kennel isn't occupied" state -- not an error
  const [showFullProfile, setShowFullProfile] = useState(false)
  const [scannerKey, setScannerKey]   = useState(0)       // bumped to force a fresh camera on "Scan Again"
  const [activeKennel, setActiveKennel] = useState(null)
  const [activityType, setActivityType] = useState('')
  const [activityNotes, setActivityNotes] = useState('')
  const [activityLoading, setActivityLoading] = useState(false)
  const [activityLogSuccess, setActivityLogSuccess] = useState('')
  const [detailsBooking, setDetailsBooking] = useState(null)
  const [apiInventory, setApiInventory] = useState(null)
  const [inventoryLoading, setInventoryLoading] = useState(true)
  const [apiMyBookings, setApiMyBookings] = useState(null)
  const [apiMyAllBookings, setApiMyAllBookings] = useState(null)
  const [apiMyAllBookingsLoading, setApiMyAllBookingsLoading] = useState(Boolean(token))
  const [apiMyAllBookingsError, setApiMyAllBookingsError] = useState('')
  const [suppliesPage, setSuppliesPage] = useState(1)
  // GAP FIX: pulled from the real backend now (GET /pet-care/:pet_id/
  // weigh-in), not the local-only petCareStore -- backs the read-only
  // Weight field on a freshly QR-scanned pet's detail view.
  const [scannedPetWeighIn, setScannedPetWeighIn] = useState(null)
  useEffect(() => subscribeToScannerMode(() => setScanMode(getScannerMode())), [])
  useEffect(() => {
    if (!token || !scannedPet?.id) { setScannedPetWeighIn(null); return }
    getLatestWeighIn({ token, pet_id: scannedPet.id }).then((res) => setScannedPetWeighIn(res?.success ? res.data : null)).catch(() => {})
  }, [token, scannedPet?.id])

  // Real booking/manage/list, now open to role 3 — for Attendant/Groomer it
  // comes back pre-scoped server-side (RLS) to only their own assigned
  // bookings, no client-side staff-name filtering needed.
  //
  // GAP FIX: this used to fetch once per [token] and never again -- unlike
  // ScheduleView.jsx's own separate fetch of the same underlying bookings,
  // which already refetches on PAWBOT_DATA_CHANGED_EVENT. That mismatch is
  // exactly why Schedule (own fetch, has a refresh path) and Live Updates
  // (this fetch, had none) could show two different pictures of the same
  // booking's status in the same session -- e.g. a checked-in pet's status
  // catching up in one tab but not the other. Bringing this fetch in line
  // with every other list in this codebase that already listens for this
  // event (WaiversPage, SopChecklistPage, useClientBookings, etc).
  const refetchStaffBookings = useCallback(() => {
    if (!token) {
      setApiMyAllBookingsLoading(false)
      return
    }
    const todayISO = new Date().toISOString().slice(0, 10)
    listBookings({ token, date: todayISO, page_size: 100 })
      .then((res) => {
        if (res?.success && Array.isArray(res.bookings)) setApiMyBookings(res.bookings.map(mapStaffBooking))
      })
      .catch(() => {})
    // Every date (same server-side scoping) for the Appointments / Live
    // Updates tabs' "Previous days" view
    setApiMyAllBookingsLoading(true)
    setApiMyAllBookingsError('')
    listAllBookings({ token })
      .then((response) => {
        if (response?.success && Array.isArray(response.bookings)) {
          setApiMyAllBookings(response.bookings.map(mapStaffBooking))
          return
        }
        setApiMyAllBookingsError('Could not load appointments. Please try again.')
      })
      .catch(() => setApiMyAllBookingsError('Could not load appointments. Please try again.'))
      .finally(() => setApiMyAllBookingsLoading(false))
  }, [token])
  useEffect(() => {
    refetchStaffBookings()
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchStaffBookings)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchStaffBookings)
  }, [refetchStaffBookings])

  // Real Pet Profiles — same staff-wide endpoint Manager's Pet Profiles tab
  // already uses (role 3 already included server-side).
  useEffect(() => {
    if (!token) { setPetProfilesLoading(false); return }
    setPetProfilesLoading(true)
    listAllPets({ token, page_size: 2000 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setApiPetProfiles(res.data.map((p) => ({
            id: p.pet_id,
            name: p.name,
            owner: `Pet Owner: ${p.owner_name}`,
            breed: p.breed || '',
            age: p.age != null ? `${p.age} years old` : '',
            color: getPetColor(p.name),
            type: p.species || '',
            status: 'Active',
            qrCode: p.qr_code_url || '',
            missingQr: !p.qr_code_id,
            missingVax: !p.vaccination_status,
            sex: p.sex || '',
            weight: p.weight_kg != null ? `${p.weight_kg} kg` : '',
            image: p.photo_url || '',
            birthdate: p.birthdate || '',
            vaccinationRecords: p.vaccination_status || '',
            dietaryRestrictions: p.dietary_restrictions || '',
            allergies: p.allergies || '',
            medications: p.medications || '',
            disability: '', // no real backend field for this
            temperament: p.temperament || '',
            triggers: p.triggers || '',
            socialPreference: p.social_preference || '',
            compatibility: p.compatibility || '',
            contactNo: p.owner_contact_number || '',
          })))
        }
      })
      .catch(() => {})
      .finally(() => setPetProfilesLoading(false))
  }, [token])

  useEffect(() => {
    if (!token) { setInventoryLoading(false); return }
    let cancelled = false
    setInventoryLoading(true)
    getCatalog({ token })
      .then((res) => {
        if (cancelled) return
        if (res?.success && Array.isArray(res.data)) {
          setApiInventory(res.data.map((item) => ({
            id: item.item_id,
            name: item.name,
            category: item.type,
            stock: item.stock_quantity,
            unit: 'pcs',
            lowStockThreshold: item.low_stock_threshold,
            barcode: item.barcode_id,
            price: item.price,
            is_active: item.is_active,
          })))
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setInventoryLoading(false) })
    return () => { cancelled = true }
  }, [token])

  // Groomer's schedule pulls grooming supplies (Shampoo/Soap); the Pet
  // Attendant's job is boarding/daycare care, so they see feeding &
  // sanitation supplies (Pet Food/Essentials) instead.
  // Groomer's own not-for-sale consumables (Grooming Inventory tab)
  const [groomerSupplies, setGroomerSupplies] = useState([])
  useEffect(() => {
    // Refetches on mount (so the Inventory tab's low-stock badge is accurate
    // from the start) and again whenever the Dashboard tab becomes active
    // (to pick up anything changed on the Inventory tab meanwhile).
    if (!isGroomer || !token) return
    listGroomingSupplies({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setGroomerSupplies(res.data.map(toClientGroomingSupply)) })
      .catch(() => {})
  }, [isGroomer, token, activeTab === 'Dashboard'])

  // GAP FIX: while a real fetch is in flight for an authenticated user,
  // fall through to [] instead of the local demo `inventory` -- otherwise
  // fake supplies briefly flash before the real catalog loads.
  const effectiveInventory = token ? (inventoryLoading ? [] : (apiInventory || inventory)) : inventory
  const suppliesInventory = isGroomer
    ? (groomerSupplies.length ? groomerSupplies : groomingSuppliesFromInventory(effectiveInventory)).filter((i) => i.kind === 'consumable')
    : effectiveInventory.filter(i => ATTENDANT_SUPPLY_CATEGORIES.includes(i.category))
  const suppliesPerPage = 5
  const totalSuppliesPages = Math.max(1, Math.ceil(suppliesInventory.length / suppliesPerPage))
  const clampedSuppliesPage = Math.min(suppliesPage, totalSuppliesPages)
  const paginatedSupplies = suppliesInventory.slice(
    (clampedSuppliesPage - 1) * suppliesPerPage,
    clampedSuppliesPage * suppliesPerPage
  )

  useEffect(() => {
    setSuppliesPage(1)
  }, [isGroomer, suppliesInventory.length])

  const parseTimeToMinutes = (time) => {
    // \d{1,2} (hours/minutes are always 1-2 digits) instead of unbounded
    // \d+ avoids the backtracking risk flagged on the open-ended version.
    const match = /(\d{1,2}):(\d{1,2})\s*(AM|PM)/i.exec(String(time))
    if (!match) return 0
    let [, h, m, period] = match
    h = Number.parseInt(h, 10) % 12
    if (period.toUpperCase() === 'PM') h += 12
    return h * 60 + Number.parseInt(m, 10)
  }

  // Follows the Frontdesk flow: staff only get bookings Frontdesk has
  // confirmed and assigned to them, and statuses move with Frontdesk's
  // check-in (In Progress) and check-out (Completed). Backend lists are
  // already scoped to this staff member; Pending ones are dropped.
  const staffDemoBookings = useStaffDemoBookings([userName, demoStaffName(isGroomer)])
  const byTime = (a, b) => parseTimeToMinutes(a.time) - parseTimeToMinutes(b.time)
  const todayISOStaff = isoDay(0)
  const myBookings = bookingsForRole(apiMyBookings
    ? apiMyBookings.filter((b) => b.status !== 'Pending')
    : token ? [] : staffDemoBookings.filter((b) => String(b.date).slice(0, 10) === todayISOStaff), isGroomer)
    .slice().sort(byTime)
  // All dates, for the Appointments / Live Updates tabs (today is their default)
  const myAllBookings = bookingsForRole(token
    ? (apiMyAllBookings || []).filter((b) => b.status !== 'Pending')
    : staffDemoBookings, isGroomer)
    .slice()
    .sort(byTime)
  // Bell reminders to send a live photo/clip for every pet checked in now
  const liveSessions = myAllBookings.filter((b) => ['In Progress', 'Checked In'].includes(b.status))
  useLiveUpdateReminders({ liveSessions, audience: staffAudience(role, isGroomer), token })
  const inProgress = myBookings.filter(b => b.status === 'In Progress').length
  const pending    = myBookings.filter(b => b.status === 'Upcoming').length
  const completed  = myBookings.filter(b => b.status === 'Completed' || b.status === 'Checked Out').length

  // Looks up a pet's tracking status from the demo Pet Profiles list, since
  // pets registered via MyPetPage don't carry a status field of their own.
  const getPetStatus = (pet) => {
    if (!pet) return 'Active'
    const match = (token ? (petProfilesLoading ? [] : (apiPetProfiles || petProfiles)) : petProfiles).find(p => p.id === pet.id || p.name === pet.name)
    return match?.status || 'Active'
  }

  const INVALID_PET_QR_MESSAGE = 'Invalid QR code. Please scan a valid pet tag.'

  /* ── QR scan handler ── */
  const handleScanSuccess = async (rawData) => {
    setScanError('')
    setSuccessMessage('')
    setKennelInfo('')

    // Real pet QR codes (generated via tracking/generate) encode just the raw
    // qr_string, not the legacy "Pet ID: ... | Name: ..." text below -- try
    // the real backend lookup first so a genuine scan actually works.
    if (token) {
      try {
        const res = await lookupQrCode({ token, qr_string: rawData })
        if (res?.success && res.data) {
          const p = res.data
          const ownerMatch = (apiPetProfiles || []).find((profile) => profile.id === p.pet_id)
          setScannedPet({
            id: p.pet_id,
            name: p.name,
            breed: p.breed || '',
            type: p.species || '',
            color: getPetColor(p.name),
            sex: p.sex || '',
            weight: p.weight_kg != null ? `${p.weight_kg} kg` : '',
            image: p.photo_url || '',
            birthdate: p.birthdate || '',
            age: p.age ?? '',
            vaccinationRecords: p.vaccination_status || '',
            dietaryRestrictions: p.dietary_restrictions || '',
            allergies: p.allergies || '',
            medications: p.medications || '',
            disability: '',
            temperament: p.temperament || '',
            triggers: p.triggers || '',
            socialPreference: p.social_preference || '',
            compatibility: ownerMatch?.compatibility || '',
            ownerName: ownerMatch?.owner?.replace('Pet Owner: ', '') || '',
            contactNo: ownerMatch?.contactNo || '',
          })
          logAuditEvent({
            role,
            actor: userName,
            module: 'Scanner',
            action: 'Scanned pet QR code',
            details: `Viewed pet profile — ${p.name || p.pet_id}`,
          })
          return
        }
      } catch {
        // Not a real backend qr_string (or lookup failed) -- fall through to
        // the legacy local-demo format below instead of failing outright.
      }
    }

    // Legacy/demo fallback: locally-registered demo pets that never got a
    // real backend-generated QR still encode "Pet ID: PET-XXXXXXX | Name: PetName".
    const petIdMatch = rawData.match(/Pet ID:\s*(PET-[A-Z0-9]+)/)
    if (!petIdMatch) {
      setScanError(INVALID_PET_QR_MESSAGE)
      return
    }
    const petId = petIdMatch[1]
    // Search all localStorage keys for pawsitive_pets_*
    let foundPet = null
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key?.startsWith('pawsitive_pets_')) {
        try {
          const stored = JSON.parse(localStorage.getItem(key) || '[]')
          foundPet = stored.find(p => p.id === petId)
          if (foundPet) break
        } catch {
          // One pet-storage key being malformed JSON shouldn't stop the
          // scan from checking the rest — just skip it and keep looking.
        }
      }
    }
    if (!foundPet) {
      setScanError(INVALID_PET_QR_MESSAGE)
      return
    }
    setScannedPet(foundPet)
    logAuditEvent({
      role,
      actor: userName,
      module: 'Scanner',
      action: 'Scanned pet QR code',
      details: `Viewed pet profile — ${foundPet.name || petId}`,
    })
  }

  const handleProductScanSuccess = async (rawData) => {
    setScanError('')
    setSuccessMessage('')
    setKennelInfo('')

    if (token) {
      if (!activeKennel?.service_request_id) {
        setScanError('Scan a kennel first to link this product to the correct service request.')
        return
      }
      try {
        const response = await scanBarcode({
          token,
          barcode: rawData,
          service_request_id: activeKennel.service_request_id,
          quantity_used: 1,
        })
        if (response?.success) {
          setScannedPet(null)
          setSuccessMessage(`Deducted 1 of ${response.item_name} (remaining: ${response.remaining_stock})`)
          logAuditEvent({
            role,
            actor: userName,
            module: 'Scanner',
            action: 'Scanned product barcode',
            details: `Deducted 1 of ${response.item_name} (remaining: ${response.remaining_stock})`,
          })
          return
        }
      } catch (err) {
        setScanError(err.message || 'Failed to scan product.')
        return
      }
    }

    // Local fallback
    const foundProduct = inventory.find(p => p.id === rawData)
    if (!foundProduct) {
      setScanError(`Product Barcode "${rawData}" was not found in the system.`)
      return
    }
    if (onAdjustInventoryStock) {
      onAdjustInventoryStock(foundProduct.id, -1)
    }
    setScannedPet(null)
    setSuccessMessage(`Deducted ${formatStock(1, foundProduct.unit)} of ${foundProduct.name}`)
    logAuditEvent({
      role,
      actor: userName,
      module: 'Scanner',
      action: 'Scanned product barcode',
      details: `Deducted ${formatStock(1, foundProduct.unit)} of ${foundProduct.name}`,
    })
  }

  const handleKennelScanSuccess = async (rawData) => {
    setScanError('')
    setSuccessMessage('')
    setKennelInfo('')
    if (!token) {
      setScanError('Kennel scan requires a logged-in staff session.')
      return
    }
    try {
      const response = await scanKennel({ token, kennel_id: rawData })
      if (response?.success) {
        setActiveKennel(response)
        setScannedPet(null)
        setSuccessMessage(
          response.pet?.name
            ? `Kennel occupied by ${response.pet.name} (owner: ${response.pet.owner_name || 'Unknown'}).`
            : `Kennel ${rawData} scanned successfully.`
        )
        logAuditEvent({
          role,
          actor: userName,
          module: 'Scanner',
          action: 'Scanned kennel QR code',
          details: `Kennel ${rawData}` + (response.pet?.pet_id ? ` — ${response.pet.name || response.pet.pet_id}` : ''),
        })
      } else if (response?.reason === 'not_occupied') {
        // A vacant kennel is routine, not a failure -- shown as information,
        // not an error state.
        setKennelInfo(response.message || 'This kennel is not occupied — no pet or booking is tied to it right now.')
      } else {
        setScanError(response?.message || 'Failed to scan kennel.')
      }
    } catch (err) {
      setScanError(err.message || 'Failed to scan kennel.')
    }
  }

  // GAP FIX: this used to also clear activeKennel, which made the
  // kennel-then-product linking flow unreachable -- every mode-toggle button
  // calls this on click, so switching into Product mode always wiped the
  // very kennel context handleProductScanSuccess requires, before a barcode
  // was ever scanned. activeKennel is now session-scoped: it only changes
  // via a new successful kennel scan (overwrites it) or the explicit
  // "Clear Kennel" button below.
  const handleScanReset = () => {
    setScannedPet(null)
    setScanError('')
    setSuccessMessage('')
    setKennelInfo('')
    setShowFullProfile(false)
    setScannerKey(k => k + 1)
  }

  const handleLogActivity = async (e) => {
    e.preventDefault()
    if (!token || !activeKennel) return
    if (!activityType.trim()) {
      setScanError('Please enter an activity type.')
      return
    }
    setActivityLogSuccess('')
    setActivityLoading(true)
    try {
      const payload = {
        token,
        service_request_id: activeKennel.service_request_id || '',
        pet_id: activeKennel.pet?.pet_id || '',
        kennel_id: activeKennel.kennel_id || '',
        activity_type: activityType.trim(),
        notes: activityNotes.trim(),
      }
      const response = await logActivity(payload)
      if (response?.success) {
        setActivityLogSuccess(`Logged activity: ${activityType.trim()}`)
        setTimeout(() => setActivityLogSuccess(''), 2000)
        logAuditEvent({
          role,
          actor: userName,
          module: 'Activity Log',
          action: `Logged pet activity: ${activityType.trim()}`,
          details: activityNotes.trim() || `Kennel ${payload.kennel_id}`,
        })
        setActivityType('')
        setActivityNotes('')
      } else {
        setScanError(response?.message || 'Failed to log activity.')
      }
    } catch (err) {
      setScanError(err.message || 'Failed to log activity.')
    } finally {
      setActivityLoading(false)
    }
  }

  // Inventory: Pet Attendant sees Pawtel/Pawtect supplies and guest items;
  // Pet Groomer sees their own not-for-sale grooming supplies.
  // Grouped by use: the day's pets first, then supplies and upkeep, then records
  const TAB_SECTIONS = {
    Dashboard: 'Daily', Schedule: 'Daily', Appointments: 'Daily', 'Live Updates': 'Daily', Scanner: 'Daily', 'Pet Profiles': 'Daily', 'SOP Checklist': 'Daily',
    Inventory: 'Supplies & Facility', 'Facility Care': 'Supplies & Facility',
    Records: 'Records', Settings: 'Records',
  }
  const tabs = ['Dashboard', 'Schedule', 'Appointments', 'Live Updates', 'Scanner', 'Pet Profiles', 'SOP Checklist', 'Inventory', 'Facility Care', 'Records', 'Settings']

  // Groomer booking details: the pet's profile (for conditions) and any
  // other grooming appointments for the same pet.
  const findPetForBooking = (booking) => {
    const profiles = apiPetProfiles || []
    const byId = booking.petId && profiles.find((p) => p.id === booking.petId)
    if (byId) return byId
    const name = (booking.pet || '').toLowerCase()
    return profiles.find((p) => p.name?.toLowerCase() === name) || demoPets.find((p) => p.name.toLowerCase() === name) || null
  }
  const groomingScheduleFor = (booking) => myBookings
    .filter((b) => b.id !== booking.id && b.pet === booking.pet && b.status !== 'Completed' && b.status !== 'Checked Out')
    .map((b) => ({ ...b, dateLabel: b.date ? new Date(`${String(b.date).slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : '' }))
  // Badge on Inventory: supplies running low or out
  const lowSupplies = suppliesInventory.filter((i) => getInventoryStatus(i) !== 'In Stock').length
  const navItems = tabs.map(tab => ({
    section: TAB_SECTIONS[tab],
    label: tab,
    icon: TAB_ICONS[tab],
    onClick: () => setActiveTab(tab),
    badge: tab === 'Inventory' ? lowSupplies : 0,
  }))

  const titleMap = {
    Dashboard:      'Dashboard',
    Schedule:       'Schedule',
    Scanner:        'Scanner',
    Inventory:      'Inventory',
    'Facility Care': 'Facility Care',
    Records:        'Records',
    'Pet Profiles': 'Pet Profiles',
    Settings:       'Settings',
  }

  return (
    <SidebarLayout
      title={titleMap[activeTab] ?? activeTab}
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={() => setActiveTab('Settings')}
      activeNav={activeTab}
      notificationAudiences={[staffAudience(role, isGroomer)]}
      token={token}
      onNotificationNavigate={(tab, targetId) => {
        if (!tabs.includes(tab)) return
        setActiveTab(tab)
        setFocusTarget(buildFocusTarget(targetId))
      }}
      navItems={navItems}
    >
      <style>{`
        /* ── shared styles ── */
        .ga-section { animation: ga-fade .25s ease; }
        @keyframes ga-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

        /* ── Dashboard layout ── */
        .grommer-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .grommer-grid    { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }

        .ga-schedule-table .dashboard-table { table-layout: auto; width: 100%; }
        .ga-schedule-table .dashboard-table th,
        .ga-schedule-table .dashboard-table td {
          padding: 1.1rem 1rem;
          vertical-align: middle;
        }
        .ga-schedule-table .dashboard-table th { color: var(--teal); }
        .ga-schedule-table .dashboard-table td { line-height: 1.4; }
        /* Status column only as wide as badge + View Details (kept on one line);
           the other columns share the rest, so there is no empty strip at the end */
        .ga-schedule-table .dashboard-table th:nth-child(1), .ga-schedule-table .dashboard-table td:nth-child(1) { white-space: nowrap; }
        .ga-schedule-table .dashboard-table th:nth-child(5), .ga-schedule-table .dashboard-table td:nth-child(5) { width: 1%; white-space: nowrap; }
        .ga-status-cell { display: flex; align-items: center; gap: .75rem; }
        .ga-status-cell .ga-view-details-btn { white-space: nowrap; }

        .ga-view-details-btn {
          background: transparent;
          border: 1.5px solid var(--gold, #c9a96e);
          color: var(--teal, #0b3c3f);
          font-size: .78rem;
          font-weight: 700;
          padding: .4rem .75rem;
          border-radius: 999px;
          cursor: pointer;
          white-space: nowrap;
          transition: all .2s ease;
          font-family: inherit;
        }
        .ga-view-details-btn:hover {
          background: var(--gold, #c9a96e);
          color: var(--white, #ffffff);
        }

        /* ── Booking Details Modal ── */
        .ga-booking-modal-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem; }
        .ga-booking-modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .ga-booking-modal-field { display: flex; flex-direction: column; gap: .3rem; }
        .ga-booking-modal-field label, .ga-booking-modal-field span.ga-booking-modal-field-label { font-size: .75rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: .4px; }
        .ga-booking-modal-field span { font-size: .9rem; color: var(--text); }
        .ga-booking-modal-addons { display: flex; flex-direction: column; gap: .5rem; }
        .ga-booking-modal-addons ul { margin: 0; padding-left: 1.1rem; display: flex; flex-direction: column; gap: .35rem; }
        .ga-booking-modal-addons li { font-size: .85rem; color: var(--text); }
        .ga-booking-modal-empty { font-size: .85rem; color: var(--text-muted); font-style: italic; }
        .ga-live-task { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: .75rem; border-bottom: 1px solid var(--border); }
        .ga-live-task:last-child { border-bottom: none; }
        .ga-live-task__pet { display: block; font-size: .9rem; color: var(--text); font-weight: 700; }
        .ga-live-task__meta { display: block; margin-top: .15rem; font-size: .76rem; color: var(--text-muted); }
        .ga-live-task__button { flex-shrink: 0; border: 0; border-radius: 999px; background: #e8f3f3; color: var(--teal); padding: .45rem .75rem; font: inherit; font-size: .76rem; font-weight: 700; cursor: pointer; }
        .ga-inventory-list { display: flex; flex-direction: column; }
        .ga-inventory-item { display: flex; align-items: center; gap: .85rem; padding: .65rem .25rem; border-bottom: 1px solid var(--border); }
        .ga-inventory-item:last-child { border-bottom: none; }
        .ga-inventory-icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: .85rem; }
        .ga-inventory-icon.in-stock  { background: #e6f6e8; color: #2e7d32; }
        .ga-inventory-icon.low-stock { background: #fff3e0; color: #ef6c00; }
        .ga-inventory-icon.out-of-stock { background: #ffebee; color: #c62828; }
        .ga-inventory-name { display: flex; align-items: baseline; gap: .5rem; font-size: .875rem; color: var(--text); font-weight: 600; white-space: nowrap; }
        .ga-inv-alert-tag { font-size: .7rem; font-weight: 700; white-space: nowrap; }
        .ga-inv-alert-tag.low-stock { color: #ef6c00; }
        .ga-inv-alert-tag.out-of-stock { color: #c62828; }
        .ga-inv-leader::after { content: ". . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . ."; }
        .ga-inv-qty { margin-left: auto; font-size: .875rem; color: var(--text); white-space: nowrap; }
        .ga-inv-qty.in-stock { color: #2e7d32; font-weight: 700; }
        .ga-inv-qty.low-stock { color: #ef6c00; font-weight: 700; }
        .ga-inv-qty.out-of-stock { color: #c62828; font-weight: 700; }

        /* ── Scanner View ── */
        .scanner-view { display: flex; flex-direction: column; align-items: center; padding: .85rem .75rem 1.25rem; gap: .75rem; width: 100%; box-sizing: border-box; }
        .scanner-viewport-wrap { position: relative; width: 100%; max-width: 300px; aspect-ratio: 1/1; background: #0a0a0a; border-radius: var(--radius-md); overflow: hidden; box-shadow: var(--shadow-md); flex-shrink: 0; }
        .scanner-viewport-wrap--barcode { max-width: 380px; aspect-ratio: 16/9; }
        .scanner-video { width: 100%; height: 100%; object-fit: cover; display: block; }
        .scanner-placeholder { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: #f0ede8; }
        .scanner-overlay { position: absolute; inset: 0; pointer-events: none; }
        .scanner-bracket { position: absolute; width: 32px; height: 32px; border-color: var(--gold); border-style: solid; border-width: 0; }
        .scanner-bracket--tl { top: 16px; left: 16px; border-top-width: 3px; border-left-width: 3px; border-radius: 3px 0 0 0; }
        .scanner-bracket--tr { top: 16px; right: 16px; border-top-width: 3px; border-right-width: 3px; border-radius: 0 3px 0 0; }
        .scanner-bracket--bl { bottom: 16px; left: 16px; border-bottom-width: 3px; border-left-width: 3px; border-radius: 0 0 0 3px; }
        .scanner-bracket--br { bottom: 16px; right: 16px; border-bottom-width: 3px; border-right-width: 3px; border-radius: 0 0 3px 0; }
        .scanner-laser { position: absolute; left: 16px; right: 16px; height: 2px; background: linear-gradient(90deg, transparent, var(--gold), transparent); box-shadow: 0 0 8px var(--gold); animation: laser-sweep 2s ease-in-out infinite; }
        @keyframes laser-sweep { 0%,100% { top: 16px; opacity: .5; } 50% { top: calc(100% - 16px); opacity: 1; } }
        .scanner-success-overlay { position: absolute; inset: 0; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; animation: ga-fade .2s ease; }
        .scanner-success-icon { width: 72px; height: 72px; border-radius: 50%; background: #2e7d32; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 6px rgba(46,125,50,.25); }
        .scanner-torch-btn { position: absolute; bottom: 12px; right: 12px; width: 38px; height: 38px; border-radius: 50%; border: none; background: rgba(0,0,0,.5); color: rgba(255,255,255,.8); display: flex; align-items: center; justify-content: center; cursor: pointer; backdrop-filter: blur(4px); transition: background .2s; }
        .scanner-torch-btn.on { background: var(--gold); color: var(--teal); }
        .scanner-torch-btn:hover { background: rgba(0,0,0,.7); }
        .scanner-torch-btn.on:hover { background: var(--gold-light); }
        .scanner-hint { font-size: 1.05rem; font-weight: 700; color: var(--teal); margin: 0; text-align: center; }
        .scanner-hint--active  { color: var(--teal); }
        .scanner-hint--success { color: #2e7d32; }
        .scanner-hint--error   { color: #c62828; }
        .scanner-sub  { font-size: .85rem; color: var(--text-light); margin: 0; text-align: center; max-width: 300px; line-height: 1.5; }
        .scanner-sub--error { color: #c62828; }
        .scanner-actions { display: flex; gap: .65rem; flex-wrap: wrap; justify-content: center; }
        .scanner-btn { display: inline-flex; align-items: center; gap: .5rem; padding: .8rem 1.8rem; background: var(--teal); color: var(--white); border: none; border-radius: 999px; font-size: .9rem; font-weight: 700; cursor: pointer; transition: background .2s, transform .1s; font-family: inherit; letter-spacing: .4px; white-space: nowrap; }
        .scanner-btn:hover:not(:disabled) { background: var(--teal-light); transform: translateY(-1px); }
        .scanner-btn:disabled { opacity: .65; cursor: not-allowed; }
        .scanner-btn--stop { background: #c62828; }
        .scanner-btn--stop:hover:not(:disabled) { background: #b71c1c; }
        .scanner-btn-spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,.4); border-top-color: white; border-radius: 50%; animation: spin .7s linear infinite; display: inline-block; flex-shrink: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }

        .ga-scanner-card { width: 100%; max-width: 560px; margin: 0 auto; }
        .ga-scanner-card .dashboard-card__body { padding: .75rem; }
        .ga-scanner-toggle { display: inline-flex; max-width: 100%; background: var(--cream); border: 1px solid var(--border); border-radius: 999px; padding: 4px; margin-bottom: 1rem; }
        .ga-scanner-toggle-btn { display: inline-flex; align-items: center; justify-content: center; gap: .4rem; padding: .65rem 1rem; font-size: .85rem; font-weight: 700; border-radius: 999px; border: none; background: transparent; color: var(--text-muted); cursor: pointer; transition: all .2s; position: relative; font-family: inherit; }
        .ga-scanner-toggle-btn.active { background: var(--white); color: var(--teal); box-shadow: var(--shadow-sm); }
        .ga-scanner-toggle-btn:focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }
        .ga-scanner-toggle-wrap { display: flex; justify-content: center; width: 100%; }
        .ga-scanner-divider { border: none; border-top: 1px solid var(--border); margin: 0 0 1.5rem; }

        /* ── Unified Scan Result Panel ── */
        .ga-scan-result { display: flex; flex-direction: column; align-items: center; gap: .85rem; padding: 2rem 1.5rem; text-align: center; animation: ga-fade .25s ease; }
        .ga-scan-result-icon { width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; animation: ring-pulse 1s ease-out .2s both; }
        .ga-scan-result-icon.success { background: linear-gradient(135deg, #2e7d32, #43a047); box-shadow: 0 0 0 8px rgba(46,125,50,.15); }
        .ga-scan-result-icon.error { background: linear-gradient(135deg, #c62828, #e53935); box-shadow: 0 0 0 8px rgba(198,40,40,.15); }
        .ga-scan-result-icon.info { background: linear-gradient(135deg, #546e7a, #78909c); box-shadow: 0 0 0 8px rgba(84,110,122,.15); }
        @keyframes ring-pulse { 0% { box-shadow: 0 0 0 0 rgba(0,0,0,.25); } 70% { box-shadow: 0 0 0 16px rgba(0,0,0,0); } 100% { box-shadow: 0 0 0 0 rgba(0,0,0,0); } }
        .ga-scan-result-title { font-size: 1.25rem; font-weight: 800; margin: 0; letter-spacing: -.3px; }
        .ga-scan-result-title.success { color: #2e7d32; }
        .ga-scan-result-title.error { color: #c62828; }
        .ga-scan-result-title.info { color: #546e7a; }
        .ga-scan-result-msg { font-size: .9rem; color: var(--text-muted); margin: 0; max-width: 380px; }
        .ga-scan-result-pet { display: flex; align-items: center; gap: 1rem; background: var(--cream); border-radius: var(--radius-md); padding: 1rem 1.25rem; width: 100%; max-width: 380px; text-align: left; }
        .ga-scan-result-pet-avatar { width: 56px; height: 56px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; background: rgba(11,60,63,.1); }
        .ga-scan-result-pet-info { min-width: 0; }
        .ga-scan-result-pet-name { font-size: 1.05rem; font-weight: 800; color: var(--teal); margin: 0 0 .2rem; }
        .ga-scan-result-pet-line { font-size: .82rem; color: var(--text); margin: 0; line-height: 1.5; }
        .ga-scan-result-toggle { background: none; border: none; color: var(--teal); font-size: .82rem; font-weight: 700; text-decoration: underline; cursor: pointer; padding: 0; font-family: inherit; }

        /* ── Expanded Pet Profile (optional, via "View Full Profile") ── */
        .scanned-pet-wrap { width: 100%; max-width: 600px; animation: ga-fade .3s ease; }
        .scanned-pet-body { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .scanned-pet-section-title { font-size: .78rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: .6px; margin: 0 0 .75rem; padding-bottom: .4rem; border-bottom: 2px solid var(--cream); }
        .scanned-pet-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .85rem; }
        .scanned-pet-field label { display: block; font-size: .72rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: .4px; margin-bottom: .25rem; }
        .scanned-pet-field input { width: 100%; padding: .55rem .75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: .85rem; color: var(--text); background: var(--cream); outline: none; font-family: inherit; box-sizing: border-box; }

        @media (max-width: 480px) {
          .scanner-viewport-wrap { max-width: 240px; }
          .scanner-viewport-wrap--barcode { max-width: 320px; }
          .ga-scanner-card { max-width: 420px; }
          .ga-scanner-toggle { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); width: 100%; border-radius: 18px; }
          .ga-scanner-toggle-btn { min-width: 0; padding: .55rem .35rem; gap: .25rem; text-align: center; font-size: .72rem; line-height: 1.25; overflow-wrap: anywhere; }
          .scanned-pet-grid { grid-template-columns: 1fr; }
        }

        /* ── Records View ── */
        .records-view { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); border: 1px solid var(--border); overflow: hidden; }
        .records-header { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); gap: .75rem; flex-wrap: wrap; }
        .records-section-title { font-size: 1rem; font-weight: 700; color: var(--teal); margin: 0; }
        .records-filter-container { position: relative; display: inline-block; flex-shrink: 0; }
        .records-filter-trigger {
          display: inline-flex;
          align-items: center;
          justify-content: flex-start;
          gap: .6rem;
          font-size: .8rem;
          padding: .4rem .9rem;
          width: max-content;
          min-width: 130px;
          max-width: 220px;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          color: var(--text);
          background-color: var(--white);
          font-family: inherit;
          cursor: pointer;
          outline: none;
          box-sizing: border-box;
          transition: border-color .15s, box-shadow .15s;
        }
        .records-filter-trigger:hover { border-color: var(--teal); }
        .records-filter-container.open .records-filter-trigger { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(11,60,63,.08); }
        .records-filter-trigger .dropdown-arrow-icon { flex-shrink: 0; color: var(--teal); transition: transform .2s ease; }
        .records-filter-container.open .dropdown-arrow-icon { transform: rotate(180deg); }
        .records-filter-menu {
          position: absolute;
          right: 0;
          top: calc(100% + .5rem);
          min-width: 180px;
          margin: 0;
          padding: .4rem;
          list-style: none;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-md);
          z-index: 100;
          animation: ga-fade .15s ease-out;
        }
        .records-filter-option {
          display: block;
          width: 100%;
          text-align: left;
          padding: .55rem .7rem;
          border: none;
          border-radius: var(--radius-sm);
          background: transparent;
          color: var(--text);
          font-size: .85rem;
          font-family: inherit;
          cursor: pointer;
          transition: background .15s ease, color .15s ease;
        }
        .records-filter-option:hover { background: rgba(11,60,63,.06); }
        .records-filter-option.selected { background: var(--teal); color: var(--white); font-weight: 600; }
        .records-table-wrap { overflow-x: auto; }
        .records-table { width: 100%; border-collapse: collapse; font-size: .88rem; }
        .records-table th { padding: .7rem 1.25rem; text-align: left; font-size: .75rem; font-weight: 800; color: var(--teal); text-transform: uppercase; letter-spacing: .4px; background: var(--white); border-bottom: 1px solid var(--border); }
        .records-table td { padding: .75rem 1.25rem; border-bottom: 1px solid var(--border); color: var(--text); text-align: left; }
        .records-table tr:last-child td { border-bottom: none; }
        .records-table tr:hover td { background: rgba(11,60,63,.03); }
        .records-id { font-weight: 600; color: var(--teal); font-size: .8rem; }
        .records-date { font-size: .8rem; color: var(--text-light); white-space: nowrap; }
        .records-load-more { display: block; width: 100%; padding: .85rem; background: transparent; border: none; border-top: 1px solid var(--border); color: var(--teal); font-size: .88rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: background .15s; }
        .records-load-more:hover { background: var(--cream); }
        .records-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; padding: 1.25rem; border-top: 1px solid var(--border); }
        .records-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; border: 1.5px solid #d0d0d0; background: var(--white); color: #555; cursor: pointer; transition: all 0.2s ease; }
        .records-pagination__btn:hover:not(:disabled) { background: #f5f5f5; border-color: #999; color: #333; }
        .records-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .records-pagination__label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }

        /* ── Pet Profiles View ── */
        .petprofiles-view { display: flex; flex-direction: column; gap: 1rem; min-width: 0; }
        .petprofiles-search-row { display: flex; align-items: center; gap: .6rem; min-width: 0; }
        .petprofiles-search-wrap { flex: 1 1 0; min-width: 0; display: flex; align-items: center; gap: .5rem; background: var(--white); border: 1px solid var(--border); border-radius: 999px; padding: .45rem .9rem; }
        .petprofiles-search-wrap svg { color: var(--text-muted); flex-shrink: 0; }
        .petprofiles-search { flex: 1; min-width: 0; width: 100%; box-sizing: border-box; border: none; outline: none; font-size: .88rem; font-family: inherit; background: transparent; color: var(--text); }
        .petprofiles-filter-dropdown-container { position: relative; display: inline-block; flex: 0 0 auto; }
        .petprofiles-dropdown-trigger { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; font-weight: 700; padding: 0.5rem 1rem; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--white); color: var(--teal); cursor: pointer; outline: none; transition: border-color 0.15s, background-color 0.15s; }
        .petprofiles-dropdown-trigger:hover { border-color: var(--teal); background-color: var(--white); }
        .dropdown-arrow-icon { color: var(--text-light); transition: transform 0.2s; }
        .petprofiles-filter-dropdown-container.open .dropdown-arrow-icon { transform: rotate(180deg); }
        .petprofiles-filter-dropdown { position: absolute; right: 0; top: calc(100% + 0.5rem); width: min(250px, calc(100vw - 2rem)); max-width: calc(100vw - 2rem); box-sizing: border-box; background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-md); padding: 1.25rem; z-index: 100; display: flex; flex-direction: column; gap: 1rem; animation: ga-fade 0.15s ease-out; }
        .filter-section { display: flex; flex-direction: column; gap: 0.5rem; }
        .filter-section-title { font-size: 0.75rem; font-weight: 800; color: var(--teal); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.25rem; }
        .filter-option-radio, .filter-option-checkbox { display: flex; align-items: center; gap: 0.6rem; font-size: 0.82rem; color: var(--text); cursor: pointer; user-select: none; }
        .filter-option-radio input[type="radio"], .filter-option-checkbox input[type="checkbox"] { accent-color: var(--teal); cursor: pointer; }
        .filter-divider { height: 1px; background-color: var(--border); margin: 0.25rem 0; }
        .filter-actions { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; margin-top: 0.5rem; }
        .filter-action-btn { flex: 1; padding: 0.45rem; font-size: 0.8rem; font-weight: 700; border-radius: var(--radius-sm); cursor: pointer; font-family: inherit; text-align: center; border: none; transition: background-color 0.15s, color 0.15s; }
        .filter-action-btn.clear { background: transparent; color: var(--text-light); border: 1px solid var(--border); }
        .filter-action-btn.clear:hover { background: var(--cream); color: var(--text); }
        .filter-action-btn.apply { background: var(--teal); color: var(--white); }
        .filter-action-btn.apply:hover { background: var(--teal-light); }
        .petprofiles-list { display: flex; flex-direction: column; gap: .75rem; }
        .petprofile-card { display: flex; align-items: center; gap: .85rem; background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); padding: .85rem 1rem; box-shadow: var(--shadow-sm); transition: box-shadow .2s; }
        .petprofile-card:hover { box-shadow: var(--shadow-md); }
        .petprofile-avatar { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0; }
        .petprofile-info { flex: 1; min-width: 0; }
        .petprofile-name { font-size: .95rem; font-weight: 700; color: var(--teal); }
        .petprofile-meta { font-size: .78rem; color: var(--text-muted); margin-top: .1rem; }
        .petprofile-owner { font-size: .78rem; color: var(--text-light); margin-top: .1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .petprofile-view-btn { flex-shrink: 0; padding: .4rem .85rem; background: var(--teal); color: var(--white); border: none; border-radius: 999px; font-size: .78rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background .2s; white-space: nowrap; }
        .petprofile-view-btn:hover { background: var(--teal-light); }

        /* ── Status Select Options ── */
        .status-select-wrapper { display: inline-flex; align-items: center; position: relative; border-radius: 999px; padding: 0.35rem 0.75rem; font-size: 0.75rem; font-weight: 700; text-transform: capitalize; letter-spacing: 0.3px; }
        .status-select-trigger { display: inline-flex; align-items: center; gap: 0.4rem; appearance: none; background: transparent; border: none; font-weight: inherit; font-size: inherit; color: inherit; font-family: inherit; cursor: pointer; outline: none; padding: 0; }
        .status-select-icon { flex-shrink: 0; pointer-events: none; transition: transform .2s ease; }
        .status-select-wrapper.open .status-select-icon { transform: rotate(180deg); }
        .status-pending { background-color: #fff8e1; color: #f57f17; }
        .status-in-progress { background-color: #e3f2fd; color: #1565c0; }
        .status-completed { background-color: #e6f6e8; color: #2e7d32; }
        .status-select-menu {
          position: absolute;
          left: 0;
          top: calc(100% + .4rem);
          min-width: 140px;
          margin: 0;
          padding: .4rem;
          list-style: none;
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-md);
          z-index: 100;
          animation: ga-fade .15s ease-out;
        }
        .status-select-option {
          display: block;
          width: 100%;
          text-align: left;
          padding: .5rem .7rem;
          border: none;
          border-radius: var(--radius-sm);
          font-size: .75rem;
          font-weight: 600;
          text-transform: capitalize;
          letter-spacing: .3px;
          font-family: inherit;
          cursor: pointer;
          background: transparent;
          transition: background .15s ease;
        }
        .status-select-option:hover { font-weight: 800; }
        .status-select-trigger:disabled { cursor: default; opacity: 0.85; }
        .status-select-option.status-option-pending      { color: #f57f17; }
        .status-select-option.status-option-in-progress  { color: #1565c0; }
        .status-select-option.status-option-completed    { color: #2e7d32; }
        .status-select-option.status-option-pending:hover,
        .status-select-option.status-option-pending.selected      { background: #fff8e1; }
        .status-select-option.status-option-in-progress:hover,
        .status-select-option.status-option-in-progress.selected  { background: #e3f2fd; }
        .status-select-option.status-option-completed:hover,
        .status-select-option.status-option-completed.selected    { background: #e6f6e8; }

        /* ── Pet Profiles Details Modal ── */
        .pet-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: ga-fade .2s ease; }
        .pet-modal-content { background: var(--white); width: 100%; max-width: 600px; max-height: 90vh; border-radius: var(--radius-md); overflow: hidden; position: relative; display: flex; flex-direction: column; }
        /* The rounded box clips; this inner layer scrolls, so the scrollbar sits
           inside the curved edges (inset from them) instead of squaring them off */
        /* scrollbar-color/width reset: the page's main area sets a beige
           scrollbar-color that this inherits, and in Chrome that switches off the
           ::-webkit-scrollbar styling below (rounded thumb, no arrow buttons) */
        .pet-modal-scroll { flex: 1; min-height: 0; overflow-y: auto; margin: 6px 4px 6px 0; scrollbar-color: auto; scrollbar-width: auto; }
        @supports not selector(::-webkit-scrollbar) { .pet-modal-scroll { scrollbar-width: thin; scrollbar-color: #c9c9c9 transparent; } }
        .pet-modal-scroll::-webkit-scrollbar { width: 8px; }
        .pet-modal-scroll::-webkit-scrollbar-track { background: transparent; margin: calc(var(--radius-md) - 6px) 0; }
        .pet-modal-scroll::-webkit-scrollbar-thumb { background: #c9c9c9; border-radius: 999px; border: 2px solid var(--white); }
        .pet-modal-scroll::-webkit-scrollbar-thumb:hover { background: #a8a8a8; }
        .pet-modal-close { position: absolute; top: 0.75rem; right: 0.75rem; background: none; color: #666; border: none; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; font-size: 1.25rem; font-weight: 900; line-height: 1; transition: color 0.2s; padding: 0; }
        .pet-modal-close:hover { color: #111; }
        .pet-modal-header { display: flex; align-items: flex-start; gap: 1rem; padding: 1.25rem 1.5rem; padding-right: 3rem; border-bottom: 1px solid var(--border); }
        .pet-modal-avatar { width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; flex-shrink: 0; overflow: hidden; }
        .pet-modal-title { margin: 0; font-size: 1.1rem; font-weight: 700; color: var(--teal); word-break: break-all; }
        .pet-modal-subtitle { margin: 0.25rem 0 0.6rem; font-size: 0.85rem; color: var(--text-light); }
        /* QR sits on the right of the header, caption under it */
        .pet-modal-qr-row { display: flex; flex-direction: column; align-items: center; gap: 0.3rem; flex-shrink: 0; margin-right: 0.75rem; }
        .pet-modal-qr { width: 60px; height: 60px; border-radius: 6px; border: 1px solid #e0e0e0; display: flex; flex-direction: column; align-items: center; justify-content: center; flex-shrink: 0; overflow: hidden; background: #fff; gap: 0.15rem; }
        .pet-modal-qr--placeholder { background: #f9f9f9; }
        .pet-modal-qr-label { font-size: 0.6rem; color: #aaa; font-weight: 600; text-transform: uppercase; letter-spacing: 0.3px; }
        .pet-modal-qr-caption { font-size: 0.75rem; color: var(--text-light); font-weight: 500; }
        .pet-modal-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .pet-modal-section-title { margin: 0 0 1rem; font-size: 0.85rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .pet-modal-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .pet-modal-field label { font-size: 0.8rem; font-weight: 600; color: var(--teal); }
        .pet-modal-field input { padding: 0.6rem 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--text); background: var(--white); outline: none; transition: border-color 0.2s; }
        .pet-modal-field input:focus { border-color: var(--teal); }

        /* ── responsive breakpoints ── */
        @media (max-width: 1024px) and (min-width: 641px) {
          .grommer-metrics { grid-template-columns: repeat(3, 1fr); }
        }
        /* Schedule as cards on phones; the table stays on wider screens */
        .ga-schedule-cards { display: none; }
        @media (max-width: 640px) {
          .grommer-metrics { grid-template-columns: repeat(3, 1fr); gap: .6rem; margin-bottom: 1rem; }
          .grommer-metrics .metric-card { flex-direction: column; align-items: flex-start; gap: .5rem; padding: .8rem; }
          .grommer-metrics .metric-card__icon { width: 34px; height: 34px; }
          .grommer-metrics .metric-card__icon svg, .grommer-metrics .metric-card__image { width: 18px !important; height: 18px !important; }
          .grommer-metrics .metric-card__value { font-size: 1.35rem; }
          .grommer-metrics .metric-card__label { font-size: .74rem; }
          .ga-schedule-table { display: none; }
          .ga-schedule-cards { display: flex; flex-direction: column; gap: .65rem; }
          .ga-sched-card { border: 1px solid var(--border); border-radius: 12px; padding: .75rem .85rem; display: flex; align-items: center; gap: .75rem; background: var(--white); }
          .ga-sched-card__info { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: .15rem; }
          .ga-sched-card__time { font-size: .78rem; font-weight: 700; color: var(--text-muted); }
          .ga-sched-card__pet { font-size: 1rem; font-weight: 700; color: var(--teal); }
          .ga-sched-card__meta { font-size: .8rem; color: var(--text-light); overflow-wrap: anywhere; }
          .ga-sched-card__side { flex-shrink: 0; display: flex; flex-direction: column; align-items: stretch; gap: .45rem; }
          .ga-sched-card__side .status-badge { align-self: stretch; justify-content: center; text-align: center; }
          .ga-sched-card .ga-view-details-btn { min-height: 36px; padding: .4rem .8rem; text-align: center; white-space: nowrap; }
        }
        @media (max-width: 768px) {
          .grommer-grid    { grid-template-columns: 1fr; }
          .petprofile-view-btn { padding: .35rem .65rem; font-size: .72rem; }
        }
        @media (max-width: 480px) {
          .records-table th, .records-table td { padding: .6rem .85rem; }
          .pet-modal-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── Booking Details Modal ── */}
      {detailsBooking && (
        <div className="pet-modal-overlay" onClick={() => setDetailsBooking(null)}>
          <div className="pet-modal-content" style={{ maxWidth: isGroomer && detailsBooking.type === 'grooming' ? '640px' : '460px' }} onClick={e => e.stopPropagation()}>
            <button className="pet-modal-close" onClick={() => setDetailsBooking(null)}>✕</button>
            <div className="pet-modal-scroll">
            <div className="pet-modal-header">
              <div>
                <h3 className="pet-modal-title">{officialServiceName(detailsBooking)}</h3>
                <p className="pet-modal-subtitle">
                  {detailsBooking.pet} • {detailsBooking.customer}
                </p>
              </div>
            </div>
            <div className="ga-booking-modal-body">
              <div className="ga-booking-modal-grid">
                <div className="ga-booking-modal-field">
                  <span className="ga-booking-modal-field-label">Time</span>
                  <span>{detailsBooking.time}</span>
                </div>
                <div className="ga-booking-modal-field">
                  <span className="ga-booking-modal-field-label">Status</span>
                  <span>{detailsBooking.status === 'Checked Out' ? 'Completed' : detailsBooking.status}</span>
                </div>
              </div>
              <div className="ga-booking-modal-addons">
                <span style={{ fontSize: '.75rem', fontWeight: 700, color: 'var(--teal)', textTransform: 'uppercase', letterSpacing: '.4px' }}>
                  Add-ons & Specifications
                </span>
                {detailsBooking.addOns && detailsBooking.addOns.length > 0 ? (
                  <ul>
                    {detailsBooking.addOns.map((addOn) => (
                      <li key={addOn}>{addOn}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="ga-booking-modal-empty">No add-ons availed for this booking.</p>
                )}
              </div>

              {isGroomer && detailsBooking.type === 'grooming' && (
                <div className="ga-booking-modal-addons">
                  <GroomingNotesPanel
                    pet={findPetForBooking(detailsBooking)}
                    booking={detailsBooking}
                    upcoming={groomingScheduleFor(detailsBooking)}
                    userName={userName}
                    role={role}
                    token={token}
                  />
                </div>
              )}

            </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Dashboard Tab ── */}
      {activeTab === 'Dashboard' && (
        <div className="ga-section">
          <div className="grommer-metrics">
            <MetricCard
              label="In Progress"
              value={inProgress}
              iconType="node"
              icon={<Activity size={22} strokeWidth={2.2} />}
              iconColor="blue"
            />
            <MetricCard
              label="Pending"
              value={pending}
              iconType="image"
              iconSrc="/pending.png"
              iconAlt="Pending"
              iconColor="amber"
            />
            <MetricCard
              label="Completed"
              value={completed}
              iconType="image"
              iconSrc="/completed.png"
              iconAlt="Completed"
              iconColor="green"
            />
          </div>

          <DashboardCard title="My Schedule">
            <div className="ga-schedule-cards">
              {myBookings.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-muted)', margin: '.5rem 0' }}>No bookings today.</p>}
              {myBookings.map((item) => (
                <div key={item.id} className="ga-sched-card">
                  <div className="ga-sched-card__info">
                    <span className="ga-sched-card__time">{item.time}</span>
                    <span className="ga-sched-card__pet">{item.pet}</span>
                    <span className="ga-sched-card__meta">{officialServiceName(item)} · {item.customer}</span>
                  </div>
                  <div className="ga-sched-card__side">
                    <StatusBadge status={item.status === 'Checked Out' ? 'Completed' : item.status} />
                    <button type="button" className="ga-view-details-btn" onClick={() => setDetailsBooking(item)}>View Details</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="ga-schedule-table">
              <DashboardTable
                columns={['Time', 'Service', 'Pet', 'Customer', 'Status']}
                data={myBookings}
                renderRow={(item) => (
                  <>
                    <td>{item.time}</td>
                    <td>{officialServiceName(item)}</td>
                    <td>{item.pet}</td>
                    <td>{item.customer}</td>
                    <td>
                      <div className="ga-status-cell">
                        <StatusBadge status={item.status === 'Checked Out' ? 'Completed' : item.status} />
                        <button type="button" className="ga-view-details-btn" onClick={() => setDetailsBooking(item)}>
                          View Details
                        </button>
                      </div>
                    </td>
                  </>
                )}
              />
            </div>
          </DashboardCard>

          <div className="grommer-grid" style={{ marginTop: '1.5rem' }}>
            <DashboardCard title="Live Update Tasks" className="dashboard-card--fixed-list">
              {liveSessions.length === 0
                ? <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>No pets are checked in right now.</p>
                : liveSessions.map((booking) => (
                  <div key={booking.id} className="ga-live-task">
                    <div>
                      <span className="ga-live-task__pet">{booking.pet}</span>
                      <span className="ga-live-task__meta">{officialServiceName(booking)} · {booking.customer}</span>
                    </div>
                    <button type="button" className="ga-live-task__button" onClick={() => setActiveTab('Live Updates')}>
                      Open
                    </button>
                  </div>
                ))}
            </DashboardCard>

            <DashboardCard title={isGroomer ? 'Grooming Supplies' : 'Pet Care Supplies'} className="dashboard-card--fixed-list">
            {suppliesInventory.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>No supplies found.</p>
            ) : (
              <div className="ga-inventory-list">
                {paginatedSupplies.map((item) => {
                  const rawStatus = getInventoryStatus(item)
                  const statusKey = rawStatus.toLowerCase().replaceAll(' ', '-')
                  let icon = '!'
                  if (statusKey === 'in-stock') icon = '✓'
                  else if (statusKey === 'out-of-stock') icon = '✕'
                  return (
                    <div key={item.id} className="ga-inventory-item">
                      <div className={`ga-inventory-icon ${statusKey}`}>{icon}</div>
                      <span className="ga-inventory-name">
                        {item.name}
                        {statusKey !== 'in-stock' && (
                          <span className={`ga-inv-alert-tag ${statusKey}`}>
                            {statusKey === 'low-stock' ? 'Low stock alert' : 'Out of stock'}
                          </span>
                        )}
                      </span>
                      <span className={`ga-inv-qty ${statusKey}`}>{formatStock(item.stock, item.unit)}</span>
                    </div>
                  )
                })}
              </div>
            )}
            {totalSuppliesPages > 1 && (
              <div className="records-pagination" aria-label="Pet care supply pages">
                <button
                  className="records-pagination__btn"
                  type="button"
                  disabled={clampedSuppliesPage === 1}
                  onClick={() => setSuppliesPage((page) => Math.max(1, page - 1))}
                  aria-label="Previous supplies page"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <span className="records-pagination__label">{clampedSuppliesPage} of {totalSuppliesPages}</span>
                <button
                  className="records-pagination__btn"
                  type="button"
                  disabled={clampedSuppliesPage >= totalSuppliesPages}
                  onClick={() => setSuppliesPage((page) => Math.min(totalSuppliesPages, page + 1))}
                  aria-label="Next supplies page"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              </div>
            )}
            </DashboardCard>
          </div>
        </div>
      )}

      {/* ── Schedule Tab ── */}
      {activeTab === 'Schedule' && (
        <div className="ga-section">
          <ScheduleView
            isGroomer={isGroomer}
            userName={userName}
            token={token}
            bookings={myAllBookings}
            bookingsLoading={apiMyAllBookingsLoading}
            bookingsError={apiMyAllBookingsError}
            onRetryBookings={refetchStaffBookings}
            onOpenLiveUpdates={() => setActiveTab('Live Updates')}
          />
        </div>
      )}

      {/* ── Inventory Tab ── */}
      {activeTab === 'Inventory' && (
        <div className="ga-section">
          {token && inventoryLoading ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>Loading inventory…</p>
          ) : isGroomer
            ? <GroomerInventoryView userName={userName} role={role} token={token} inventory={effectiveInventory} onAdjustInventoryStock={onAdjustInventoryStock} onUpdateInventoryItem={onUpdateInventoryItem} />
            : <AttendantInventoryView token={token} isGroomer={isGroomer} inventory={effectiveInventory} userName={userName} onUpdateInventoryItem={onUpdateInventoryItem} />}
        </div>
      )}

      {/* ── Facility Care Tab (view + mark done; editing is front desk / manager) ── */}
      {activeTab === 'Facility Care' && (
        <div className="ga-section">
          <FacilityCarePage role={isGroomer ? 'pet_groomer' : 'pet_attendant'} userName={userName} token={token} />
        </div>
      )}

      {/* ── Scanner Tab ── */}
      {activeTab === 'Scanner' && (
        <div className="ga-section">
          <div className="ga-scanner-toggle-wrap">
            <div className="ga-scanner-toggle">
              <button
                type="button"
                className={`ga-scanner-toggle-btn ${scanMode === 'pet' ? 'active' : ''}`}
                aria-pressed={scanMode === 'pet'}
                onClick={() => { setScanMode('pet'); saveScannerMode('pet'); handleScanReset(); }}
              >
                <QrCode size={16} strokeWidth={2} />
                QR Scanner - Pet Data
              </button>
              <button
                type="button"
                className={`ga-scanner-toggle-btn ${scanMode === 'product' ? 'active' : ''}`}
                aria-pressed={scanMode === 'product'}
                onClick={() => { setScanMode('product'); saveScannerMode('product'); handleScanReset(); }}
              >
                <Package size={16} strokeWidth={2} />
                Barcode Scanner - Product Inventory
              </button>
              <button
                type="button"
                className={`ga-scanner-toggle-btn ${scanMode === 'kennel' ? 'active' : ''}`}
                aria-pressed={scanMode === 'kennel'}
                onClick={() => { setScanMode('kennel'); saveScannerMode('kennel'); handleScanReset(); }}
              >
                <QrCode size={16} strokeWidth={2} />
                Kennel Scanner
              </button>
            </div>
          </div>

          <hr className="ga-scanner-divider" />

          {/* Camera + scan UI — hidden once a result (success, failure, or info) is in */}
          {!scanError && !scannedPet && !successMessage && !kennelInfo && (
            <DashboardCard title={SCANNER_TITLE[scanMode] || "Product Barcode Scanner"} className="ga-scanner-card">
              {scanMode === 'product' ? (
                <BarcodeScannerView
                  key={scannerKey}
                  autoStart={scannerKey > 0}
                  onScanSuccess={handleProductScanSuccess}
                />
              ) : (
                <QRScannerView
                  key={scannerKey}
                  autoStart={scannerKey > 0}
                  onScanSuccess={scanMode === 'kennel' ? handleKennelScanSuccess : handleScanSuccess}
                  subject={scanMode === 'kennel' ? 'kennel' : 'pet'}
                />
              )}
            </DashboardCard>
          )}

          {/* Unified scan result — one message, one Scan Again button */}
          {(scanError || scannedPet || successMessage || kennelInfo) && (
            <DashboardCard className="ga-scanner-card">
              <div className="ga-scan-result">
                <div className={`ga-scan-result-icon ${scanError ? 'error' : kennelInfo ? 'info' : 'success'}`}>
                  {scanError ? (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  ) : kennelInfo ? (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                  ) : (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </div>
                <p className={`ga-scan-result-title ${scanError ? 'error' : kennelInfo ? 'info' : 'success'}`}>
                  {(() => {
                    if (kennelInfo) return 'Kennel Not Occupied'
                    const subject = scanMode === 'product' ? 'Barcode' : 'QR'
                    const outcome = scanError ? 'Detection Failed!' : 'Detected Successfully!'
                    return `${subject} ${outcome}`
                  })()}
                </p>

                {(() => {
                  if (scanError) {
                    return <p className="ga-scan-result-msg">{scanError}</p>
                  }
                  if (kennelInfo) {
                    return <p className="ga-scan-result-msg">{kennelInfo}</p>
                  }
                  if (scannedPet) {
                    return (
                      <div className="ga-scan-result-pet">
                        <div className="ga-scan-result-pet-avatar" style={scannedPet.image ? {} : getPetTypeStyle(scannedPet.type)}>
                          {scannedPet.image
                            ? <img src={scannedPet.image} alt="Pet" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                            : <PetIcon type={scannedPet.type} breed={scannedPet.breed} size={28} />
                          }
                        </div>
                        <div className="ga-scan-result-pet-info">
                          <p className="ga-scan-result-pet-name">{scannedPet.name}</p>
                          <p className="ga-scan-result-pet-line">Pet ID: {scannedPet.id}</p>
                          <p className="ga-scan-result-pet-line">Owner: {scannedPet.ownerName || '—'}</p>
                          <p className="ga-scan-result-pet-line">Status: {getPetStatus(scannedPet)}</p>
                        </div>
                      </div>
                    )
                  }
                  return <p className="ga-scan-result-msg">{successMessage}</p>
                })()}

                {scannedPet && (
                  <button type="button" className="ga-scan-result-toggle" onClick={() => setShowFullProfile(v => !v)}>
                    {showFullProfile ? 'Hide Full Profile' : 'View Full Profile'}
                  </button>
                )}

                <button className="scanner-btn" onClick={handleScanReset}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                  </svg>
                  Scan Again
                </button>
              </div>
            </DashboardCard>
          )}

          {/* Active kennel + activity log */}
          {activeKennel && (
            <DashboardCard title={`Kennel ${activeKennel.kennel_id || ''}`}>
              <form onSubmit={handleLogActivity} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1rem' }}>
                {activeKennel.pet ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0.75rem', background: 'var(--surface-alt, #f7f7f7)', borderRadius: '8px' }}>
                    <p style={{ margin: 0, fontWeight: 600 }}>{activeKennel.pet.name}</p>
                    <p style={{ margin: 0, color: 'var(--text-light, #666)', fontSize: '0.85rem' }}>Owner: {activeKennel.pet.owner_name || 'Unknown'}</p>
                    {activeKennel.booking_id && (
                      <p style={{ margin: 0, color: 'var(--text-light, #666)', fontSize: '0.85rem' }}>Booking: {activeKennel.booking_id}</p>
                    )}
                    <p style={{ margin: 0, color: 'var(--text-light, #666)', fontSize: '0.85rem' }}>Status: {activeKennel.current_status || 'unknown'}</p>
                  </div>
                ) : (
                  <p style={{ margin: 0, color: 'var(--text-light, #666)', fontSize: '0.9rem' }}>
                    No pet currently assigned to this kennel.
                  </p>
                )}
                <input
                  type="text"
                  placeholder="Activity type (e.g. Walk, Feeding, Medication)"
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value)}
                  style={{ padding: '0.65rem 0.9rem', border: '1px solid #d0d0d0', borderRadius: '8px', fontFamily: 'inherit', fontSize: '0.95rem' }}
                />
                <textarea
                  placeholder="Notes (optional)"
                  rows={3}
                  value={activityNotes}
                  onChange={(e) => setActivityNotes(e.target.value)}
                  style={{ padding: '0.65rem 0.9rem', border: '1px solid #d0d0d0', borderRadius: '8px', fontFamily: 'inherit', fontSize: '0.95rem', resize: 'vertical' }}
                />
                {activityLogSuccess && (
                  <p style={{ margin: 0, color: 'var(--good, #2e7d52)', fontSize: '0.9rem', fontWeight: 600 }}>{activityLogSuccess}</p>
                )}
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="submit" className="scanner-btn" disabled={activityLoading}>
                    {activityLoading ? 'Logging…' : 'Log Activity'}
                  </button>
                  <button type="button" className="scanner-btn" onClick={() => { setActiveKennel(null); setActivityLogSuccess('') }}>
                    Clear Kennel
                  </button>
                </div>
              </form>
            </DashboardCard>
          )}

          {/* Expanded pet profile — shown via "View Full Profile" */}
          {scannedPet && showFullProfile && (
            <div className="scanned-pet-wrap">
              <div className="scanned-pet-body">

                {/* Physical & Health */}
                <div>
                  <p className="scanned-pet-section-title">Physical &amp; Health Records</p>
                  <div className="scanned-pet-grid">
                    {[
                      { label: 'Pet Name',             value: scannedPet.name },
                      { label: 'Breed',                value: scannedPet.breed },
                      { label: 'Birthdate',            value: scannedPet.birthdate },
                      { label: 'Age',                  value: getPetAge(scannedPet) },
                      { label: 'Sex',                  value: scannedPet.sex },
                      { label: 'Weight',               value: formatPetWeight(resolveLatestWeight(scannedPetWeighIn, scannedPet)?.weightKg ?? scannedPet.weight) },
                      { label: 'Vaccination Records',  value: scannedPet.vaccinationRecords },
                      { label: 'Dietary Restrictions', value: scannedPet.dietaryRestrictions },
                      { label: 'Allergies',            value: scannedPet.allergies },
                      { label: 'Disability',           value: scannedPet.disability },
                      { label: 'Medications',          value: scannedPet.medications },
                    ].map(({ label, value }) => (
                      <div key={label} className="scanned-pet-field">
                        <label>{label}</label>
                        <input type="text" readOnly value={value || '—'} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Behavioural */}
                <div>
                  <p className="scanned-pet-section-title">Behavioural &amp; Conflict-Aware</p>
                  <div className="scanned-pet-grid">
                    {[
                      { label: 'Temperament',       value: scannedPet.temperament },
                      { label: 'Triggers',          value: scannedPet.triggers },
                      { label: 'Social Preference', value: scannedPet.socialPreference },
                      { label: 'Compatibility',     value: scannedPet.compatibility },
                    ].map(({ label, value }) => (
                      <div key={label} className="scanned-pet-field">
                        <label>{label}</label>
                        <input type="text" readOnly value={value || '—'} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Details */}
                <div>
                  <p className="scanned-pet-section-title">Contact Details</p>
                  <div className="scanned-pet-grid">
                    {[
                      { label: "Owner's Name", value: scannedPet.ownerName },
                      { label: 'Contact No.',  value: scannedPet.contactNo },
                    ].map(({ label, value }) => (
                      <div key={label} className="scanned-pet-field">
                        <label>{label}</label>
                        <input type="text" readOnly value={value || '—'} />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Appointments Tab: read-only details & client requests, one at a time ── */}
      {activeTab === 'Appointments' && (
        <div className="ga-section">
          <AppointmentsView
            appointments={myAllBookings}
            isGroomer={isGroomer}
            findPet={findPetForBooking}
            token={token}
            loading={apiMyAllBookingsLoading}
            error={apiMyAllBookingsError}
            onRetry={refetchStaffBookings}
          />
        </div>
      )}

      {/* ── Live Updates Tab: photos/videos of currently checked-in pets ── */}
      {activeTab === 'Live Updates' && (
        <div className="ga-section">
          <LiveUpdatesView appointments={myAllBookings} isGroomer={isGroomer} userName={userName} currentUserId={userId} role={role} token={token} focusTarget={activeTab === 'Live Updates' ? focusTarget : null} />
        </div>
      )}

      {/* ── SOP Checklist Tab ── */}
      {activeTab === 'SOP Checklist' && (
        <div className="ga-section">
          <SopChecklistPage sopRole={isGroomer ? 'pet_groomer' : 'pet_attendant'} userName={userName} role={role} token={token} />
        </div>
      )}

      {/* ── Records Tab ── */}
      {activeTab === 'Records' && (
        <div className="ga-section">
          <RecordsView token={token} />
        </div>
      )}

      {/* ── Pet Profiles Tab ── */}
      {activeTab === 'Pet Profiles' && (
        <div className="ga-section">
          {token && petProfilesLoading ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>Loading pet profiles…</p>
          ) : (
            <PetProfilesView pets={token ? (apiPetProfiles || petProfiles) : petProfiles} isGroomer={isGroomer} userName={userName} role={role} token={token} />
          )}
        </div>
      )}

      {/* ── Settings Tab ── */}
      {activeTab === 'Settings' && (
        <div className="ga-section">
          <InlineSettings token={token} userName={userName} userEmail={userEmail} userPhone={userPhone} userCountry={userCountry} memberSince={memberSince} role={role} onUpdateProfile={onUpdateProfile} />
        </div>
      )}
    </SidebarLayout>
  )
}

export default GrommerAttendantView