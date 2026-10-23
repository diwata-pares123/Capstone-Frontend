import { useState, useEffect, useRef } from 'react'
import { Bell } from 'lucide-react'
import { useLocalStore } from '../utils/localStore.js'
import { notificationStore, markNotificationsRead } from '../utils/notificationStore.js'

const timeAgo = (iso) => {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

// Bell + dropdown for one or more notification audiences (see
// notificationStore.js). onNavigate(link) opens the related page.
const NotificationBell = ({ audiences = [], onNavigate }) => {
  const all = useLocalStore(notificationStore)
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const mine = all.filter((n) => audiences.includes(n.audience))
  const unread = mine.filter((n) => !n.read).length

  useEffect(() => {
    if (!open) return undefined
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [open])

  if (audiences.length === 0) return null

  return (
    <div className="notif-bell" ref={ref}>
      <style>{`
        .notif-bell { position: relative; }
        .notif-bell__btn { position: relative; width: 42px; height: 42px; border-radius: 50%; border: 1px solid rgba(11,60,63,0.12); background: #fff; color: #0b3c3f; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 8px rgba(11,60,63,0.08); }
        .notif-bell__btn:hover { border-color: #c9a96e; }
        .notif-bell__count { position: absolute; top: -3px; right: -3px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 999px; background: #c62828; color: #fff; font-size: 0.68rem; font-weight: 800; display: flex; align-items: center; justify-content: center; border: 2px solid #fff; }
        .notif-bell__panel { position: absolute; right: 0; top: calc(100% + 0.5rem); width: min(360px, calc(100vw - 2rem)); background: #fff; border-radius: 14px; box-shadow: 0 12px 32px rgba(11,60,63,0.18); border: 1px solid rgba(0,0,0,0.06); z-index: 1500; overflow: hidden; text-align: left; }
        .notif-bell__head { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1rem; border-bottom: 1px solid rgba(0,0,0,0.06); }
        .notif-bell__head strong { color: #0b3c3f; font-size: 0.95rem; }
        .notif-bell__mark { background: none; border: none; color: #8a6d3b; font: inherit; font-size: 0.78rem; font-weight: 700; cursor: pointer; }
        .notif-bell__list { max-height: 380px; overflow-y: auto; scrollbar-width: thin; }
        .notif-bell__item { display: block; width: 100%; text-align: left; background: none; border: none; border-bottom: 1px solid rgba(0,0,0,0.05); padding: 0.75rem 1rem; font: inherit; cursor: pointer; }
        .notif-bell__item:hover { background: rgba(11,60,63,0.04); }
        .notif-bell__item--unread { background: rgba(201,169,110,0.1); }
        .notif-bell__title { display: flex; align-items: center; gap: 0.4rem; font-size: 0.86rem; font-weight: 700; color: #333; }
        .notif-bell__dot { width: 8px; height: 8px; border-radius: 50%; background: #c9a96e; flex-shrink: 0; }
        .notif-bell__body { font-size: 0.8rem; color: #666; margin-top: 0.15rem; line-height: 1.4; }
        .notif-bell__time { font-size: 0.72rem; color: #999; margin-top: 0.2rem; }
        .notif-bell__empty { padding: 1.5rem 1rem; text-align: center; color: #999; font-size: 0.85rem; }
      `}</style>
      <button type="button" className="notif-bell__btn" onClick={() => setOpen((v) => !v)} aria-label={`Notifications${unread ? ` (${unread} unread)` : ''}`}>
        <Bell size={19} />
        {unread > 0 && <span className="notif-bell__count">{unread > 9 ? '9+' : unread}</span>}
      </button>
      {open && (
        <div className="notif-bell__panel">
          <div className="notif-bell__head">
            <strong>Notifications</strong>
            {unread > 0 && <button type="button" className="notif-bell__mark" onClick={() => markNotificationsRead(audiences)}>Mark all as read</button>}
          </div>
          <div className="notif-bell__list">
            {mine.length === 0 && <div className="notif-bell__empty">You're all caught up.</div>}
            {mine.slice(0, 30).map((n) => (
              <button
                key={n.id}
                type="button"
                className={`notif-bell__item ${n.read ? '' : 'notif-bell__item--unread'}`}
                onClick={() => {
                  markNotificationsRead(audiences, [n.id])
                  setOpen(false)
                  if (n.link && onNavigate) onNavigate(n.link)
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
