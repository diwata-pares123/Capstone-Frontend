import { useState } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'

/* ─── Static appointment data matching the design ─── */
const appointments = [
  { id: 'PG-350', customerName: 'Riley Bautista', petName: 'Choco',    sex: 'Male',   service: 'Pet Grooming', schedule: '2:00 PM',  status: 'In Progress' },
  { id: 'PG-351', customerName: 'Rae Ignacio',    petName: 'Chuu',     sex: 'Female', service: 'Pet Grooming', schedule: '10:00 AM', status: 'In Progress' },
  { id: 'PG-352', customerName: 'James Yu',       petName: 'Kirby',    sex: 'Male',   service: 'Pet Grooming', schedule: '4:00 PM',  status: 'Pending' },
  { id: 'PG-353', customerName: 'Trina Lopez',    petName: 'Mochi',    sex: 'Female', service: 'Pet Grooming', schedule: '9:30 AM',  status: 'Completed' },
  { id: 'PG-354', customerName: 'Nathan Domingo', petName: 'Oreo',     sex: 'Male',   service: 'Pet Grooming', schedule: '6:00 PM',  status: 'Pending' },
  { id: 'PH-079', customerName: 'Miguel Laurel',  petName: 'Nori',     sex: 'Female', service: 'Pet Hotel',    schedule: '1:00 PM',  status: 'In Progress' },
  { id: 'PT-145', customerName: 'Katrina De Leon',petName: 'Chimmy',   sex: 'Male',   service: 'Pet Training', schedule: '1:30 PM',  status: 'In Progress' },
  { id: 'PT-146', customerName: 'Rafael Espiritu',petName: 'Latte',    sex: 'Female', service: 'Pet Training', schedule: '2:00 PM',  status: 'In Progress' },
  { id: 'PD-562', customerName: 'Nikko Valenzuela',petName: 'Hanamichi',sex: 'Male',  service: 'Pet Daycare',  schedule: '9:00 AM',  status: 'Completed' },
  { id: 'PG-355', customerName: 'Cheska Tolentino',petName: 'Poppy',   sex: 'Female', service: 'Pet Grooming', schedule: '9:00 AM',  status: 'Completed' },
  { id: 'PH-080', customerName: 'Gab Villafuerte',petName: 'Barkley',  sex: 'Male',   service: 'Pet Hotel',    schedule: '2:00 PM',  status: 'In Progress' },
  { id: 'PT-147', customerName: 'Patricia Evangelista', petName: 'Ube',sex: 'Female', service: 'Pet Training', schedule: '2:00 PM',  status: 'In Progress' },
  { id: 'PG-356', customerName: 'Renz Arboleda',  petName: 'Kobe',     sex: 'Male',   service: 'Pet Grooming', schedule: '5:00 PM',  status: 'Pending' },
  { id: 'PH-081', customerName: 'Adrian Fajardo', petName: 'Tofu',     sex: 'Male',   service: 'Pet Hotel',    schedule: '3:30 PM',  status: 'Pending' },
  { id: 'PT-148', customerName: 'Joshua Legaspi', petName: 'Zoro',     sex: 'Male',   service: 'Pet Training', schedule: '1:00 PM',  status: 'In Progress' },
]

/* ─── Tab icons ─── */
const TAB_ICONS = {
  Dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Records: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="16" y2="17" />
    </svg>
  ),
}

