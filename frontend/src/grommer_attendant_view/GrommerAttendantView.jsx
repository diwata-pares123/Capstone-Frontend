import { useState, useRef, useEffect, useCallback } from 'react'
import jsQR from 'jsqr'
import { BrowserMultiFormatReader, BarcodeFormat, DecodeHintType } from '@zxing/library'
import { PetIcon, getPetColor, getPetTypeStyle, formatPetAge } from '../utils/petIcons.jsx'
import { QrCode } from 'lucide-react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import { bookings, tasks as initialTasks } from '../data/dashboardData.js'
import { demoPets } from '../data/petData.js'
import { getInventoryStatus } from '../data/inventoryData.js'
import { scanBarcode } from '../services/posService.js'
import { scanKennel, logActivity } from '../services/trackingService.js'
import { logAuditEvent } from '../utils/auditLog.js'

/* ─── static data for tabs ─── */
const appointments = [
  { serviceId: 'PG-350', petName: 'Choco', status: 'In Progress', date: 'April 5, 2026' },
  { serviceId: 'PG-351', petName: 'Chuu',  status: 'In Progress', date: 'April 12, 2026' },
  { serviceId: 'PG-352', petName: 'Kirby', status: 'Pending',     date: 'April 18, 2026' },
  { serviceId: 'PG-353', petName: 'Mochi', status: 'Completed',   date: 'April 22, 2026' },
  { serviceId: 'PG-354', petName: 'Oreo',  status: 'Pending',     date: 'April 28, 2026' },
  { serviceId: 'PG-355', petName: 'Lily',  status: 'Pending',     date: 'May 3, 2026' },
  { serviceId: 'PG-356', petName: 'Snow',  status: 'Pending',     date: 'May 9, 2026' },
  { serviceId: 'PG-357', petName: 'Max',   status: 'Completed',   date: 'May 15, 2026' },
  { serviceId: 'PG-358', petName: 'Bella', status: 'In Progress', date: 'May 21, 2026' },
  { serviceId: 'PG-359', petName: 'Coco',  status: 'Pending',     date: 'May 27, 2026' },
  { serviceId: 'PG-360', petName: 'Rocky', status: 'Completed',   date: 'June 2, 2026' },
  { serviceId: 'PG-361', petName: 'Luna',  status: 'In Progress', date: 'June 8, 2026' },
]

const canonicalBella = demoPets.find((p) => p.name === 'Bella')

const petProfiles = [
  {
    id: canonicalBella.id,
    name: canonicalBella.name,
    owner: `Pet Owner: ${canonicalBella.ownerName}`,
    breed: canonicalBella.breed,
    age: canonicalBella.age,
    color: '#c9a96e',
    type: canonicalBella.type,
    status: 'Checked In',
    missingQr: false,
    missingVax: false,
  },
  { id: 2, name: 'Kimchi', owner: 'Pet Owner: Mhae Regaliza',  breed: 'Poodle',      age: '3 years old', color: '#0b3c3f', type: 'Dog', status: 'Upcoming Stay', missingQr: true, missingVax: false },
  { id: 3, name: 'Buddy',  owner: 'Pet Owner: Trish Morgan',   breed: 'Husky',       age: '4 years old', color: '#164f52', type: 'Dog', status: 'Inactive', missingQr: false, missingVax: false },
  { id: 4, name: 'Snow',   owner: 'Pet Owner: Sasha Cruz',     breed: 'Persian Cat', age: '1 year old',  color: '#8a9bb0', type: 'Cat', status: 'Checked In', missingQr: false, missingVax: true },
  { id: 5, name: 'Mocha',  owner: 'Pet Owner: Jun Hernandez',  breed: 'Corgi',       age: '5 years old', color: '#b87333', type: 'Dog', status: 'Upcoming Stay', missingQr: false, missingVax: false },
  { id: 6, name: 'Spike',  owner: 'Pet Owner: Levi Dela Cruz', breed: 'Dalmatian',   age: '3 years old', color: '#333333', type: 'Dog', status: 'Checked In', missingQr: true, missingVax: true },
  { id: 7, name: 'Leon',   owner: 'Pet Owner: Tony Bernardo',  breed: 'Maine Coon',  age: '2 years old', color: '#6b4f3a', type: 'Cat', status: 'Inactive', missingQr: false, missingVax: false },
]

/* ─── Tab nav icons ─── */
const TAB_ICONS = {
  Dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Scanner: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M 8 4 H 6 C 4.895 4 4 4.895 4 6 V 8" />
      <path d="M 16 4 H 18 C 19.105 4 20 4.895 20 6 V 8" />
      <path d="M 8 20 H 6 C 4.895 20 4 19.105 4 18 V 16" />
      <path d="M 16 20 H 18 C 19.105 20 20 19.105 20 18 V 16" />
      <path d="M 4 12 H 20" />
    </svg>
  ),
  Records: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="16" y2="17" />
    </svg>
  ),
  'Pet Profiles': (
    <img
      src="/pet-logo.png"
      alt=""
      style={{
        width: '22px',
        height: '22px',
        objectFit: 'contain',
        display: 'block',
        filter: 'brightness(0) invert(1)',
      }}
    />
  ),
  Settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  ),
}

/* ─── Real camera QR Scanner component ─── */
const QRScannerView = ({ onScanSuccess, onScanError }) => {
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

  const reset = () => {
    setStatus('idle')
    setErrorMsg('')
    setTorchOn(false)
    if (onScanError) onScanError(null) // clear any error in parent
  }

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
          <p className="scanner-hint">Ready to scan</p>
          <p className="scanner-sub">Point camera at a pet&apos;s QR code</p>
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
          <p className="scanner-sub">Hold the pet QR code steady in frame</p>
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
            <span className="scanner-btn-spinner" />
            Waiting for permission…
          </button>
        )}

        {status === 'found' && (
          <button className="scanner-btn" onClick={() => { reset(); startCamera() }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            Scan Again
          </button>
        )}
      </div>
    </div>
  )
}

