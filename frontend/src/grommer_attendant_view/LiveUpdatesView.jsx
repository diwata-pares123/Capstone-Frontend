import { useState } from 'react'
import { Camera, Video, X, RefreshCw } from 'lucide-react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { useLocalStore, isoDay } from '../utils/localStore.js'
import LiveCameraCapture from './LiveCameraCapture.jsx'
import {
  trackingUpdateStore, addTrackingUpdate, removeTrackingUpdate, updatesForBooking, UPDATE_TYPES, MAX_VIDEO_BYTES,
} from '../utils/trackingUpdateStore.js'
import { logAuditEvent } from '../utils/auditLog.js'

const formatTime = (iso) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
const formatDate = (d) => new Date(`${String(d).slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

// Live = Front Desk has checked the pet in and not checked it out yet.
// Upcoming pets aren't here yet; Completed means checked out (pet has left),
// so neither gets live updates. ('Checked In' is the demo wording.)
const isLive = (appt) => ['In Progress', 'Checked In'].includes(appt.status)

// No caption: the photo/clip is taken on the spot and speaks for itself
const emptyDraft = (isGroomer) => ({ title: isGroomer ? 'Grooming — After' : 'Playtime', caption: '', mediaUrl: '', mediaType: '', mime: '' })

// Live Updates: photos/short clips taken right now with the device camera
// (no gallery uploads) of pets currently checked in, sent to the owner's
// Live Pet Tracking page. Not filtered by booking date — a hotel stay that
// started days ago is still live today. Appointment details/requests are
// in the separate Appointments tab.
const LiveUpdatesView = ({ appointments = [], isGroomer, userName, role }) => {
  const updates = useLocalStore(trackingUpdateStore)
  const [openId, setOpenId] = useState(null)
  const [draft, setDraft] = useState(() => emptyDraft(isGroomer))
  const [error, setError] = useState('')
  const [cameraFor, setCameraFor] = useState(null)
  const [preview, setPreview] = useState(null)

  const today = isoDay(0)
  const live = appointments.filter(isLive)
  const upcomingToday = appointments.filter((a) => a.status === 'Upcoming' && String(a.date).slice(0, 10) === today).length
  const sentToday = updates.filter((u) => live.some((a) => String(a.id) === String(u.bookingId)) && String(u.createdAt).slice(0, 10) === today).length

  const openComposer = (appt) => {
    setOpenId(openId === appt.id ? null : appt.id)
    setDraft(emptyDraft(isGroomer))
    setError('')
  }

  const send = (appt) => {
    if (!draft.mediaUrl) return
    const ok = addTrackingUpdate({ booking: appt, ...draft, sentBy: userName })
    if (!ok) {
      setError('This device ran out of space for updates. Take a photo or a shorter clip.')
      return
    }
    logAuditEvent({
      role,
      actor: userName,
      module: 'Live Updates',
      action: `Sent live ${draft.mediaType} to owner`,
      details: `${appt.pet} (${appt.customer}) — ${draft.title}`,
    })
    setOpenId(null)
    setDraft(emptyDraft(isGroomer))
  }

  return (
    <>
      <style>{`
        .appt-updates__intro { color: var(--text-muted); margin: 0 0 1rem; line-height: 1.6; }
        .appt-updates__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: .75rem; margin-bottom: 1.25rem; }
        .appt-updates__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .appt-updates__stat-value { font-size: 1.5rem; font-weight: 800; color: var(--teal); }
        .appt-updates__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .appt-updates__note { margin: 0 0 1rem; font-size: .82rem; color: var(--text-muted); }
        .appt-updates__list { display: flex; flex-direction: column; gap: .85rem; }
        .appt-card { border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 1rem 1.1rem; background: var(--white); }
        .appt-card__head { display: flex; align-items: center; gap: .85rem; flex-wrap: wrap; }
        .appt-card__time { font-weight: 800; color: var(--teal); min-width: 72px; }
        .appt-card__info { flex: 1; min-width: 180px; }
        .appt-card__pet { font-weight: 700; color: var(--text); }
        .appt-card__sub { font-size: .8rem; color: var(--text-muted); }
        .appt-card__btn { display: inline-flex; align-items: center; gap: .35rem; border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .45rem .95rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .appt-card__btn--ghost { background: #e8f3f3; color: var(--teal); }
        .appt-card__btn:disabled { opacity: .45; cursor: not-allowed; }
        .appt-composer { margin-top: .9rem; padding-top: .9rem; border-top: 1px dashed var(--border); display: grid; grid-template-columns: 200px 1fr; gap: .85rem; }
        .appt-composer__shot { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .4rem; height: 170px; border: 2px dashed var(--border); border-radius: 12px; color: var(--teal); background: #f6fafa; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; text-align: center; padding: .5rem; overflow: hidden; position: relative; }
        .appt-composer__shot:hover { border-color: var(--gold); }
        .appt-composer__shot img, .appt-composer__shot video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .appt-composer__shot small { font-weight: 500; color: var(--text-muted); font-size: .74rem; }
        .appt-composer__retake { position: absolute; right: 6px; bottom: 6px; display: inline-flex; align-items: center; gap: .25rem; background: rgba(0,0,0,.6); color: #fff; border-radius: 999px; padding: .2rem .55rem; font-size: .7rem; font-weight: 700; }
        .appt-composer__fields { display: flex; flex-direction: column; gap: .5rem; }
        .appt-composer__actions { display: flex; gap: .4rem; justify-content: flex-end; flex-wrap: wrap; margin-top: auto; }
        .appt-composer__fields { justify-content: space-between; }
        .appt-composer__other { border: 1px solid var(--border); border-radius: 10px; padding: .5rem .65rem; font: inherit; font-size: .86rem; background: #fff; color: var(--text); }
        .appt-composer__error { grid-column: 1 / -1; color: #c62828; font-size: .82rem; margin: 0; }
        .appt-card__sent { display: flex; gap: .5rem; flex-wrap: wrap; margin-top: .75rem; }
        .appt-thumb { position: relative; width: 74px; height: 74px; border-radius: 10px; overflow: hidden; border: 1px solid var(--border); cursor: pointer; background: #000; }
        .appt-thumb img, .appt-thumb video { width: 100%; height: 100%; object-fit: cover; display: block; }
        .appt-thumb__tag { position: absolute; left: 4px; bottom: 4px; background: rgba(0,0,0,.6); color: #fff; font-size: .6rem; font-weight: 700; border-radius: 4px; padding: 1px 4px; }
        .appt-thumb__remove { position: absolute; top: 3px; right: 3px; width: 20px; height: 20px; border-radius: 50%; border: 0; background: rgba(0,0,0,.6); color: #fff; display: flex; align-items: center; justify-content: center; cursor: pointer; padding: 0; }
        .appt-updates__empty { text-align: center; color: var(--text-muted); padding: 2rem 1rem; }
        .appt-preview { position: fixed; inset: 0; background: rgba(0,0,0,.8); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .6rem; z-index: 3000; padding: 1rem; }
        .appt-preview img, .appt-preview video { max-width: min(900px, 100%); max-height: 78vh; border-radius: 12px; }
        .appt-preview p { color: #fff; margin: 0; text-align: center; font-size: .9rem; }
        @media (max-width: 640px) { .appt-composer { grid-template-columns: 1fr; } .appt-updates__stats { grid-template-columns: 1fr; } }
      `}</style>

      <div className="appt-updates__stats">
        <div className="appt-updates__stat"><div className="appt-updates__stat-value">{live.length}</div><div className="appt-updates__stat-label">Checked In Now</div></div>
        <div className="appt-updates__stat"><div className="appt-updates__stat-value">{sentToday}</div><div className="appt-updates__stat-label">Live Updates Sent Today</div></div>
        <div className="appt-updates__stat"><div className="appt-updates__stat-value">{upcomingToday}</div><div className="appt-updates__stat-label">Arriving Later Today</div></div>
      </div>

      <DashboardCard title="Send Live Updates">
        <p className="appt-updates__intro">
          Take a photo or short clip of the pet right now with your phone camera. It shows up instantly on the owner's Live Pet Tracking page and they get a notification.
        </p>
        <p className="appt-updates__note">
          Only pets that are checked in are listed. Arriving pets appear once Front Desk checks them in, and they drop off once they're checked out.
        </p>
        {live.length === 0 ? (
          <div className="appt-updates__empty">No pets of yours are checked in right now.</div>
        ) : (
          <div className="appt-updates__list">
            {live.map((appt) => {
              const sent = updatesForBooking(updates, appt.id)
              const isOpen = openId === appt.id
              const startedEarlier = String(appt.date).slice(0, 10) < today
              return (
                <div key={appt.id} className="appt-card">
                  <div className="appt-card__head">
                    <span className="appt-card__time">{appt.time}</span>
                    <div className="appt-card__info">
                      <div className="appt-card__pet">{appt.pet} · {appt.service}</div>
                      <div className="appt-card__sub">
                        Owner: {appt.customer}
                        {startedEarlier ? ` · checked in since ${formatDate(appt.date)}` : ''}
                        {sent.length ? ` · ${sent.length} update${sent.length === 1 ? '' : 's'} sent` : ''}
                      </div>
                    </div>
                    <StatusBadge status="In Progress" />
                    <button type="button" className={`appt-card__btn ${isOpen ? 'appt-card__btn--ghost' : ''}`} onClick={() => openComposer(appt)}>
                      {isOpen ? 'Close' : <><Camera size={15} /> Send Update</>}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="appt-composer">
                      <button type="button" className="appt-composer__shot" onClick={() => setCameraFor(appt.id)}>
                        {draft.mediaUrl ? (
                          <>
                            {draft.mediaType === 'video'
                              ? <video src={draft.mediaUrl} muted playsInline />
                              : <img src={draft.mediaUrl} alt="Captured update" />}
                            <span className="appt-composer__retake"><RefreshCw size={11} /> Retake</span>
                          </>
                        ) : (
                          <><Camera size={24} /><span>Open Camera</span><small>Photo or clip up to 10s</small></>
                        )}
                      </button>
                      <div className="appt-composer__fields">
                        <CustomSelect
                          value={draft.title}
                          options={UPDATE_TYPES}
                          onChange={(title) => setDraft((d) => ({ ...d, title, caption: title === 'Other' ? d.caption : '' }))}
                          placeholder="Update type"
                          hidePlaceholderOption
                        />
                        {draft.title === 'Other' && (
                          <input
                            type="text"
                            className="appt-composer__other"
                            placeholder="What's this update about?"
                            value={draft.caption}
                            onChange={(e) => setDraft((d) => ({ ...d, caption: e.target.value }))}
                          />
                        )}
                        <div className="appt-composer__actions">
                          <button type="button" className="appt-card__btn" disabled={!draft.mediaUrl || (draft.title === 'Other' && !draft.caption.trim())} onClick={() => send(appt)}>
                            {draft.mediaType === 'video' ? <Video size={15} /> : <Camera size={15} />} Send to Owner
                          </button>
                        </div>
                      </div>
                      {error && <p className="appt-composer__error">{error}</p>}
                    </div>
                  )}

                  {sent.length > 0 && (
                    <div className="appt-card__sent">
                      {sent.map((u) => (
                        <div key={u.id} className="appt-thumb" onClick={() => setPreview(u)} title={`${u.title} · ${formatTime(u.createdAt)}`}>
                          {u.mediaType === 'video' ? <video src={u.mediaUrl} muted playsInline /> : <img src={u.mediaUrl} alt={u.title} />}
                          <span className="appt-thumb__tag">{formatTime(u.createdAt)}</span>
                          <button
                            type="button"
                            className="appt-thumb__remove"
                            aria-label="Remove update"
                            title="Remove (also hides it from the owner)"
                            onClick={(e) => { e.stopPropagation(); removeTrackingUpdate(u.id) }}
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </DashboardCard>

      {cameraFor && (
        <LiveCameraCapture
          maxVideoSeconds={10}
          maxVideoBytes={MAX_VIDEO_BYTES}
          onClose={() => setCameraFor(null)}
          onCapture={(shot) => {
            setDraft((d) => ({ ...d, ...shot }))
            setError('')
            setCameraFor(null)
          }}
        />
      )}

      {preview && (
        <div className="appt-preview" onClick={() => setPreview(null)}>
          {preview.mediaType === 'video'
            ? <video src={preview.mediaUrl} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
            : <img src={preview.mediaUrl} alt={preview.title} />}
          <p>{preview.title}{preview.caption ? ` — ${preview.caption}` : ''} · sent {formatTime(preview.createdAt)} by {preview.sentBy}</p>
        </div>
      )}
    </>
  )
}

export default LiveUpdatesView