/* ─── Dashboard Tab ─── */
const DashboardView = ({ records }) => {
  const inProgress = records.filter(r => r.status === 'In Progress').length
  const pending    = records.filter(r => r.status === 'Pending').length
  const completed  = records.filter(r => r.status === 'Completed').length
  const total      = records.length

  const recent = records.slice(0, 5)

  return (
    <div className="fd-dashboard">
      <div className="fd-metrics">
        <MetricCard
          label="In Progress"
          value={inProgress}
          icon={<path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />}
        />
        <MetricCard
          label="Pending"
          value={pending}
          icon={<path d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />}
        />
        <MetricCard
          label="Completed"
          value={completed}
          icon={<path d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />}
        />
        <MetricCard
          label="Total Today"
          value={total}
          icon={<path d="M6.75 3v2.25M17.25 3v2.25M3 9.75h18M4.5 6.75h15a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-9A2.25 2.25 0 0 1 4.5 6.75Z" />}
        />
      </div>

      <div className="fd-grid">
        <div className="fd-card">
          <div className="fd-card-header">
            <h3 className="fd-card-title">Recent Appointments</h3>
          </div>
          <div className="fd-table-wrap">
            <table className="fd-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Pet</th>
                  <th>Service</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(row => (
                  <tr key={row.id}>
                    <td className="fd-id">{row.id}</td>
                    <td>{row.customerName}</td>
                    <td>{row.petName}</td>
                    <td>{row.service}</td>
                    <td>{row.schedule}</td>
                    <td>
                      <span className={`fd-badge fd-badge--${row.status.replace(/\s+/g, '-').toLowerCase()}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="fd-card">
          <div className="fd-card-header">
            <h3 className="fd-card-title">Today's Summary</h3>
          </div>
          <div className="fd-summary-list">
            {[
              { label: 'Pet Grooming',  count: records.filter(r => r.service === 'Pet Grooming').length,  color: '#c9a96e' },
              { label: 'Pet Hotel',     count: records.filter(r => r.service === 'Pet Hotel').length,     color: '#0b3c3f' },
              { label: 'Pet Training',  count: records.filter(r => r.service === 'Pet Training').length,  color: '#164f52' },
              { label: 'Pet Daycare',   count: records.filter(r => r.service === 'Pet Daycare').length,   color: '#8a9bb0' },
            ].map(item => (
              <div key={item.label} className="fd-summary-item">
                <div className="fd-summary-dot" style={{ background: item.color }} />
                <span className="fd-summary-label">{item.label}</span>
                <span className="fd-summary-count">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Records Tab ─── */
const RecordsView = ({ records, onStatusChange }) => {
  const [search, setSearch]       = useState('')
  const [sortMode, setSortMode]   = useState('service_asc')
  const [dateFilter, setDateFilter] = useState(new Date().toISOString().split('T')[0])
  const [selectedPet, setSelectedPet] = useState(null)

  const sortOptions = [
    { value: 'service_asc', label: 'Service ID ↑' },
    { value: 'service_desc', label: 'Service ID ↓' },
    { value: 'schedule_asc', label: 'Schedule (Earliest)' },
    { value: 'schedule_desc', label: 'Schedule (Latest)' },
    { value: 'status', label: 'Status (Pending First)' }
  ]

  const parseTime = (t) => {
    const [time, period] = t.split(' ')
    let [h, m] = time.split(':').map(Number)
    if (period === 'PM' && h !== 12) h += 12
    if (period === 'AM' && h === 12) h = 0
    return h * 60 + m
  }

  const statusWeight = { 'Pending': 0, 'In Progress': 1, 'Completed': 2 }

  let filtered = records.filter(r => {
    const matchSearch = r.customerName.toLowerCase().includes(search.toLowerCase()) ||
                        r.petName.toLowerCase().includes(search.toLowerCase()) ||
                        r.id.toLowerCase().includes(search.toLowerCase())
    return matchSearch
  })

  filtered = filtered.sort((a, b) => {
    if (sortMode === 'service_asc') return a.id.localeCompare(b.id)
    if (sortMode === 'service_desc') return b.id.localeCompare(a.id)
    if (sortMode === 'schedule_asc') return parseTime(a.schedule) - parseTime(b.schedule)
    if (sortMode === 'schedule_desc') return parseTime(b.schedule) - parseTime(a.schedule)
    if (sortMode === 'status') return (statusWeight[a.status] ?? 3) - (statusWeight[b.status] ?? 3)
    return 0
  })

  return (
    <div className="fd-records">
      <div className="fd-records-header">
        <h2 className="fd-records-title">Appointments</h2>
        <div className="fd-records-controls">
          <div className="fd-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              className="fd-search"
              placeholder="Search..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <select
            className="fd-select-control"
            value={sortMode}
            onChange={e => setSortMode(e.target.value)}
          >
            {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <div className="fd-date-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <input
              type="date"
              className="fd-date-input"
              value={dateFilter}
              onChange={e => setDateFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="fd-table-wrap">
        <table className="fd-table">
          <thead>
            <tr>
              <th>Service ID</th>
              <th>Customer Name</th>
              <th>Pet Name</th>
              <th>Service</th>
              <th>Schedule</th>
              <th>Status</th>
              <th>Profile</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id}>
                <td className="fd-id">{row.id}</td>
                <td>{row.customerName}</td>
                <td>{row.petName}</td>
                <td>{row.service}</td>
                <td>{row.schedule}</td>
                <td>
                  <div className={`fd-status-wrap fd-status--${row.status.replace(/\s+/g, '-').toLowerCase()}`}>
                    <select
                      className="fd-status-select"
                      value={row.status}
                      onChange={e => onStatusChange(row.id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <svg className="fd-status-chevron" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </td>
                <td>
                  <button
                    className="fd-view-profile-btn"
                    onClick={() => setSelectedPet(row)}
                  >
                    View Profile
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', color: 'var(--text-light)', padding: '2rem' }}>
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="fd-table-footer">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      {selectedPet && (
        <div className="fd-modal-overlay" onClick={() => setSelectedPet(null)}>
          <div className="fd-modal-content" onClick={e => e.stopPropagation()}>
            <button className="fd-modal-close" onClick={() => setSelectedPet(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="fd-modal-header">
              <div className="fd-modal-avatar">🐾</div>
              <div>
                <h3 className="fd-modal-title">{selectedPet.petName}</h3>
                <p className="fd-modal-subtitle">Owner: {selectedPet.customerName}</p>
              </div>
            </div>
            <div className="fd-modal-body">
              <h4 className="fd-modal-section-title">PHYSICAL &amp; HEALTH RECORDS</h4>
              <div className="fd-modal-grid">
                <div className="fd-modal-field"><label>Pet Name <span>*</span></label><input readOnly value={selectedPet.petName} /></div>
                <div className="fd-modal-field"><label>Breed <span>*</span></label><input readOnly value="Mixed Breed" /></div>
                <div className="fd-modal-field"><label>Birthdate <span>*</span></label><input readOnly value="10/12/2022" /></div>
                <div className="fd-modal-field"><label>Age <span>*</span></label><input readOnly value="2 years" /></div>
                <div className="fd-modal-field"><label>Sex <span>*</span></label><input readOnly value={selectedPet.sex} /></div>
                <div className="fd-modal-field"><label>Weight <span>*</span></label><input readOnly value="12 lbs" /></div>
                <div className="fd-modal-field"><label>Vaccination Records <span>*</span></label><input readOnly value="Up to date" /></div>
                <div className="fd-modal-field"><label>Dietary Restrictions <span>*</span></label><input readOnly value="None" /></div>
                <div className="fd-modal-field"><label>Allergies <span>*</span></label><input readOnly value="None" /></div>
                <div className="fd-modal-field"><label>Disability <span>*</span></label><input readOnly value="None" /></div>
                <div className="fd-modal-field"><label>Medications <span>*</span></label><input readOnly value="Vitamins" /></div>
              </div>

              <h4 className="fd-modal-section-title">BEHAVIORAL &amp; CONFLICT-AWARE</h4>
              <div className="fd-modal-grid">
                <div className="fd-modal-field"><label>Temperament <span>*</span></label><input readOnly value="Friendly" /></div>
                <div className="fd-modal-field"><label>Triggers <span>*</span></label><input readOnly value="Loud Noises" /></div>
                <div className="fd-modal-field"><label>Social Preference <span>*</span></label><input readOnly value="Social" /></div>
                <div className="fd-modal-field"><label>Compatibility <span>*</span></label><input readOnly value="Dogs, Cats" /></div>
              </div>

              <h4 className="fd-modal-section-title">CONTACT DETAILS</h4>
              <div className="fd-modal-grid">
                <div className="fd-modal-field"><label>Owner's Name <span>*</span></label><input readOnly value={selectedPet.customerName} /></div>
                <div className="fd-modal-field"><label>Contact No. <span>*</span></label><input readOnly value="09123456789" /></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── Main FrontdeskView ─── */
const FrontdeskView = ({ onSettings, userName, role, onLogout }) => {
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [records, setRecords]     = useState(appointments)

  const handleStatusChange = (id, newStatus) => {
    setRecords(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r))
  }

  const navItems = ['Dashboard', 'Records'].map(label => ({
    label,
    icon: TAB_ICONS[label],
    onClick: () => setActiveTab(label),
  }))

  return (
    <>
      <style>{`
        /* ── Shared layout helpers ── */
        .fd-metrics {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .fd-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
          align-items: start;
        }

        /* ── Card ── */
        .fd-card {
          background: var(--white, #fff);
          border-radius: 16px;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 2px 8px rgba(11,60,63,0.08);
          overflow: hidden;
        }
        .fd-card-header {
          padding: 1.25rem 1.5rem 0.75rem;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }
        .fd-card-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          margin: 0;
        }

        /* ── Table ── */
        .fd-table-wrap {
          overflow-x: auto;
        }
        .fd-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.88rem;
        }
        .fd-table th {
          text-align: left;
          padding: 0.75rem 1rem;
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          border-bottom: 2px solid rgba(0,0,0,0.07);
          white-space: nowrap;
          background: rgba(11,60,63,0.02);
        }
        .fd-table td {
          padding: 0.75rem 1rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
          color: #333;
          vertical-align: middle;
        }
        .fd-table tr:last-child td { border-bottom: none; }
        .fd-table tr:hover td { background: rgba(201,169,110,0.04); }
        .fd-id {
          font-weight: 700;
          color: var(--teal, #0b3c3f) !important;
          font-family: 'Courier New', monospace;
        }

        /* ── Static badge (dashboard) ── */
        .fd-badge {
          display: inline-block;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          font-size: 0.78rem;
          font-weight: 600;
          white-space: nowrap;
        }
        .fd-badge--in-progress { background: #fff3cd; color: #856404; }
        .fd-badge--pending     { background: #f0f0f0; color: #555; }
        .fd-badge--completed   { background: #d4edda; color: #155724; }

        /* ── Status dropdown (records) ── */
        .fd-status-wrap {
          display: inline-flex;
          align-items: center;
          border-radius: 999px;
          padding: 0.25rem 0.5rem 0.25rem 0.75rem;
          gap: 0.25rem;
          position: relative;
        }
        .fd-status--in-progress { background: #fff3cd; }
        .fd-status--pending     { background: #f0f0f0; }
        .fd-status--completed   { background: #d4edda; }
        .fd-status-select {
          appearance: none;
          background: transparent;
          border: none;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          padding: 0;
          line-height: 1;
        }
        .fd-status--in-progress .fd-status-select { color: #856404; }
        .fd-status--pending     .fd-status-select { color: #555; }
        .fd-status--completed   .fd-status-select { color: #155724; }
        .fd-status-chevron { flex-shrink: 0; opacity: 0.6; pointer-events: none; }

        /* ── Summary list ── */
        .fd-summary-list {
          padding: 1rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .fd-summary-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .fd-summary-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .fd-summary-label {
          flex: 1;
          font-size: 0.9rem;
          color: #444;
        }
        .fd-summary-count {
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          font-size: 0.95rem;
        }

        /* ── Records page ── */
        .fd-records {
          background: var(--white, #fff);
          border-radius: 16px;
          border: 1px solid rgba(0,0,0,0.06);
          box-shadow: 0 2px 8px rgba(11,60,63,0.08);
          overflow: hidden;
        }
        .fd-records-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }
        .fd-records-title {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal, #0b3c3f);
          margin: 0;
        }
        .fd-records-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .fd-search-wrap {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: #f5f5f5;
          border-radius: 999px;
          padding: 0.4rem 0.9rem;
        }
        .fd-search-wrap svg { color: #888; flex-shrink: 0; }
        .fd-search {
          border: none;
          background: transparent;
          outline: none;
          font-size: 0.85rem;
          width: 140px;
          font-family: inherit;
          color: #333;
        }
        .fd-select-control {
          padding: 0.4rem 0.75rem;
          border: 1px solid rgba(0,0,0,0.12);
          border-radius: 999px;
          font-size: 0.82rem;
          font-family: inherit;
          background: #fff;
          color: #333;
          cursor: pointer;
        }
        .fd-date-wrap {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.75rem;
          border: 1px solid rgba(0,0,0,0.12);
          border-radius: 999px;
          background: #fff;
          color: #555;
          cursor: pointer;
        }
        .fd-date-wrap svg { flex-shrink: 0; color: #888; }
        .fd-date-input {
          border: none;
          outline: none;
          background: transparent;
          font-size: 0.82rem;
          font-family: inherit;
          color: #333;
          cursor: pointer;
          width: 120px;
        }
        .fd-date-input::-webkit-calendar-picker-indicator {
          opacity: 0;
          position: absolute;
          width: 100%;
          cursor: pointer;
        }
        .fd-table-footer {
          display: flex;
          justify-content: center;
          padding: 0.75rem;
          border-top: 1px solid rgba(0,0,0,0.06);
          color: #aaa;
        }

        /* ── Dashboard grid ── */
        .fd-dashboard {}

        /* ── Pet Modal & Profile Button ── */
        .fd-view-profile-btn {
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
        .fd-view-profile-btn:hover {
          background: #164f52;
        }
        .fd-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
          animation: fd-fade 0.2s ease;
        }
        @keyframes fd-fade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fd-modal-content {
          background: var(--white, #fff);
          width: 100%;
          max-width: 600px;
          max-height: 90vh;
          border-radius: 12px;
          overflow-y: auto;
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .fd-modal-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: #333;
          color: white;
          border: none;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: transform 0.2s;
        }
        .fd-modal-close:hover { transform: scale(1.05); }
        .fd-modal-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }
        .fd-modal-avatar {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          flex-shrink: 0;
          background: #e6e6e6;
        }
        .fd-modal-title { margin: 0; font-size: 1.25rem; font-weight: 700; color: var(--teal, #0b3c3f); }
        .fd-modal-subtitle { margin: 0.25rem 0 0; font-size: 0.9rem; color: #666; }
        .fd-modal-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .fd-modal-section-title { margin: 0 0 1rem; font-size: 0.85rem; font-weight: 700; color: var(--teal, #0b3c3f); text-transform: uppercase; letter-spacing: 0.5px; }
        .fd-modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .fd-modal-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .fd-modal-field label { font-size: 0.8rem; font-weight: 600; color: var(--teal, #0b3c3f); }
        .fd-modal-field label span { color: #d32f2f; }
        .fd-modal-field input { padding: 0.6rem 0.75rem; border: 1px solid rgba(0,0,0,0.12); border-radius: 4px; font-size: 0.85rem; color: #333; background: #fff; outline: none; }
        .fd-modal-field input:focus { border-color: var(--teal, #0b3c3f); }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .fd-metrics { grid-template-columns: repeat(2, 1fr); }
          .fd-grid    { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .fd-metrics { grid-template-columns: 1fr; }
          .fd-records-header { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <SidebarLayout
        title={activeTab}
        userName={userName}
        role={role}
        onLogout={onLogout}
        onSettings={onSettings}
        activeNav={activeTab}
        navItems={navItems}
      >
        {activeTab === 'Dashboard' && (
          <DashboardView records={records} />
        )}
        {activeTab === 'Records' && (
          <RecordsView records={records} onStatusChange={handleStatusChange} />
        )}
      </SidebarLayout>
    </>
  )
}

export default FrontdeskView
