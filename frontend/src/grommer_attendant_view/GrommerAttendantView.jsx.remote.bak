import { useState, useRef, useEffect, useCallback } from 'react'
import jsQR from 'jsqr'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { bookings, tasks as initialTasks } from '../data/dashboardData.js'

/* ─── static data for tabs ─── */
const appointments = [
  { serviceId: 'PG-350', customerName: 'Riley Bautista', petName: 'Choco', sex: 'Male',   service: 'Pet Grooming', schedule: '2:00 PM',  status: 'In Progress' },
  { serviceId: 'PG-351', customerName: 'Rae Ignacio',    petName: 'Chuu',  sex: 'Female', service: 'Pet Grooming', schedule: '10:00 AM', status: 'In Progress' },
  { serviceId: 'PG-352', customerName: 'James Yu',       petName: 'Kirby', sex: 'Male',   service: 'Pet Grooming', schedule: '4:00 PM',  status: 'Pending' },
  { serviceId: 'PG-353', customerName: 'Trina Lopez',    petName: 'Mochi', sex: 'Female', service: 'Pet Grooming', schedule: '9:30 AM',  status: 'Completed' },
  { serviceId: 'PG-354', customerName: 'Nathan Domingo', petName: 'Oreo',  sex: 'Male',   service: 'Pet Grooming', schedule: '6:00 PM',  status: 'Pending' },
  { serviceId: 'PG-355', customerName: 'Maria Garcia',   petName: 'Lily',  sex: 'Female', service: 'Pet Grooming', schedule: '11:00 AM', status: 'Pending' },
  { serviceId: 'PG-356', customerName: 'Sasha Cruz',     petName: 'Snow',  sex: 'Female', service: 'Pet Grooming', schedule: '1:00 PM',  status: 'Pending' },
]

const petProfiles = [
  { id: 1, name: 'Bella',  owner: 'Pet Owner: Pablo De Jesus', breed: 'Shih Tzu',    age: '2y', sex: 'Female', color: '#c9a96e', emoji: '🐶' },
  { id: 2, name: 'Kimchi', owner: 'Pet Owner: Mhae Regaliza',  breed: 'Poodle',      age: '3y', sex: 'Female', color: '#0b3c3f', emoji: '🐩' },
  { id: 3, name: 'Buddy',  owner: 'Pet Owner: Trish Morgan',   breed: 'Husky',       age: '4y', sex: 'Male',   color: '#164f52', emoji: '🐕' },
  { id: 4, name: 'Snow',   owner: 'Pet Owner: Sasha Cruz',     breed: 'Persian Cat', age: '1y', sex: 'Female', color: '#8a9bb0', emoji: '🐱' },
  { id: 5, name: 'Mocha',  owner: 'Pet Owner: Jun Hernandez',  breed: 'Corgi',       age: '5y', sex: 'Female', color: '#b87333', emoji: '🐾' },
  { id: 6, name: 'Spike',  owner: 'Pet Owner: Levi Dela Cruz', breed: 'Dalmatian',   age: '3y', sex: 'Male',   color: '#333333', emoji: '🐕‍🦺' },
  { id: 7, name: 'Leon',   owner: 'Pet Owner: Tony Bernardo',  breed: 'Maine Coon',  age: '2y', sex: 'Male',   color: '#6b4f3a', emoji: '🦁' },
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="5" height="5" /><rect x="16" y="3" width="5" height="5" />
      <rect x="3" y="16" width="5" height="5" />
      <path d="M11 3h2M21 11v2M3 11h2M11 21v-2M21 3h-2M3 21h2M21 21h-2M3 3h2" />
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
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
}

