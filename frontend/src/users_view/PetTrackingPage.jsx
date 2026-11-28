import { useState, useEffect } from 'react'
import { PetIcon, getPetColor, getPetTypeStyle, formatPetAge } from '../utils/petIcons.jsx'
import { getCustomerPetFeed, listLiveUpdates, localLiveUpdatesStore } from '../services/trackingService.js'
import BackButton from '../components/BackButton.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'

// Same cadence the Payments views already poll at — a photo an attendant
// sends from their own device otherwise only showed up here after the
// owner left and reselected the pet or reloaded (no polling existed at all).
const POLL_INTERVAL_MS = 30000

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const PhotoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
)

const VideoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
)

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const PetTrackingPage = ({ token, pet: basePet, liveStatus, bookingStatus, onBack }) => {
  if (!basePet) return null

  // liveStatus carries the same { locationStatus, lastUpdated } the pet
  // profile's Live Tracking card displayed, so both pages tell one story.
  const pet = liveStatus ? { ...basePet, ...liveStatus } : basePet

  // Mirrors the same check LiveTrackingSection uses for the "No tracking
  // activity yet" summary on the pet profile — without it, this page showed
  // a fully fabricated day-by-day boarding stay (always "today" has activity)
  // regardless of whether the pet has any real tracking data, which looked
  // like the summary card was lying.
  const hasTrackingActivity = Boolean(pet?.locationStatus)

  const [selectedMedia, setSelectedMedia] = useState(null)
  const [feed, setFeed] = useState([])
  // Real photos Pawsitive staff sent from their Live Updates tab. GAP FIX:
  // this used to read a local-only store (trackingUpdateStore) -- a photo
  // sent on the attendant's device was invisible here unless this owner
  // happened to be on the exact same browser. Real GET
  // /tracking/live-updates/:pet_id now wired in. media_url is a signed URL
  // valid 10 minutes, so this is always refetched fresh, never cached.
  const [staffUpdates, setStaffUpdates] = useState([])
  // Also includes updates saved on this device when the server couldn't
  // take them (see trackingService.js), and refreshes when a new one lands.
  const loadStaffUpdates = () => {
    if (!pet?.id && !pet?.name) return
    listLiveUpdates({ token, pet_id: pet.id, pet_name: pet.name })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setStaffUpdates(res.data) })
      .catch(() => {})
  }
  useEffect(() => {
    loadStaffUpdates()
    return localLiveUpdatesStore.subscribe(loadStaffUpdates)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, pet?.id, pet?.name])
  // GAP FIX: this page only ever fetched once on mount/pet-change -- every
  // other tab with live-changing state (Payments views) already polls
  // every 30s per this project's established convention; this one never did.
  useVisiblePolling(loadStaffUpdates, POLL_INTERVAL_MS)

  const loadFeed = () => {
    if (!token || !pet?.id) return
    getCustomerPetFeed({ token, pet_id: pet.id })
      .then((res) => {
        if (res?.success) {
          const items = Array.isArray(res.activity_feed) ? res.activity_feed : []
          setFeed(items)
        }
      })
      .catch(() => {
        // Leave feed empty so the demo stays visible
      })
  }
  useEffect(() => {
    loadFeed()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, pet?.id])
  useVisiblePolling(loadFeed, POLL_INTERVAL_MS)

  const samplePhotos = [
    'https://images.unsplash.com/photo-1583511655857-d19f5f5d2dca?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1601758124510-5a0b8f8a1264?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1517423440428-a00a8e4eeabe?w=600&h=400&fit=crop',
    'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=600&h=400&fit=crop',
  ]

  const sampleVideos = [
    'https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4',
  ]

  const today = new Date()
  const addDays = (date, n) => {
    const d = new Date(date)
    d.setDate(d.getDate() + n)
    return d
  }
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthsFull = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const fmtShort = (d) => `${monthsShort[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')}`
  const fmtFull = (d) => `${monthsFull[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`
  const fmtSlash = (d) => `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}-${d.getFullYear()}`

  // "9:30 AM" -> minutes since midnight
  const toMinutes = (time) => {
    const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(time || '')
    if (!m) return 0
    const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === 'PM' ? 12 : 0)
    return h * 60 + Number(m[2])
  }
  const fmtTime = (d) => {
    const h = d.getHours()
    return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
  }

  // When the live status was posted, from strings like "10 mins ago",
  // "1 hour ago" or "just now". Anything unparseable counts as "now".
  const liveUpdatedAt = (() => {
    const ago = /(\d+)\s*(min|hour|hr)/i.exec(pet.lastUpdated || '')
    if (!ago) return today
    const mins = Number(ago[1]) * (/^min/i.test(ago[2]) ? 1 : 60)
    const d = new Date(today.getTime() - mins * 60000)
    // Keep the live update on today's card even if it's from before midnight
    return d.toDateString() === today.toDateString() ? d : new Date(today.getFullYear(), today.getMonth(), today.getDate(), 0, 0)
  })()
  const liveMinutes = liveUpdatedAt.getHours() * 60 + liveUpdatedAt.getMinutes()
  const nowMinutes = today.getHours() * 60 + today.getMinutes()

  // Day state comes from the calendar, not from how many demo activities
  // happen to be ticked — so the stay always lines up with the actual date
  // and today's card ends with the same status shown under Live Tracking.
  const applyRealDates = (stayData, startOffsetDays) => {
    const startDate = addDays(today, -startOffsetDays)
    const totalDays = stayData.days.length
    const todayIdx = Math.min(startOffsetDays, totalDays - 1)
    const stateFor = (idx) => (idx < todayIdx ? 'past' : idx === todayIdx ? 'today' : 'upcoming')
    const days = stayData.days.map((d, idx) => ({ ...d, date: fmtShort(addDays(startDate, idx)), state: stateFor(idx) }))
    const currentDay = todayIdx + 1
    const dayDetails = {}
    Object.keys(stayData.dayDetails).forEach((key) => {
      const idx = Number(key) - 1
      const date = addDays(startDate, idx)
      const state = stateFor(idx)
      const oldTitle = stayData.dayDetails[key].title
      const suffix = oldTitle.split('·')[1]?.trim() || `Day ${key} of ${totalDays}`
      let activities = stayData.dayDetails[key].activities.map((a) => ({
        ...a,
        completed: state === 'past' || (state === 'today' && toMinutes(a.time) <= nowMinutes),
      }))
      if (state === 'today' && hasTrackingActivity) {
        const liveEntry = {
          time: fmtTime(liveUpdatedAt),
          title: pet.locationStatus,
          note: `Live update · ${pet.lastUpdated || 'just now'}`,
          completed: true,
          live: true,
        }
        activities = [...activities, liveEntry].sort((a, b) => toMinutes(a.time) - toMinutes(b.time))
        // Nothing scheduled after the live update can already be done
        activities = activities.map((a) => (a.live || toMinutes(a.time) <= liveMinutes ? a : { ...a, completed: false }))
      }
      dayDetails[key] = { ...stayData.dayDetails[key], title: `${fmtFull(date)} · ${suffix}`, activities }
    })
    const statusSuffix = stayData.currentDayText.split('—')[1]?.trim() || ''
    return {
      ...stayData,
      date: fmtSlash(startDate),
      days,
      currentDay,
      currentDayText: `Day ${currentDay} of ${totalDays}${statusSuffix ? ` — ${statusSuffix}` : ''}`,
      dayDetails,
    }
  }

  const rawStays = [
    {
      serviceId: 'PAW-401',
      date: '04-08-2026',
      kennel: '4',
      attendant: 'Maria S.',
      status: '5-night boarding stay',
      currentDay: 3,
      currentDayText: 'Day 3 of 5 — under care',
      accent: '#4caf7f',
      days: [
        { day: 1, label: 'Day 1', date: 'Apr 08', status: 'CHECK-IN', state: 'past' },
        { day: 2, label: 'Day 2', date: 'Apr 09', status: 'UNDER CARE', state: 'past' },
        { day: 3, label: 'Day 3', date: 'Apr 10', status: 'UNDER CARE', state: 'today' },
        { day: 4, label: 'Day 4', date: 'Apr 11', status: 'UNDER CARE', state: 'upcoming' },
        { day: 5, label: 'Day 5', date: 'Apr 12', status: 'CHECK-OUT', state: 'upcoming' },
      ],
      dayDetails: {
        1: {
          title: 'April 08, 2026 · Day 1 of 5',
          arrived: 'Arrived 9:30 AM',
          activities: [
            { time: '9:30 AM', title: 'Arrived at Pawsitive', note: 'Kennel #4 assigned, health check passed', completed: true, media: samplePhotos[0], mediaType: 'photo' },
            { time: '10:15 AM', title: 'Settling in', note: 'Bedding and toys set up in kennel', completed: true, media: samplePhotos[1], mediaType: 'photo' },
            { time: '12:00 PM', title: 'First meal', note: '1/2 cup kibble, ate well', completed: true, media: sampleVideos[0], mediaType: 'video' },
            { time: '3:30 PM', title: 'Playtime intro', note: 'Met the afternoon play group', completed: true, media: samplePhotos[2], mediaType: 'photo' },
            { time: '6:30 PM', title: 'Dinner and bedtime', note: 'Settled in for the night', completed: true, media: samplePhotos[3], mediaType: 'photo' },
          ],
        },
        2: {
          title: 'April 09, 2026 · Day 2 of 5',
          arrived: 'Arrived 8:00 AM',
          activities: [
            { time: '8:00 AM', title: 'Morning walk', note: 'Walked around the garden', completed: true, media: samplePhotos[0], mediaType: 'photo' },
            { time: '10:00 AM', title: 'Grooming session', note: 'Brush and nail trim', completed: true, media: samplePhotos[1], mediaType: 'photo' },
            { time: '12:30 PM', title: 'Lunch', note: 'Fed regular portion', completed: true, media: sampleVideos[0], mediaType: 'video' },
            { time: '4:00 PM', title: 'Group play', note: 'Played with 3 other dogs', completed: true, media: samplePhotos[2], mediaType: 'photo' },
          ],
        },
        3: {
          title: 'April 10, 2026 · Day 3 of 5',
          arrived: 'Arrived 8:30 AM',
          activities: [
            { time: '8:30 AM', title: 'Morning check-in', note: 'Alert and energetic', completed: true, media: samplePhotos[0], mediaType: 'photo' },
            { time: '11:00 AM', title: 'Training session', note: 'Worked on sit and stay commands', completed: true, media: sampleVideos[0], mediaType: 'video' },
            { time: '1:00 PM', title: 'Lunch and rest', note: 'Ate well, napped in kennel', completed: false, media: samplePhotos[1], mediaType: 'photo' },
            { time: '3:30 PM', title: 'Outdoor play', note: 'Enjoyed the sunny play yard', completed: false, media: samplePhotos[2], mediaType: 'photo' },
            { time: '6:00 PM', title: 'Dinner', note: 'Finished meal quickly', completed: false, media: samplePhotos[3], mediaType: 'photo' },
          ],
        },
        4: {
          title: 'April 11, 2026 · Day 4 of 5',
          arrived: 'Arrived 9:00 AM',
          activities: [
            { time: '9:00 AM', title: 'Morning walk', note: 'Walked with attendant Maria', completed: false, media: samplePhotos[0], mediaType: 'photo' },
            { time: '11:30 AM', title: 'Bath time', note: 'Warm bath and blow dry', completed: false, media: samplePhotos[1], mediaType: 'photo' },
            { time: '2:00 PM', title: 'Rest period', note: 'Relaxed in kennel', completed: false, media: samplePhotos[2], mediaType: 'photo' },
            { time: '5:00 PM', title: 'Playtime', note: 'Played fetch indoors', completed: false, media: sampleVideos[0], mediaType: 'video' },
          ],
        },
        5: {
          title: 'April 12, 2026 · Day 5 of 5',
          arrived: 'Checkout 10:00 AM',
          activities: [
            { time: '8:00 AM', title: 'Final breakfast', note: 'Ate full meal', completed: false, media: samplePhotos[0], mediaType: 'photo' },
            { time: '9:00 AM', title: 'Packing up', note: 'Belongings gathered for pickup', completed: false, media: samplePhotos[1], mediaType: 'photo' },
            { time: '10:00 AM', title: 'Checkout', note: 'Picked up by owner', completed: false, media: samplePhotos[2], mediaType: 'photo' },
          ],
        },
      },
    },
    {
      serviceId: 'PAW-402',
      date: '05-15-2026',
      kennel: '2',
      attendant: 'John D.',
      status: '3-night daycare stay',
      currentDay: 2,
      currentDayText: 'Day 2 of 3 — under care',
      accent: '#5c9fd5',
      days: [
        { day: 1, label: 'Day 1', date: 'May 15', status: 'CHECK-IN', state: 'past' },
        { day: 2, label: 'Day 2', date: 'May 16', status: 'UNDER CARE', state: 'today' },
        { day: 3, label: 'Day 3', date: 'May 17', status: 'CHECK-OUT', state: 'upcoming' },
      ],
      dayDetails: {
        1: {
          title: 'May 15, 2026 · Day 1 of 3',
          arrived: 'Arrived 8:00 AM',
          activities: [
            { time: '8:00 AM', title: 'Check-in', note: 'Kennel #2 assigned', completed: true, media: samplePhotos[0], mediaType: 'photo' },
            { time: '10:00 AM', title: 'Playtime', note: 'Group play in yard', completed: true, media: samplePhotos[1], mediaType: 'photo' },
            { time: '12:00 PM', title: 'Lunch', note: 'Ate full meal', completed: true, media: sampleVideos[0], mediaType: 'video' },
            { time: '4:00 PM', title: 'Walk', note: 'Afternoon walk with John', completed: true, media: samplePhotos[2], mediaType: 'photo' },
          ],
        },
        2: {
          title: 'May 16, 2026 · Day 2 of 3',
          arrived: 'Arrived 7:30 AM',
          activities: [
            { time: '7:30 AM', title: 'Morning walk', note: 'Walked around the block', completed: true, media: samplePhotos[0], mediaType: 'photo' },
            { time: '9:00 AM', title: 'Training', note: 'Basic obedience practice', completed: true, media: samplePhotos[1], mediaType: 'photo' },
            { time: '12:00 PM', title: 'Lunch', note: 'Regular portion', completed: false, media: sampleVideos[0], mediaType: 'video' },
            { time: '3:00 PM', title: 'Grooming', note: 'Brush and nail trim', completed: false, media: samplePhotos[2], mediaType: 'photo' },
          ],
        },
        3: {
          title: 'May 17, 2026 · Day 3 of 3',
          arrived: 'Checkout 6:00 PM',
          activities: [
            { time: '8:00 AM', title: 'Morning walk', note: 'Walked around the block', completed: false, media: samplePhotos[0], mediaType: 'photo' },
            { time: '10:00 AM', title: 'Playtime', note: 'Group play in yard', completed: false, media: samplePhotos[1], mediaType: 'photo' },
            { time: '5:00 PM', title: 'Packing up', note: 'Belongings gathered for pickup', completed: false, media: samplePhotos[2], mediaType: 'photo' },
            { time: '6:00 PM', title: 'Checkout', note: 'Picked up by owner', completed: false, media: sampleVideos[0], mediaType: 'video' },
          ],
        },
      },
    },
    {
      serviceId: 'PAW-403',
      date: '06-20-2026',
      kennel: '7',
      attendant: 'Sarah L.',
      status: 'Grooming visit',
      currentDay: 1,
      currentDayText: 'Day 1 of 1 — grooming',
      accent: '#d4a373',
      days: [
        { day: 1, label: 'Day 1', date: 'Jun 20', status: 'VISIT', state: 'today' },
      ],
      dayDetails: {
        1: {
          title: 'June 20, 2026 · Day 1 of 1',
          arrived: 'Arrived 10:00 AM',
          activities: [
            { time: '10:00 AM', title: 'Check-in', note: 'Arrived for grooming appointment', completed: true, media: samplePhotos[0], mediaType: 'photo' },
            { time: '10:30 AM', title: 'Bath', note: 'Warm bath and shampoo', completed: true, media: samplePhotos[1], mediaType: 'photo' },
            { time: '11:30 AM', title: 'Grooming', note: 'Full groom and nail trim', completed: true, media: sampleVideos[0], mediaType: 'video' },
            { time: '1:00 PM', title: 'Pickup', note: 'Picked up by owner', completed: false, media: samplePhotos[2], mediaType: 'photo' },
          ],
        },
      },
    },
  ]

  const stayOffsets = [2, 1, 0]
  const isCompleted = bookingStatus === 'Completed'

  const markStayCompleted = (stayData) => {
    const totalDays = stayData.days.length
    const days = stayData.days.map((d) => ({ ...d, state: 'past' }))
    const dayDetails = {}
    Object.keys(stayData.dayDetails).forEach((key) => {
      dayDetails[key] = {
        ...stayData.dayDetails[key],
        activities: stayData.dayDetails[key].activities.map((a) => ({ ...a, completed: true })),
      }
    })
    return {
      ...stayData,
      days,
      dayDetails,
      currentDay: totalDays,
      currentDayText: `All ${totalDays} day${totalDays > 1 ? 's' : ''} completed`,
    }
  }

  const stays = rawStays
    .map((s, idx) => applyRealDates(s, stayOffsets[idx] ?? 0))
    .map((s) => (isCompleted ? markStayCompleted(s) : s))

  // Open on the stay that matches what Live Tracking says the pet is doing
  const liveStayIndex = (() => {
    const s = pet.locationStatus || ''
    if (/groom/i.test(s)) return 2
    if (/daycare/i.test(s)) return 1
    return 0
  })()

  const [selectedStayIndex, setSelectedStayIndex] = useState(liveStayIndex)
  const stay = stays[selectedStayIndex]
  const [selectedDay, setSelectedDay] = useState(stay.currentDay)

  const handleStayChange = (index) => {
    setSelectedStayIndex(index)
    setSelectedDay(stays[index].currentDay)
  }

  const current = stay.dayDetails[selectedDay]
  const completedCount = current.activities.filter((a) => a.completed).length
  const totalCount = current.activities.length

  return (
    <>
      <style>{`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --text-muted: #888888;
          --green: #4caf7f;
          --green-light: #e8f5e9;
          --green-dark: #2e7d52;
          --red: #c85a5a;
          --blue: #4a90d9;
          --blue-light: #e8f1fb;
          --orange: #e0a458;
          --orange-light: #fbf0e0;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(76, 175, 127, 0.4); }
          50% { transform: scale(1.05); box-shadow: 0 0 0 8px rgba(76, 175, 127, 0); }
        }

        @keyframes pulseBlue {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
          50% { transform: scale(1.05); box-shadow: 0 0 0 8px rgba(74, 144, 217, 0); }
        }

        @keyframes pulseOrange {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(224, 164, 88, 0.4); }
          50% { transform: scale(1.05); box-shadow: 0 0 0 8px rgba(224, 164, 88, 0); }
        }

        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .tracking-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f5f0 0%, #f0ece4 100%);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
          position: relative;
          overflow: hidden;
        }

        .tracking-bg-pattern {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.04;
          background-image:
            radial-gradient(circle at 20% 30%, var(--teal) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, var(--gold) 0%, transparent 50%);
        }

        .tracking-paw {
          position: absolute;
          width: 40px;
          height: 40px;
          opacity: 0.05;
          animation: float 6s ease-in-out infinite;
          pointer-events: none;
        }

        .tracking-paw svg { width: 100%; height: 100%; fill: var(--teal); }
        .tracking-paw--1 { top: 10%; left: 5%; animation-delay: 0s; }
        .tracking-paw--2 { top: 60%; right: 8%; animation-delay: 2s; }
        .tracking-paw--3 { bottom: 15%; left: 12%; animation-delay: 4s; }

        .tracking-container {
          max-width: 1000px;
          margin: 0 auto;
          padding: 4.5rem 2rem 2rem;
          position: relative;
          z-index: 1;
        }

        .tracking-hero-card {
          background: var(--white);
          border-radius: 28px;
          padding: 1.75rem 2.25rem;
          box-shadow: 0 8px 30px rgba(11, 60, 63, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
          margin-bottom: 2rem;
          animation: fadeIn 0.5s ease-out;
          border: 1px solid rgba(11, 60, 63, 0.04);
        }

        .tracking-hero-card__left { display: flex; align-items: center; gap: 1.25rem; }

        .tracking-hero-card__avatar {
          width: 82px;
          height: 82px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f3eadd, #e8ddd0);
          padding: 5px;
          flex-shrink: 0;
          box-shadow: 0 4px 15px rgba(11, 60, 63, 0.1);
        }

        .tracking-hero-card__image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--white);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          overflow: hidden;
        }

        .tracking-hero-card__image img { width: 100%; height: 100%; object-fit: cover; }

        .tracking-hero-card__info { display: flex; flex-direction: column; gap: 0.25rem; }

        .tracking-hero-card__name {
          font-size: 1.6rem;
          font-weight: 800;
          color: var(--teal);
          letter-spacing: -0.02em;
        }

        .tracking-hero-card__breed {
          font-size: 0.95rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .tracking-hero-card__right {
          text-align: right;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
        }

        .tracking-hero-card__id {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
          letter-spacing: 0.3px;
        }

        .tracking-hero-card__badge {
          background: linear-gradient(135deg, var(--green-light), #d4edda);
          color: var(--green-dark);
          padding: 0.45rem 1rem;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 700;
          white-space: nowrap;
          box-shadow: 0 2px 8px rgba(76, 175, 127, 0.1);
        }

        .tracking-stay-card {
          background: var(--white);
          border-radius: 28px;
          padding: 2.25rem;
          box-shadow: 0 8px 30px rgba(11, 60, 63, 0.08);
          animation: fadeIn 0.5s ease-out 0.1s both;
          border: 1px solid rgba(11, 60, 63, 0.04);
        }

        .tracking-stay__header { margin-bottom: 1.75rem; }

        .tracking-stay__title {
          font-size: 1.55rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }

        .tracking-stay__controls {
          display: flex;
          align-items: center;
          gap: 1.75rem;
          flex-wrap: wrap;
          padding: 1rem 1.25rem;
          background: linear-gradient(135deg, #f8faf9, #f0f4f1);
          border-radius: 16px;
          border: 1px solid rgba(11, 60, 63, 0.05);
        }

        .tracking-stay__control { display: flex; align-items: center; gap: 0.6rem; }

        .tracking-stay__label {
          font-size: 0.9rem;
          color: var(--text-light);
          font-weight: 600;
        }

        .tracking-stay__select { min-width: 170px; }

        .tracking-stay__date {
          font-size: 0.95rem;
          color: var(--text);
          font-weight: 700;
          background: var(--white);
          padding: 0.55rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(11, 60, 63, 0.08);
        }

        .tracking-stay__status {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--blue);
          margin-left: auto;
          background: var(--blue-light);
          padding: 0.45rem 1rem;
          border-radius: 10px;
        }

        .tracking-timeline {
          display: flex;
          gap: 0.75rem;
          margin: 2rem 0;
          position: relative;
          padding: 0 0.5rem;
        }

        .tracking-timeline__line {
          position: absolute;
          top: 22px;
          left: 55px;
          right: 55px;
          height: 3px;
          background: linear-gradient(90deg, var(--green) 0%, var(--green) 45%, #e0e0e0 45%, #e0e0e0 100%);
          border-radius: 3px;
          z-index: 0;
        }

        .tracking-timeline__day {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
          position: relative;
          z-index: 1;
          cursor: pointer;
          padding: 0.75rem 0.5rem;
          border-radius: 16px;
          transition: all 0.3s;
          min-width: 80px;
        }

        .tracking-timeline__day:hover { background: rgba(11, 60, 63, 0.03); transform: translateY(-2px); }
        .tracking-timeline__day--selected { background: rgba(76, 175, 127, 0.1); box-shadow: 0 4px 15px rgba(76, 175, 127, 0.12); }
        .tracking-timeline__day--selected.tracking-timeline__day--past { background: var(--green-light, rgba(76, 175, 127, 0.1)); box-shadow: 0 4px 15px rgba(76, 175, 127, 0.12); }
        .tracking-timeline__day--selected.tracking-timeline__day--today { background: var(--blue-light); box-shadow: 0 4px 15px rgba(74, 144, 217, 0.15); }
        .tracking-timeline__day--selected.tracking-timeline__day--upcoming { background: var(--orange-light); box-shadow: 0 4px 15px rgba(224, 164, 88, 0.15); }

        .tracking-timeline__dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #e0e0e0;
          border: 3px solid var(--white);
          box-shadow: 0 0 0 2px #e0e0e0;
          transition: all 0.3s;
        }

        .tracking-timeline__day--past .tracking-timeline__dot { background: var(--green); box-shadow: 0 0 0 2px var(--green); }
        .tracking-timeline__day--today .tracking-timeline__dot { background: var(--blue); box-shadow: 0 0 0 2px var(--blue); }

        .tracking-timeline__day--selected.tracking-timeline__day--past .tracking-timeline__dot {
          background: var(--green);
          box-shadow: 0 0 0 2px var(--green);
          animation: pulse 2s infinite;
        }

        .tracking-timeline__day--selected.tracking-timeline__day--today .tracking-timeline__dot {
          background: var(--blue);
          box-shadow: 0 0 0 2px var(--blue);
          animation: pulseBlue 2s infinite;
        }

        .tracking-timeline__day--selected.tracking-timeline__day--upcoming .tracking-timeline__dot {
          background: var(--orange);
          box-shadow: 0 0 0 2px var(--orange);
          animation: pulseOrange 2s infinite;
        }

        .tracking-timeline__label { font-size: 0.85rem; font-weight: 800; color: var(--teal); text-align: center; }
        .tracking-timeline__label--muted { color: var(--text-muted); font-weight: 600; }
        .tracking-timeline__date { font-size: 0.75rem; color: var(--text-muted); text-align: center; font-weight: 500; }

        .tracking-timeline__status {
          font-size: 0.65rem;
          color: var(--text-muted);
          text-align: center;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 700;
        }

        .tracking-timeline__today {
          font-size: 0.7rem;
          color: var(--red);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: -0.25rem;
        }

        .tracking-day-card {
          background: linear-gradient(135deg, #f5faf7, #e8f5ec);
          border-radius: 24px;
          padding: 2rem;
          border: 1px solid rgba(76, 175, 127, 0.1);
          animation: fadeIn 0.4s ease-out;
        }

        .tracking-day-card__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 1.75rem;
          flex-wrap: wrap;
          padding-bottom: 1rem;
          border-bottom: 1px dashed rgba(11, 60, 63, 0.1);
        }

        .tracking-day-card__title { font-size: 1.15rem; font-weight: 800; color: var(--teal); }

        .tracking-day-card__arrived {
          font-size: 0.9rem;
          color: var(--text-light);
          font-weight: 600;
          background: rgba(255, 255, 255, 0.7);
          padding: 0.35rem 0.85rem;
          border-radius: 8px;
        }

        .tracking-day-card__progress {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 0.75rem;
        }

        .tracking-day-card__progress-bar {
          flex: 1;
          height: 8px;
          background: rgba(11, 60, 63, 0.08);
          border-radius: 999px;
          overflow: hidden;
        }

        .tracking-day-card__progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--green), #81c784);
          border-radius: 999px;
          transition: width 0.5s ease;
        }

        .tracking-day-card__progress-text { font-size: 0.8rem; font-weight: 700; color: var(--green); white-space: nowrap; }

        .tracking-activities { display: flex; flex-direction: column; gap: 1rem; }

        .tracking-activity {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background: rgba(255, 255, 255, 0.75);
          border-radius: 16px;
          transition: all 0.3s;
          border: 1px solid rgba(11, 60, 63, 0.04);
        }

        .tracking-activity:hover { background: var(--white); transform: translateX(4px); box-shadow: 0 4px 12px rgba(11, 60, 63, 0.06); }
        .tracking-activity--completed { opacity: 0.85; }

        .tracking-activity__status {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 0.1rem;
          transition: all 0.3s;
        }

        .tracking-activity__status--completed { background: var(--green); color: var(--white); box-shadow: 0 2px 8px rgba(76, 175, 127, 0.3); }
        .tracking-activity__status--pending { background: var(--white); border: 2px solid #d0d0d0; color: transparent; }

        .tracking-activity__main { display: flex; gap: 1.25rem; flex: 1; }

        .tracking-activity__time {
          width: 70px;
          flex-shrink: 0;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-light);
          padding-top: 0.2rem;
        }

        .tracking-activity__text { display: flex; flex-direction: column; gap: 0.25rem; flex: 1; }

        .tracking-activity__title { font-size: 0.95rem; font-weight: 800; color: var(--teal); }
        .tracking-activity__title--completed { text-decoration: line-through; color: var(--text-light); }
        .tracking-activity__note { font-size: 0.85rem; color: var(--text-light); }

        .tracking-activity__live {
          display: inline-block;
          margin-right: 0.5rem;
          padding: 0.1rem 0.5rem;
          border-radius: 999px;
          background: var(--blue-light);
          color: var(--blue);
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.5px;
          text-transform: uppercase;
          vertical-align: middle;
        }

        .tracking-activity__media-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border: none;
          border-radius: 8px;
          padding: 0.45rem 0.75rem;
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          margin-top: 0.4rem;
          align-self: flex-start;
        }

        .tracking-activity__media-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(11, 60, 63, 0.2);
        }

        .tracking-staff-updates {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1rem;
        }

        .tracking-staff-update {
          display: flex;
          flex-direction: column;
          text-align: left;
          padding: 0;
          border: 1px solid rgba(11, 60, 63, 0.08);
          border-radius: 14px;
          background: #fff;
          overflow: hidden;
          cursor: pointer;
          font: inherit;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .tracking-staff-update:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(11, 60, 63, 0.14);
        }

        .tracking-staff-update__media {
          position: relative;
          height: 160px;
          background: #0b3c3f;
        }

        .tracking-staff-update__media img,
        .tracking-staff-update__media video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .tracking-staff-update__type {
          position: absolute;
          top: 8px;
          right: 8px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.55);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tracking-staff-update__text {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          padding: 0.75rem 0.9rem 0.85rem;
        }

        .tracking-staff-update__text strong { color: #0b3c3f; font-size: 0.92rem; }
        .tracking-staff-update__text span { color: #555; font-size: 0.85rem; line-height: 1.45; }
        .tracking-staff-update__text small { color: #999; font-size: 0.74rem; }

        .tracking-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.75);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
          animation: fadeIn 0.3s ease;
        }

        .tracking-modal {
          background: var(--white);
          border-radius: 24px;
          overflow: hidden;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.3);
          animation: modalFadeIn 0.3s ease;
        }

        .tracking-modal__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid rgba(11, 60, 63, 0.08);
        }

        .tracking-modal__title {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal);
        }

        .tracking-modal__close {
          background: none;
          border: none;
          padding: 0.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--text-muted);
          transition: color 0.2s;
        }

        .tracking-modal__close:hover { color: var(--teal); }

        .tracking-modal__content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 300px;
        }

        .tracking-modal__media {
          width: 100%;
          max-height: 60vh;
          border-radius: 16px;
          object-fit: contain;
          background: #000;
        }

        .tracking-modal__caption {
          margin-top: 1rem;
          font-size: 0.95rem;
          color: var(--text-light);
          text-align: center;
        }

        @media (max-width: 768px) {
          /* room for the floating Back button so it no longer sits on the pet card */
          .tracking-container { padding: 4.75rem 1rem 1rem; }
          .tracking-hero-card { flex-direction: column; align-items: flex-start; padding: 1.5rem; }
          .tracking-hero-card__right { align-items: flex-start; text-align: left; width: 100%; }
          .tracking-stay-card { padding: 1.5rem; }
          .tracking-stay__controls { flex-direction: column; align-items: flex-start; gap: 0.75rem; }
          .tracking-stay__status { margin-left: 0; }
          .tracking-timeline { overflow-x: auto; gap: 0.5rem; padding-bottom: 0.5rem; }
          .tracking-timeline__day { min-width: 85px; }
          .tracking-timeline__line { display: none; }
          .tracking-day-card { padding: 1.25rem; }
          /* Time above the activity instead of beside it: as a side column it
             left the title ~110px wide (one word per line, "View photo" on
             two lines) */
          .tracking-activity { padding: 0.9rem 1rem; gap: 0.75rem; }
          .tracking-activity__main { flex-direction: column; gap: 0.2rem; min-width: 0; }
          .tracking-activity__time { width: auto; }
          .tracking-activity__media-btn { white-space: nowrap; }
        }
      `}</style>

      <div className="tracking-page">
        <div className="tracking-bg-pattern" />
        <svg className="tracking-paw tracking-paw--1" viewBox="0 0 24 24">
          <path d="M12 2C13.1 2 14 2.9 14 4S13.1 6 12 6 10 5.1 10 4 10.9 2 12 2zm4.6 4.4c.8.8.7 2.1-.1 2.9s-2.1.7-2.9-.1-.7-2.1.1-2.9 2.1-.7 2.9.1zM7.4 6.5c.8-.8 2.1-.7 2.9.1s.7 2.1-.1 2.9-.7 2.1-2.9.1-.8-2.1-.1-2.9zM12 8c-2.2 0-4 1.8-4 4v2H7v4c0 2.2 1.8 4 4 4h2c2.2 0 4-1.8 4-4v-4h-1v-2c0-2.2-1.8-4-4-4z" />
        </svg>
        <svg className="tracking-paw tracking-paw--2" viewBox="0 0 24 24">
          <path d="M12 2C13.1 2 14 2.9 14 4S13.1 6 12 6 10 5.1 10 4 10.9 2 12 2zm4.6 4.4c.8.8.7 2.1-.1 2.9s-2.1.7-2.9-.1-.7-2.1.1-2.9 2.1-.7 2.9.1zM7.4 6.5c.8-.8 2.1-.7 2.9.1s.7 2.1-.1 2.9-.7 2.1-2.9.1-.8-2.1-.1-2.9zM12 8c-2.2 0-4 1.8-4 4v2H7v4c0 2.2 1.8 4 4 4h2c2.2 0 4-1.8 4-4v-4h-1v-2c0-2.2-1.8-4-4-4z" />
        </svg>
        <svg className="tracking-paw tracking-paw--3" viewBox="0 0 24 24">
          <path d="M12 2C13.1 2 14 2.9 14 4S13.1 6 12 6 10 5.1 10 4 10.9 2 12 2zm4.6 4.4c.8.8.7 2.1-.1 2.9s-2.1.7-2.9-.1-.7-2.1.1-2.9 2.1-.7 2.9.1zM7.4 6.5c.8-.8 2.1-.7 2.9.1s.7 2.1-.1 2.9-.7 2.1-2.9.1-.8-2.1-.1-2.9zM12 8c-2.2 0-4 1.8-4 4v2H7v4c0 2.2 1.8 4 4 4h2c2.2 0 4-1.8 4-4v-4h-1v-2c0-2.2-1.8-4-4-4z" />
        </svg>

        <div className="tracking-container">
          <BackButton onClick={onBack} />

          <div className="tracking-hero-card">
            <div className="tracking-hero-card__left">
              <div className="tracking-hero-card__avatar" style={pet.image ? { background: pet.color || getPetColor(pet.id || pet.name) } : { background: getPetTypeStyle(pet.type).background }}>
                <div className="tracking-hero-card__image" style={pet.image ? {} : getPetTypeStyle(pet.type)}>
                  {pet.image ? (
                    <img src={pet.image} alt={pet.name} />
                  ) : (
                    <PetIcon type={pet.type} breed={pet.breed} size={45} />
                  )}
                </div>
              </div>
              <div className="tracking-hero-card__info">
                <div className="tracking-hero-card__name">{pet.name}</div>
                <div className="tracking-hero-card__breed">Breed: {pet.breed}</div>
              </div>
            </div>
            <div className="tracking-hero-card__right">
              <div className="tracking-hero-card__id">ID: {pet.id}</div>
              <div className="tracking-hero-card__badge" style={hasTrackingActivity ? undefined : { background: '#eee', color: 'var(--text-muted)' }}>
                {hasTrackingActivity ? `${pet.locationStatus} · updated ${pet.lastUpdated || 'just now'}` : 'No tracking activity yet'}
              </div>
            </div>
          </div>

          {!hasTrackingActivity && (
            <div className="tracking-stay-card">
              <div className="tracking-stay__header">
                <h2 className="tracking-stay__title">No tracking activity yet</h2>
              </div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.95rem' }}>
                {pet.name} doesn't have any live tracking activity right now. Check back once a stay or visit is checked in.
              </p>
            </div>
          )}

          {hasTrackingActivity && (
          <div className="tracking-stay-card">
            <div className="tracking-stay__header">
              <h2 className="tracking-stay__title">{pet.name}'s activity this week</h2>
              <div className="tracking-stay__controls">
                <div className="tracking-stay__control">
                  <span className="tracking-stay__label">Service ID:</span>
                  <CustomSelect
                    className="tracking-stay__select"
                    ariaLabel="Service ID"
                    value={stay.serviceId}
                    options={stays.map((s) => s.serviceId)}
                    onChange={(serviceId) => handleStayChange(stays.findIndex((s) => s.serviceId === serviceId))}
                    hidePlaceholderOption
                  />
                </div>
                <div className="tracking-stay__date">Date: {stay.date}</div>
                <div className="tracking-stay__status">{stay.currentDayText}</div>
              </div>
            </div>

            <div className="tracking-timeline">
              <div className="tracking-timeline__line" />
              {stay.days.map((day) => (
                <div
                  key={day.day}
                  className={`tracking-timeline__day ${selectedDay === day.day ? 'tracking-timeline__day--selected' : ''} ${day.state === 'past' ? 'tracking-timeline__day--past' : ''} ${day.state === 'today' ? 'tracking-timeline__day--today' : ''} ${day.state === 'upcoming' ? 'tracking-timeline__day--upcoming' : ''}`}
                  onClick={() => setSelectedDay(day.day)}
                >
                  <div className="tracking-timeline__dot" />
                  <div className={`tracking-timeline__label ${day.state === 'upcoming' && selectedDay !== day.day ? 'tracking-timeline__label--muted' : ''}`}>
                    {day.label}
                  </div>
                  <div className="tracking-timeline__date">{day.date}</div>
                  <div className="tracking-timeline__status">{day.status}</div>
                  {day.state === 'today' && <div className="tracking-timeline__today">Today</div>}
                </div>
              ))}
            </div>

            <div className="tracking-day-card">
              <div className="tracking-day-card__header">
                <div>
                  <div className="tracking-day-card__title">{current.title}</div>
                  <div className="tracking-day-card__progress">
                    <div className="tracking-day-card__progress-bar">
                      <div
                        className="tracking-day-card__progress-fill"
                        style={{ width: `${(completedCount / totalCount) * 100}%` }}
                      />
                    </div>
                    <div className="tracking-day-card__progress-text">
                      {completedCount}/{totalCount} done
                    </div>
                  </div>
                </div>
                <div className="tracking-day-card__arrived">{current.arrived}</div>
              </div>
              <div className="tracking-activities">
                {current.activities.map((activity, idx) => (
                  <div key={idx} className={`tracking-activity ${activity.completed ? 'tracking-activity--completed' : ''}`}>
                    <div
                      className={`tracking-activity__status ${
                        activity.completed ? 'tracking-activity__status--completed' : 'tracking-activity__status--pending'
                      }`}
                      title={activity.completed ? 'Completed' : 'Pending'}
                    >
                      {activity.completed && <CheckIcon />}
                    </div>
                    <div className="tracking-activity__main">
                      <div className="tracking-activity__time">{activity.time}</div>
                      <div className="tracking-activity__text">
                        <div className={`tracking-activity__title ${activity.completed && !activity.live ? 'tracking-activity__title--completed' : ''}`}>
                          {activity.live && <span className="tracking-activity__live">Live</span>}
                          {activity.title}
                        </div>
                        <div className="tracking-activity__note">{activity.note}</div>
                        {activity.media && (
                        <button
                          className="tracking-activity__media-btn"
                          onClick={() => setSelectedMedia(activity)}
                        >
                          {activity.mediaType === 'video' ? <VideoIcon /> : <PhotoIcon />}
                          <span>View {activity.mediaType === 'video' ? 'video' : 'photo'}</span>
                        </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          )}

          {staffUpdates.length > 0 && (
            <div className="tracking-stay-card" style={{ marginTop: '2rem' }}>
              <div className="tracking-stay__header">
                <h2 className="tracking-stay__title">Live updates — photos &amp; videos from our team</h2>
              </div>
              <div className="tracking-staff-updates">
                {staffUpdates.map((u) => {
                  const item = { media: u.media_url, mediaType: 'photo', title: u.title, note: u.caption }
                  return (
                    <button key={u.update_id} type="button" className="tracking-staff-update" onClick={() => setSelectedMedia(item)}>
                      <div className="tracking-staff-update__media">
                        <img src={u.media_url} alt={u.title} />
                        <span className="tracking-staff-update__type"><PhotoIcon /></span>
                      </div>
                      <div className="tracking-staff-update__text">
                        <strong>{u.title}</strong>
                        {u.caption && <span>{u.caption}</span>}
                        <small>
                          {new Date(u.created_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })} · Pawsitive staff
                        </small>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {feed.length > 0 && (
            <div className="tracking-stay-card" style={{ marginTop: '2rem' }}>
              <div className="tracking-stay__header">
                <h2 className="tracking-stay__title">Activity log</h2>
              </div>
              <div className="tracking-activities">
                {feed.map((item, idx) => (
                  <div key={idx} className="tracking-activity">
                    <div className="tracking-activity__status tracking-activity__status--completed">
                      <CheckIcon />
                    </div>
                    <div className="tracking-activity__main">
                      <div className="tracking-activity__time">
                        {item.created_at
                          ? new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                          : '--'}
                      </div>
                      <div className="tracking-activity__text">
                        <div className="tracking-activity__title">{item.activity_type || 'Update'}</div>
                        <div className="tracking-activity__note">{item.notes || ''}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedMedia && (
        <div className="tracking-modal-overlay" onClick={() => setSelectedMedia(null)}>
          <div className="tracking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tracking-modal__header">
              <div className="tracking-modal__title">
                {selectedMedia.mediaType === 'video' ? 'Video update' : 'Photo update'} · {selectedMedia.title}
              </div>
              <button className="tracking-modal__close" onClick={() => setSelectedMedia(null)} aria-label="Close">
                <CloseIcon />
              </button>
            </div>
            <div className="tracking-modal__content">
              {selectedMedia.mediaType === 'video' ? (
                <video className="tracking-modal__media" controls autoPlay>
                  <source src={selectedMedia.media} type={selectedMedia.mime || 'video/mp4'} />
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img className="tracking-modal__media" src={selectedMedia.media} alt={selectedMedia.title} />
              )}
              <div className="tracking-modal__caption">{selectedMedia.note}</div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PetTrackingPage
