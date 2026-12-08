import { useState, useEffect, useRef } from 'react'
import { PawPrint } from 'lucide-react'
import { defaultPromotions } from '../hooks/usePromotions.js'
import { fetchPromotions, isPromoVisibleToCustomers, localPromotionsStore, promoArchiveStore } from '../utils/promotionsStore.js'
import { defaultFeedbacks } from '../hooks/useFeedbacks.js'
import { getLandingHighlights } from '../services/landingService.js'
import { getLocalFeedbacks, subscribeToFeedback } from '../utils/feedbackStore.js'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'
import { SERVICE_COLORS } from '../utils/serviceTypes.js'
import { bookings as demoBookings } from '../data/dashboardData.js'
import Lightbox from '../components/Lightbox'

// Pawrents and pets the app knows about locally (bookings + every account's
// registered pets), so the landing stats move as that data changes even
// before the backend's own totals are wired in.
const getLocalCounts = () => {
  const pawrents = new Set()
  const pets = new Set()
  const add = (owner, pet) => {
    const o = String(owner || '').trim().toLowerCase()
    if (!o) return
    pawrents.add(o)
    if (pet) pets.add(`${o}|${String(pet).trim().toLowerCase()}`)
  }
  try {
    const saved = JSON.parse(localStorage.getItem('pawsitive_bookings') || 'null')
    ;(Array.isArray(saved) ? saved : demoBookings).forEach((b) => add(b.customer, b.pet))
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i)
      if (!key || !key.startsWith('pawsitive_pets_')) continue
      const list = JSON.parse(localStorage.getItem(key) || '[]')
      if (Array.isArray(list)) list.forEach((p) => add(key.slice('pawsitive_pets_'.length), p?.name))
    }
  } catch {
    demoBookings.forEach((b) => add(b.customer, b.pet))
  }
  return { pawrents: pawrents.size, pets: pets.size }
}

const SERVICE_COUNT = Object.keys(SERVICE_COLORS).length

// Last real landing totals from the backend. Deliberately not a
// "pawsitive_"-prefixed key: those trigger a full refresh in other tabs.
const STATS_CACHE_KEY = 'landing_highlights_cache'
const readCachedStats = () => {
  const empty = { totalPets: null, totalPawrents: null, averageRating: null }
  try {
    const saved = JSON.parse(localStorage.getItem(STATS_CACHE_KEY) || 'null')
    return saved && typeof saved === 'object' ? { ...empty, ...saved } : empty
  } catch {
    return empty
  }
}
const LANDING_REFRESH_MS = 30000

// Counts from the old value to the new one whenever it changes, so an
// update to the stats is visible instead of the number silently swapping
const AnimatedNumber = ({ value, decimals = 0 }) => {
  const [shown, setShown] = useState(value)
  const shownRef = useRef(value)
  useEffect(() => {
    const from = shownRef.current
    if (from === value) return undefined
    const start = performance.now()
    let frame
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 700)
      const next = from + (value - from) * (1 - (1 - t) ** 3)
      shownRef.current = t === 1 ? value : next
      setShown(shownRef.current)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])
  if (decimals === 0) return Math.round(shown)
  // A whole-number rating (5) shows as "5", not "5.0" -- only a real
  // fractional value (4.7) keeps its decimal.
  const rounded = Number(shown.toFixed(decimals))
  return Number.isInteger(rounded) ? rounded : rounded.toFixed(decimals)
}

