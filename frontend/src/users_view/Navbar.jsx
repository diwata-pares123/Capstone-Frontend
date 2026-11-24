import { useState, useEffect } from 'react'
import NotificationBell from '../components/NotificationBell.jsx'

// Matches the navbar's own phone breakpoint (its @media (max-width: 768px))
const PHONE_QUERY = '(max-width: 768px)'

// notificationAudiences: set for a signed-in pet owner to show the bell
const Navbar = ({ brandText, onBrandClick, links: rawLinks, rightLinks, rightAction, pets = [], userName = '', onSelectPet, notificationAudiences = [], token, onNotificationNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  // On phones the bell sits in the top bar next to the menu button instead of
  // inside the slide-out menu. Only one bell is ever rendered, so
  // notifications aren't fetched twice.
  const [isPhone, setIsPhone] = useState(() => typeof window !== 'undefined' && window.matchMedia(PHONE_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(PHONE_QUERY)
    const onChange = () => setIsPhone(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  const showBell = notificationAudiences.length > 0
  const bell = <NotificationBell audiences={notificationAudiences} token={token} onNavigate={(link) => { setMobileMenuOpen(false); if (onNotificationNavigate) onNotificationNavigate(link) }} />
  // About Us always sits last -- after Cart/Orders too (flex order below), right before the bell and Sign In
  const links = rawLinks && [...rawLinks.filter((l) => l.label !== 'About Us'), ...rawLinks.filter((l) => l.label === 'About Us')]

  return (
    <>
      <style>{`
        .navbar {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 0 2.5rem;
          height: 72px;
          box-sizing: border-box;
          background: rgba(0, 79, 73, 1);
          border-bottom: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          font-family: 'Poppins', sans-serif;
        }

        .navbar__spacer {
          display: block;
          height: 72px;
          box-sizing: border-box;
        }

        .navbar__brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          cursor: pointer;
        }

        .navbar__logo {
          width: 40px;
          height: 40px;
        }

        .navbar__brand-text {
          font-size: 0.85rem;
          font-weight: 600;
          color: #c9a96e;
          letter-spacing: 1px;
          max-width: 280px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .navbar__links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
          flex-wrap: wrap;
        }

        /* About Us after Cart/Orders, then the bell and Sign In / profile */
        .navbar__right > .navbar__item--about { order: 1; }
        .navbar__right > .navbar__item--bell, .navbar__right > .navbar__actions, .navbar__right > li:has(> .navbar__user) { order: 2; }
        .navbar__right {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
          margin: 0 0 0 auto;
          padding: 0;
        }

        .navbar__item {
          position: relative;
          margin: 0;
          padding: 0;
        }

        .navbar__link {
          background: none;
          border: none;
          font-size: 1rem;
          color: #fff;
          cursor: pointer;
          padding: 0.25rem 0;
          margin: 0;
          position: relative;
          font-family: inherit;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .navbar__link:hover {
          color: #c9a96e;
        }

        .navbar__link--active {
          font-weight: 600;
          color: #c9a96e;
        }

        .navbar__link--cta {
          font-weight: 500;
        }

        .navbar__actions {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .navbar__user {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #fff;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          background: none;
          border: none;
          font-family: inherit;
          padding: 0.25rem 0.5rem;
          border-radius: 999px;
          transition: color 0.2s;
        }

        /* Same as the other nav links: only the text and icon change color */
        .navbar__user:hover {
          color: #c9a96e;
        }

        .navbar__user-name {
          display: inline-block;
          max-width: 160px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          vertical-align: middle;
        }

        @media (max-width: 768px) {
          .navbar__user-name {
            display: none;
          }
        }

        .navbar__actions-divider {
          color: rgba(255,255,255,0.5);
          font-size: 0.85rem;
          user-select: none;
        }

        .navbar__dropdown {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
          padding: 0.75rem 0;
          min-width: 220px;
          z-index: 1001;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-4px);
          transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
          display: flex;
          flex-direction: column;
        }

        .navbar__dropdown--wide {
          min-width: 220px;
          max-width: calc(100vw - 2rem);
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.25rem;
          padding: 1rem;
        }

        .navbar__item:hover .navbar__dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .navbar__dropdown-title {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #888;
          padding: 0.25rem 1.25rem 0.5rem;
          pointer-events: none;
        }

        .navbar__dropdown-item {
          background: none;
          border: none;
          text-align: left;
          padding: 0.5rem 1.25rem;
          margin: 0;
          font-size: 0.95rem;
          color: #333;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.15s, color 0.15s;
          white-space: nowrap;
        }

        .navbar__dropdown-item:hover {
          background: #f4f4f4;
          color: #0b3c3f;
        }

        .navbar__dropdown-item--muted {
          color: #888;
          cursor: default;
        }

        .navbar__dropdown-item--muted:hover {
          background: transparent;
          color: #888;
        }

        .navbar__menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: #fff;
          margin: 0;
          padding: 0;
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 0 1.25rem;
            height: 64px;
          }

          .navbar__spacer {
            height: 64px;
          }

          .navbar__links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: #004F49;
            flex-direction: column;
            padding: 1rem 1.25rem;
            gap: 1rem;
            border-bottom: none;
          }

          .navbar__right {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: #004F49;
            flex-direction: column;
            padding: 0 1.25rem 1rem;
            gap: 1rem;
            border-bottom: none;
          }

          .navbar__links.open,
          .navbar__right.open {
            display: flex;
          }

          .navbar__menu-btn {
            display: block;
          }

          .navbar__item {
            display: flex;
            flex-direction: column;
            align-items: stretch;
          }

          .navbar__dropdown,
          .navbar__dropdown--wide {
            position: static;
            display: flex !important;
            flex-direction: column;
            grid-template-columns: 1fr;
            opacity: 1;
            visibility: visible;
            transform: none;
            box-shadow: none;
            background: transparent;
            border-radius: 6px;
            margin: 0.25rem 0 0.5rem;
            padding: 0.5rem 0;
            min-width: 0;
            max-width: 100%;
          }

          .navbar__dropdown-title {
            color: rgba(255, 255, 255, 0.6);
          }

          .navbar__dropdown-item {
            color: #fff;
            padding: 0.5rem 1.5rem;
          }

          .navbar__dropdown-item:hover {
            background: transparent;
            color: #c9a96e;
          }

          .navbar__dropdown-item--muted,
          .navbar__dropdown-item--muted:hover {
            color: rgba(255, 255, 255, 0.5);
            background: transparent;
          }

          /* ── Mobile menu as one left-aligned list ── */
          .navbar__brand { min-width: 0; }
          .navbar__brand-text { font-size: .74rem; letter-spacing: .6px; max-width: calc(100vw - 180px); }
          .navbar__menu-btn { margin-left: auto; padding: .35rem; border-radius: 8px; display: flex; }
          .navbar__bell-mobile { margin-left: auto; display: flex; align-items: center; }
          .navbar__bell-mobile + .navbar__menu-btn { margin-left: .35rem; }
          .navbar__menu-btn:active { background: rgba(255,255,255,.1); }
          .navbar__right {
            align-items: stretch;
            gap: 0;
            padding: .25rem 1.25rem 1rem;
            max-height: calc(100vh - 64px);
            overflow-y: auto;
            box-shadow: 0 12px 24px rgba(0,0,0,.18);
          }
          .navbar__right > li { border-bottom: 1px solid rgba(255,255,255,.08); }
          .navbar__right > li:last-child { border-bottom: none; }
          .navbar__right .navbar__link,
          .navbar__right .navbar__user {
            width: 100%;
            justify-content: flex-start;
            text-align: left;
            padding: .85rem 0;
            font-size: 1rem;
            border-radius: 0;
          }
          .navbar__right .navbar__user-name { display: inline-block; max-width: none; }
          .navbar__right .navbar__dropdown,
          .navbar__right .navbar__dropdown--wide {
            margin: 0 0 .75rem;
            padding: .25rem 0;
            background: transparent;
            border-radius: 10px;
          }
          .navbar__right .navbar__dropdown-title { padding: .45rem 1rem .25rem; }
          .navbar__right .navbar__dropdown-item { padding: .6rem 1rem; font-size: .92rem; white-space: normal; }
          .navbar__right .navbar__actions { padding: .85rem 0; gap: .6rem; }
          .navbar__right .navbar__actions .navbar__link { width: auto; padding: 0; }
          .navbar__item--bell { padding: .5rem 0; }
        }
      `}</style>

      <nav className="navbar">
        <div className="navbar__brand" onClick={onBrandClick}>
          <img src="/logo.png" alt="Pawsitive Logo" className="navbar__logo" />
          <span className="navbar__brand-text">{brandText}</span>
        </div>

        {/* Desktop right group: Nav links + Cart + Sign in/up */}
        <ul className={`navbar__right ${mobileMenuOpen ? 'open' : ''}`}>
          {links && links.map((link) => (
            <li className={`navbar__item${link.label === 'About Us' ? ' navbar__item--about' : ''}`} key={link.label}>
              <button
                className={`navbar__link ${link.active ? 'navbar__link--active' : ''}`}
                onClick={() => { setMobileMenuOpen(false); link.onClick() }}
              >
                {link.label}
              </button>

              {link.dropdown && link.dropdown.length > 0 && (
                <div className={`navbar__dropdown ${link.dropdown.length > 4 ? 'navbar__dropdown--wide' : ''}`}>
                  {link.dropdown.map((item) => (
                    <button
                      key={item.label}
                      className="navbar__dropdown-item"
                      onClick={() => { setMobileMenuOpen(false); item.onClick() }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}

              {link.label === 'My Pet' && (
                <div className="navbar__dropdown">
                  <div className="navbar__dropdown-title">My Pets</div>
                  {pets && pets.length > 0 ? (
                    pets.map((pet, idx) => (
                      <button
                        key={idx}
                        className="navbar__dropdown-item"
                        onClick={() => { setMobileMenuOpen(false); onSelectPet ? onSelectPet(pet) : link.onClick() }}
                      >
                        {pet.name || pet}
                      </button>
                    ))
                  ) : (
                    <span className="navbar__dropdown-item navbar__dropdown-item--muted">No pets added yet</span>
                  )}
                </div>
              )}
            </li>
          ))}
          {rightLinks && rightLinks.map((link) => (
            <li className="navbar__item" key={link.label}>
              {link.label === 'Cart' ? (
                <button
                  className={`navbar__link ${link.active ? 'navbar__link--active' : ''}`}
                  onClick={() => { setMobileMenuOpen(false); link.onClick() }}
                  aria-label="Cart"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                </button>
              ) : (
                <button
                  className={`navbar__link ${link.active ? 'navbar__link--active' : ''}`}
                  onClick={() => { setMobileMenuOpen(false); link.onClick() }}
                >
                  {link.label}
                </button>
              )}
            </li>
          ))}
          {showBell && !isPhone && (
            <li className="navbar__item navbar__item--bell">
              {bell}
            </li>
          )}
          {rightAction && (
            Array.isArray(rightAction) ? (
              <li className="navbar__actions">
                {rightAction.map((action, idx) => (
                  <>
                    {idx > 0 && <span className="navbar__actions-divider">/</span>}
                    <button
                      key={idx}
                      className="navbar__link navbar__link--cta"
                      onClick={() => { setMobileMenuOpen(false); action.onClick() }}
                    >
                      {action.label}
                    </button>
                  </>
                ))}
              </li>
            ) : (
              <li>
                <button
                  className="navbar__user"
                  onClick={() => { setMobileMenuOpen(false); rightAction.onClick() }}
                  aria-label={rightAction.label || 'Profile'}
                >
                  {rightAction.icon === 'user' && (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  )}
                  {userName && <span className="navbar__user-name" title={userName}>{userName}</span>}
                </button>
              </li>
            )
          )}
        </ul>

        {showBell && isPhone && <div className="navbar__bell-mobile">{bell}</div>}
        <button className="navbar__menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenuOpen}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileMenuOpen ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </nav>
      <div className="navbar__spacer" />
    </>
  )
}

export default Navbar
