import { useState, useEffect, useRef } from 'react'
import { Bell } from 'lucide-react'
import { useLocalStore } from '../utils/localStore.js'
import { notificationStore, markNotificationsRead } from '../utils/notificationStore.js'
import { listNotifications, markRemoteNotificationsRead } from '../services/notificationsService.js'

const timeAgo = (iso) => {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

// Bell + dropdown for one or more notification audiences (see
// notificationStore.js). onNavigate(link, targetId) opens the related
// page and, when targetId is present, tells it which specific row to
// scroll to and highlight (see hooks/useFocusHighlight.js) -- targetId is
// undefined/null for notifications that don't carry one yet, in which
// case a caller should behave exactly as it did before this existed.
//
// GAP FIX: this only ever read a local, per-browser store -- a
// notification generated on one device/browser (confirming a booking,
// approving a discount, etc.) was invisible everywhere else. The real
// GET /notifications endpoint now exists and already resolves "whose
// notifications are these" server-side from the token (no audience param
// needed for it). It doesn't replace the local store, though -- backend
// only auto-generates notifications for actions that already go through
// its own endpoints (confirmed live: discount approval, waiver rejection);
// features still local-only (e.g. food-supply alerts) have no backend
// equivalent yet, so both sources are merged here rather than one
// replacing the other.
const NotificationBell = ({ audiences = [], token, onNavigate }) => {
  const localAll = useLocalStore(notificationStore)
  const [remote, setRemote] = useState([])
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const buttonRef = useRef(null)
  const [mobilePanelPosition, setMobilePanelPosition] = useState(null)

  const refetchRemote = () => {
    if (!token) return
    listNotifications({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setRemote(res.data) })
      .catch(() => {})
  }
  useEffect(() => { refetchRemote() }, [token])
  useEffect(() => { if (open) refetchRemote() }, [open])

  const local = localAll.filter((n) => audiences.includes(n.audience))
  const mine = [
    // Real backend notifications don't carry a structured target reference
    // yet (confirmed: e.g. the Photo Checks flagged notification's own
    // payload is just {title, body, link}) -- targetId is undefined for
    // these until that's added server-side; onNavigate below already
    // treats a missing targetId as "just switch tabs", same as today.
    ...remote.map((n) => ({ key: n.notification_id, title: n.title, body: n.body, link: n.link, targetId: n.target_id, read: n.read, createdAt: n.created_at, remote: true })),
    ...local.map((n) => ({ key: n.id, title: n.title, body: n.body, link: n.link, targetId: n.targetId, read: n.read, createdAt: n.createdAt, remote: false })),
  ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const unread = mine.filter((n) => !n.read).length

  useEffect(() => {
    if (!open) return undefined
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  useEffect(() => {
    if (!open) {
      setMobilePanelPosition(null)
      return undefined
    }

    const updatePanelPosition = () => {
      const viewportWidth = document.documentElement.clientWidth
      if (viewportWidth > 768) {
        setMobilePanelPosition(null)
        return
      }

      const buttonRect = buttonRef.current?.getBoundingClientRect()
      if (!buttonRect) return

      const width = Math.max(0, Math.min(360, viewportWidth - 32))
      const left = Math.max(16, Math.min(buttonRect.right - width, viewportWidth - width - 16))
      setMobilePanelPosition({ left, top: buttonRect.bottom + 8, width })
    }

    updatePanelPosition()
    window.addEventListener('resize', updatePanelPosition)
    window.addEventListener('scroll', updatePanelPosition, true)
    return () => {
      window.removeEventListener('resize', updatePanelPosition)
      window.removeEventListener('scroll', updatePanelPosition, true)
    }
  }, [open])

  if (audiences.length === 0) return null

  const markAllRead = () => {
    markNotificationsRead(audiences)
    if (token) {
      markRemoteNotificationsRead({ token }).then(() => refetchRemote()).catch(() => {})
    }
  }

  const markOneRead = (n) => {
    if (n.remote) {
      setRemote((prev) => prev.map((r) => (r.notification_id === n.key ? { ...r, read: true } : r)))
      if (token) markRemoteNotificationsRead({ token, notification_ids: [n.key] }).catch(() => {})
    } else {
      markNotificationsRead(audiences, [n.key])
    }
  }

  return (
    <div className="notif-bell" ref={ref}>
      <style>{`
        .notif-bell { position: relative; }
        .notif-bell__btn { position: relative; width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(11,60,63,0.12); background: #fff; color: #0b3c3f; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 8px rgba(11,60,63,0.08); }
        .notif-bell__btn:hover { border-color: #c9a96e; }
        .notif-bell__count { position: absolute; top: -3px; right: -3px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 999px; background: #c62828; color: #fff; font-size: 0.68rem; font-weight: 800; display: flex; align-items: center; justify-content: center; border: 2px solid #fff; }
        .notif-bell__panel { position: absolute; right: 0; top: calc(100% + 0.5rem); width: min(360px, calc(100vw - 2rem)); box-sizing: border-box; background: #fff; border-radius: 14px; box-shadow: 0 12px 32px rgba(11,60,63,0.18); border: 1px solid rgba(0,0,0,0.06); z-index: 1500; overflow: hidden; text-align: left; }
        .notif-bell__head { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .notif-bell__head strong { color: #0b3c3f; font-size: clamp(0.85rem, 2.8vw, 0.95rem); }
        .notif-bell__mark { background: none; border: none; color: #8a6d3b; font: inherit; font-size: clamp(0.72rem, 2.3vw, 0.78rem); font-weight: 700; cursor: pointer; }
        .notif-bell__list { max-height: 380px; overflow-y: auto; scrollbar-width: thin; }
        .notif-bell__item { display: block; width: 100%; text-align: left; background: none; border: none; border-bottom: 1px solid rgba(0,0,0,0.05); padding: 0.75rem 1rem; font: inherit; cursor: pointer; }
        .notif-bell__item:hover { background: rgba(11,60,63,0.04); }
        .notif-bell__item--unread { background: rgba(201,169,110,0.1); }
        .notif-bell__title { display: flex; align-items: center; gap: 0.4rem; font-size: clamp(0.8rem, 2.5vw, 0.86rem); font-weight: 700; color: #333; }
        .notif-bell__dot { width: 8px; height: 8px; border-radius: 50%; background: #c9a96e; flex-shrink: 0; }
        .notif-bell__body { font-size: clamp(0.75rem, 2.3vw, 0.8rem); color: #666; margin-top: 0.15rem; line-height: 1.4; }
        .notif-bell__time { font-size: clamp(0.68rem, 2vw, 0.72rem); color: #999; margin-top: 0.2rem; }
        .notif-bell__empty { padding: 1.5rem 1rem; text-align: center; color: #999; font-size: 0.85rem; }
      `}</style>
      <button ref={buttonRef} type="button" className="notif-bell__btn" onClick={() => setOpen((v) => !v)} aria-label={`Notifications${unread ? ` (${unread} unread)` : ''}`}>
        <Bell size={19} />
        {/* GAP FIX: capped at 9+ made the badge look permanently stuck
            whenever unread climbed into the dozens (easy to hit after a
            heavy day) -- marking things read genuinely decremented the real
            count the whole time, but 34 and 35 both rendered as "9+", with
            no visible sign anything changed. 99+ matches the common
            Gmail/Slack/Discord convention and keeps real movement visible
            across the much wider range this app's volume can actually reach. */}
        {unread > 0 && <span className="notif-bell__count">{unread > 99 ? '99+' : unread}</span>}
      </button>
      {open && (
        <div
          className="notif-bell__panel"
          style={mobilePanelPosition ? {
            position: 'fixed',
            top: mobilePanelPosition.top,
            left: mobilePanelPosition.left,
            right: 'auto',
            width: mobilePanelPosition.width,
          } : undefined}
        >
          <div className="notif-bell__head">
            <strong>Notifications</strong>
            {unread > 0 && <button type="button" className="notif-bell__mark" onClick={markAllRead}>Mark all as read</button>}
          </div>
          <div className="notif-bell__list">
            {mine.length === 0 && <div className="notif-bell__empty">You're all caught up.</div>}
            {mine.slice(0, 30).map((n) => (
              <button
                key={n.key}
                type="button"
                className={`notif-bell__item ${n.read ? '' : 'notif-bell__item--unread'}`}
                onClick={() => {
                  markOneRead(n)
                  setOpen(false)
                  // Older "Frontdesk replied" notifications were saved without a link
                  const link = n.link || (/replied to your question/i.test(n.title || '') ? 'pawbot' : null)
                  // GAP FIX: targetId lets onNavigate call out the exact row this
                  // notification is about (see hooks/useFocusHighlight.js) instead
                  // of just switching tabs -- a real no-op when already there.
                  if (link && onNavigate) onNavigate(link, n.targetId || null)
                }}
              >
                <div className="notif-bell__title">{!n.read && <span className="notif-bell__dot" />}{n.title}</div>
                <div className="notif-bell__body">{n.body}</div>
                <div className="notif-bell__time">{timeAgo(n.createdAt)}</div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default NotificationBell
