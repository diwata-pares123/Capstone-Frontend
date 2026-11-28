import { Fragment, useState, useMemo, useEffect, useRef } from 'react'
import NotificationBell from '../components/NotificationBell.jsx'

// Friendly labels for the profile subtitle, matching the display names
// used for these roles' demo accounts (see utils/accounts.js).
export const ROLE_LABELS = {
  pet_attendant: 'Pet Attendant',
  pet_groomer: 'Pet Groomer',
  frontdesk: 'Frontdesk',
  manager: 'Manager',
  bussowner: 'Business Owner',
}

export const dashboardTabStorageKey = (role, userName) =>
  `pawsitive_dashboard_tab:${encodeURIComponent(role || 'unknown')}:${encodeURIComponent(userName || 'user')}`

const SidebarLayout = ({
  title,
  userName = 'User',
  role,
  navItems = [],
  activeNav,
  onLogout,
  onSettings,
  // Roles that get in-app notifications pass their audience(s); the bell
  // only shows when there's at least one
  notificationAudiences = [],
  token,
  onNotificationNavigate,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)
  const [isCompact, setIsCompact] = useState(() => {
    try {
      return localStorage.getItem('pawsitive_sidebar_compact') === '1'
    } catch {
      return false
    }
  })
  const mainRef = useRef(null)
  const navRef = useRef(null)
  const restoredTabKeyRef = useRef(null)
  const tabStorageKey = dashboardTabStorageKey(role, userName)
  // Which edges of the nav have more tabs past them — drives the soft fades
  const [navFade, setNavFade] = useState({ top: false, bottom: false })

  const updateNavFade = () => {
    const nav = navRef.current
    if (!nav) return
    const top = nav.scrollTop > 4
    const bottom = nav.scrollTop + nav.clientHeight < nav.scrollHeight - 4
    setNavFade((prev) => (prev.top === top && prev.bottom === bottom ? prev : { top, bottom }))
  }

  useEffect(() => {
    updateNavFade()
    window.addEventListener('resize', updateNavFade)
    return () => window.removeEventListener('resize', updateNavFade)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navItems.length, isCompact])

  // Keep the active tab in view (e.g. opened from a dashboard shortcut)
  useEffect(() => {
    const active = navRef.current?.querySelector('.sidebar-nav__item--active')
    if (active) active.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [activeNav])

  useEffect(() => {
    if (navItems.length === 0) return

    if (restoredTabKeyRef.current !== tabStorageKey) {
      restoredTabKeyRef.current = tabStorageKey
      let savedTab = ''
      try {
        savedTab = localStorage.getItem(tabStorageKey) || ''
      } catch {
        // Continue with the default tab when browser storage is unavailable.
      }

      const restoreItem = navItems.find((item) => item.label === savedTab)
        || navItems.find((item) => item.label === 'Dashboard')
      if (restoreItem && restoreItem.label !== activeNav) {
        restoreItem.onClick?.()
        return
      }
    }

    try {
      localStorage.setItem(tabStorageKey, activeNav)
    } catch {
      // The selected page still works for this session when storage is unavailable.
    }
  }, [activeNav, navItems, tabStorageKey])

  useEffect(() => {
    try {
      localStorage.setItem('pawsitive_sidebar_compact', isCompact ? '1' : '0')
    } catch {
      // Ignore storage failures (e.g. private browsing) — compact mode just won't persist.
    }
  }, [isCompact])

  const today = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }, [])

  const displayName = userName || 'User'

  const handleLogoutClick = () => setShowLogoutConfirm(true)
  const handleConfirmLogout = () => {
    setShowLogoutConfirm(false)
    if (onLogout) onLogout()
  }

  // Scroll to top whenever the active tab changes so the hero/header section is always visible
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0
  }, [title])

  return (
    <>
      <style>{`
        .sidebar-layout {
          display: flex;
          width: 100%;
          min-width: 0;
          box-sizing: border-box;
          min-height: 100vh;
          background: var(--cream, #faf8f5);
          font-family: 'Poppins', sans-serif;
        }

        .sidebar {
          width: 260px;
          height: 100vh;
          background: linear-gradient(180deg, var(--teal, #0b3c3f) 0%, var(--teal-dark, #061d1e) 100%);
          color: var(--white, #ffffff);
          display: flex;
          flex-direction: column;
          padding: 1.5rem 0;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 100;
          transition: transform 0.3s ease;
          -webkit-overflow-scrolling: touch;
        }

        .sidebar-welcome {
          padding: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          position: relative;
          text-align: center;
        }

        .sidebar-close {
          display: none;
          background: none;
          border: none;
          color: var(--white, #ffffff);
          cursor: pointer;
          padding: 0.25rem;
          position: absolute;
          top: 0.5rem;
          right: 1rem;
        }

        .sidebar-collapse-btn {
          position: absolute;
          top: 50%;
          right: -14px;
          transform: translateY(-50%);
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: var(--gold, #c9a96e);
          color: var(--teal-dark, #061d1e);
          border: 2px solid var(--white, #ffffff);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
          z-index: 101;
          transition: background 0.2s;
        }

        .sidebar-collapse-btn:hover {
          background: var(--gold-light, #d9bd8a);
        }

        .sidebar-collapse-btn svg {
          transition: transform 0.3s ease;
        }

        .sidebar--compact .sidebar-collapse-btn svg {
          transform: rotate(180deg);
        }

        /* Smooth, quiet scrolling: the thumb only shows while hovering the
           nav, and the top/bottom edges fade out instead of cutting tabs off
           hard — the fades only appear on a side that has more tabs. */
        .sidebar-nav {
          flex: 1;
          min-height: 0;
          padding: 0.75rem 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          scroll-behavior: smooth;
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
          transition: scrollbar-color 0.3s;
          --fade-top: 0px;
          --fade-bottom: 0px;
          -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 var(--fade-top), #000 calc(100% - var(--fade-bottom)), transparent 100%);
          mask-image: linear-gradient(to bottom, transparent 0, #000 var(--fade-top), #000 calc(100% - var(--fade-bottom)), transparent 100%);
        }

        .sidebar-nav--fade-top { --fade-top: 28px; }
        .sidebar-nav--fade-bottom { --fade-bottom: 36px; }

        .sidebar-nav:hover {
          scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
        }

        .sidebar-nav::-webkit-scrollbar {
          width: 6px;
        }

        .sidebar-nav::-webkit-scrollbar-track {
          background: transparent;
        }

        .sidebar-nav::-webkit-scrollbar-thumb {
          background: transparent;
          border-radius: 999px;
        }

        .sidebar-nav:hover::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.28);
        }

        .sidebar-nav::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }

        .sidebar-nav__section {
          padding: 0.9rem 1.5rem 0.35rem;
          font-size: clamp(0.62rem, 0.7vw, 0.68rem);
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.45);
        }

        .sidebar-nav__section:first-child {
          padding-top: 0.25rem;
        }

        .sidebar-nav__badge {
          margin-left: auto;
          min-width: 22px;
          height: 22px;
          padding: 0 0.4rem;
          border-radius: 999px;
          background: var(--gold, #c9a96e);
          color: var(--teal-dark, #061d1e);
          font-size: clamp(0.65rem, 0.75vw, 0.72rem);
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sidebar-nav__item {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.7rem 1.5rem;
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.85);
          font-size: clamp(0.82rem, 0.9vw, 0.95rem);
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border-left: 4px solid transparent;
        }

        .sidebar-nav__item:hover {
          color: #ffffff;
          font-weight: 700;
          background: rgba(255, 255, 255, 0.12);
        }

        .sidebar-nav__item--active {
          background: rgba(255, 255, 255, 0.09);
          color: var(--gold, #c9a96e);
          border-left-color: var(--gold, #c9a96e);
          font-weight: 700;
        }

        .sidebar-nav__item--active:hover {
          color: var(--gold, #c9a96e);
          background: rgba(201, 169, 110, 0.16);
        }

        .sidebar-nav__icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        .sidebar-footer {
          flex-shrink: 0;
          padding: 1rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
        }

        .sidebar-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--gold, #c9a96e);
          font-weight: 700;
          font-size: clamp(0.72rem, 0.85vw, 0.9rem);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .sidebar-logo__img {
          width: 64px;
          height: 64px;
          object-fit: contain;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          padding: 0.5rem;
        }

        .sidebar-logout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          padding: 0.75rem;
          background: var(--white, #ffffff);
          border: 1.5px solid #c62828;
          border-radius: var(--radius-sm, 12px);
          color: #c62828;
          font-size: clamp(0.8rem, 0.85vw, 0.9rem);
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          -webkit-tap-highlight-color: transparent;
        }

        .sidebar-logout:hover,
        .sidebar-logout:active {
          background: #c62828;
          border-color: #c62828;
          color: var(--white, #ffffff);
        }

        .sidebar-logout svg {
          flex-shrink: 0;
        }

        .sidebar-logout:hover svg,
        .sidebar-logout:active svg {
          stroke: var(--white, #ffffff);
        }

        .logout-modal {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.45);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1200;
          padding: 1rem;
          animation: logoutFadeIn 0.2s ease;
        }

        .logout-modal__card {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          padding: 1.5rem;
          width: 100%;
          max-width: 420px;
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(11, 60, 63, 0.15));
          animation: logoutSlideUp 0.25s ease;
        }

        .logout-modal__title {
          margin: 0 0 0.5rem;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
        }

        .logout-modal__text {
          margin: 0 0 1.25rem;
          font-size: 0.95rem;
          color: var(--text, #333333);
          line-height: 1.5;
        }

        .logout-modal__actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
        }

        .logout-modal__btn {
          padding: 0.75rem 1.25rem;
          border-radius: 999px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: all 0.2s;
        }

        .logout-modal__btn--cancel {
          background: transparent;
          border: 1.5px solid var(--teal, #0b3c3f);
          color: var(--teal, #0b3c3f);
        }

        .logout-modal__btn--cancel:hover {
          background: rgba(11, 60, 63, 0.06);
        }

        .logout-modal__btn--confirm {
          background: linear-gradient(135deg, #a10f0f 0%, #7a0909 100%);
          color: var(--white, #ffffff);
          border: 1.5px solid #7a0909;
        }

        .logout-modal__btn--confirm:hover {
          background: #fff2f2;
          color: #a10f0f;
          border-color: #a10f0f;
          transform: translateY(-1px);
        }

        @keyframes logoutFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes logoutSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .sidebar-main {
          flex: 1;
          min-width: 0;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
          height: 100vh;
          height: 100dvh;
          overflow-y: auto;
          scroll-behavior: auto;
          scrollbar-width: thin;
          scrollbar-color: var(--cream-dark, #ded7cb) var(--cream, #faf8f5);
        }

        .sidebar-topbar__actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .sidebar-main::-webkit-scrollbar {
          width: 10px;
        }

        .sidebar-main::-webkit-scrollbar-track {
          background: var(--cream, #faf8f5);
        }

        .sidebar-main::-webkit-scrollbar-thumb {
          background: var(--cream-dark, #ded7cb);
          border-radius: 999px;
          border: 2px solid var(--cream, #faf8f5);
        }

        .sidebar-main::-webkit-scrollbar-thumb:hover {
          background: #cfc6b5;
        }

        .sidebar-topbar {
          display: flex;
          min-width: 0;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem 1.25rem 1.25rem;
          background: var(--cream, #faf8f5);
          position: sticky;
          top: 0;
          z-index: 90;
          gap: 1rem;
        }

        .sidebar-topbar__brand {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .sidebar-topbar__title h1 {
          font-size: clamp(1rem, 3.2vw, 1.5rem);
          font-weight: 800;
          color: var(--teal, #0b3c3f);
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          line-height: 1.2;
        }

        .sidebar-topbar__title div {
          font-size: clamp(0.68rem, 1.5vw, 0.9rem);
          color: var(--text-light, #666666);
          line-height: 1.2;
        }

        .sidebar-topbar__menu {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          color: var(--teal, #0b3c3f);
          flex-shrink: 0;
        }

        .sidebar-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--white, #ffffff);
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          border-radius: 999px;
          padding: 0.35rem 0.75rem 0.35rem 0.35rem;
          cursor: pointer;
          transition: box-shadow 0.2s;
          flex-shrink: 0;
        }

        .sidebar-profile:hover {
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
        }

        .sidebar-profile__avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        .sidebar-profile__info {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .sidebar-profile__name {
          font-size: clamp(0.72rem, 0.85vw, 0.85rem);
          font-weight: 700;
          color: var(--teal, #0b3c3f);
        }

        .sidebar-profile__role {
          font-size: clamp(0.65rem, 0.7vw, 0.75rem);
          color: var(--text-muted, #888888);
        }

        .sidebar-content {
          flex: 1;
          min-width: 0;
          box-sizing: border-box;
          padding: 1rem 1.25rem 1.5rem;
        }

        /* Room under the last row so the floating PawBot button (bottom
           right) never sits on top of buttons like Facility Care's
           Delete / Keep -- the page can always scroll them clear of it */
        .sidebar-main .sidebar-content {
          padding-bottom: 130px;
        }

        .sidebar-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 99;
        }

        .sidebar--compact {
          width: 84px;
        }

        .sidebar--compact .sidebar-welcome {
          padding: 1.25rem 0.5rem;
        }

        .sidebar--compact .sidebar-logo span {
          display: none;
        }

        .sidebar--compact .sidebar-logo__img {
          width: 40px;
          height: 40px;
        }

        .sidebar--compact .sidebar-nav__item {
          justify-content: center;
          padding: 0.75rem 0;
          gap: 0;
        }

        /* Compact: section names become a thin divider, badges a small dot-count */
        .sidebar--compact .sidebar-nav__section {
          padding: 0;
          margin: 0.5rem 1.25rem;
          height: 1px;
          background: rgba(255, 255, 255, 0.14);
          font-size: 0;
        }

        .sidebar--compact .sidebar-nav__section:first-child {
          display: none;
        }

        .sidebar--compact .sidebar-nav__badge {
          position: absolute;
          top: 0.35rem;
          right: 1.1rem;
          min-width: 17px;
          height: 17px;
          font-size: 0.62rem;
          padding: 0 0.25rem;
        }

        .sidebar--compact .sidebar-nav__label {
          display: none;
        }

        .sidebar--compact .sidebar-footer {
          padding: 1rem 0.5rem 1.5rem;
        }

        .sidebar--compact .sidebar-logout {
          padding: 0.75rem 0;
          gap: 0;
        }

        .sidebar--compact .sidebar-logout__label {
          display: none;
        }

        .sidebar-main--compact {
          margin-left: 84px;
        }

        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            width: 280px;
          }

          .sidebar--open {
            transform: translateX(0);
          }

          .sidebar-collapse-btn {
            display: none;
          }

          .sidebar-main,
          .sidebar-main--compact {
            margin-left: 0;
          }

          .sidebar-topbar__menu {
            display: block;
          }

          .sidebar-overlay {
            display: block;
          }

          .sidebar-close {
            display: block;
          }

          .sidebar-content {
            padding: 1rem 1rem 1.25rem;
          }
        }

        @media (max-width: 480px) {
          .sidebar-logo__img {
            width: 44px;
            height: 44px;
          }

          .sidebar-footer {
            padding: 0.75rem 1rem 1rem;
            gap: 0.75rem;
          }

          .sidebar-logo {
            font-size: clamp(0.68rem, 2.5vw, 0.8rem);
          }

          .sidebar-logout {
            padding: 0.75rem 0.5rem;
            font-size: clamp(0.78rem, 2.8vw, 0.9rem);
          }
        }

        @media (min-width: 769px) {
          .sidebar-content {
            padding: 1.5rem 2rem 2rem;
          }

          .sidebar-topbar {
            padding: 2rem 2rem 1.75rem;
          }

          .sidebar-profile {
            padding: 0.5rem 1rem 0.5rem 0.5rem;
          }
        }

        @media (max-width: 480px) {
          .sidebar-topbar {
            gap: 0.5rem;
            padding: 0.9rem 0.75rem;
          }

          .sidebar-topbar__brand {
            min-width: 0;
            gap: 0.45rem;
          }

          .sidebar-topbar__title {
            min-width: 0;
          }

          .sidebar-topbar__actions {
            gap: 0.4rem;
          }

          .sidebar-profile__info {
            display: none;
          }

          .sidebar-profile {
            padding: 0.35rem;
          }
        }
      `}</style>

      <div className="sidebar-layout">
        {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}
        {showLogoutConfirm && (
          <div className="logout-modal" onClick={() => setShowLogoutConfirm(false)}>
            <div className="logout-modal__card" onClick={(e) => e.stopPropagation()}>
              <h3 className="logout-modal__title">Are you sure?</h3>
              <p className="logout-modal__text">Do you really want to log out of your account?</p>
              <div className="logout-modal__actions">
                <button className="logout-modal__btn logout-modal__btn--cancel" onClick={() => setShowLogoutConfirm(false)}>Cancel</button>
                <button className="logout-modal__btn logout-modal__btn--confirm" onClick={handleConfirmLogout}>Logout</button>
              </div>
            </div>
          </div>
        )}

        <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''} ${isCompact ? 'sidebar--compact' : ''}`}>
          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={() => setIsCompact((v) => !v)}
            aria-label={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
            title={isCompact ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="11 17 6 12 11 7" />
              <polyline points="18 17 13 12 18 7" />
            </svg>
          </button>

          <div className="sidebar-welcome">
            <button className="sidebar-close" onClick={() => setIsOpen(false)} aria-label="Close menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="sidebar-logo">
              <img className="sidebar-logo__img" src="/logo.png" alt="Pawsitive" />
              <span>PAWSITIVE MAKATI CITY</span>
            </div>
          </div>

          <nav
            ref={navRef}
            onScroll={updateNavFade}
            className={`sidebar-nav ${navFade.top ? 'sidebar-nav--fade-top' : ''} ${navFade.bottom ? 'sidebar-nav--fade-bottom' : ''}`}
          >
            {navItems.map((item, idx) => (
              // `section` on an item starts a new labeled group; `badge` shows a count of things waiting
              <Fragment key={item.label || idx}>
                {item.section && item.section !== navItems[idx - 1]?.section && (
                  <div className="sidebar-nav__section">{item.section}</div>
                )}
                <button
                  className={`sidebar-nav__item ${activeNav === item.label ? 'sidebar-nav__item--active' : ''}`}
                  onClick={() => {
                    setIsOpen(false)
                    if (mainRef.current) mainRef.current.scrollTop = 0
                    if (item.onClick) item.onClick()
                  }}
                  title={isCompact ? `${item.label}${item.badge ? ` (${item.badge})` : ''}` : undefined}
                >
                  {item.icon && (
                    <span className="sidebar-nav__icon">{item.icon}</span>
                  )}
                  <span className="sidebar-nav__label">{item.label}</span>
                  {item.badge > 0 && <span className="sidebar-nav__badge">{item.badge > 99 ? '99+' : item.badge}</span>}
                </button>
              </Fragment>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button
              type="button"
              className="sidebar-logout"
              onClick={() => {
                setIsOpen(false)
                handleLogoutClick()
              }}
              title={isCompact ? 'Logout' : undefined}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span className="sidebar-logout__label">Logout</span>
            </button>
          </div>
        </aside>

        <main className={`sidebar-main ${isCompact ? 'sidebar-main--compact' : ''}`} ref={mainRef}>
          <header className="sidebar-topbar">
            <div className="sidebar-topbar__brand">
              <button className="sidebar-topbar__menu" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              </button>
              <div className="sidebar-topbar__title">
                <h1>{title}</h1>
                <div>{today}</div>
              </div>
            </div>
            <div className="sidebar-topbar__actions">
              {notificationAudiences.length > 0 && (
                <NotificationBell audiences={notificationAudiences} token={token} onNavigate={onNotificationNavigate} />
              )}
              <div className="sidebar-profile" onClick={onSettings}>
                <div className="sidebar-profile__avatar">{displayName.charAt(0).toUpperCase()}</div>
                <div className="sidebar-profile__info">
                  <span className="sidebar-profile__name">{displayName}</span>
                  {ROLE_LABELS[role] && (
                    <span className="sidebar-profile__role">{ROLE_LABELS[role]}</span>
                  )}
                </div>
              </div>
            </div>
          </header>

          <div className="sidebar-content">
            {children}
          </div>
        </main>
      </div>
    </>
  )
}

export default SidebarLayout
