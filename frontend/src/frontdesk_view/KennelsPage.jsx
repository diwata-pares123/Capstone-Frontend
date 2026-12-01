import { useEffect, useMemo, useState } from 'react'
import { QRCodeWriter, BarcodeFormat, EncodeHintType } from '@zxing/library'
import { ChevronLeft, ChevronRight, Printer, RefreshCw, Warehouse, ArrowRightLeft } from 'lucide-react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { getKennelList, reassignKennel } from '../services/trackingService.js'

// Frontdesk's view of every kennel: which pet is in it right now (from the
// real GET /tracking/kennels list, the same occupancy check-in/check-out
// change), plus printable kennel QR codes. The QR holds the kennel_id --
// exactly what the staff Kennel Scanner sends to POST /tracking/scan-kennel.
//
// GAP FIX: check-in itself still always auto-assigns a kennel (unchanged,
// business decision) -- what's new is "Reassign" below, a separate action
// here on an already-occupied kennel, backed by POST
// /tracking/kennels/reassign.

const STATUS_LOOK = {
  occupied: { label: 'Occupied', bg: '#e3f2fd', color: '#1565c0' },
  available: { label: 'Available', bg: '#e6f6e8', color: '#2e7d32' },
}
const statusLook = (status) => STATUS_LOOK[status] || { label: status ? status[0].toUpperCase() + status.slice(1) : 'Unknown', bg: '#f3f3f3', color: '#555' }

// Without a server session (demo sign-in) the page still shows the layout
const DEMO_KENNELS = Array.from({ length: 26 }, (_, i) => ({
  kennel_id: `demo-kennel-${i + 1}`,
  kennel_number: i + 1,
  room: i < 14 ? 'Dog Ward' : 'Cat Room',
  animal_type: i < 14 ? 'dog' : 'cat',
  status: [3, 6].includes(i) ? 'occupied' : 'available',
  current_pet_id: i === 3 ? 'demo-bella' : i === 6 ? 'demo-max' : null,
}))
const DEMO_PETS = { 'demo-bella': { name: 'Bella', ownerName: 'Irene Kim' }, 'demo-max': { name: 'Max', ownerName: 'Irene Kim' } }

