import { useEffect, useState } from 'react'
import { Camera, RefreshCw } from 'lucide-react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { isoDay } from '../utils/localStore.js'
import LiveCameraCapture from './LiveCameraCapture.jsx'
import { UPDATE_TYPES } from '../utils/trackingUpdateStore.js'
import { sendLiveUpdate, listLiveUpdates, localLiveUpdatesStore } from '../services/trackingService.js'
import { SERVICE_COLORS } from '../utils/serviceTypes.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { notify, userAudience } from '../utils/notificationStore.js'
import { useFocusHighlight } from '../hooks/useFocusHighlight.js'

const formatTime = (iso) => new Date(iso).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
const formatDate = (d) => new Date(`${String(d).slice(0, 10)}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

// Live = Frontdesk has checked the pet in and not checked it out yet.
// Upcoming pets aren't here yet; Completed means checked out (pet has left),
// so neither gets live updates. ('Checked In' is the demo wording.)
// Official service name (Pet Hotel, not the demo's "Hourly Stay")
const serviceName = (appt) => SERVICE_COLORS[appt.type]?.label || appt.service

// Demo bookings have no real pet id, so they're keyed by pet name
const petKey = (appt) => String(appt.petId || appt.pet || '')

const isLive = (appt) => ['In Progress', 'Checked In'].includes(appt.status)

// No caption: the photo is taken on the spot and speaks for itself
const emptyDraft = (isGroomer) => ({ title: isGroomer ? 'Grooming — After' : 'Playtime', caption: '', mediaUrl: '', mime: '' })

// Live Updates: real photos taken right now with the device camera (no
// gallery uploads) of pets currently checked in, sent to the owner's Live
// Pet Tracking page. Not filtered by booking date — a hotel stay that
// started days ago is still live today. Appointment details/requests are
// in the separate Appointments tab.
//
// GAP FIX: this used to be entirely local (trackingUpdateStore) -- a photo
// sent on one device was invisible on any other device/session, including
// the owner's own if they weren't on the exact same browser. Real
// POST/GET /tracking/live-updates are now wired in. Photo-only by design
// (video capture removed from LiveCameraCapture.jsx too, not left dead) --
// the real endpoint rejects any non-image mime with a 400. There's no real
// delete endpoint for a sent update, so the old "Remove" action is gone,
// not faked.
const LiveUpdatesView = ({ appointments = [], isGroomer, userName, currentUserId, role, token, focusTarget }) => {
  useFocusHighlight(focusTarget)
  const [openId, setOpenId] = useState(null)
  const [draft, setDraft] = useState(() => emptyDraft(isGroomer))
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [cameraFor, setCameraFor] = useState(null)
  const [preview, setPreview] = useState(null)
  const [updatesByPet, setUpdatesByPet] = useState({})

  const today = isoDay(0)
  const live = appointments.filter(isLive)
  const upcomingToday = appointments.filter((a) => a.status === 'Upcoming' && String(a.date).slice(0, 10) === today).length

  // media_url on each record is a signed URL valid 10 minutes -- re-fetched
  // fresh every time, per real pet (the endpoint has no bulk variant).
  const livePetsKey = live.map((a) => `${petKey(a)}|${a.petId || ''}|${a.pet || ''}`).join(',')
  const refetchUpdates = () => {
    const seen = new Set()
    live.forEach((appt) => {
      const key = petKey(appt)
      if (!key || seen.has(key)) return
      seen.add(key)
      listLiveUpdates({ token, pet_id: appt.petId, pet_name: appt.pet })
        .then((res) => { if (res?.success && Array.isArray(res.data)) setUpdatesByPet((prev) => ({ ...prev, [key]: res.data })) })
        .catch(() => {})
    })
  }
  useEffect(() => {
    refetchUpdates()
    return localLiveUpdatesStore.subscribe(refetchUpdates)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, livePetsKey])

  const updatesForBooking = (appt) => (updatesByPet[petKey(appt)] || []).filter((u) => String(u.booking_id) === String(appt.id))
  // sent_by is a raw UUID with no name-resolution endpoint this role can
  // call (GET /auth/accounts is Business Owner/Frontdesk/Manager only) --
  // this is the only identity this view can actually confirm.
  const senderName = (sentBy, sentByName) => sentByName || (String(sentBy) === String(currentUserId) ? userName : 'Pawsitive staff')
  const sentToday = live.reduce((sum, appt) => sum + updatesForBooking(appt).filter((u) => String(u.created_at).slice(0, 10) === today).length, 0)

  const openComposer = (appt) => {
    setOpenId(openId === appt.id ? null : appt.id)
    setDraft(emptyDraft(isGroomer))
    setError('')
  }

  const send = (appt) => {
    if (!draft.mediaUrl || sending) return
    setSending(true)
    setError('')
    sendLiveUpdate({
      token,
      booking_id: appt.id,
      pet_id: appt.petId,
      pet_name: appt.pet,
      owner_name: appt.customer,
      sent_by: currentUserId,
      sent_by_name: userName,
      title: draft.title,
      caption: draft.caption.trim() || undefined,
      media: draft.mediaUrl,
      mime: draft.mime,
    })
      .then((res) => {
        setSending(false)
        if (!res?.success) { setError(res?.message || 'Could not send this update. Please try again.'); return }
        // Saved on this device (no backend route): ping the owner here too.
        // With the backend, the server sends the owner's notification.
        if (res.local) {
          notify({
            audience: userAudience(appt.customer),
            title: `New photo of ${appt.pet}`,
            body: `${draft.title}${draft.caption.trim() ? ` — ${draft.caption.trim()}` : ''}. See it on ${appt.pet}'s Live Pet Tracking page.`,
            link: 'mypet',
            targetId: appt.petId,
          })
        }
        logAuditEvent({
          role,
          actor: userName,
          module: 'Live Updates',
          action: 'Sent live photo to owner',
          details: `${appt.pet} (${appt.customer}) — ${draft.title}`,
        })
        setOpenId(null)
        setDraft(emptyDraft(isGroomer))
        refetchUpdates()
      })
      .catch((err) => {
        setSending(false)
        setError(err?.message || 'Could not send this update. Please try again.')
      })
  }

  return (
    <>
      <style>{`
        .appt-updates__intro { color: var(--text-muted); margin: 0 0 1rem; line-height: 1.6; }
        .appt-updates__stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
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
        .appt-composer__shot img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
        .appt-composer__shot small { font-weight: 500; color: var(--text-muted); font-size: .74rem; }
        .appt-composer__retake { position: absolute; right: 6px; bottom: 6px; display: inline-flex; align-items: center; gap: .25rem; background: rgba(0,0,0,.6); color: #fff; border-radius: 999px; padding: .2rem .55rem; font-size: .7rem; font-weight: 700; }
        .appt-composer__fields { display: flex; flex-direction: column; gap: .5rem; }
        .appt-composer__actions { display: flex; gap: .4rem; justify-content: flex-end; flex-wrap: wrap; margin-top: auto; }
        .appt-composer__fields { justify-content: space-between; }
        .appt-composer__other { border: 1px solid var(--border); border-radius: 10px; padding: .5rem .65rem; font: inherit; font-size: .86rem; background: #fff; color: var(--text); }
        .appt-composer__error { grid-column: 1 / -1; color: #c62828; font-size: .82rem; margin: 0; }
        .appt-card__sent { display: flex; gap: .5rem; flex-wrap: wrap; margin-top: .75rem; }
        .appt-thumb { position: relative; width: 74px; height: 74px; border-radius: 10px; overflow: hidden; border: 1px solid var(--border); cursor: pointer; background: #000; }
        .appt-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .appt-thumb__tag { position: absolute; left: 4px; bottom: 4px; background: rgba(0,0,0,.6); color: #fff; font-size: .6rem; font-weight: 700; border-radius: 4px; padding: 1px 4px; }
        .appt-updates__empty { text-align: center; color: var(--text-muted); padding: 2rem 1rem; }
        .appt-preview { position: fixed; inset: 0; background: rgba(0,0,0,.8); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: .6rem; z-index: 3000; padding: 1rem; }
        .appt-preview img { max-width: min(900px, 100%); max-height: 78vh; border-radius: 12px; }
        .appt-preview p { color: #fff; margin: 0; text-align: center; font-size: .9rem; }
        @media (max-width: 640px) { .appt-composer { grid-template-columns: 1fr; } .appt-updates__stats { grid-template-columns: 1fr; } }
      `}</style>

      <div className="appt-updates__stats">
        {/* Same cards as the other dashboards: icon + color per stat */}
        <MetricCard
          label="Checked In Now"
          value={live.length}
          iconColor="green"
          icon={<><rect x="3" y="3" width="18" height="18" rx="3" ry="3" /><path d="M7 13l3.5 3.5L17 9" /></>}
        />
        <MetricCard
          label="Live Updates Sent Today"
          value={sentToday}
          iconColor="blue"
          icon={<><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></>}
        />
        <MetricCard
          label="Arriving Later Today"
          value={upcomingToday}
          iconColor="amber"
          icon={<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>}
        />
      </div>

      <DashboardCard title="Send Live Updates">
        <p className="appt-updates__intro">
          Take a photo of the pet right now with your phone camera. It shows up instantly on the owner's Live Pet Tracking page and they get a notification.
        </p>
        <p className="appt-updates__note">
          Only pets that are checked in are listed. Arriving pets appear once Frontdesk checks them in, and they drop off once they're checked out.
        </p>
        {live.length === 0 ? (
          <div className="appt-updates__empty">No pets of yours are checked in right now.</div>
        ) : (
          <div className="appt-updates__list">
            {live.map((appt) => {
              const sent = updatesForBooking(appt)
              const isOpen = openId === appt.id
              const startedEarlier = String(appt.date).slice(0, 10) < today
              return (
                <div key={appt.id} className="appt-card" data-focus-id={appt.id}>
                  <div className="appt-card__head">
                    <span className="appt-card__time">{appt.time}</span>
                    <div className="appt-card__info">
                      <div className="appt-card__pet">{appt.pet} · {serviceName(appt)}</div>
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
                            <img src={draft.mediaUrl} alt="Captured update" />
                            <span className="appt-composer__retake"><RefreshCw size={11} /> Retake</span>
                          </>
                        ) : (
                          <><Camera size={24} /><span>Open Camera</span><small>Photo only</small></>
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
                          <button type="button" className="appt-card__btn" disabled={!draft.mediaUrl || sending || (draft.title === 'Other' && !draft.caption.trim())} onClick={() => send(appt)}>
                            <Camera size={15} /> {sending ? 'Sending…' : 'Send to Owner'}
                          </button>
                        </div>
                      </div>
                      {error && <p className="appt-composer__error">{error}</p>}
                    </div>
                  )}

                  {sent.length > 0 && (
                    <div className="appt-card__sent">
                      {sent.map((u) => (
                        <div key={u.update_id} className="appt-thumb" onClick={() => setPreview(u)} title={`${u.title} · ${formatTime(u.created_at)}`}>
                          <img src={u.media_url} alt={u.title} />
                          <span className="appt-thumb__tag">{formatTime(u.created_at)}</span>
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
          onClose={() => setCameraFor(null)}
          onCapture={(shot) => {
            setDraft((d) => ({ ...d, mediaUrl: shot.mediaUrl, mime: shot.mime }))
            setError('')
            setCameraFor(null)
          }}
        />
      )}

      {preview && (
        <div className="appt-preview" onClick={() => setPreview(null)}>
          <img src={preview.media_url} alt={preview.title} />
          <p>{preview.title}{preview.caption ? ` — ${preview.caption}` : ''} · sent {formatTime(preview.created_at)} by {senderName(preview.sent_by, preview.sent_by_name)}</p>
        </div>
      )}
    </>
  )
}

export default LiveUpdatesView