const LandingPage = ({ isAuthenticated, onRequireAuth, onRequireSignUp, onGoToServices, onGoToAbout, onGoToService, onBookVisit, onGoToGallery, scrollTarget }) => {
  // Local defaults only while loading or if the fetch fails, same pattern
  // as promotions below — never render against empty/missing data.
  const [remoteFeedbacks, setRemoteFeedbacks] = useState(defaultFeedbacks)
  const [localFeedbacks, setLocalFeedbacks] = useState(getLocalFeedbacks)
  const [localCounts, setLocalCounts] = useState(getLocalCounts)
  // The real totals come from GET /public/landing-highlights, which is slow
  // (~25s measured 2026-11-24). Until it answered, the stats showed numbers
  // counted from this browser's local demo data and then jumped -- so they
  // never looked live. Now: the last real answer is remembered and shown
  // straight away, "—" on a first visit until it lands, and the local counts
  // are only a fallback if the backend can't be reached at all.
  const [remoteStats, setRemoteStats] = useState(readCachedStats)
  const [statsStatus, setStatsStatus] = useState(() => (readCachedStats().totalPets != null ? 'ok' : 'loading'))

  // One request at a time -- at ~25s per answer, the 30s refresh (plus
  // focus/storage refreshes) would otherwise stack requests up
  const highlightsInFlight = useRef(false)
  const loadHighlights = () => {
    if (highlightsInFlight.current) return
    highlightsInFlight.current = true
    getLandingHighlights()
      .finally(() => { highlightsInFlight.current = false })
      .then((res) => {
        if (!res?.success) { setStatsStatus((s) => (s === 'ok' ? s : 'failed')); return }
        if (Array.isArray(res.testimonials) && res.testimonials.length > 0) setRemoteFeedbacks(res.testimonials)
        const pawrents = [res.total_pawrents, res.total_clients, res.total_customers, res.total_owners].find((n) => typeof n === 'number')
        const next = {
          totalPets: typeof res.total_pets === 'number' ? res.total_pets : null,
          totalPawrents: pawrents ?? null,
          averageRating: typeof res.average_rating === 'number' ? res.average_rating : null,
        }
        setRemoteStats(next)
        setStatsStatus('ok')
        try { localStorage.setItem(STATS_CACHE_KEY, JSON.stringify(next)) } catch { /* storage unavailable */ }
      })
      .catch(() => setStatsStatus((s) => (s === 'ok' ? s : 'failed')))
  }
  const refreshAll = () => {
    setLocalFeedbacks(getLocalFeedbacks())
    setLocalCounts(getLocalCounts())
    loadHighlights()
  }

  useEffect(() => {
    loadHighlights()
    // Pick up new reviews/bookings/pets the moment they change — another
    // tab, a review submitted here, or coming back to this window
    const onFocus = () => refreshAll()
    const onStorage = (e) => { if (!e.key || e.key.startsWith('pawsitive_')) refreshAll() }
    window.addEventListener('focus', onFocus)
    window.addEventListener('storage', onStorage)
    const unsubscribe = subscribeToFeedback(refreshAll)
    return () => {
      window.removeEventListener('focus', onFocus)
      window.removeEventListener('storage', onStorage)
      unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ...and keep checking in the background while the page is open, so
  // changes made by other people (new reviews, new pets) show up too
  useVisiblePolling(refreshAll, LANDING_REFRESH_MS)

  // Newest local reviews first, then the backend's (or the defaults)
  const allFeedbacks = [...localFeedbacks, ...remoteFeedbacks]
  const feedbacks = allFeedbacks.slice(0, 6)
  const statsPending = statsStatus === 'loading'
  const totalPets = remoteStats.totalPets ?? (statsStatus === 'failed' ? localCounts.pets : null)
  const totalPawrents = remoteStats.totalPawrents ?? localCounts.pawrents
  const ratedFeedbacks = allFeedbacks.filter((fb) => Number(fb.stars) > 0)
  const averageRating = statsPending && remoteStats.averageRating == null ? null : remoteStats.averageRating != null && localFeedbacks.length === 0
    ? remoteStats.averageRating
    : ratedFeedbacks.length > 0
      ? ratedFeedbacks.reduce((sum, fb) => sum + Number(fb.stars), 0) / ratedFeedbacks.length
      : 0
  const gallerySectionRef = useRef(null)
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    if (scrollTarget?.section === 'gallery' && gallerySectionRef.current) {
      gallerySectionRef.current.scrollIntoView({ behavior: 'auto', block: 'start' })
    }
  }, [scrollTarget])

  const services = [
    { title: 'Pet Hotel', image: '/pethotel.png', desc: 'A cozy home away from home with premium boarding and 24/7 staff monitoring.', icon: 'hotel', view: 'pawtel' },
    { title: 'Pet Daycare', image: '/petdaycare.png', desc: 'A fun, safe, and supervised daytime environment for your pet to play and socialize.', icon: 'daycare', view: 'pawtect' },
    { title: 'Pet Grooming', image: '/petgrooming.png', desc: 'Professional grooming to keep your pets looking and feeling their best.', icon: 'groom', view: 'pawlor' },
    { title: 'Pet Training', image: '/pettraining.png', desc: 'Expert trainers using positive reinforcement for lasting good behavior.', icon: 'train', view: 'pawcademy' },
    { title: 'Vet Consultation', image: '/vetconsultation.png', desc: 'Licensed veterinarians providing compassionate, expert medical care.', icon: 'vet', view: 'vet' },
    { title: 'Pet Essentials', image: '/essentials.png', desc: 'High-quality food, toys, and supplies curated for your pet\'s needs.', icon: 'shop', view: 'shop' },
  ]

  const galleryImages = [
    { src: '/1.JPG', alt: 'Happy dogs playing' },
    { src: '/8.JPG', alt: 'Cat grooming session' },
    { src: '/15.JPG', alt: 'Vet checking a puppy' },
    { src: '/22.JPG', alt: 'Pet training class' },
    { src: '/30.JPG', alt: 'More happy moments' },
  ]

  const steps = [
    { num: '01', title: 'Book a Visit', desc: 'Schedule online or walk in — we\'re ready when you are.', icon: 'calendar' },
    { num: '02', title: 'Drop Off Your Pet', desc: 'Our team greets your furry friend with warmth and care.', icon: 'heart' },
    { num: '03', title: 'En~joy Peace of Mind', desc: 'Receive updates and pick up a happy, healthy companion.', icon: 'check' },
  ]

  const avatarColor = (name) => {
    return '#2a6b6e'
  }

  const avatarInitials = (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  // Public, no auth needed — real promotions list. Falls back to the old
  // local defaults only while loading or if the fetch fails, so the carousel
  // never renders against an empty array.
  const [promotions, setPromotions] = useState(defaultPromotions)
  useEffect(() => {
    // Same list staff manage on the Promotions page; only promos the Business
    // Owner approved and that aren't archived are shown to customers
    const load = () => fetchPromotions().then(({ promotions: all }) => {
      setPromotions(all.filter((p) => isPromoVisibleToCustomers(p)))
      setDisplayIndex(0)
    })
    load()
    const unsubscribers = [localPromotionsStore, promoArchiveStore].map((store) => store.subscribe(load))
    return () => unsubscribers.forEach((unsubscribe) => unsubscribe())
  }, [])

  const promoServiceViewMap = { daycare: 'pawtect' }
  const goToPromoTarget = (promo) => {
    const key = promo.services && promo.services[0]
    if (key && onGoToService) {
      onGoToService(promoServiceViewMap[key] || key)
    } else if (onGoToServices) {
      onGoToServices()
    }
  }

  const [displayIndex, setDisplayIndex] = useState(0)
  const [transitionEnabled, setTransitionEnabled] = useState(true)
  const [openAccordion, setOpenAccordion] = useState(-1)

  const chooseUsItems = [
    {
      icon: 'heart',
      title: 'A Space that Feels Safe and Familiar',
      content: 'We maintain our facility as a calm and welcoming space for pets to relax, play, and socialize on a steady routine.',
    },
    {
      icon: 'star',
      title: 'A Lifestyle Destination for Pet Owners',
      content: 'Our vision is to build a holistic and experience-driven place where pawbabies can spend meaningful time with our team and other pets. In the future, Pawsitive plans to expand with new experiences including transport service, wellness upgrades, and a companion lounge for pet owners.',
    },
    {
      icon: 'user',
      title: 'A Capable Team They Can Rely On',
      content: 'Our entire Pawsitive team cares for each furbaby with patience, attention, and genuine warmth. Whether it\'s routine care or more specific needs, the staff puts their best foot forward with joy and confidence.',
    },
    {
      icon: 'leaf',
      title: 'A "Well-being First" Philosophy',
      content: 'Everything we do begins with your pet\'s well-being. We follow consistent care and prioritize safety protocols, as well as keep pet owners updated should any concern arise.',
    },
  ]

  // Extra copy of the first slide makes the loop seamless; none when every promo is archived
  const slides = promotions.length > 0 ? [...promotions, promotions[0]] : []

  const goNext = () => {
    setDisplayIndex((prev) => {
      if (prev >= promotions.length) return prev
      return prev + 1
    })
  }

  const goPrev = () => {
    setDisplayIndex((prev) => {
      if (prev <= 0) return promotions.length - 1
      return prev - 1
    })
  }

  useEffect(() => {
    const interval = setInterval(goNext, 15000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (displayIndex === promotions.length) {
      const timeout = setTimeout(() => {
        setTransitionEnabled(false)
        setDisplayIndex(0)
      }, 500)
      return () => clearTimeout(timeout)
    }
  }, [displayIndex])

  useEffect(() => {
    if (!transitionEnabled) {
      const timeout = setTimeout(() => {
        setTransitionEnabled(true)
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [transitionEnabled])

  // Scroll reveal observer
  const revealRefs = useRef([])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    revealRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el)
  }

  const activeDot = displayIndex % promotions.length

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --text-lighter: #888888;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
          --radius-xl: 32px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }

        @keyframes pulse-gold {
          0%, 100% { box-shadow: 0 0 0 0 rgba(201,169,110,0.4); }
          50% { box-shadow: 0 0 0 12px rgba(201,169,110,0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .landing-page {
          min-height: 100vh;
          background-color: var(--cream);
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .landing-hero {
          position: relative;
          min-height: 92vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 40%, var(--teal-light) 100%);
          color: var(--white);
          overflow: hidden;
          padding: 6rem 2rem 4rem;
        }

        .landing-hero__bg-decorations {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
        }

        .hero-blob--1 {
          width: 500px; height: 500px;
          background: var(--gold);
          top: -10%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .hero-blob--2 {
          width: 400px; height: 400px;
          background: var(--white);
          bottom: -10%; left: -10%;
          animation: floatSlow 10s ease-in-out infinite;
        }

        .hero-paw {
          position: absolute;
          opacity: 0.08;
          color: var(--white);
          animation: float 6s ease-in-out infinite;
        }

        .hero-paw--1 { top: 15%; left: 8%; font-size: 3rem; animation-delay: 0s; }
        .hero-paw--2 { top: 60%; left: 15%; font-size: 2.2rem; animation-delay: 1.5s; }
        .hero-paw--3 { top: 25%; right: 12%; font-size: 2.5rem; animation-delay: 3s; }
        .hero-paw--4 { bottom: 20%; right: 20%; font-size: 3.5rem; animation-delay: 2s; }

        .landing-hero__container {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-areas: "top visual" "bottom visual";
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .landing-hero__content-top {
          grid-area: top;
          animation: slideInLeft 0.8s ease-out;
        }

        .landing-hero__content-bottom {
          grid-area: bottom;
          animation: slideInLeft 0.8s ease-out;
        }

        .landing-hero__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .landing-hero__title {
          font-size: 3.8rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .landing-hero__title span {
          color: var(--gold);
          position: relative;
        }

        .landing-hero__tagline {
          font-size: 1.35rem;
          font-weight: 400;
          color: rgba(255,255,255,0.85);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .landing-hero__subheading {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.7);
          line-height: 1.7;
          margin-bottom: 2.5rem;
          max-width: 480px;
        }

        .landing-hero__btn-group {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .landing-hero__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 1rem 2.5rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .landing-hero__btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(201, 169, 110, 0.4);
          background: var(--gold-light);
        }

        .landing-hero__btn--outline {
          background: transparent;
          color: var(--white);
          border: 2px solid rgba(255,255,255,0.25);
        }

        .landing-hero__btn--outline:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.4);
          box-shadow: none;
        }

        .landing-hero__visual {
          grid-area: visual;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: scaleIn 0.9s ease-out 0.2s both;
        }

        .hero-image-ring {
          width: 480px;
          height: 480px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(201,169,110,0.2), rgba(201,169,110,0.05));
          border: 2px solid rgba(201,169,110,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .hero-image-ring img {
          width: 400px;
          height: 400px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid rgba(255,255,255,0.1);
          box-shadow: var(--shadow-lg);
        }

        .hero-float-card {
          position: absolute;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-md);
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: var(--shadow-md);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--teal);
          animation: float 5s ease-in-out infinite;
        }

        .hero-float-card--1 {
          top: 10%; right: -10px;
          animation-delay: 0s;
        }

        .hero-float-card--2 {
          bottom: 15%; left: -20px;
          animation-delay: 2s;
        }

        /* ========== TRUST BAR ========== */
        .trust-bar {
          background: var(--white);
          padding: 2.5rem 2rem;
          position: relative;
          z-index: 2;
          box-shadow: var(--shadow-sm);
        }

        .trust-bar__container {
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          text-align: center;
        }

        .trust-bar__item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .trust-bar__number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1;
        }

        .trust-bar__number span {
          color: var(--teal);
        }

        .trust-bar__label {
          font-size: 0.9rem;
          color: var(--text-light);
          font-weight: 500;
        }

        /* ========== PROMOTIONS ========== */
        .landing-promo {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
        }

        .section-label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--gold);
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 0.75rem;
        }

        .section-label::before {
          content: '';
          width: 24px;
          height: 2px;
          background: var(--gold);
        }

        .section-header {
          margin-bottom: 2.5rem;
        }

        .section-header__title {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.5rem;
          line-height: 1.2;
        }

        .section-header__subtitle {
          font-size: 1.05rem;
          color: var(--text-light);
          max-width: 500px;
          line-height: 1.6;
        }

        .landing-promo__slider {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          border-radius: var(--radius-xl);
          overflow: hidden;
          color: var(--white);
          position: relative;
          min-height: 340px;
          box-shadow: var(--shadow-lg);
        }

        .landing-promo__track {
          display: flex;
          transition: transform 0.5s ease;
          height: 100%;
        }

        .landing-promo__slide {
          min-width: 100%;
          width: 100%;
          flex-shrink: 0;
          display: flex;
          align-items: stretch;
        }

        .landing-promo__dots {
          position: absolute;
          bottom: 1.25rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 0.5rem;
          z-index: 2;
        }

        .landing-promo__dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.3);
          cursor: pointer;
          transition: all 0.3s;
        }

        .landing-promo__dot--active {
          background: var(--gold);
          width: 28px;
          border-radius: 5px;
        }

        .landing-promo__dot:hover {
          background: rgba(255,255,255,0.6);
        }

        .landing-promo__image-wrap {
          flex: 0 0 42%;
          max-width: 440px;
          background: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .landing-promo__image-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, transparent 60%, rgba(11,60,63,0.5) 100%);
        }

        .landing-promo__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .landing-promo__content {
          flex: 1;
          padding: 2.5rem 3rem;
        }

        .landing-promo__heading {
          font-size: 1.7rem;
          font-weight: 800;
          text-transform: uppercase;
          margin-bottom: 1rem;
          letter-spacing: 0.5px;
        }

        .landing-promo__text {
          font-size: 1.05rem;
          line-height: 1.7;
          color: rgba(255,255,255,0.85);
          margin-bottom: 1.75rem;
        }

        .landing-promo__text strong {
          color: var(--gold);
          font-weight: 600;
        }

        .landing-promo__btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 2rem;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }

        .landing-promo__btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201,169,110,0.35);
        }

        .landing-promo__arrow {
          position: absolute;
          right: 1.5rem;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.1);
          border: 2px solid rgba(255,255,255,0.25);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          cursor: pointer;
          transition: all 0.3s;
          z-index: 3;
        }

        .landing-promo__arrow--prev {
          right: auto;
          left: 1.5rem;
        }

        .landing-promo__arrow:hover {
          background: var(--gold);
          border-color: var(--gold);
          color: var(--teal-dark);
        }

        /* ========== ABOUT SECTIONS ========== */
        .landing-about {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }

        .landing-about__image-wrap {
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          position: relative;
          background: linear-gradient(135deg, #e8e8e8, #ddd);
        }

        .landing-about__image-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: var(--radius-xl);
          border: 2px solid var(--gold);
          transform: translate(16px, 16px);
          z-index: -1;
          opacity: 0.4;
        }

        .landing-about__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          min-height: 380px;
        }

        .landing-about__content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .landing-about__title {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1.25;
        }

        .landing-about__title span {
          color: var(--gold);
        }

        .landing-about__text {
          font-size: 1.05rem;
          color: var(--text-light);
          line-height: 1.8;
        }

        .landing-about__text strong {
          color: var(--teal);
          font-weight: 600;
        }

        .landing-about__features {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .about-feature {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.95rem;
          color: var(--text);
          font-weight: 500;
        }

        .about-feature__icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(201,169,110,0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .landing-about__btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.85rem 2rem;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          margin-top: 0.5rem;
          width: fit-content;
        }

        .landing-about__btn:hover {
          background: var(--teal-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        /* ========== SERVICES ========== */
        .landing-services {
          background: var(--white);
          padding: 5rem 2rem;
          position: relative;
        }

        .landing-services__container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .service-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(0,0,0,0.04);
          position: relative;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.2);
        }

        .service-card__badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          width: 40px;
          height: 40px;
          background: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
          z-index: 2;
        }

        .service-card__image-wrap {
          width: 100%;
          aspect-ratio: 4 / 3;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .service-card__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .service-card:hover .service-card__image {
          transform: scale(1.08);
        }

        .service-card__body {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .service-card__title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .service-card__text {
          font-size: 0.92rem;
          color: var(--text-light);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 1rem;
        }

        .service-card__footer {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--gold);
          margin-top: auto;
        }

        .service-card__footer svg {
          transition: transform 0.3s;
        }

        .service-card:hover .service-card__footer svg {
          transform: translateX(5px);
        }

        /* ========== WHY CHOOSE US ========== */
        .landing-choose {
          background: var(--teal);
          padding: 5rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .landing-choose::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-choose__container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .landing-choose__title {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--gold);
          margin-bottom: 3rem;
          text-align: center;
        }

        .landing-choose__list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .landing-choose__item {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s;
        }

        .landing-choose__item:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.18);
        }

        .landing-choose__item--open {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.18);
        }

        .landing-choose__header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
        }

        .landing-choose__icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .landing-choose__heading {
          flex: 1;
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--white);
        }

        .landing-choose__arrow {
          color: rgba(255,255,255,0.5);
          flex-shrink: 0;
          transition: transform 0.3s;
        }

        .landing-choose__item--open .landing-choose__arrow {
          transform: rotate(180deg);
          color: var(--gold);
        }

        .landing-choose__body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.4s ease;
          padding: 0 1.5rem;
        }

        .landing-choose__item--open .landing-choose__body {
          max-height: none;
          padding: 0 1.5rem 1.5rem 4.5rem;
        }

        .landing-choose__text {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.75);
          line-height: 1.7;
        }

        .landing-choose__text strong {
          color: var(--white);
          font-weight: 600;
        }

        /* ========== HOW IT WORKS ========== */
        .landing-steps {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 2.5rem;
        }

        .step-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem 2rem;
          text-align: center;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s;
          position: relative;
        }

        .step-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }

        .step-card__num {
          font-size: 3.5rem;
          font-weight: 800;
          color: rgba(201,169,110,0.5);
          line-height: 1;
          margin-bottom: 1rem;
        }

        .step-card__icon {
          width: 76px;
          height: 76px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
          box-shadow: var(--shadow-md);
        }

        .step-card__title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .step-card__desc {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        .step-connector {
          position: absolute;
          top: 50%;
          right: -2rem;
          transform: translateY(-50%);
          width: 2rem;
          height: 2px;
          background: linear-gradient(90deg, var(--gold), transparent);
          display: none;
        }

        /* ========== GALLERY ========== */
        .landing-gallery {
          background: var(--white);
          padding: 5rem 2rem;
        }

        .landing-gallery__container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .gallery-masonry {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: clamp(160px, 25vw, 280px) clamp(120px, 18vw, 200px);
          gap: 1rem;
          margin-top: 2.5rem;
        }

        .gallery-item {
          border-radius: var(--radius-md);
          overflow: hidden;
          position: relative;
          background: linear-gradient(135deg, #e0e0e0, #d0d0d0);
          cursor: pointer;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          cursor: pointer;
          transition: transform 0.5s;
        }

        .gallery-item:hover img {
          transform: scale(1.08);
        }

        .gallery-item--large {
          grid-column: span 2;
          grid-row: span 2;
        }

        .landing-gallery__more {
          display: flex;
          justify-content: center;
          margin-top: 2.5rem;
        }

        .landing-gallery__more .landing-about__btn {
          margin-top: 0;
        }

        /* ========== FEEDBACK ========== */
        .landing-feedback {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
        }

        .feedback-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 2.5rem;
        }

        .feedback-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s;
          position: relative;
        }

        .feedback-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .feedback-card__quote {
          position: absolute;
          top: 1rem;
          right: 1.25rem;
          font-size: 3rem;
          color: rgba(201,169,110,0.12);
          font-family: 'Poppins', sans-serif;
          line-height: 1;
        }

        .feedback-card__header {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }

        .feedback-card__avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--white);
          flex-shrink: 0;
          letter-spacing: 0.5px;
        }

        .feedback-card__info {
          display: flex;
          flex-direction: column;
        }

        .feedback-card__name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
        }

        .feedback-card__stars {
          display: flex;
          gap: 3px;
        }

        .feedback-card__star {
          width: 14px;
          height: 14px;
          color: var(--gold);
        }

        .feedback-card__text {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.65;
          font-style: italic;
        }

        /* ========== MAPS ========== */
        .landing-maps {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          padding: 4rem 2rem 0;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .landing-maps::before {
          content: '';
          position: absolute;
          top: -30%;
          left: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-maps__title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
        }

        .landing-maps__frame {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          height: 420px;
          border: none;
          display: block;
          border-radius: var(--radius-lg) var(--radius-lg) 0 0;
          box-shadow: var(--shadow-lg);
          filter: saturate(1.1);
        }

        .landing-maps__link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1.25rem;
          color: rgba(255,255,255,0.8);
          font-size: 0.9rem;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s;
          position: relative;
          z-index: 1;
        }

        .landing-maps__link:hover {
          color: var(--gold);
        }

        @media (max-width: 768px) {
          .landing-maps {
            padding: 3rem 1rem 0;
          }

          .landing-maps__title {
            font-size: 1.6rem;
          }

          .landing-maps__frame {
            height: 300px;
            border-radius: var(--radius-md) var(--radius-md) 0 0;
          }
        }

        /* ========== CTA ========== */
        .landing-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          text-align: center;
          padding: 5rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .landing-cta::before {
          content: '';
          position: absolute;
          top: -30%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(201,169,110,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-cta::after {
          content: '';
          position: absolute;
          bottom: -30%;
          right: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-cta__content {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
        }

        .landing-cta__title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        .landing-cta__text {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .landing-cta__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 1rem 2.75rem;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .landing-cta__btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(201, 169, 110, 0.4);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1100px) {
          .landing-hero__container {
            grid-template-columns: 1fr;
            grid-template-areas: "top" "visual" "bottom";
            text-align: center;
            gap: 2rem;
          }

          .landing-hero__subheading {
            margin-left: auto;
            margin-right: auto;
          }

          .landing-hero__btn-group {
            justify-content: center;
          }

          .hero-image-ring {
            width: 370px;
            height: 370px;
          }

          .hero-image-ring img {
            width: 300px;
            height: 300px;
          }

          .hero-float-card {
            display: none;
          }

          .trust-bar__container {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .landing-about {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .feedback-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .gallery-masonry {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: 200px 200px;
          }

          .gallery-item--large {
            grid-column: span 2;
            grid-row: span 1;
          }
        }

        @media (max-width: 900px) {
          .landing-promo__slide {
            flex-direction: column;
          }

          .landing-promo__image-wrap {
            flex: none;
            width: 100%;
            max-width: none;
            aspect-ratio: 940 / 788;
          }

          .landing-promo__image-wrap::after {
            background: linear-gradient(to bottom, transparent 50%, rgba(11,60,63,0.7) 100%);
          }
        }

        @media (max-width: 768px) {
          .landing-hero {
            padding: 5rem 1.5rem 3rem;
            min-height: auto;
          }

          .landing-hero__title {
            font-size: 2.5rem;
          }

          .landing-hero__tagline {
            font-size: 1.1rem;
          }

          .hero-image-ring {
            width: 300px;
            height: 300px;
          }

          .hero-image-ring img {
            width: 240px;
            height: 240px;
          }

          .trust-bar__container {
            grid-template-columns: repeat(2, 1fr);
          }

          .trust-bar {
            padding: 2rem 1.5rem;
          }

          .landing-promo__slide {
            flex-direction: column;
          }

          .landing-promo__image-wrap {
            width: 100%;
            max-width: none;
            aspect-ratio: 940 / 788;
          }

          .landing-promo__image-wrap::after {
            background: linear-gradient(to bottom, transparent 50%, rgba(11,60,63,0.7) 100%);
          }

          .landing-promo__arrow {
            top: auto;
            bottom: 1rem;
            right: 1rem;
            transform: none;
          }

          .landing-promo__arrow--prev {
            right: auto;
            left: 1rem;
          }

          /* Phone: smaller type, and room at the bottom of each slide so the
             arrows + dots get their own row instead of covering the button */
          .landing-promo__content {
            padding: 1.25rem 1.25rem 4.25rem;
          }
          .landing-promo__heading { font-size: 1.15rem; margin-bottom: .6rem; }
          .landing-promo__text { font-size: .9rem; line-height: 1.55; margin-bottom: 1.1rem; }
          .landing-promo__btn { padding: .6rem 1.4rem; font-size: .85rem; }
          .landing-promo__arrow { width: 38px; height: 38px; bottom: .9rem; }
          .landing-promo__dots { bottom: 1.6rem; }

          /* Phone: reviews swipe sideways (next card peeks in) instead of
             six full-width cards stacked down the page */
          .landing-feedback .feedback-grid {
            display: flex;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            gap: 1rem;
            padding: .25rem .25rem 1rem;
            margin: 0 -.25rem;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          .landing-feedback .feedback-grid::-webkit-scrollbar { display: none; }
          .landing-feedback .feedback-card { flex: 0 0 85%; scroll-snap-align: center; }

          .landing-about,
          .landing-services,
          .landing-promo,
          .landing-steps,
          .landing-feedback,
          .landing-gallery {
            padding: 3rem 1.5rem;
          }

          .section-header__title {
            font-size: 1.8rem;
          }

          .services-grid,
          .steps-grid,
          .feedback-grid {
            grid-template-columns: 1fr;
          }

          .landing-choose {
            padding: 3rem 1.5rem;
          }

          .landing-choose__title {
            font-size: 1.7rem;
            margin-bottom: 2rem;
          }

          .landing-choose__header {
            padding: 1rem 1.25rem;
          }

          .landing-choose__heading {
            font-size: 0.95rem;
          }

          .landing-choose__item--open .landing-choose__body {
            max-height: none;
            padding: 0 1.25rem 1.25rem 4rem;
          }

          .gallery-masonry {
            grid-template-columns: 1fr;
            grid-template-rows: repeat(4, 200px);
          }

          .gallery-item--large {
            grid-column: span 1;
          }

          .landing-cta__title {
            font-size: 1.9rem;
          }
        }

        @media (max-width: 480px) {
          .landing-hero__btn-group {
            flex-direction: column;
            align-items: center;
          }

          .landing-hero__btn {
            width: 100%;
            max-width: 280px;
            justify-content: center;
          }

          .trust-bar__container {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }

          .trust-bar__number {
            font-size: 1.6rem;
          }
        }
      `}</style>

      <div className="landing-page">
        {/* ========== HERO ========== */}
        <section className="landing-hero">
          <div className="landing-hero__bg-decorations">
            <div className="hero-blob hero-blob--1" />
            <div className="hero-blob hero-blob--2" />
            <span className="hero-paw hero-paw--1"><PawPrint size={24} /></span>
            <span className="hero-paw hero-paw--2"><PawPrint size={24} /></span>
            <span className="hero-paw hero-paw--3"><PawPrint size={24} /></span>
            <span className="hero-paw hero-paw--4"><PawPrint size={24} /></span>
          </div>

          <div className="landing-hero__container">
            <div className="landing-hero__content-top">
              <div className="landing-hero__badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Trusted by <AnimatedNumber value={totalPawrents} />+ Pawrents in Makati
              </div>
              <h1 className="landing-hero__title">
                Where Pets are <span>Treasured</span> Like Family
              </h1>
            </div>

            <div className="landing-hero__visual">
              <div className="hero-image-ring">
                <img src="/logo.png" alt="Happy pet" onError={(e) => { e.target.style.display = 'none' }} />
              </div>
              <div className="hero-float-card hero-float-card--1">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#c9a96e' }}>
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
                {averageRating == null ? '—' : <AnimatedNumber value={averageRating} decimals={1} />} Rating
              </div>
              <div className="hero-float-card hero-float-card--2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#c9a96e' }}>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Verified Care
              </div>
            </div>

            <div className="landing-hero__content-bottom">
              <p className="landing-hero__tagline">
                All-in-one pet care in Makati City
              </p>
              <p className="landing-hero__subheading">
                Grooming, daycare, hotel stays, training, vet consultations, and premium essentials — everything your furry family deserves under one roof.
              </p>
              <div className="landing-hero__btn-group">
                <button className="landing-hero__btn" onClick={onGoToServices}>
                  Explore Services
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
                <button className="landing-hero__btn landing-hero__btn--outline" onClick={onBookVisit}>
                  Book a Visit
                </button>
              </div>
            </div>
          </div>

        </section>

        {/* ========== TRUST BAR ========== */}
        <div className="trust-bar">
          <div className="trust-bar__container">
            <div className="trust-bar__item">
              <div className="trust-bar__number">{totalPets == null ? '—' : <><AnimatedNumber value={totalPets} /><span>+</span></>}</div>
              <div className="trust-bar__label">Happy Pets</div>
            </div>
            <div className="trust-bar__item">
              <div className="trust-bar__number">{SERVICE_COUNT}</div>
              <div className="trust-bar__label">Expert Services</div>
            </div>
            <div className="trust-bar__item">
              <div className="trust-bar__number">{averageRating == null ? '—' : <><AnimatedNumber value={averageRating} decimals={1} /><span>/5</span></>}</div>
              <div className="trust-bar__label">Average Rating</div>
            </div>
            <div className="trust-bar__item">
              <div className="trust-bar__number">24<span>/7</span></div>
              <div className="trust-bar__label">Care Available</div>
            </div>
          </div>
        </div>

        {/* ========== PROMOTIONS ========== */}
        {promotions.length > 0 && (
        <section className="landing-promo">
          <div className="section-header">
            <div className="section-label">Special Offers</div>
            <h2 className="section-header__title">Latest Promotions</h2>
            <p className="section-header__subtitle">Exclusive deals and events for our beloved pawrents.</p>
          </div>

          <div className="landing-promo__slider">
            <div className="landing-promo__track" style={{ transform: `translateX(-${displayIndex * 100}%)`, transition: transitionEnabled ? 'transform 0.5s ease' : 'none' }}>
              {slides.map((promo, idx) => (
                <div key={idx} className="landing-promo__slide">
                  <div className="landing-promo__image-wrap">
                    {/* key on the image src (like ManagerPromotionsPage): slides are keyed by
                        position, so without it an <img> hidden by onError for one promo stayed
                        hidden after a different promo with a working photo took that slot */}
                    <img key={promo.image} src={promo.image} alt={promo.alt} className="landing-promo__image" onError={(e) => { e.target.style.display = 'none' }} />
                  </div>
                  <div className="landing-promo__content">
                    <h3 className="landing-promo__heading">{promo.heading}</h3>
                    <p className="landing-promo__text">{promo.text}</p>
                    <button
                      className="landing-promo__btn"
                      onClick={() => goToPromoTarget(promo)}
                      {...(promo.requiresAuth ? { 'data-require-auth': 'true' } : {})}
                    >
                      {promo.btnText}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button className="landing-promo__arrow landing-promo__arrow--prev" onClick={goPrev} aria-label="Previous promotion">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 5 12 12 19" />
              </svg>
            </button>

            <button className="landing-promo__arrow" onClick={goNext} aria-label="Next promotion">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            <div className="landing-promo__dots">
              {promotions.map((_, idx) => (
                <button
                  key={idx}
                  className={`landing-promo__dot ${idx === activeDot ? 'landing-promo__dot--active' : ''}`}
                  onClick={() => setDisplayIndex(idx)}
                  aria-label={`Go to promotion ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </section>
        )}

        {/* ========== COMFORT ========== */}
        <section className="landing-about" ref={addToRefs}>
          <div className="landing-about__image-wrap">
            <img src="/landingpic1.webp" alt="Pawsitive facility" className="landing-about__image" onError={(e) => { e.target.style.display = 'none' }} />
          </div>
          <div className="landing-about__content">
            <div className="section-label">About Us</div>
            <h2 className="landing-about__title">At Pawsitive, <span>comfort</span> comes first.</h2>
            <p className="landing-about__text">
              It's a <strong>safe and welcoming place</strong> where pawbabies can stay, play, and receive professional care. From our boutique Pet Hotel (Pawtel) and active Daycare (Pawtect) to expert Grooming, Hands-on Training, and essential Pet Supplies.
            </p>
            <p className="landing-about__text">
              They're looked after in a way that <strong>feels like home</strong>, even when you're away.
            </p>
            <div className="landing-about__features">
              <div className="about-feature">
                <span className="about-feature__icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                Licensed & insured facility
              </div>
              <div className="about-feature">
                <span className="about-feature__icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                Experienced veterinary staff
              </div>
              <div className="about-feature">
                <span className="about-feature__icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                Daily photo & video updates
              </div>
            </div>
            <button className="landing-about__btn" onClick={onGoToServices}>
              View All Services
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </section>

        {/* ========== GUESTS ========== */}
        <section className="landing-about" ref={addToRefs}>
          <div className="landing-about__content">
            <div className="section-label">Our Promise</div>
            <h2 className="landing-about__title">Our <span>Esteemed</span> Guests</h2>
            <p className="landing-about__text">
              Every pet who walks through our doors is a <strong>beloved companion</strong> that deserves the same <strong>comfort, attention, and care</strong> as a family member would.
            </p>
            <p className="landing-about__text">
              Have your furbaby stay, play, learn, and relax in a space that feels just right — <strong>so you can have peace of mind, too.</strong>
            </p>
            <button className="landing-about__btn" onClick={onGoToAbout}>
              Meet the Team
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
          <div className="landing-about__image-wrap">
            <img src="/landingpic2.webp" alt="Happy pet at Pawsitive" className="landing-about__image" onError={(e) => { e.target.style.display = 'none' }} />
          </div>
        </section>

        {/* ========== SERVICES ========== */}
        <section className="landing-services">
          <div className="landing-services__container">
            <div className="section-header" style={{ textAlign: 'center' }}>
              <div className="section-label" style={{ justifyContent: 'center' }}>What We Offer</div>
              <h2 className="section-header__title">Our Services</h2>
              <p className="section-header__subtitle" style={{ margin: '0 auto' }}>Everything your furry friend needs under one roof — from grooming to vet care.</p>
            </div>
            <div className="services-grid">
              {services.map((svc, idx) => (
                <div key={idx} className="service-card reveal" ref={addToRefs} onClick={() => onGoToService && onGoToService(svc.view)} style={{ cursor: 'pointer' }}>
                  <div className="service-card__image-wrap">
                    <img src={svc.image} alt={svc.title} className="service-card__image" onError={(e) => { e.target.style.display = 'none' }} />
                  </div>
                  <div className="service-card__body">
                    <h4 className="service-card__title">{svc.title}</h4>
                    <p className="service-card__text">{svc.desc}</p>
                    <div className="service-card__footer">
                      <span>Learn more</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== WHY CHOOSE US ========== */}
        <section className="landing-choose">
          <div className="landing-choose__container">
            <h2 className="landing-choose__title">Why Pet Owners Choose Us</h2>
            <div className="landing-choose__list">
              {chooseUsItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`landing-choose__item ${openAccordion === idx ? 'landing-choose__item--open' : ''}`}
                  onClick={() => setOpenAccordion(openAccordion === idx ? -1 : idx)}
                >
                  <div className="landing-choose__header">
                    <span className="landing-choose__icon">
                      {item.icon === 'heart' && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      )}
                      {item.icon === 'star' && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      )}
                      {item.icon === 'user' && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                      )}
                      {item.icon === 'leaf' && (
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 22c4.97 0 9-3.58 9-8 0-2.55-1.23-4.82-3.15-6.33A6.73 6.73 0 0 0 15 2a6.6 6.6 0 0 0-3 3.24A6.6 6.6 0 0 0 9 2a6.73 6.73 0 0 0-2.85 5.67C4.23 9.18 3 11.45 3 14c0 4.42 4.03 8 9 8z" />
                        </svg>
                      )}
                    </span>
                    <span className="landing-choose__heading">{item.title}</span>
                    <svg
                      className="landing-choose__arrow"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                  <div className="landing-choose__body">
                    <p className="landing-choose__text">{item.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========== HOW IT WORKS ========== */}
        <section className="landing-steps">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Simple Process</div>
            <h2 className="section-header__title">How It Works</h2>
            <p className="section-header__subtitle" style={{ margin: '0 auto' }}>Three easy steps to give your pet the care they deserve.</p>
          </div>
          <div className="steps-grid">
            {steps.map((step, idx) => (
              <div key={idx} className="step-card reveal" ref={addToRefs}>
                <div className="step-card__num">{step.num}</div>
                <div className="step-card__icon">
                  {step.icon === 'calendar' && (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  )}
                  {step.icon === 'heart' && (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 10.5 12 3l9 7.5" />
                      <path d="M5 9.5V21h14V9.5" />
                      <path d="M9 21v-5.5a3 3 0 0 1 6 0V21" />
                      <circle cx="12" cy="11.5" r="2.25" />
                      <path d="m10.4 9.9-.9-1M13.6 9.9l.9-1M11.2 12.1h.01M12.8 12.1h.01" />
                    </svg>
                  )}
                  {step.icon === 'check' && (
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <h4 className="step-card__title">{step.title}</h4>
                <p className="step-card__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========== GALLERY ========== */}
        <section className="landing-gallery" ref={gallerySectionRef}>
          <div className="landing-gallery__container">
            <div className="section-header" style={{ textAlign: 'center' }}>
              <div className="section-label" style={{ justifyContent: 'center' }}>Moments</div>
              <h2 className="section-header__title">Pawsitive's Gallery</h2>
              <p className="section-header__subtitle" style={{ margin: '0 auto' }}>Snapshots of joy, care, and tail-wagging moments at our facility.</p>
            </div>
            <div className="gallery-masonry">
              <div className="gallery-item gallery-item--large" onClick={() => setActiveImage(galleryImages[0])}>
                <img src={galleryImages[0].src} alt={galleryImages[0].alt} onError={(e) => { e.target.parentNode.style.background = 'linear-gradient(135deg, #ddd, #ccc)' }} />
              </div>
              <div className="gallery-item" onClick={() => setActiveImage(galleryImages[1])}>
                <img src={galleryImages[1].src} alt={galleryImages[1].alt} onError={(e) => { e.target.parentNode.style.background = 'linear-gradient(135deg, #ddd, #ccc)' }} />
              </div>
              <div className="gallery-item" onClick={() => setActiveImage(galleryImages[2])}>
                <img src={galleryImages[2].src} alt={galleryImages[2].alt} onError={(e) => { e.target.parentNode.style.background = 'linear-gradient(135deg, #ddd, #ccc)' }} />
              </div>
              <div className="gallery-item" onClick={() => setActiveImage(galleryImages[3])}>
                <img src={galleryImages[3].src} alt={galleryImages[3].alt} onError={(e) => { e.target.parentNode.style.background = 'linear-gradient(135deg, #ddd, #ccc)' }} />
              </div>
              <div className="gallery-item" onClick={() => setActiveImage(galleryImages[4])}>
                <img src={galleryImages[4].src} alt={galleryImages[4].alt} onError={(e) => { e.target.parentNode.style.background = 'linear-gradient(135deg, #ddd, #ccc)' }} />
              </div>
            </div>
            <div className="landing-gallery__more">
              <button className="landing-about__btn" onClick={onGoToGallery}>View More</button>
            </div>
          </div>
        </section>

        <Lightbox item={activeImage} onClose={() => setActiveImage(null)} />

        {/* ========== FEEDBACK ========== */}
        <section className="landing-feedback">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div className="section-label" style={{ justifyContent: 'center' }}>Testimonials</div>
            <h2 className="section-header__title">What Pawrents Say</h2>
            <p className="section-header__subtitle" style={{ margin: '0 auto' }}>Real stories from real pet owners who trust Pawsitive.</p>
          </div>
          <div className="feedback-grid">
            {feedbacks.map((fb, idx) => (
              <div key={idx} className="feedback-card reveal" ref={addToRefs}>
                <div className="feedback-card__header">
                  <div className="feedback-card__avatar" style={{ backgroundColor: avatarColor(fb.name) }}>
                    {avatarInitials(fb.name)}
                  </div>
                  <div className="feedback-card__info">
                    <span className="feedback-card__name">{fb.name}</span>
                    <div className="feedback-card__stars">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <svg key={i} className="feedback-card__star" viewBox="0 0 24 24" fill={i < fb.stars ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="feedback-card__text">{fb.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ========== MAPS ========== */}
        <section className="landing-maps">
          <h2 className="landing-maps__title">Check us in Google Maps</h2>
          <iframe
            className="landing-maps__frame"
            src="https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed"
            title="Pawsitive Makati City Location"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            className="landing-maps__link"
            href="https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            Open in Google Maps
          </a>
        </section>

        {/* ========== CTA ========== */}
        {!isAuthenticated && (
          <section className="landing-cta">
            <div className="landing-cta__content">
              <h2 className="landing-cta__title">Ready to get started?</h2>
              <p className="landing-cta__text">Join hundreds of happy pawrents who trust Pawsitive with their beloved companions. Your pet's happiness is just a click away.</p>
              <button className="landing-cta__btn" onClick={onRequireSignUp}>
                Create an Account
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </section>
        )}
      </div>
    </>
  )
}

export default LandingPage