// QR as an SVG string (kept as markup so the print window can use it too)
const qrSvg = (text, size = 180) => {
  const hints = new Map([[EncodeHintType.MARGIN, 1]])
  const matrix = new QRCodeWriter().encode(text, BarcodeFormat.QR_CODE, size, size, hints)
  let path = ''
  for (let y = 0; y < matrix.getHeight(); y++) {
    for (let x = 0; x < matrix.getWidth(); x++) {
      if (matrix.get(x, y)) path += `M${x} ${y}h1v1h-1z`
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${matrix.getWidth()} ${matrix.getHeight()}" shape-rendering="crispEdges" width="${size}" height="${size}"><rect width="100%" height="100%" fill="#fff"/><path d="${path}" fill="#000"/></svg>`
}

const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

const printKennelQrs = (kennels) => {
  const win = window.open('', '_blank', 'width=900,height=700')
  if (!win) { alert('Allow pop-ups for this site to print kennel QR codes.'); return }
  const cards = kennels.map((k) => `
    <div class="card">
      <div class="qr">${qrSvg(k.kennel_id, 200)}</div>
      <div class="num">Kennel ${escapeHtml(k.kennel_number)}</div>
      <div class="room">${escapeHtml(k.room || '')}</div>
    </div>`).join('')
  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Kennel QR codes</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 16px; }
      .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      .card { border: 1.5px dashed #999; border-radius: 10px; padding: 12px; text-align: center; break-inside: avoid; }
      .qr svg { width: 160px; height: 160px; }
      .num { font-size: 20px; font-weight: 800; margin-top: 6px; color: #0b3c3f; }
      .room { font-size: 12px; color: #555; }
      @media print { body { margin: 0; } }
    </style></head><body><div class="grid">${cards}</div>
    <script>window.onload = () => { window.focus(); window.print(); }<\/script></body></html>`)
  win.document.close()
}

const KennelsPage = ({ token, petInfoById = {} }) => {
  const [kennels, setKennels] = useState(token ? null : DEMO_KENNELS)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [refreshing, setRefreshing] = useState(false)
  const [qrFor, setQrFor] = useState(null)
  const [page, setPage] = useState(1)
  const [reassignFor, setReassignFor] = useState(null)
  const [reassignTo, setReassignTo] = useState(null)
  const [reassignError, setReassignError] = useState('')
  const [reassigning, setReassigning] = useState(false)

  const load = () => {
    if (!token) { setKennels(DEMO_KENNELS); return }
    setError('')
    setRefreshing(true)
    getKennelList({ token })
      .then((res) => {
        if (Array.isArray(res?.data)) setKennels(res.data)
        else setError(res?.message || 'Could not load kennels.')
      })
      .catch((err) => setError(err?.message || 'Could not load kennels.'))
      .finally(() => setRefreshing(false))
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(load, [token])

  const pets = token ? petInfoById : DEMO_PETS
  const sorted = useMemo(() => (kennels || []).slice().sort((a, b) => (a.kennel_number || 0) - (b.kennel_number || 0)), [kennels])
  const searchTerm = search.trim().toLowerCase()
  const visible = (filter === 'all' ? sorted : sorted.filter((k) => k.status === filter))
    .filter((k) => {
      if (!searchTerm) return true
      const pet = k.current_pet_id ? pets[k.current_pet_id] : null
      return [k.kennel_number, k.room, k.animal_type, k.status, pet?.name, pet?.ownerName]
        .some((value) => String(value || '').toLowerCase().includes(searchTerm))
    })
  const itemsPerPage = 8
  const totalPages = Math.max(1, Math.ceil(visible.length / itemsPerPage))
  const clampedPage = Math.min(page, totalPages)
  const paginatedKennels = visible.slice((clampedPage - 1) * itemsPerPage, clampedPage * itemsPerPage)
  const occupied = sorted.filter((k) => k.status === 'occupied').length
  const available = sorted.filter((k) => k.status === 'available').length

  const candidateKennels = reassignFor
    ? sorted.filter((k) => k.status === 'available' && k.animal_type === reassignFor.animal_type)
    : []

  const confirmReassign = () => {
    if (!reassignFor || !reassignTo) return
    setReassigning(true)
    setReassignError('')
    reassignKennel({ token, from_kennel_id: reassignFor.kennel_id, to_kennel_id: reassignTo.kennel_id })
      .then((res) => {
        if (!res?.success) {
          setReassignError(res?.message || 'Could not move this pet. Please try again.')
          return
        }
        setReassignFor(null)
        setReassignTo(null)
        load()
      })
      .catch((err) => setReassignError(err?.message || 'Could not move this pet. Please try again.'))
      .finally(() => setReassigning(false))
  }

  return (
    <>
      <style>{`
        .kennels__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
        .kennels__toolbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1rem; }
        .kennels__chips { display: flex; flex-wrap: wrap; gap: .5rem; }
        .kennels__chip { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .4rem .9rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .kennels__chip--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .kennels__actions { display: flex; gap: .5rem; flex-wrap: wrap; }
        .kennels__btn { display: inline-flex; align-items: center; gap: .4rem; border: 1.5px solid var(--teal); background: var(--teal); color: #fff; border-radius: 10px; padding: .5rem .9rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .kennels__btn--ghost { background: var(--white); color: var(--teal); }
        .kennels__note { font-size: .8rem; color: var(--text-muted); margin: 0 0 1rem; line-height: 1.5; }
        .kennels__grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .85rem; }
        .kennel { border: 1.5px solid var(--border); border-radius: var(--radius-sm); padding: .85rem .95rem; background: var(--white); display: flex; flex-direction: column; gap: .45rem; }
        .kennel--occupied { border-color: #b9d4f1; background: #f7fbff; }
        .kennel__top { display: flex; align-items: center; justify-content: space-between; gap: .5rem; }
        .kennel__num { font-size: 1.05rem; font-weight: 800; color: var(--teal); }
        .kennel__badge { font-size: .7rem; font-weight: 700; padding: .2rem .55rem; border-radius: 999px; white-space: nowrap; }
        .kennel__room { font-size: .74rem; color: var(--text-muted); }
        .kennel__pet { font-size: .88rem; color: var(--text); min-height: 2.5em; }
        .kennel__pet strong { display: block; }
        .kennel__pet span { font-size: .76rem; color: var(--text-light); }
        .kennel__actions-row { display: flex; gap: .4rem; flex-wrap: wrap; }
        .kennel__qr-btn { align-self: flex-start; display: inline-flex; align-items: center; gap: .3rem; border: 1px solid var(--border); background: var(--white); color: var(--teal); border-radius: 8px; padding: .3rem .6rem; font: inherit; font-size: .74rem; font-weight: 700; cursor: pointer; }
        .kennel__qr-btn:hover { border-color: var(--teal); }
        .kennels__reassign-list { max-height: 220px; overflow-y: auto; border: 1px solid var(--border); border-radius: 9px; margin: .75rem 0; text-align: left; }
        .kennels__reassign-row { display: block; width: 100%; text-align: left; padding: .55rem .75rem; border: none; background: none; cursor: pointer; font: inherit; font-size: .85rem; border-bottom: 1px solid var(--border); }
        .kennels__reassign-row:last-child { border-bottom: none; }
        .kennels__reassign-row:hover { background: var(--cream); }
        .kennels__reassign-row--selected { background: #e8f3f3; font-weight: 700; color: var(--teal); }
        .kennels__reassign-empty { padding: .75rem; color: var(--text-muted); font-size: .85rem; }
        .kennels__empty { text-align: center; color: var(--text-muted); padding: 2rem 1rem; }
        .kennels__error { color: #c62828; font-size: .85rem; margin: 0 0 1rem; }
        .kennels__pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
        .kennels__pagination-btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; }
        .kennels__pagination-btn:disabled { opacity: .35; cursor: not-allowed; }
        .kennels__pagination-label { font-weight: 600; color: #333; font-size: .85rem; min-width: 60px; text-align: center; }
        .kennels__modal { position: fixed; inset: 0; background: rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 1rem; }
        .kennels__modal-card { background: #fff; border-radius: var(--radius-md); padding: 1.5rem; text-align: center; max-width: 320px; width: 100%; }
        .kennels__modal-card h3 { margin: .5rem 0 0; color: var(--teal); }
        .kennels__modal-card p { margin: .2rem 0 1rem; font-size: .82rem; color: var(--text-muted); }
        .kennels__modal-qr svg { width: 200px; height: 200px; display: block; margin: 0 auto; }
        .kennels__modal-actions { display: flex; gap: .5rem; justify-content: center; }
        @media (max-width: 900px) { .kennels__grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        @media (max-width: 640px) { .kennels__stats { grid-template-columns: 1fr; } .kennels__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 420px) { .kennels__grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="kennels__stats">
        <MetricCard label="Total Kennels" value={kennels ? sorted.length : '—'} iconType="node" icon={<Warehouse size={22} />} iconColor="blue" />
        <MetricCard label="Occupied" value={kennels ? occupied : '—'} iconType="node" icon={<Warehouse size={22} />} iconColor="amber" />
        <MetricCard label="Available" value={kennels ? available : '—'} iconType="node" icon={<Warehouse size={22} />} iconColor="green" />
      </div>

      <DashboardCard title="Kennels">
        <p className="kennels__note">
          Who&apos;s in each kennel right now. A kennel is filled when a pet is checked in and freed at check-out.
          Print the kennel QR codes and stick each one on its kennel — staff scan them with the Kennel Scanner.
          {!token && ' (Sample kennels — sign in with a server account to see the real ones.)'}
        </p>
        {error && <p className="kennels__error">{error}</p>}
        <div className="kennels__toolbar">
          <div className="kennels__chips">
            {[['all', `All (${sorted.length})`], ['occupied', `Occupied (${occupied})`], ['available', `Available (${available})`]].map(([key, label]) => (
              <button key={key} type="button" className={`kennels__chip ${filter === key ? 'kennels__chip--active' : ''}`} onClick={() => { setFilter(key); setPage(1) }}>{label}</button>
            ))}
          </div>
          <div className="kennels__actions">
            <SearchInput
              placeholder="Search kennels or pets"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1) }}
            />
            <button type="button" className="kennels__btn kennels__btn--ghost" onClick={load} disabled={refreshing}>
              <RefreshCw size={15} /> {refreshing ? 'Refreshing…' : 'Refresh'}
            </button>
            <button type="button" className="kennels__btn" disabled={!sorted.length} onClick={() => printKennelQrs(sorted)}><Printer size={15} /> Print all QR codes</button>
          </div>
        </div>

        {!kennels ? (
          <p className="kennels__empty">Loading kennels…</p>
        ) : visible.length === 0 ? (
          <p className="kennels__empty">No kennels to show.</p>
        ) : (
          <>
            <div className="kennels__grid">
              {paginatedKennels.map((k) => {
                const look = statusLook(k.status)
                const pet = k.status === 'occupied' && k.current_pet_id ? pets[k.current_pet_id] : null
                return (
                  <div key={k.kennel_id} className={`kennel ${k.status === 'occupied' ? 'kennel--occupied' : ''}`}>
                    <div className="kennel__top">
                      <span className="kennel__num">Kennel {k.kennel_number}</span>
                      <span className="kennel__badge" style={{ background: look.bg, color: look.color }}>{look.label}</span>
                    </div>
                    <span className="kennel__room">{k.room}{k.animal_type ? ` · ${k.animal_type === 'cat' ? 'Cats' : 'Dogs'}` : ''}</span>
                    <div className="kennel__pet">
                      {k.status === 'occupied'
                        ? (pet ? <><strong>{pet.name}</strong><span>Owner: {pet.ownerName || '—'}</span></> : <span>Occupied (pet not in the list)</span>)
                        : <span>Empty</span>}
                    </div>
                    <div className="kennel__actions-row">
                      <button type="button" className="kennel__qr-btn" onClick={() => setQrFor(k)}><Printer size={13} /> Kennel QR</button>
                      {k.status === 'occupied' && (
                        <button type="button" className="kennel__qr-btn" onClick={() => { setReassignFor(k); setReassignTo(null); setReassignError('') }}>
                          <ArrowRightLeft size={13} /> Reassign
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
            {totalPages > 1 && (
              <div className="kennels__pagination" aria-label="Kennel pages">
                <button
                  className="kennels__pagination-btn"
                  type="button"
                  disabled={clampedPage === 1}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="kennels__pagination-label">{clampedPage} of {totalPages}</span>
                <button
                  className="kennels__pagination-btn"
                  type="button"
                  disabled={clampedPage >= totalPages}
                  onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </DashboardCard>

      {qrFor && (
        <div className="kennels__modal" onClick={() => setQrFor(null)}>
          <div className="kennels__modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="kennels__modal-qr" dangerouslySetInnerHTML={{ __html: qrSvg(qrFor.kennel_id, 200) }} />
            <h3>Kennel {qrFor.kennel_number}</h3>
            <p>{qrFor.room}</p>
            <div className="kennels__modal-actions">
              <button type="button" className="kennels__btn kennels__btn--ghost" onClick={() => setQrFor(null)}>Close</button>
              <button type="button" className="kennels__btn" onClick={() => printKennelQrs([qrFor])}><Printer size={15} /> Print</button>
            </div>
          </div>
        </div>
      )}

      {reassignFor && (
        <div className="kennels__modal" onClick={() => setReassignFor(null)}>
          <div className="kennels__modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Move from Kennel {reassignFor.kennel_number}</h3>
            <p>{pets[reassignFor.current_pet_id]?.name || 'This pet'} — pick an available {reassignFor.animal_type === 'cat' ? 'cat' : 'dog'} kennel</p>
            <div className="kennels__reassign-list">
              {candidateKennels.length === 0 ? (
                <div className="kennels__reassign-empty">No other available kennel for this animal type right now.</div>
              ) : (
                candidateKennels.map((k) => (
                  <button
                    key={k.kennel_id}
                    type="button"
                    className={`kennels__reassign-row ${reassignTo?.kennel_id === k.kennel_id ? 'kennels__reassign-row--selected' : ''}`}
                    onClick={() => setReassignTo(k)}
                  >
                    Kennel {k.kennel_number} — {k.room}
                  </button>
                ))
              )}
            </div>
            {reassignError && <p className="kennels__error">{reassignError}</p>}
            <div className="kennels__modal-actions">
              <button type="button" className="kennels__btn kennels__btn--ghost" onClick={() => setReassignFor(null)}>Cancel</button>
              <button type="button" className="kennels__btn" disabled={!reassignTo || reassigning} onClick={confirmReassign}>
                {reassigning ? 'Moving...' : 'Move Pet'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default KennelsPage