/* ─── Real camera Barcode Scanner component ─── */
const BarcodeScannerView = ({ onScanSuccess, onScanError }) => {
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
        ? devices.find(d => d.label.toLowerCase().includes('back'))?.deviceId || devices[devices.length - 1].deviceId 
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

  const reset = () => {
    setStatus('idle')
    setErrorMsg('')
    if (onScanError) onScanError(null)
  }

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
          <p className="scanner-hint">Ready to scan product</p>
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
            <span className="scanner-btn-spinner" />
            Waiting for permission…
          </button>
        )}

        {status === 'found' && (
          <button className="scanner-btn" onClick={() => { reset(); startCamera() }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            Scan Again
          </button>
        )}
      </div>
    </div>
  )
}

/* ─── Records tab ─── */
const RecordsView = ({ role, userName }) => {
  const [filter, setFilter] = useState('All')
  const [recordsList, setRecordsList] = useState(appointments)
  const months = ['All', 'April 2026', 'May 2026', 'June 2026']
  const filtered = filter === 'All'
    ? recordsList
    : recordsList.filter(a => a.date && a.date.includes(filter.split(' ')[0]) && a.date.includes(filter.split(' ')[1]))

  const handleStatusChange = (serviceId, newStatus) => {
    const record = recordsList.find(r => r.serviceId === serviceId)
    setRecordsList(prev => prev.map(r => r.serviceId === serviceId ? { ...r, status: newStatus } : r))
    if (record) {
      logAuditEvent({
        role,
        actor: userName,
        module: 'Records',
        action: `Updated service status to ${newStatus}`,
        details: `${record.serviceId} — ${record.petName}`,
      })
    }
  }

  return (
    <div className="records-view">
      <div className="records-header">
        <h2 className="records-section-title">Appointments</h2>
        <select
          className="records-filter"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          {months.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>
      <div className="records-table-wrap">
        <table className="records-table">
          <thead>
            <tr>
              <th>Service ID</th>
              <th>Pet Name</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={i}>
                <td className="records-id">{row.serviceId}</td>
                <td>{row.petName}</td>
                <td className="records-date">{row.date}</td>
                <td>
                  <div className={`status-select-wrapper status-${row.status.replace(/\s+/g, '-').toLowerCase()}`}>
                    <select
                      value={row.status}
                      onChange={e => handleStatusChange(row.serviceId, e.target.value)}
                      className="status-select"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <svg className="status-select-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ─── Pet Profiles tab ─── */
const PetProfilesView = () => {
  const [search, setSearch] = useState('')
  const [selectedPet, setSelectedPet] = useState(null)

  const [filterOpen, setFilterOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Active filter state
  const [activeSort, setActiveSort] = useState('Newest Added')
  const [activeStatusFilters, setActiveStatusFilters] = useState({
    checkedIn: false,
    upcomingStay: false,
    inactive: false
  })
  const [activeAttentionFilters, setActiveAttentionFilters] = useState({
    missingQr: false,
    missingVax: false
  })

  // Temporary filter state (inside dropdown inputs)
  const [tempSort, setTempSort] = useState('Newest Added')
  const [tempStatusFilters, setTempStatusFilters] = useState({
    checkedIn: false,
    upcomingStay: false,
    inactive: false
  })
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
    setActiveStatusFilters({ ...tempStatusFilters })
    setActiveAttentionFilters({ ...tempAttentionFilters })
    setFilterOpen(false)
  }

  const handleClear = () => {
    const defaultSort = 'Newest Added'
    const defaultStatus = { checkedIn: false, upcomingStay: false, inactive: false }
    const defaultAttention = { missingQr: false, missingVax: false }

    setTempSort(defaultSort)
    setTempStatusFilters({ ...defaultStatus })
    setTempAttentionFilters({ ...defaultAttention })

    setActiveSort(defaultSort)
    setActiveStatusFilters({ ...defaultStatus })
    setActiveAttentionFilters({ ...defaultAttention })
    setFilterOpen(false)
  }

  // Filtering and sorting logic
  const filtered = petProfiles
    .filter(p => {
      // Search text filter
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                            p.owner.toLowerCase().includes(search.toLowerCase())
      if (!matchesSearch) return false

      // Status filters
      const hasStatusFilter = activeStatusFilters.checkedIn || activeStatusFilters.upcomingStay || activeStatusFilters.inactive
      if (hasStatusFilter) {
        let matchesStatus = false
        if (activeStatusFilters.checkedIn && p.status === 'Checked In') matchesStatus = true
        if (activeStatusFilters.upcomingStay && p.status === 'Upcoming Stay') matchesStatus = true
        if (activeStatusFilters.inactive && p.status === 'Inactive') matchesStatus = true
        if (!matchesStatus) return false
      }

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
            Filters
            <svg className="dropdown-arrow-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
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
                  />
                  Pet Name (A-Z)
                </label>
                <label className="filter-option-radio">
                  <input
                    type="radio"
                    name="sortBy"
                    value="Pet Name (Z-A)"
                    checked={tempSort === 'Pet Name (Z-A)'}
                    onChange={() => setTempSort('Pet Name (Z-A)')}
                  />
                  Pet Name (Z-A)
                </label>
                <label className="filter-option-radio">
                  <input
                    type="radio"
                    name="sortBy"
                    value="Owner Name (A-Z)"
                    checked={tempSort === 'Owner Name (A-Z)'}
                    onChange={() => setTempSort('Owner Name (A-Z)')}
                  />
                  Owner Name (A-Z)
                </label>
                <label className="filter-option-radio">
                  <input
                    type="radio"
                    name="sortBy"
                    value="Newest Added"
                    checked={tempSort === 'Newest Added'}
                    onChange={() => setTempSort('Newest Added')}
                  />
                  Newest Added
                </label>
              </div>

              <div className="filter-divider"></div>

              {/* FILTER BY STATUS */}
              <div className="filter-section">
                <div className="filter-section-title">FILTER BY STATUS</div>
                <label className="filter-option-checkbox">
                  <input
                    type="checkbox"
                    checked={tempStatusFilters.checkedIn}
                    onChange={(e) => setTempStatusFilters({ ...tempStatusFilters, checkedIn: e.target.checked })}
                  />
                  Currently Checked-In
                </label>
                <label className="filter-option-checkbox">
                  <input
                    type="checkbox"
                    checked={tempStatusFilters.upcomingStay}
                    onChange={(e) => setTempStatusFilters({ ...tempStatusFilters, upcomingStay: e.target.checked })}
                  />
                  Upcoming Stay
                </label>
                <label className="filter-option-checkbox">
                  <input
                    type="checkbox"
                    checked={tempStatusFilters.inactive}
                    onChange={(e) => setTempStatusFilters({ ...tempStatusFilters, inactive: e.target.checked })}
                  />
                  Inactive / Past Guest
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
                  />
                  Missing QR Code
                </label>
                <label className="filter-option-checkbox">
                  <input
                    type="checkbox"
                    checked={tempAttentionFilters.missingVax}
                    onChange={(e) => setTempAttentionFilters({ ...tempAttentionFilters, missingVax: e.target.checked })}
                  />
                  Missing Vax Records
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
        {filtered.map(pet => (
          <div key={pet.id} className="petprofile-card">
            <div className="petprofile-avatar" style={pet.image ? { border: '1px solid #eaeaea' } : { ...getPetTypeStyle(pet.type), border: '1px solid #eaeaea' }}>
              {pet.image ? <img src={pet.image} alt="Pet Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <PetIcon type={pet.type} breed={pet.breed} size={28} />}
            </div>
            <div className="petprofile-info">
              <div className="petprofile-name">{pet.name} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', background: '#eaeaea', padding: '0.15rem 0.4rem', borderRadius: '4px', marginLeft: '0.5rem', fontWeight: 'normal' }}>ID: {pet.id}</span></div>
              <div className="petprofile-meta">{pet.breed} · {formatPetAge(pet.age)}</div>
              <div className="petprofile-owner">{pet.owner}</div>
            </div>
            <button className="petprofile-view-btn" onClick={() => setSelectedPet(pet)}>View Profile</button>
          </div>
        ))}
        {filtered.length === 0 && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No pets found.</p>
        )}
      </div>

      {selectedPet && (
        <div className="pet-modal-overlay" onClick={() => setSelectedPet(null)}>
          <div className="pet-modal-content" onClick={e => e.stopPropagation()}>
            <button className="pet-modal-close" onClick={() => setSelectedPet(null)}>✕</button>
            <div className="pet-modal-header">
              <div className="pet-modal-avatar" style={selectedPet.image ? { border: '1px solid #eaeaea' } : { ...getPetTypeStyle(selectedPet.type), border: '1px solid #eaeaea' }}>
                {selectedPet.image ? <img src={selectedPet.image} alt="Pet Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <PetIcon type={selectedPet.type} breed={selectedPet.breed} size={36} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 className="pet-modal-title">{selectedPet.name} <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', background: '#f0f0f0', padding: '0.2rem 0.5rem', borderRadius: '6px', marginLeft: '0.25rem', fontWeight: 'normal' }}>ID: {selectedPet.id}</span></h3>
                <p className="pet-modal-subtitle">{selectedPet.breed} • {formatPetAge(selectedPet.age)}</p>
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
            </div>
            <div className="pet-modal-body">
              <h4 className="pet-modal-section-title">PHYSICAL &amp; HEALTH RECORDS</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label>Pet ID</label>
                  <input type="text" readOnly value={selectedPet.id} />
                </div>
                <div className="pet-modal-field">
                  <label>Pet Name</label>
                  <input type="text" readOnly value={selectedPet.name} />
                </div>
                <div className="pet-modal-field">
                  <label>Breed</label>
                  <input type="text" readOnly value={selectedPet.breed} />
                </div>
                <div className="pet-modal-field">
                  <label>Birthdate</label>
                  <input type="text" readOnly value={selectedPet.birthdate || '10/12/2023'} />
                </div>
                <div className="pet-modal-field">
                  <label>Age</label>
                  <input type="text" readOnly value={formatPetAge(selectedPet.age)} />
                </div>
                <div className="pet-modal-field">
                  <label>Sex</label>
                  <input type="text" readOnly value={selectedPet.sex || 'Male'} />
                </div>
                <div className="pet-modal-field">
                  <label>Weight</label>
                  <input type="text" readOnly value={selectedPet.weight || '12 lbs'} />
                </div>
                <div className="pet-modal-field">
                  <label>Vaccination Records</label>
                  <input type="text" readOnly value={selectedPet.vaccinationRecords || 'Up to date'} />
                </div>
                <div className="pet-modal-field">
                  <label>Dietary Restrictions</label>
                  <input type="text" readOnly value={selectedPet.dietaryRestrictions || 'None'} />
                </div>
                <div className="pet-modal-field">
                  <label>Allergies</label>
                  <input type="text" readOnly value={selectedPet.allergies || 'None'} />
                </div>
                <div className="pet-modal-field">
                  <label>Disability</label>
                  <input type="text" readOnly value={selectedPet.disability || 'None'} />
                </div>
                <div className="pet-modal-field">
                  <label>Medications</label>
                  <input type="text" readOnly value={selectedPet.medications || 'Vitamins'} />
                </div>
              </div>

              <h4 className="pet-modal-section-title">BEHAVIORAL &amp; CONFLICT-AWARE</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label>Temperament</label>
                  <input type="text" readOnly value={selectedPet.temperament || 'Friendly'} />
                </div>
                <div className="pet-modal-field">
                  <label>Triggers</label>
                  <input type="text" readOnly value={selectedPet.triggers || 'Loud Noises'} />
                </div>
                <div className="pet-modal-field">
                  <label>Social Preference</label>
                  <input type="text" readOnly value={selectedPet.socialPreference || 'Social'} />
                </div>
                <div className="pet-modal-field">
                  <label>Compatibility</label>
                  <input type="text" readOnly value={selectedPet.compatibility || 'Dogs, Cats'} />
                </div>
              </div>

              <h4 className="pet-modal-section-title">CONTACT DETAILS</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label>Owner's Name</label>
                  <input type="text" readOnly value={selectedPet.owner ? selectedPet.owner.replace('Pet Owner: ', '') : (selectedPet.ownerName || '')} />
                </div>
                <div className="pet-modal-field">
                  <label>Contact No.</label>
                  <input type="text" readOnly value={selectedPet.contactNo || '09123456789'} />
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
const GrommerAttendantView = ({ token, userName, role, onLogout, inventory, onAdjustInventoryStock }) => {
  const [activeTab, setActiveTab]     = useState('Dashboard')
  const [scanMode, setScanMode]       = useState('pet') // 'pet', 'product', or 'kennel'
  const [taskList, setTaskList]       = useState(initialTasks)
  const [scannedPet, setScannedPet]   = useState(null)   // pet data after successful scan
  const [scanError, setScanError]     = useState('')      // error message for bad QR
  const [showPopup, setShowPopup]     = useState(false)   // success popup visibility
  const [successMsg, setSuccessMsg]   = useState('')      // success popup message
  const [activeKennel, setActiveKennel] = useState(null)
  const [activityType, setActivityType] = useState('')
  const [activityNotes, setActivityNotes] = useState('')
  const [activityLoading, setActivityLoading] = useState(false)

  const groomingInventory = inventory.filter(i =>
    i.category === 'Shampoos' || i.category === 'Soaps'
  )

  const myBookings = bookings.filter(b => b.staff === 'Anna' || b.staff === 'Carlo')
  const inProgress = myBookings.filter(b => b.status === 'In Progress').length
  const pending    = myBookings.filter(b => b.status === 'Upcoming').length
  const completed  = myBookings.filter(b => b.status === 'Completed' || b.status === 'Checked Out').length

  /* ── QR scan handler ── */
  const handleScanSuccess = (rawData) => {
    setScanError('')
    // Validate format: "Pet ID: PET-XXXXXXX | Name: PetName"
    const petIdMatch = rawData.match(/Pet ID:\s*(PET-[A-Z0-9]+)/)
    if (!petIdMatch) {
      setScanError('Invalid QR code — this is not a recognised pet QR. Please scan a valid pet QR code.')
      return
    }
    const petId = petIdMatch[1]
    // Search all localStorage keys for pawsitive_pets_*
    let foundPet = null
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (key && key.startsWith('pawsitive_pets_')) {
        try {
          const stored = JSON.parse(localStorage.getItem(key) || '[]')
          foundPet = stored.find(p => p.id === petId)
          if (foundPet) break
        } catch (_) {}
      }
    }
    if (!foundPet) {
      setScanError(`Pet ID "${petId}" was not found in the system. Make sure the pet profile has been registered.`)
      return
    }
    // Valid pet found — show success popup then display profile
    setSuccessMsg('Loading pet profile…')
    setShowPopup(true)
    setTimeout(() => {
      setShowPopup(false)
      setScannedPet(foundPet)
    }, 1800)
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

    if (token) {
      try {
        const response = await scanBarcode({
          token,
          barcode: rawData,
          service_request_id: '',
          quantity_used: 1,
        })
        if (response?.success) {
          setScannedPet(null)
          setSuccessMsg(`Deducted 1 of ${response.item_name} (remaining: ${response.remaining_stock})`)
          setShowPopup(true)
          setTimeout(() => setShowPopup(false), 2000)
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
    setSuccessMsg(`Deducted 1 ${foundProduct.unit} of ${foundProduct.name}`)
    setShowPopup(true)
    setTimeout(() => {
      setShowPopup(false)
    }, 2000)
    logAuditEvent({
      role,
      actor: userName,
      module: 'Scanner',
      action: 'Scanned product barcode',
      details: `Deducted 1 ${foundProduct.unit} of ${foundProduct.name}`,
    })
  }

  const handleKennelScanSuccess = async (rawData) => {
    setScanError('')
    if (!token) {
      setScanError('Kennel scan requires a logged-in staff session.')
      return
    }
    try {
      const response = await scanKennel({ token, kennel_id: rawData })
      if (response?.success) {
        setActiveKennel(response)
        setScannedPet(null)
        setSuccessMsg(`Kennel ${rawData} scanned successfully.`)
        setShowPopup(true)
        setTimeout(() => setShowPopup(false), 2000)
        logAuditEvent({
          role,
          actor: userName,
          module: 'Scanner',
          action: 'Scanned kennel QR code',
          details: `Kennel ${rawData}${response.pet_id ? ` — ${response.pet_id}` : ''}`,
        })
      } else {
        setScanError(response?.message || 'Failed to scan kennel.')
      }
    } catch (err) {
      setScanError(err.message || 'Failed to scan kennel.')
    }
  }

  const handleScanReset = () => {
    setScannedPet(null)
    setScanError('')
    setShowPopup(false)
    setActiveKennel(null)
  }

  const handleLogActivity = async (e) => {
    e.preventDefault()
    if (!token || !activeKennel) return
    if (!activityType.trim()) {
      setScanError('Please enter an activity type.')
      return
    }
    setActivityLoading(true)
    try {
      const payload = {
        token,
        service_request_id: activeKennel.service_request_id || '',
        pet_id: activeKennel.pet_id || '',
        kennel_id: activeKennel.kennel_id || activeKennel.id || '',
        activity_type: activityType.trim(),
        notes: activityNotes.trim(),
      }
      const response = await logActivity(payload)
      if (response?.success) {
        setSuccessMsg(`Logged activity: ${activityType.trim()}`)
        setShowPopup(true)
        setTimeout(() => setShowPopup(false), 2000)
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

  const toggleTask = (id) =>
    setTaskList(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))

  const navItems = ['Dashboard', 'Scanner', 'Records', 'Pet Profiles', 'Settings'].map(tab => ({
    label: tab,
    icon: TAB_ICONS[tab],
    onClick: () => setActiveTab(tab),
  }))

  const titleMap = {
    Dashboard:      'Dashboard',
    Scanner:        'Scanner',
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
      navItems={navItems}
    >
      <style>{`
        /* ── shared styles ── */
        .ga-section { animation: ga-fade .25s ease; }
        @keyframes ga-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

        .sidebar-logout {
          background: linear-gradient(135deg, #a10f0f 0%, #7a0909 100%);
          border: 1.5px solid #7a0909;
          color: var(--white);
          box-shadow: 0 3px 10px rgba(122, 9, 9, 0.24);
        }
        .sidebar-logout:hover,
        .sidebar-logout:active {
          background: #fff2f2;
          border-color: #a10f0f;
          color: #a10f0f;
          box-shadow: 0 4px 12px rgba(122, 9, 9, 0.18);
        }
        .sidebar-logout:hover svg,
        .sidebar-logout:active svg {
          stroke: #a10f0f;
        }

        /* ── Dashboard layout ── */
        .grommer-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .grommer-grid    { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .grommer-task { display: flex; align-items: center; gap: .75rem; padding: .75rem; border-bottom: 1px solid var(--border); }
        .grommer-task:last-child { border-bottom: none; }
        .grommer-task input { width: 18px; height: 18px; accent-color: var(--teal); cursor: pointer; }
        .grommer-task label { font-size: .9rem; color: var(--text); cursor: pointer; transition: color .2s ease; }
        .grommer-task.completed input { accent-color: #0f5e4d; }
        .grommer-task.completed label { text-decoration: line-through; text-decoration-thickness: 2px; text-decoration-color: #0f5e4d; color: #0f5e4d; font-weight: 600; }
        .ga-inventory-list { display: flex; flex-direction: column; }
        .ga-inventory-item { display: flex; align-items: center; gap: .85rem; padding: .65rem .25rem; border-bottom: 1px solid var(--border); }
        .ga-inventory-item:last-child { border-bottom: none; }
        .ga-inventory-icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: .85rem; }
        .ga-inventory-icon.in-stock  { background: #e6f6e8; color: #2e7d32; }
        .ga-inventory-icon.low-stock { background: #fff3e0; color: #ef6c00; }
        .ga-inventory-icon.out-of-stock { background: #ffebee; color: #c62828; }
        .ga-inventory-label { font-size: .875rem; color: var(--text); line-height: 1.4; }
        .ga-inventory-label strong { color: var(--text); font-weight: 600; }
        .ga-inventory-label .ga-inv-status { font-weight: 700; }
        .ga-inventory-label .ga-inv-status.low-stock { color: #ef6c00; }
        .ga-inventory-label .ga-inv-status.out-of-stock { color: #c62828; }
        .ga-inventory-label .ga-inv-status.in-stock { color: #2e7d32; }

        /* ── Scanner View ── */
        .scanner-view { display: flex; flex-direction: column; align-items: center; padding: 1.25rem 1rem 2rem; gap: 1rem; width: 100%; box-sizing: border-box; }
        .scanner-viewport-wrap { position: relative; width: 100%; max-width: 360px; aspect-ratio: 1/1; background: #0a0a0a; border-radius: var(--radius-md); overflow: hidden; box-shadow: var(--shadow-md); flex-shrink: 0; }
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

        .ga-scanner-toggle { display: inline-flex; background: var(--cream); border-radius: 999px; padding: 4px; margin-bottom: 1rem; }
        .ga-scanner-toggle-btn { padding: .65rem 1.5rem; font-size: .85rem; font-weight: 700; border-radius: 999px; border: none; background: transparent; color: var(--text-muted); cursor: pointer; transition: all .2s; }
        .ga-scanner-toggle-btn.active { background: var(--white); color: var(--teal); box-shadow: var(--shadow-sm); }
        .ga-scanner-toggle-wrap { display: flex; justify-content: center; width: 100%; }

        /* ── QR Success Popup ── */
        .qr-success-popup { position: fixed; inset: 0; z-index: 2000; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,.45); animation: ga-fade .2s ease; }
        .qr-success-popup-inner { background: var(--white); border-radius: var(--radius-md); padding: 2.5rem 3rem; display: flex; flex-direction: column; align-items: center; gap: 1.25rem; box-shadow: 0 20px 60px rgba(0,0,0,.25); animation: popup-rise .3s cubic-bezier(.34,1.56,.64,1) both; }
        @keyframes popup-rise { from { transform: scale(.8) translateY(20px); opacity: 0; } to { transform: scale(1) translateY(0); opacity: 1; } }
        .qr-success-ring { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, #2e7d32, #43a047); color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 8px rgba(46,125,50,.15), 0 8px 24px rgba(46,125,50,.3); animation: ring-pulse 1s ease-out .2s both; }
        @keyframes ring-pulse { 0% { box-shadow: 0 0 0 0 rgba(46,125,50,.4), 0 8px 24px rgba(46,125,50,.3); } 70% { box-shadow: 0 0 0 16px rgba(46,125,50,0), 0 8px 24px rgba(46,125,50,.3); } 100% { box-shadow: 0 0 0 0 rgba(46,125,50,0), 0 8px 24px rgba(46,125,50,.3); } }
        .qr-success-title { font-size: 1.4rem; font-weight: 800; color: var(--teal); margin: 0; letter-spacing: -.3px; }
        .qr-success-sub { font-size: .9rem; color: var(--text-muted); margin: 0; }

        /* ── QR Error Banner ── */
        .qr-error-banner { display: flex; align-items: flex-start; gap: .75rem; background: #fff5f5; border: 1px solid #ffcdd2; border-radius: var(--radius-sm); padding: .85rem 1rem; width: 100%; max-width: 400px; box-sizing: border-box; animation: ga-fade .2s ease; }
        .qr-error-icon { width: 28px; height: 28px; border-radius: 50%; background: #ffebee; color: #c62828; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1rem; font-weight: 800; }
        .qr-error-text { flex: 1; }
        .qr-error-title { font-size: .85rem; font-weight: 700; color: #c62828; margin: 0 0 .2rem; }
        .qr-error-msg { font-size: .8rem; color: #b71c1c; margin: 0; line-height: 1.5; }

        /* ── Scanned Pet Profile Card ── */
        .scanned-pet-wrap { width: 100%; max-width: 600px; animation: ga-fade .3s ease; }
        .scanned-pet-header { display: flex; align-items: center; gap: 1rem; background: linear-gradient(135deg, var(--teal) 0%, #0f5e4d 100%); border-radius: var(--radius-md) var(--radius-md) 0 0; padding: 1.5rem; }
        .scanned-pet-avatar { width: 64px; height: 64px; border-radius: 50%; background: rgba(255,255,255,.2); display: flex; align-items: center; justify-content: center; border: 3px solid rgba(255,255,255,.4); flex-shrink: 0; }
        .scanned-pet-name { font-size: 1.3rem; font-weight: 800; color: #fff; margin: 0; }
        .scanned-pet-id { font-size: .8rem; color: rgba(255,255,255,.7); margin: .2rem 0 0; font-family: 'Poppins', sans-serif; letter-spacing: .5px; }
        .scanned-pet-breed { font-size: .88rem; color: rgba(255,255,255,.85); margin: .15rem 0 0; }
        .scanned-pet-body { background: var(--white); border: 1px solid var(--border); border-top: none; border-radius: 0 0 var(--radius-md) var(--radius-md); padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .scanned-pet-section-title { font-size: .78rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: .6px; margin: 0 0 .75rem; padding-bottom: .4rem; border-bottom: 2px solid var(--cream); }
        .scanned-pet-grid { display: grid; grid-template-columns: 1fr 1fr; gap: .85rem; }
        .scanned-pet-field label { display: block; font-size: .72rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; letter-spacing: .4px; margin-bottom: .25rem; }
        .scanned-pet-field input { width: 100%; padding: .55rem .75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: .85rem; color: var(--text); background: var(--cream); outline: none; font-family: inherit; box-sizing: border-box; }
        .scanned-pet-actions { display: flex; gap: .65rem; flex-wrap: wrap; justify-content: center; padding-top: .5rem; }

        @media (max-width: 480px) {
          .scanner-viewport-wrap { max-width: 100%; }
          .scanned-pet-grid { grid-template-columns: 1fr; }
          .qr-success-popup-inner { padding: 2rem 1.5rem; }
        }

        /* ── Records View ── */
        .records-view { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); border: 1px solid var(--border); overflow: hidden; }
        .records-header { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); gap: .75rem; flex-wrap: wrap; }
        .records-section-title { font-size: 1rem; font-weight: 700; color: var(--teal); margin: 0; }
        .records-filter {
          font-size: .8rem;
          padding: .4rem 2rem .4rem .9rem;
          width: max-content;
          min-width: 130px;
          max-width: 220px;
          flex-shrink: 0;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          color: var(--text);
          background-color: var(--cream);
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%230b3c3f' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right .75rem center;
          background-size: 14px 14px;
          font-family: inherit;
          cursor: pointer;
          outline: none;
          appearance: none;
          -webkit-appearance: none;
          -moz-appearance: none;
          box-sizing: border-box;
          transition: border-color .15s, box-shadow .15s;
        }
        .records-filter:hover { border-color: var(--teal); }
        .records-filter:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(11,60,63,.08); }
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

        /* ── Pet Profiles View ── */
        .petprofiles-view { display: flex; flex-direction: column; gap: 1rem; }
        .petprofiles-search-row { display: flex; align-items: center; gap: .6rem; }
        .petprofiles-search-wrap { flex: 1; display: flex; align-items: center; gap: .5rem; background: var(--white); border: 1px solid var(--border); border-radius: 999px; padding: .45rem .9rem; }
        .petprofiles-search-wrap svg { color: var(--text-muted); flex-shrink: 0; }
        .petprofiles-search { flex: 1; border: none; outline: none; font-size: .88rem; font-family: inherit; background: transparent; color: var(--text); }
        .petprofiles-filter-dropdown-container { position: relative; display: inline-block; }
        .petprofiles-dropdown-trigger { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; font-weight: 700; padding: 0.5rem 1rem; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--white); color: var(--teal); cursor: pointer; outline: none; transition: border-color 0.15s, background-color 0.15s; }
        .petprofiles-dropdown-trigger:hover { border-color: var(--teal); background-color: var(--cream); }
        .dropdown-arrow-icon { color: var(--text-light); transition: transform 0.2s; }
        .petprofiles-filter-dropdown-container.open .dropdown-arrow-icon { transform: rotate(180deg); }
        .petprofiles-filter-dropdown { position: absolute; right: 0; top: calc(100% + 0.5rem); width: 250px; background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); box-shadow: var(--shadow-md); padding: 1.25rem; z-index: 100; display: flex; flex-direction: column; gap: 1rem; animation: ga-fade 0.15s ease-out; }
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
        .status-select { appearance: none; background: transparent; border: none; font-weight: inherit; font-size: inherit; color: inherit; font-family: inherit; cursor: pointer; outline: none; padding-right: 1.25rem; }
        .status-select-icon { position: absolute; right: 0.5rem; pointer-events: none; }
        .status-pending { background-color: #fff8e1; color: #f57f17; }
        .status-in-progress { background-color: #e3f2fd; color: #1565c0; }
        .status-completed { background-color: #e6f6e8; color: #2e7d32; }
        .status-select option[value="Pending"]     { color: #f57f17; background: #fff8e1; }
        .status-select option[value="In Progress"] { color: #1565c0; background: #e3f2fd; }
        .status-select option[value="Completed"]   { color: #2e7d32; background: #e6f6e8; }

        /* ── Pet Profiles Details Modal ── */
        .pet-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: ga-fade .2s ease; }
        .pet-modal-content { background: var(--white); width: 100%; max-width: 600px; max-height: 90vh; border-radius: var(--radius-md); overflow-y: auto; position: relative; display: flex; flex-direction: column; }
        .pet-modal-close { position: absolute; top: 0.75rem; right: 0.75rem; background: none; color: #666; border: none; width: 28px; height: 28px; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; font-size: 1.25rem; font-weight: 900; line-height: 1; transition: color 0.2s; padding: 0; }
        .pet-modal-close:hover { color: #111; }
        .pet-modal-header { display: flex; align-items: flex-start; gap: 1rem; padding: 1.25rem 1.5rem; padding-right: 3rem; border-bottom: 1px solid var(--border); }
        .pet-modal-avatar { width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; flex-shrink: 0; overflow: hidden; }
        .pet-modal-title { margin: 0; font-size: 1.1rem; font-weight: 700; color: var(--teal); word-break: break-all; }
        .pet-modal-subtitle { margin: 0.25rem 0 0.6rem; font-size: 0.85rem; color: var(--text-light); }
        .pet-modal-qr-row { display: flex; align-items: center; gap: 0.6rem; margin-top: 0.25rem; }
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
        @media (max-width: 1024px) {
          .grommer-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .grommer-grid    { grid-template-columns: 1fr; }
          .petprofile-view-btn { padding: .35rem .65rem; font-size: .72rem; }
        }
        @media (max-width: 480px) {
          .grommer-metrics { grid-template-columns: 1fr; }
          .records-table th, .records-table td { padding: .6rem .85rem; }
          .pet-modal-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── Dashboard Tab ── */}
      {activeTab === 'Dashboard' && (
        <>
        <div className="ga-section">
          <div className="grommer-metrics">
            <MetricCard
              label="In Progress"
              value={inProgress}
              iconType="image"
              iconSrc="/in-progress.png"
              iconAlt="In Progress"
              imageSize="30px"
              iconColor="blue"
            />
            <MetricCard
              label="Pending"
              value={pending}
              iconType="image"
              iconSrc="/pending.png"
              iconAlt="Pending"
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

          <div className="grommer-grid">
            <DashboardCard title="My Schedule">
              <DashboardTable
                columns={['Time', 'Service', 'Pet', 'Customer', 'Status']}
                data={myBookings}
                renderRow={(item) => (
                  <>
                    <td>{item.time}</td>
                    <td>{item.service}</td>
                    <td>{item.pet}</td>
                    <td>{item.customer}</td>
                    <td><StatusBadge status={item.status} /></td>
                  </>
                )}
              />
            </DashboardCard>

            <DashboardCard title="My Tasks">
              {taskList.map((task) => (
                <div key={task.id} className={`grommer-task ${task.completed ? 'completed' : ''}`}>
                  <input
                    id={`task-${task.id}`}
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                  <label htmlFor={`task-${task.id}`}>{task.label}</label>
                </div>
              ))}
            </DashboardCard>
          </div>
        </div>

        <div className="ga-inventory" style={{ marginTop: '1.5rem' }}>
          <DashboardCard title="Grooming Supplies">
            {groomingInventory.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>No grooming supplies found.</p>
            ) : (
              <div className="ga-inventory-list">
                {groomingInventory.map((item) => {
                  const rawStatus = getInventoryStatus(item)
                  const statusKey = rawStatus.toLowerCase().replace(/ /g, '-')
                  const icon = statusKey === 'in-stock' ? '✓' : statusKey === 'out-of-stock' ? '✕' : '↓'
                  const statusLabel = rawStatus
                  const detail = statusKey === 'in-stock'
                    ? `${item.name} — ${item.stock} ${item.unit}`
                    : `${item.name} (${item.stock} ${item.unit} left)`
                  return (
                    <div key={item.id} className="ga-inventory-item">
                      <div className={`ga-inventory-icon ${statusKey}`}>{icon}</div>
                      <div className="ga-inventory-label">
                        <span className={`ga-inv-status ${statusKey}`}>{statusLabel}:</span>{' '}
                        {detail}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </DashboardCard>
        </div>
        </>
      )}

      {/* ── Scanner Tab ── */}
      {activeTab === 'Scanner' && (
        <div className="ga-section">
          {/* Success popup overlay */}
          {showPopup && (
            <div className="qr-success-popup">
              <div className="qr-success-popup-inner">
                <div className="qr-success-ring">
                  <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <p className="qr-success-title">Scan Successful!</p>
                <p className="qr-success-sub">{successMsg}</p>
                <button
                  className="scanner-btn"
                  style={{ marginTop: '1rem', width: '100%' }}
                  onClick={() => { setShowPopup(false); setScannedPet(null); setScanError(''); }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                  </svg>
                  Scan Again
                </button>
              </div>
            </div>
          )}

          <div className="ga-scanner-toggle-wrap">
            <div className="ga-scanner-toggle">
              <button
                className={`ga-scanner-toggle-btn ${scanMode === 'pet' ? 'active' : ''}`}
                onClick={() => { setScanMode('pet'); handleScanReset(); }}
              >
                QR Scanner - Pet Data
              </button>
              <button
                className={`ga-scanner-toggle-btn ${scanMode === 'product' ? 'active' : ''}`}
                onClick={() => { setScanMode('product'); handleScanReset(); }}
              >
                Barcode Scanner - Product Inventory
              </button>
              <button
                className={`ga-scanner-toggle-btn ${scanMode === 'kennel' ? 'active' : ''}`}
                onClick={() => { setScanMode('kennel'); handleScanReset(); }}
              >
                Kennel Scanner
              </button>
            </div>
          </div>

          {/* Camera + scan UI — only show when no pet is loaded yet */}
          {!scannedPet && (
            <DashboardCard title={scanMode === 'pet' ? "Pet QR Scanner" : scanMode === 'kennel' ? "Kennel Scanner" : "Product Barcode Scanner"}>
              {scanMode === 'pet' ? (
                <QRScannerView
                  onScanSuccess={handleScanSuccess}
                  onScanError={(msg) => setScanError(msg || '')}
                />
              ) : (
                <BarcodeScannerView
                  onScanSuccess={scanMode === 'kennel' ? handleKennelScanSuccess : handleProductScanSuccess}
                  onScanError={(msg) => setScanError(msg || '')}
                />
              )}
              {/* QR error banner */}
              {scanError && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem', padding: '0 1rem 1rem' }}>
                  <div className="qr-error-banner">
                    <div className="qr-error-icon">!</div>
                    <div className="qr-error-text">
                      <p className="qr-error-title">Scan Failed</p>
                      <p className="qr-error-msg">{scanError}</p>
                    </div>
                  </div>
                  <button className="scanner-btn" onClick={() => { setScanError('') }} style={{ marginTop: '0.25rem' }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                    </svg>
                    Scan Again
                  </button>
                </div>
              )}
            </DashboardCard>
          )}

          {/* Active kennel + activity log */}
          {activeKennel && (
            <DashboardCard title={`Kennel ${activeKennel.kennel_id || activeKennel.id || ''}`}>
              <form onSubmit={handleLogActivity} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '1rem' }}>
                <p style={{ margin: 0, color: 'var(--text-light, #666)', fontSize: '0.9rem' }}>
                  {activeKennel.pet_name || activeKennel.pet_id
                    ? `Pet: ${activeKennel.pet_name || activeKennel.pet_id}`
                    : 'No pet currently assigned to this kennel.'}
                </p>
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
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button type="submit" className="scanner-btn" disabled={activityLoading}>
                    {activityLoading ? 'Logging…' : 'Log Activity'}
                  </button>
                  <button type="button" className="scanner-btn" onClick={() => setActiveKennel(null)}>
                    Clear Kennel
                  </button>
                </div>
              </form>
            </DashboardCard>
          )}

          {/* Pet profile card after successful scan */}
          {scannedPet && !showPopup && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div className="scanned-pet-wrap">
                {/* Header */}
                <div className="scanned-pet-header">
                  <div className="scanned-pet-avatar" style={scannedPet.image ? {} : getPetTypeStyle(scannedPet.type)}>
                    {scannedPet.image
                      ? <img src={scannedPet.image} alt="Pet" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                      : <PetIcon type={scannedPet.type} breed={scannedPet.breed} size={32} />
                    }
                  </div>
                  <div>
                    <p className="scanned-pet-name">{scannedPet.name}</p>
                    <p className="scanned-pet-id">ID: {scannedPet.id}</p>
                    <p className="scanned-pet-breed">{scannedPet.breed} · {scannedPet.type}</p>
                  </div>
                </div>

                {/* Body */}
                <div className="scanned-pet-body">

                  {/* Physical & Health */}
                  <div>
                    <p className="scanned-pet-section-title">Physical &amp; Health Records</p>
                    <div className="scanned-pet-grid">
                      {[
                        { label: 'Pet Name',             value: scannedPet.name },
                        { label: 'Breed',                value: scannedPet.breed },
                        { label: 'Birthdate',            value: scannedPet.birthdate },
                        { label: 'Age',                  value: formatPetAge(scannedPet.age) },
                        { label: 'Sex',                  value: scannedPet.sex },
                        { label: 'Weight',               value: scannedPet.weight },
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

                  {/* Actions */}
                  <div className="scanned-pet-actions">
                    <button className="scanner-btn" onClick={handleScanReset}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
                      </svg>
                      Scan Another Pet
                    </button>
                  </div>

                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Records Tab ── */}
      {activeTab === 'Records' && (
        <div className="ga-section">
          <RecordsView role={role} userName={userName} />
        </div>
      )}

      {/* ── Pet Profiles Tab ── */}
      {activeTab === 'Pet Profiles' && (
        <div className="ga-section">
          <PetProfilesView />
        </div>
      )}

      {/* ── Settings Tab ── */}
      {activeTab === 'Settings' && (
        <div className="ga-section">
          <InlineSettings />
        </div>
      )}
    </SidebarLayout>
  )
}

export default GrommerAttendantView