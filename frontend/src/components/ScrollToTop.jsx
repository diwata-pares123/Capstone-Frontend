import { useEffect, useRef, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// Floating "back to top" button for every view. Customer pages scroll the
// window; staff dashboards scroll inside .sidebar-main -- scroll events don't
// bubble, so a capture listener on document catches both and remembers which
// element actually scrolled. Stacked right above PawBot (bottom-left is the
// dashboard sidebar's Logout button).
const SHOW_AFTER = 400

const ScrollToTop = ({ resetKey }) => {
  const [visible, setVisible] = useState(false)
  const scrollerRef = useRef(null)

  useEffect(() => {
    const onScroll = (e) => {
      const el = e.target === document || e.target === document.documentElement ? document.scrollingElement : e.target
      // Ignore small inner scroll areas (tables, chat bodies, dropdown menus)
      if (!el || (el !== document.scrollingElement && el.clientHeight < window.innerHeight * 0.6)) return
      scrollerRef.current = el
      setVisible(el.scrollTop > SHOW_AFTER)
    }
    document.addEventListener('scroll', onScroll, { capture: true, passive: true })
    return () => document.removeEventListener('scroll', onScroll, { capture: true })
  }, [])

  // A new page starts at the top, so hide the button until it scrolls again
  useEffect(() => { setVisible(false) }, [resetKey])

  const toTop = () => {
    const el = scrollerRef.current || document.scrollingElement
    el.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <style>{`
        .scroll-top-btn {
          position: fixed; right: 52px; bottom: 136px; z-index: 900;
          width: 46px; height: 46px; border-radius: 50%; border: none;
          background: var(--teal, #0b3c3f); color: #fff; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 6px 18px rgba(11, 60, 63, 0.3);
          opacity: 0; visibility: hidden; transform: translateY(12px); pointer-events: none;
          transition: opacity .2s ease, transform .2s ease, background .15s ease, visibility 0s linear .2s;
        }
        .scroll-top-btn--visible { opacity: 1; visibility: visible; transform: none; pointer-events: auto; transition-delay: 0s; }
        .scroll-top-btn:hover { background: var(--teal-light, #164f52); }
        .scroll-top-btn:focus-visible { outline: 3px solid var(--gold, #c9a96e); outline-offset: 2px; }
        @media (max-width: 768px) { .scroll-top-btn { right: 20px; bottom: 76px; width: 44px; height: 44px; } }
        @media (max-width: 480px) { .scroll-top-btn { right: 12px; bottom: 66px; } }
        @media print { .scroll-top-btn { display: none; } }
      `}</style>
      <button
        type="button"
        className={`scroll-top-btn${visible ? ' scroll-top-btn--visible' : ''}`}
        onClick={toTop}
        aria-label="Scroll to top"
        title="Back to top"
        tabIndex={visible ? 0 : -1}
      >
        <ArrowUp size={22} strokeWidth={2.4} />
      </button>
    </>
  )
}

export default ScrollToTop