/* ─── Real camera QR Scanner component ─── */
const QRScannerView = ({ onScanResult }) => {
  const videoRef   = useRef(null)
  const canvasRef  = useRef(null)
  const rafRef     = useRef(null)   // requestAnimationFrame handle
  const streamRef  = useRef(null)   // MediaStream reference

  const [status, setStatus]       = useState('idle')   // idle | requesting | active | found | error
  const [errorMsg, setErrorMsg]   = useState('')
  const [result, setResult]       = useState(null)      // decoded QR string
  const [torchOn, setTorchOn]     = useState(false)
  const [hasTorch, setHasTorch]   = useState(false)

  // ── stop camera & animation loop ──────────────────────────────────────
  const stopCamera = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
      streamRef.current = null
    }
    if (videoRef.current) videoRef.current.srcObject = null
    rafRef.current = null
  }, [])

  // ── scan loop: draw frame → jsQR ───────────────────────────────────────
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
      setResult(code.data)
      setStatus('found')
      // ── hook for backend: replace console.log with your API call ──
      console.log('[QR Scanned]', code.data)
      if (onScanResult) onScanResult(code.data)
      return
    }

    rafRef.current = requestAnimationFrame(scanFrame)
  }, [stopCamera, onScanResult])

  // ── start camera ───────────────────────────────────────────────────────
  const startCamera = useCallback(async () => {
    setStatus('requesting')
    setResult(null)
    setErrorMsg('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },  // rear camera on mobile
          width:  { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      })

      streamRef.current = stream
      const video = videoRef.current
      video.srcObject = stream
      await video.play()

      // detect torch support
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

  // ── toggle torch ────────────────────────────────────────────────────────
  const toggleTorch = async () => {
    if (!streamRef.current) return
    const track = streamRef.current.getVideoTracks()[0]
    try {
      await track.applyConstraints({ advanced: [{ torch: !torchOn }] })
      setTorchOn(v => !v)
    } catch (_) { /* torch not supported on this device */ }
  }

  // ── cleanup on unmount ──────────────────────────────────────────────────
  useEffect(() => stopCamera, [stopCamera])

  const reset = () => {
    setStatus('idle')
    setResult(null)
    setErrorMsg('')
    setTorchOn(false)
  }

  const isActive = status === 'active'

  return (
    <div className="scanner-view">

      {/* ── viewfinder ── */}
      <div className="scanner-viewport-wrap">
        {/* live video */}
        <video
          ref={videoRef}
          className="scanner-video"
          muted
          playsInline
          style={{ display: isActive ? 'block' : 'none' }}
        />

        {/* hidden canvas used for frame capture */}
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        {/* overlay with corner brackets — only visible when camera is active */}
        {isActive && (
          <div className="scanner-overlay">
            <div className="scanner-bracket scanner-bracket--tl" />
            <div className="scanner-bracket scanner-bracket--tr" />
            <div className="scanner-bracket scanner-bracket--bl" />
            <div className="scanner-bracket scanner-bracket--br" />
            <div className="scanner-laser" />
          </div>
        )}

        {/* idle placeholder */}
        {!isActive && status !== 'found' && (
          <div className="scanner-placeholder">
            <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--teal)', opacity: .35 }}>
              <rect x="3" y="3" width="5" height="5" /><rect x="16" y="3" width="5" height="5" />
              <rect x="3" y="16" width="5" height="5" />
              <path d="M11 3h2M21 11v2M3 11h2M11 21v-2M21 3h-2M3 21h2M21 21h-2M3 3h2" />
            </svg>
          </div>
        )}

        {/* success overlay */}
        {status === 'found' && (
          <div className="scanner-success-overlay">
            <div className="scanner-success-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
          </div>
        )}

        {/* torch button — only while camera is active and device supports it */}
        {isActive && hasTorch && (
          <button className={`scanner-torch-btn ${torchOn ? 'on' : ''}`} onClick={toggleTorch} title="Toggle flashlight">
            <svg width="18" height="18" viewBox="0 0 24 24" fill={torchOn ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 2h6l-1 7h-4L9 2z" /><path d="M10 9l-4 13h12L14 9" />
            </svg>
          </button>
        )}
      </div>

      {/* ── status text ── */}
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
          <p className="scanner-sub">Hold the QR code steady in frame</p>
        </>
      )}
      {status === 'found' && (
        <>
          <p className="scanner-hint scanner-hint--success">QR Code detected!</p>
          <div className="scanner-result-box">
            <span className="scanner-result-label">Data</span>
            <span className="scanner-result-value">{result}</span>
          </div>
        </>
      )}
      {status === 'error' && (
        <>
          <p className="scanner-hint scanner-hint--error">Camera unavailable</p>
          <p className="scanner-sub scanner-sub--error">{errorMsg}</p>
        </>
      )}

      {/* ── action buttons ── */}
      <div className="scanner-actions">
        {(status === 'idle' || status === 'error') && (
          <button className="scanner-btn" onClick={startCamera}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
        {isActive && (
          <button className="scanner-btn scanner-btn--stop" onClick={() => { stopCamera(); setStatus('idle') }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none">
              <rect x="6" y="6" width="12" height="12" rx="2" />
            </svg>
            Stop Camera
          </button>
        )}
        {status === 'found' && (
          <>
            <button className="scanner-btn" onClick={startCamera}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" /><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Scan Again
            </button>
            <button className="scanner-btn scanner-btn--outline" onClick={reset}>
              Clear
            </button>
          </>
        )}
      </div>
    </div>
  )
}

/* ─── Records tab ─── */
const RecordsView = () => {
  const [filter, setFilter] = useState('All')
  const [recordsList, setRecordsList] = useState(appointments)
  const [selectedPet, setSelectedPet] = useState(null)
  const months = ['All', 'April 30, 2026', 'May 2026', 'June 2026']
  const filtered = filter === 'All' ? recordsList : recordsList.filter(a => a.status !== 'Completed')

  const handleStatusChange = (serviceId, newStatus) => {
    setRecordsList(prev => prev.map(r => r.serviceId === serviceId ? { ...r, status: newStatus } : r))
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
              <th>Status</th>
              <th>Profile</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={i}>
                <td className="records-id">{row.serviceId}</td>
                <td>{row.petName}</td>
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
                <td>
                  <button
                    className="view-profile-btn"
                    onClick={() => setSelectedPet(row)}
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="records-load-more">Load more records</button>

      {/* Pet Profile Modal for Records View */}
      {selectedPet && (
        <div className="pet-modal-overlay" onClick={() => setSelectedPet(null)}>
          <div className="pet-modal-content" onClick={e => e.stopPropagation()}>
            <button className="pet-modal-close" onClick={() => setSelectedPet(null)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div className="pet-modal-header">
              <div className="pet-modal-avatar">🐾</div>
              <div>
                <h3 className="pet-modal-title">{selectedPet.petName}</h3>
                <p className="pet-modal-subtitle">Owner: {selectedPet.customerName}</p>
              </div>
            </div>
            
            <div className="pet-modal-body">
              <div className="pet-modal-section">
                <h4 className="pet-modal-section-title">PHYSICAL &amp; HEALTH RECORDS</h4>
                <div className="pet-modal-grid">
                  <div className="pet-modal-field">
                    <label>Pet Name <span>*</span></label>
                    <input type="text" readOnly value={selectedPet.petName} />
                  </div>
                  <div className="pet-modal-field">
                    <label>Breed <span>*</span></label>
                    <input type="text" readOnly value="Mixed Breed" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Birthdate <span>*</span></label>
                    <input type="date" readOnly value="2022-10-12" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Age <span>*</span></label>
                    <input type="text" readOnly value="2 years" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Sex <span>*</span></label>
                    <input type="text" readOnly value={selectedPet.sex || 'Male'} />
                  </div>
                  <div className="pet-modal-field">
                    <label>Weight <span>*</span></label>
                    <input type="text" readOnly value="12 lbs" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Vaccination Records <span>*</span></label>
                    <input type="text" readOnly value="Up to date" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Dietary Restrictions <span>*</span></label>
                    <input type="text" readOnly value="None" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Allergies <span>*</span></label>
                    <input type="text" readOnly value="None" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Disability <span>*</span></label>
                    <input type="text" readOnly value="None" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Medications <span>*</span></label>
                    <input type="text" readOnly value="Vitamins" />
                  </div>
                </div>
              </div>

              <div className="pet-modal-section">
                <h4 className="pet-modal-section-title">BEHAVIORAL &amp; CONFLICT-AWARE</h4>
                <div className="pet-modal-grid">
                  <div className="pet-modal-field">
                    <label>Temperament <span>*</span></label>
                    <input type="text" readOnly value="Friendly" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Triggers <span>*</span></label>
                    <input type="text" readOnly value="Loud Noises" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Social Preference <span>*</span></label>
                    <input type="text" readOnly value="Social" />
                  </div>
                  <div className="pet-modal-field">
                    <label>Compatibility <span>*</span></label>
                    <input type="text" readOnly value="Dogs, Cats" />
                  </div>
                </div>
              </div>

              <div className="pet-modal-section">
                <h4 className="pet-modal-section-title">CONTACT DETAILS</h4>
                <div className="pet-modal-grid">
                  <div className="pet-modal-field">
                    <label>Owner's Name <span>*</span></label>
                    <input type="text" readOnly value={selectedPet.customerName} />
                  </div>
                  <div className="pet-modal-field">
                    <label>Contact No. <span>*</span></label>
                    <input type="text" readOnly value="09123456789" />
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

/* ─── Pet Profiles tab ─── */
const PetProfilesView = () => {
  const [search, setSearch] = useState('')
  const [selectedPet, setSelectedPet] = useState(null)

  const filtered = petProfiles.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.owner.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="petprofiles-view">
      <div className="petprofiles-search-row">
        <div className="petprofiles-search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            className="petprofiles-search"
            placeholder="Search…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <button className="petprofiles-filter-btn" title="Filter">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
          </svg>
        </button>
        <select className="petprofiles-sort">
          <option>A–Z</option>
          <option>Z–A</option>
          <option>Newest</option>
        </select>
      </div>

      <div className="petprofiles-list">
        {filtered.map(pet => (
          <div key={pet.id} className="petprofile-card">
            <div className="petprofile-avatar" style={{ background: pet.color }}>
              <span>{pet.emoji}</span>
            </div>
            <div className="petprofile-info">
              <div className="petprofile-name">{pet.name}</div>
              <div className="petprofile-meta">{pet.breed} · {pet.age}</div>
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
            <button className="pet-modal-close" onClick={() => setSelectedPet(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div className="pet-modal-header">
              <div className="pet-modal-avatar" style={{ background: selectedPet.color }}>{selectedPet.emoji}</div>
              <div>
                <h3 className="pet-modal-title">{selectedPet.name}</h3>
                <p className="pet-modal-subtitle">{selectedPet.breed} • {selectedPet.age}</p>
              </div>
            </div>
            <div className="pet-modal-body">
              <h4 className="pet-modal-section-title">PHYSICAL &amp; HEALTH RECORDS</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label>Pet Name <span>*</span></label>
                  <input type="text" readOnly value={selectedPet.name} />
                </div>
                <div className="pet-modal-field">
                  <label>Breed <span>*</span></label>
                  <input type="text" readOnly value={selectedPet.breed} />
                </div>
                <div className="pet-modal-field">
                  <label>Birthdate <span>*</span></label>
                  <input type="text" readOnly value="10/12/2023" />
                </div>
                <div className="pet-modal-field">
                  <label>Age <span>*</span></label>
                  <input type="text" readOnly value={selectedPet.age} />
                </div>
                <div className="pet-modal-field">
                  <label>Sex <span>*</span></label>
                  <input type="text" readOnly value={selectedPet.sex} />
                </div>
                <div className="pet-modal-field">
                  <label>Weight <span>*</span></label>
                  <input type="text" readOnly value="12 lbs" />
                </div>
                <div className="pet-modal-field">
                  <label>Vaccination Records <span>*</span></label>
                  <input type="text" readOnly value="Up to date" />
                </div>
                <div className="pet-modal-field">
                  <label>Dietary Restrictions <span>*</span></label>
                  <input type="text" readOnly value="None" />
                </div>
                <div className="pet-modal-field">
                  <label>Allergies <span>*</span></label>
                  <input type="text" readOnly value="None" />
                </div>
                <div className="pet-modal-field">
                  <label>Disability <span>*</span></label>
                  <input type="text" readOnly value="None" />
                </div>
                <div className="pet-modal-field">
                  <label>Medications <span>*</span></label>
                  <input type="text" readOnly value="Vitamins" />
                </div>
              </div>

              <h4 className="pet-modal-section-title">BEHAVIORAL &amp; CONFLICT-AWARE</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label>Temperament <span>*</span></label>
                  <input type="text" readOnly value="Friendly" />
                </div>
                <div className="pet-modal-field">
                  <label>Triggers <span>*</span></label>
                  <input type="text" readOnly value="Loud Noises" />
                </div>
                <div className="pet-modal-field">
                  <label>Social Preference <span>*</span></label>
                  <input type="text" readOnly value="Social" />
                </div>
                <div className="pet-modal-field">
                  <label>Compatibility <span>*</span></label>
                  <input type="text" readOnly value="Dogs, Cats" />
                </div>
              </div>

              <h4 className="pet-modal-section-title">CONTACT DETAILS</h4>
              <div className="pet-modal-grid">
                <div className="pet-modal-field">
                  <label>Owner's Name <span>*</span></label>
                  <input type="text" readOnly value={selectedPet.owner.replace('Pet Owner: ', '')} />
                </div>
                <div className="pet-modal-field">
                  <label>Contact No. <span>*</span></label>
                  <input type="text" readOnly value="09123456789" />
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
const GrommerAttendantView = ({ onSettings, userName, role, onLogout }) => {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [taskList, setTaskList]   = useState(initialTasks)

  const myBookings = bookings.filter(b => b.staff === 'Anna' || b.staff === 'Carlo')
  const inProgress = myBookings.filter(b => b.status === 'In Progress').length
  const pending    = myBookings.filter(b => b.status === 'Upcoming').length
  const completed  = myBookings.filter(b => b.status === 'Completed' || b.status === 'Checked Out').length

  const toggleTask = (id) =>
    setTaskList(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))

  const navItems = ['Dashboard', 'Scanner', 'Records', 'Pet Profiles'].map(tab => ({
    label: tab,
    icon: TAB_ICONS[tab],
    onClick: () => setActiveTab(tab),
  }))

  const titleMap = {
    Dashboard:      'Home',
    Scanner:        'Scanner',
    Records:        'Records',
    'Pet Profiles': 'Pet Profiles',
  }

  return (
    <SidebarLayout
      title={titleMap[activeTab] ?? activeTab}
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={onSettings}
      activeNav={activeTab}
      navItems={navItems}
    >
      <style>{`
        /* ── shared ── */
        .ga-section { animation: ga-fade .25s ease; }
        @keyframes ga-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

        /* ── Dashboard tab (original layout) ── */
        .grommer-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .grommer-grid    { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .grommer-task { display: flex; align-items: center; gap: .75rem; padding: .75rem; border-bottom: 1px solid var(--border); }
        .grommer-task:last-child { border-bottom: none; }
        .grommer-task input { width: 18px; height: 18px; accent-color: var(--teal); cursor: pointer; }
        .grommer-task label { font-size: .9rem; color: var(--text); cursor: pointer; }
        .grommer-task.completed label { text-decoration: line-through; color: var(--text-muted); }

        /* ── Scanner tab ── */
        .scanner-view { display: flex; flex-direction: column; align-items: center; padding: 1.25rem 1rem 2rem; gap: 1rem; width: 100%; box-sizing: border-box; }

        /* viewfinder */
        .scanner-viewport-wrap { position: relative; width: 100%; max-width: 360px; aspect-ratio: 1/1; background: #0a0a0a; border-radius: var(--radius-md); overflow: hidden; box-shadow: var(--shadow-md); flex-shrink: 0; }
        .scanner-video { width: 100%; height: 100%; object-fit: cover; display: block; }
        .scanner-placeholder { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: #f0ede8; }

        /* corner brackets */
        .scanner-overlay { position: absolute; inset: 0; pointer-events: none; }
        .scanner-bracket { position: absolute; width: 32px; height: 32px; border-color: var(--gold); border-style: solid; border-width: 0; }
        .scanner-bracket--tl { top: 16px; left: 16px; border-top-width: 3px; border-left-width: 3px; border-radius: 3px 0 0 0; }
        .scanner-bracket--tr { top: 16px; right: 16px; border-top-width: 3px; border-right-width: 3px; border-radius: 0 3px 0 0; }
        .scanner-bracket--bl { bottom: 16px; left: 16px; border-bottom-width: 3px; border-left-width: 3px; border-radius: 0 0 0 3px; }
        .scanner-bracket--br { bottom: 16px; right: 16px; border-bottom-width: 3px; border-right-width: 3px; border-radius: 0 0 3px 0; }
        .scanner-laser { position: absolute; left: 16px; right: 16px; height: 2px; background: linear-gradient(90deg, transparent, var(--gold), transparent); box-shadow: 0 0 8px var(--gold); animation: laser-sweep 2s ease-in-out infinite; }
        @keyframes laser-sweep { 0%,100% { top: 16px; opacity: .5; } 50% { top: calc(100% - 16px); opacity: 1; } }

        /* success overlay */
        .scanner-success-overlay { position: absolute; inset: 0; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; animation: ga-fade .2s ease; }
        .scanner-success-icon { width: 72px; height: 72px; border-radius: 50%; background: #2e7d32; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 6px rgba(46,125,50,.25); }

        /* torch */
        .scanner-torch-btn { position: absolute; bottom: 12px; right: 12px; width: 38px; height: 38px; border-radius: 50%; border: none; background: rgba(0,0,0,.5); color: rgba(255,255,255,.8); display: flex; align-items: center; justify-content: center; cursor: pointer; backdrop-filter: blur(4px); transition: background .2s; }
        .scanner-torch-btn.on { background: var(--gold); color: var(--teal); }
        .scanner-torch-btn:hover { background: rgba(0,0,0,.7); }
        .scanner-torch-btn.on:hover { background: var(--gold-light); }

        /* status text */
        .scanner-hint { font-size: 1.05rem; font-weight: 700; color: var(--teal); margin: 0; text-align: center; }
        .scanner-hint--active  { color: var(--teal); }
        .scanner-hint--success { color: #2e7d32; }
        .scanner-hint--error   { color: #c62828; }
        .scanner-sub  { font-size: .85rem; color: var(--text-light); margin: 0; text-align: center; max-width: 300px; line-height: 1.5; }
        .scanner-sub--error { color: #c62828; }

        /* result box */
        .scanner-result-box { background: var(--cream); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: .75rem 1rem; width: 100%; max-width: 360px; box-sizing: border-box; }
        .scanner-result-label { display: block; font-size: .72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: .5px; margin-bottom: .25rem; }
        .scanner-result-value { display: block; font-size: .88rem; font-weight: 600; color: var(--teal); word-break: break-all; }

        /* buttons */
        .scanner-actions { display: flex; gap: .65rem; flex-wrap: wrap; justify-content: center; }
        .scanner-btn { display: inline-flex; align-items: center; gap: .5rem; padding: .8rem 1.8rem; background: var(--teal); color: var(--white); border: none; border-radius: 999px; font-size: .9rem; font-weight: 700; cursor: pointer; transition: background .2s, transform .1s; font-family: inherit; letter-spacing: .4px; white-space: nowrap; }
        .scanner-btn:hover:not(:disabled) { background: var(--teal-light); transform: translateY(-1px); }
        .scanner-btn:disabled { opacity: .65; cursor: not-allowed; }
        .scanner-btn--stop { background: #c62828; }
        .scanner-btn--stop:hover:not(:disabled) { background: #b71c1c; }
        .scanner-btn--outline { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .scanner-btn--outline:hover { background: rgba(11,60,63,.06); }
        .scanner-btn-spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,.4); border-top-color: white; border-radius: 50%; animation: spin .7s linear infinite; display: inline-block; flex-shrink: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 480px) {
          .scanner-viewport-wrap { max-width: 100%; }
        }

        /* ── Records tab ── */
        .records-view { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); border: 1px solid var(--border); overflow: hidden; }
        .records-header { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); gap: .75rem; flex-wrap: wrap; }
        .records-section-title { font-size: 1rem; font-weight: 700; color: var(--teal); margin: 0; }
        .records-filter { font-size: .8rem; padding: .35rem .65rem; border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--text); background: var(--cream); font-family: inherit; cursor: pointer; outline: none; }
        .records-table-wrap { overflow-x: auto; }
        .records-table { width: 100%; border-collapse: collapse; font-size: .88rem; }
        .records-table th { padding: .7rem 1.25rem; text-align: center; font-size: .75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: .4px; background: var(--cream); border-bottom: 1px solid var(--border); }
        .records-table td { padding: .75rem 1.25rem; border-bottom: 1px solid var(--border); color: var(--text); text-align: center; }
        .records-table tr:last-child td { border-bottom: none; }
        .records-table tr:hover td { background: rgba(11,60,63,.03); }
        .records-id { font-weight: 600; color: var(--teal); font-size: .8rem; }
        
        /* ── Profile Button ── */
        .view-profile-btn {
          padding: 0.4rem 0.85rem;
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          border: none;
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.2s;
          white-space: nowrap;
        }
        .view-profile-btn:hover { background: #164f52; }
        .records-load-more { display: block; width: 100%; padding: .85rem; background: transparent; border: none; border-top: 1px solid var(--border); color: var(--teal); font-size: .88rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: background .15s; }
        .records-load-more:hover { background: var(--cream); }

        /* ── Pet Profiles tab ── */
        .petprofiles-view { display: flex; flex-direction: column; gap: 1rem; }
        .petprofiles-search-row { display: flex; align-items: center; gap: .6rem; }
        .petprofiles-search-wrap { flex: 1; display: flex; align-items: center; gap: .5rem; background: var(--white); border: 1px solid var(--border); border-radius: 999px; padding: .45rem .9rem; }
        .petprofiles-search-wrap svg { color: var(--text-muted); flex-shrink: 0; }
        .petprofiles-search { flex: 1; border: none; outline: none; font-size: .88rem; font-family: inherit; background: transparent; color: var(--text); }
        .petprofiles-filter-btn { width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: background .15s; }
        .petprofiles-filter-btn:hover { background: var(--cream); }
        .petprofiles-sort { font-size: .8rem; padding: .35rem .6rem; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--white); color: var(--text); font-family: inherit; cursor: pointer; outline: none; }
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

        /* ── Status Select ── */
        .status-select-wrapper { display: inline-flex; align-items: center; position: relative; border-radius: 999px; padding: 0.35rem 0.75rem; font-size: 0.75rem; font-weight: 700; text-transform: capitalize; letter-spacing: 0.3px; }
        .status-select { appearance: none; background: transparent; border: none; font-weight: inherit; font-size: inherit; color: inherit; font-family: inherit; cursor: pointer; outline: none; padding-right: 1.25rem; }
        .status-select-icon { position: absolute; right: 0.5rem; pointer-events: none; }
        .status-pending { background-color: #fff8e1; color: #f57f17; }
        .status-in-progress { background-color: #fff6e5; color: #b36d00; }
        .status-completed { background-color: #e6f6e8; color: #2e7d32; }

        /* ── Pet Modal ── */
        .pet-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: ga-fade .2s ease; }
        .pet-modal-content { background: var(--white); width: 100%; max-width: 600px; max-height: 90vh; border-radius: var(--radius-md); overflow-y: auto; position: relative; display: flex; flex-direction: column; }
        .pet-modal-close { position: absolute; top: -1rem; right: -1rem; background: #333333; color: white; border: none; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; box-shadow: var(--shadow-sm); transition: transform 0.2s; }
        .pet-modal-close:hover { transform: scale(1.05); }
        .pet-modal-header { display: flex; align-items: center; gap: 1rem; padding: 1.5rem; border-bottom: 1px solid var(--border); }
        .pet-modal-avatar { width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; flex-shrink: 0; }
        .pet-modal-title { margin: 0; font-size: 1.25rem; font-weight: 700; color: var(--teal); }
        .pet-modal-subtitle { margin: 0.25rem 0 0; font-size: 0.9rem; color: var(--text-light); }
        .pet-modal-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .pet-modal-section-title { margin: 0 0 1rem; font-size: 0.85rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .pet-modal-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .pet-modal-field label { font-size: 0.8rem; font-weight: 600; color: var(--teal); }
        .pet-modal-field label span { color: #d32f2f; }
        .pet-modal-field input { padding: 0.6rem 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--text); background: var(--white); outline: none; transition: border-color 0.2s; }
        .pet-modal-field input:focus { border-color: var(--teal); }

        /* ── responsive ── */
        @media (max-width: 768px) {
          .grommer-metrics { grid-template-columns: repeat(3, 1fr); gap: .65rem; }
          .grommer-grid    { grid-template-columns: 1fr; }
          .scanner-frame   { width: 180px; height: 180px; }
          .qr-pattern      { width: 140px; height: 140px; }
          .qr-inner-grid   { width: 76px; height: 76px; }
          .petprofile-view-btn { padding: .35rem .65rem; font-size: .72rem; }
          .pet-modal-close { top: 1rem; right: 1rem; }
        }
        @media (max-width: 480px) {
          .grommer-metrics { grid-template-columns: 1fr; }
          .records-table th, .records-table td { padding: .6rem .85rem; }
          .scanner-frame { width: 160px; height: 160px; }
          .pet-modal-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── Dashboard (original: metrics + my schedule + my tasks) ── */}
      {activeTab === 'Dashboard' && (
        <div className="ga-section">
          <div className="grommer-metrics">
            <MetricCard
              label="In Progress"
              value={inProgress}
              icon={<path d="M4.5 12.75l6 6 9-13.5" />}
            />
            <MetricCard
              label="Pending"
              value={pending}
              icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />}
            />
            <MetricCard
              label="Completed"
              value={completed}
              icon={<path d="M4.5 12.75l6 6 9-13.5" />}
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
      )}

      {/* ── Scanner ── */}
      {activeTab === 'Scanner' && (
        <div className="ga-section">
          <DashboardCard title="QR Scanner">
            <QRScannerView />
          </DashboardCard>
        </div>
      )}

      {/* ── Records ── */}
      {activeTab === 'Records' && (
        <div className="ga-section">
          <RecordsView />
        </div>
      )}

      {/* ── Pet Profiles ── */}
      {activeTab === 'Pet Profiles' && (
        <div className="ga-section">
          <PetProfilesView />
        </div>
      )}
    </SidebarLayout>
  )
}

export default GrommerAttendantView
