import { useState, useMemo, useEffect, useRef } from 'react'

const SidebarLayout = ({
  title,
  userName = 'User',
  role,
  navItems = [],
  activeNav,
  onLogout,
  onSettings,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const mainRef = useRef(null)

  const today = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }, [])

  const displayName = userName || 'User'

  const formatRole = (raw) => {
    if (!raw) return ''
    return raw
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase())
  }

  const roleLabel = role ? `(${formatRole(role)})` : ''

  // Scroll to top whenever the active tab changes so the hero/header section is always visible
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0
  }, [title])

  return (
    <>
      <style>{`
        .sidebar-layout {
          display: flex;
          min-height: 100vh;
          background: var(--cream, #faf8f5);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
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
          top: 1rem;
          right: 1rem;
        }

        .sidebar-nav {
          flex: 1;
          min-height: 0;
          padding: 1rem 0;
          overflow-y: auto;
        }

        .sidebar-nav__item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.85rem 1.5rem;
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.95rem;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border-left: 4px solid transparent;
        }

        .sidebar-nav__item:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--white, #ffffff);
        }

        .sidebar-nav__item--active {
          background: rgba(201, 169, 110, 0.15);
          color: var(--gold, #c9a96e);
          border-left-color: var(--gold, #c9a96e);
          font-weight: 700;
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
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .sidebar-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--gold, #c9a96e);
          font-weight: 700;
          font-size: 0.9rem;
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
          padding: 0.85rem 0.75rem;
          background: transparent;
          border: 1.5px solid var(--gold, #c9a96e);
          border-radius: 999px;
          color: var(--gold, #c9a96e);
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          -webkit-tap-highlight-color: transparent;
        }

        .sidebar-logout:hover,
        .sidebar-logout:active {
          background: rgba(201, 169, 110, 0.15);
          border-color: var(--gold-light, #d4b87e);
          color: var(--gold-light, #d4b87e);
        }

        .sidebar-logout svg {
          flex-shrink: 0;
        }

        .sidebar-main {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
          height: 100vh;
          height: 100dvh;
          overflow-y: auto;
          scroll-behavior: auto;
        }

        .sidebar-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          background: var(--cream, #faf8f5);
          position: sticky;
          top: 0;
          z-index: 90;
          gap: 1rem;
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
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
        }

        .sidebar-profile__role {
          font-size: 0.75rem;
          color: var(--text-muted, #888888);
        }

        .sidebar-content {
          flex: 1;
          padding: 0 1.25rem 1.5rem;
        }

        .sidebar-content__header {
          margin-bottom: 1.5rem;
        }

        .sidebar-content__title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--teal, #0b3c3f);
          margin: 0 0 0.35rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .sidebar-content__date {
          font-size: 0.9rem;
          color: var(--text-light, #666666);
        }

        .sidebar-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 99;
        }

        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            width: 280px;
          }

          .sidebar--open {
            transform: translateX(0);
          }

          .sidebar-main {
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
            padding: 0 1rem 1.25rem;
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
            font-size: 0.8rem;
          }

          .sidebar-logout {
            padding: 0.75rem 0.5rem;
            font-size: 0.9rem;
          }
        }

        @media (min-width: 769px) {
          .sidebar-content {
            padding: 0 2rem 2rem;
          }

          .sidebar-content__title {
            font-size: 1.75rem;
          }

          .sidebar-content__date {
            font-size: 0.95rem;
          }

          .sidebar-topbar {
            padding: 1.5rem 2rem;
          }

          .sidebar-profile {
            padding: 0.5rem 1rem 0.5rem 0.5rem;
          }
        }

        @media (max-width: 480px) {
          .sidebar-profile__info {
            display: none;
          }

          .sidebar-profile {
            padding: 0.35rem;
          }

          .sidebar-content__title {
            font-size: 1.25rem;
          }
        }
      `}</style>

      <div className="sidebar-layout">
        {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

        <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
          <div className="sidebar-welcome">
            <button className="sidebar-close" onClick={() => setIsOpen(false)} aria-label="Close menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <div className="sidebar-logo">
              <img className="sidebar-logo__img" src="/logo.png" alt="Pawsitive" />
              <span>PAWSITIVE</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                className={`sidebar-nav__item ${activeNav === item.label ? 'sidebar-nav__item--active' : ''}`}
                onClick={() => {
                  setIsOpen(false)
                  if (mainRef.current) mainRef.current.scrollTop = 0
                  if (item.onClick) item.onClick()
                }}
              >
                {item.icon && (
                  <span className="sidebar-nav__icon">{item.icon}</span>
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button
              type="button"
              className="sidebar-logout"
              onClick={() => {
                setIsOpen(false)
                if (onLogout) onLogout()
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </aside>

        <main className="sidebar-main" ref={mainRef}>
          <header className="sidebar-topbar">
            <button className="sidebar-topbar__menu" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div />
            <div className="sidebar-profile" onClick={onSettings}>
              <div className="sidebar-profile__avatar">{displayName.charAt(0).toUpperCase()}</div>
              <div className="sidebar-profile__info">
                <span className="sidebar-profile__name">{displayName}</span>
                {role && <span className="sidebar-profile__role">{roleLabel}</span>}
              </div>
            </div>
          </header>

          <div className="sidebar-content">
            <div className="sidebar-content__header">
              <h1 className="sidebar-content__title">{title}</h1>
              <div className="sidebar-content__date">{today}</div>
            </div>
            {children}
          </div>
        </main>
      </div>
    </>
  )
}

export default SidebarLayout
