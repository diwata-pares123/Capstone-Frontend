import { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react'
import './styles/theme.css'
const LoginPage = lazy(() => import('./users_view/LoginPage.jsx'))
const SignUpPage = lazy(() => import('./users_view/SignUpPage.jsx'))
const ResetPasswordPage = lazy(() => import('./users_view/ResetPasswordPage.jsx'))
const LandingPage = lazy(() => import('./users_view/LandingPage.jsx'))
const ServicesPage = lazy(() => import('./users_view/ServicesPage.jsx'))
const PawlorPage = lazy(() => import('./users_view/PawlorPage.jsx'))
const PawtelPage = lazy(() => import('./users_view/PawtelPage.jsx'))
const PawcademyPage = lazy(() => import('./users_view/PawcademyPage.jsx'))
const VetConsultationsPage = lazy(() => import('./users_view/VetConsultationsPage.jsx'))
const PawtectPage = lazy(() => import('./users_view/PawtectPage.jsx'))
const ShopPage = lazy(() => import('./users_view/ShopPage.jsx'))
const CartPage = lazy(() => import('./users_view/CartPage.jsx'))
const CheckoutPage = lazy(() => import('./users_view/CheckoutPage.jsx'))
const AboutUsPage = lazy(() => import('./users_view/AboutUsPage.jsx'))
const GalleryPage = lazy(() => import('./users_view/GalleryPage.jsx'))
const MyPetPage = lazy(() => import('./users_view/MyPetPage.jsx'))
const PetProfilePage = lazy(() => import('./users_view/PetProfilePage.jsx'))
const PetTrackingPage = lazy(() => import('./users_view/PetTrackingPage.jsx'))
const BookedServicesPage = lazy(() => import('./users_view/BookedServicesPage.jsx'))
const OrdersPage = lazy(() => import('./users_view/OrdersPage.jsx'))
const BookingDetailsPage = lazy(() => import('./users_view/BookingDetailsPage.jsx'))
const ServiceBookingPage = lazy(() => import('./users_view/ServiceBookingPage.jsx'))
const SettingsPage = lazy(() => import('./users_view/SettingsPage.jsx'))
const BussOwnerView = lazy(() => import('./bussowner_view/BussOwnerView.jsx'))
const FrontdeskView = lazy(() => import('./frontdesk_view/FrontdeskView.jsx'))
const GrommerAttendantView = lazy(() => import('./grommer_attendant_view/GrommerAttendantView.jsx'))
const ManagerView = lazy(() => import('./manager_view/ManagerView.jsx'))
const RoleSettingsPage = lazy(() => import('./dashboard/RoleSettingsPage.jsx'))
import LoadingScreen from './users_view/LoadingScreen.jsx'
import Navbar from './users_view/Navbar.jsx'
import AuthGuard from './users_view/AuthGuard.jsx'
import PawBotWidget, { PAWBOT_DATA_CHANGED_EVENT } from './components/PawBotWidget.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { userAudience, notify } from './utils/notificationStore.js'
import { orderStage, orderUpdateMessage } from './utils/orderStage.js'
import { buildFocusTarget } from './hooks/useFocusHighlight.js'
import { useVisiblePolling } from './hooks/useVisiblePolling.js'
import { defaultInventory, INVENTORY_DATA_VERSION } from './data/inventoryData.js'
import { useLocalStore } from './utils/localStore.js'
import { localGuestItems, migrateGuestItems, guestItemsAsInventory, isGuestInventoryId, updateGuestInventoryItem, adjustGuestInventoryStock } from './services/suppliesService.js'
import { products as allProducts, REAL_ITEM_ID_BY_LOCAL_ID, LOCAL_ID_BY_REAL_ITEM_ID } from './data/shopData.js'

import { bookings as initialBookings } from './data/dashboardData.js'
import { demoAccounts } from './utils/accounts.js'
import { defaultPets } from './data/defaultPets.js'
import { getAddOnLabels } from './data/addOnCatalog.js'
import { normalizeStatus } from './utils/bookingStatus.js'
import { supabase } from './services/supabaseClient.js'
import { googleSync, refreshAccessToken, updateProfile as updateProfileApi } from './services/authService.js'
import { AUTH_REFRESH_REQUIRED_EVENT, API_CLIENT_TOKEN_REFRESHED_EVENT, SESSION_EXPIRED_EVENT, isTokenExpired } from './services/apiClient.js'
import { listMyPets, deactivatePet, updatePet } from './services/qrTrackingService.js'
import { getPetAgeYears } from './utils/petIcons.jsx'
import { mapOwnerApiPets } from './utils/petProfileMapper.js'
import { cancelBooking, getMyBookings } from './services/bookingService.js'
import { getMyOrders, getCart, addToCart as addToCartApi, updateCartItem as updateCartItemApi, removeCartItem as removeCartItemApi, getWishlist, addToWishlist as addToWishlistApi, removeFromWishlist as removeFromWishlistApi } from './services/shopService.js'
import { getMyPaymentProofs } from './services/paymentsService.js'

// Real booking/my-bookings returns the backend's lowercase service_type
// enum (grooming/boarding/training/vet_consultations/daycare) — maps to
// the same display labels ServiceBookingPage.jsx already uses when
// submitting ('service:' field per config in serviceConfig).
const BOOKING_SERVICE_TYPE_LABEL = {
  grooming: 'Pet Grooming',
  boarding: 'Pet Hotel',
  training: 'Pet Training',
  vet_consultations: 'Vet Consultation',
  daycare: 'Pet Daycare',
}

const PageLoadingFallback = () => (
  <div
    style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: '50%',
        border: '3px solid rgba(11, 60, 63, 0.15)',
        borderTopColor: '#0b3c3f',
        animation: 'pawsitive-spin 0.8s linear infinite',
      }}
    />
    <style>{`@keyframes pawsitive-spin { to { transform: rotate(360deg); } }`}</style>
  </div>
)

const legacyDemoPetNames = new Set(['Bella', 'Max', 'Luna', 'Coco', 'Bruno', 'Mochi', 'Nala', 'Choco', 'Scout', 'Tofu', 'Peanut', 'Ginger'])
const normalizeDemoPetName = (id, currentName) => {
  if (typeof id !== 'number' || !legacyDemoPetNames.has(currentName)) return currentName
  return id % 2 === 1 ? 'Bella' : 'Max'
}
const withDefaultPets = (savedPets) => {
  const patched = savedPets.map((p) => {
    const dp = defaultPets.find((d) => d.name === p.name)
    if (!dp) return p
    const needsQrCode = !p.qrCode
    const needsId = p.id !== dp.id
    if (!needsQrCode && !needsId) return p
    return {
      ...p,
      ...(needsQrCode ? { qrCode: dp.qrCode } : null),
      ...(needsId ? { id: dp.id } : null),
    }
  })
  const missing = defaultPets.filter((dp) => !patched.some((p) => p.name === dp.name))
  return [...patched, ...missing]
}

// GAP FIX: every role's Settings screen showed a hardcoded placeholder
// date here ('1 January 2026' / '21 June 2026') -- never a real value.
// Returns undefined (not '') for a missing/invalid input so each
// consumer's own default prop value still applies, same as how a
// genuinely-undefined prop behaves.
const formatMemberSince = (iso) => {
  if (!iso) return undefined
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return undefined
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })
}

const getJwtExpiryMs = (token) => {
  const encodedPayload = token?.split('.')[1]
  if (!encodedPayload) return null
  try {
    const base64 = encodedPayload.replace(/-/g, '+').replace(/_/g, '/')
    const payload = JSON.parse(atob(`${base64}${'='.repeat((4 - base64.length % 4) % 4)}`))
    return Number.isFinite(payload.exp) ? payload.exp * 1000 : null
  } catch {
    return null
  }
}

function App() {
  // GAP FIX: this app has no real URL-based routing at all -- `view` is
  // normally just whatever was last saved to localStorage. The emailed
  // password-reset link has to land on a real, direct URL
  // (pawsitivemakaticity.com/reset-password?token=...), so this one path is
  // special-cased to override whatever the user's last saved view was.
  const [view, setView] = useState(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/reset-password') return 'reset-password'
    return localStorage.getItem('currentView') || 'landing'
  })
  // Read once at mount, before anything can change the URL -- the token is
  // only ever meaningful on this exact first load.
  const [resetPasswordToken] = useState(() => (
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('token') : null
  ))
  // GAP FIX: a notification click used to only ever switch views -- a
  // no-op when already on the matching view. Carries which specific row
  // (if any) the clicked notification was about; see
  // hooks/useFocusHighlight.js for how a page consumes it.
  const [focusTarget, setFocusTarget] = useState(null)
  const getStoredAuth = () => {
    let source = 'local'
    let isAuth = localStorage.getItem('isAuthenticated') === 'true'
    if (sessionStorage.getItem('isAuthenticated') === 'true') {
      source = 'session'
      isAuth = true
    }
    const storage = source === 'session' ? sessionStorage : localStorage
    return {
      source,
      isAuthenticated: isAuth,
      role: storage.getItem('role'),
      userName: storage.getItem('userName') || '',
      userPhone: storage.getItem('userPhone') || '',
      userCountry: storage.getItem('userCountry') || 'Philippines',
      userEmail: storage.getItem('currentUserEmail') || '',
      userCreatedAt: storage.getItem('userCreatedAt') || '',
      token: storage.getItem('access_token') || '',
      refreshToken: storage.getItem('refresh_token') || '',
      authProvider: storage.getItem('auth_provider') || '',
      userId: storage.getItem('user_id') || '',
      specialization: storage.getItem('specialization') || null,
    }
  }

  const initialAuth = getStoredAuth()

  const [authStorage, setAuthStorage] = useState(initialAuth.source)
  const [isAuthenticated, setIsAuthenticated] = useState(initialAuth.isAuthenticated)
  const [role, setRole] = useState(initialAuth.role)
  const [userName, setUserName] = useState(initialAuth.userName)
  const [userPhone, setUserPhone] = useState(initialAuth.userPhone)
  const [userCountry, setUserCountry] = useState(initialAuth.userCountry)
  const [userEmail, setUserEmail] = useState(initialAuth.userEmail)
  const [userCreatedAt, setUserCreatedAt] = useState(initialAuth.userCreatedAt)
  const [token, setToken] = useState(initialAuth.token)
  const [refreshToken, setRefreshToken] = useState(initialAuth.refreshToken)
  const [authProvider, setAuthProvider] = useState(initialAuth.authProvider)
  const refreshInFlightRef = useRef(null)
  const [userId, setUserId] = useState(initialAuth.userId)
  // Only meaningful for role_id 3 (Attendant/Groomer) — 'attendant' |
  // 'groomer' | null. Distinguishes the two, since both share one role
  // string ('grommer_attendant') and one view.
  const [specialization, setSpecialization] = useState(initialAuth.specialization)

  const [pets, setPets] = useState(() => {
    try {
      const user = getStoredAuth().userName || ''
      const saved = user ? localStorage.getItem(`pawsitive_pets_${user}`) : null
      const savedPets = saved ? JSON.parse(saved) : []
      return user === 'Irene Kim' ? withDefaultPets(savedPets) : savedPets
    } catch {
      return []
    }
  })
  const [selectedPet, setSelectedPet] = useState(null)
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [trackedBookingStatus, setTrackedBookingStatus] = useState(null)
  const [trackedLiveStatus, setTrackedLiveStatus] = useState(null)
  const [aboutScrollTarget, setAboutScrollTarget] = useState(null)
  const [landingScrollTarget, setLandingScrollTarget] = useState(null)
  const [cartItems, setCartItems] = useState([])
  const [checkoutItems, setCheckoutItems] = useState([])
  const [checkoutDeliveryMethod, setCheckoutDeliveryMethod] = useState('pickup')
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('pawsitive_orders')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('pawsitive_orders', JSON.stringify(orders))
  }, [orders])
  const [wishlist, setWishlist] = useState(new Set())
  // Items renamed in the catalog (blades now say "Blade #10", the Hyponic
  // cat shampoo says "All Cats (Hyponic)") -- saved copies get the new name
  const LEGACY_ITEM_NAMES = {
    '#10': 'Blade #10', '#40': 'Blade #40', '#30': 'Blade #30', '#7': 'Blade #7', '#4': 'Blade #4',
    'All cats': 'All Cats (Hyponic)',
  }
  const LEGACY_CATEGORY_NAMES = {
    'Soaps for dogs and cats': 'Soap',
    'Other essentials': 'Essentials',
    'Pet foods': 'Pet Food',
    'Shampoos': 'Shampoo',
    'Soaps': 'Soap',
    'Vaccines': 'Vaccine',
  }
  const LEGACY_UNIT_NAMES = {
    pcs: 'pieces',
  }

  const [inventory, setInventory] = useState(() => {
    try {
      const saved = localStorage.getItem('pawsitive_inventory')
      const savedVersion = Number(localStorage.getItem('pawsitive_inventory_version') || 0)
      // A version bump means the bundled catalog itself changed (items
      // added/removed/renamed). Merging old cached items by id in that case
      // would paper the new catalog back over with stale saved data — e.g. an
      // id that used to be "Blue Wilderness Treats" and is now a different
      // product entirely — so start clean from the new defaults instead.
      if (!saved || savedVersion !== INVENTORY_DATA_VERSION) return defaultInventory
      const parsed = JSON.parse(saved)
      const merged = parsed.map((item) => {
        const defaults = defaultInventory.find((d) => d.id === item.id)
        const barcode = item.barcode || defaults?.barcode
        const category = LEGACY_CATEGORY_NAMES[item.category] || item.category
        const unit = LEGACY_UNIT_NAMES[item.unit] || item.unit
        const name = LEGACY_ITEM_NAMES[item.name] || item.name
        return { ...defaults, ...item, name, barcode, category, unit }
      })
      const missing = defaultInventory.filter((d) => !parsed.some((item) => item.id === d.id))
      return [...merged, ...missing]
    } catch {
      return defaultInventory
    }
  })
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('pawsitive_bookings')
      const parsed = saved ? JSON.parse(saved) : initialBookings
      return parsed.map((booking) => {
        const legacyService = { Boarding: 'Pet Hotel', Daycare: 'Pet Daycare' }[booking.service]
        const legacyType = booking.type === 'boarding' ? 'hotel' : booking.type
        return {
          ...booking,
          service: legacyService || booking.service,
          type: legacyType,
          pet: normalizeDemoPetName(booking.id, booking.pet),
        }
      })
    } catch {
      return initialBookings
    }
  })
  const [bookingService, setBookingService] = useState('pawlor')

  useEffect(() => {
    localStorage.setItem('pawsitive_inventory', JSON.stringify(inventory))
    localStorage.setItem('pawsitive_inventory_version', String(INVENTORY_DATA_VERSION))
  }, [inventory])

  // Guest items (towels, beds, bowls lent to pets) live in their own store.
  // They're added to the inventory list every view gets, so Lend out /
  // Return on the Attendant's Inventory tab and restocks or deliveries on
  // the Inventory pages all move the same counts.
  useEffect(() => { migrateGuestItems() }, [])
  const guestStoreItems = useLocalStore(localGuestItems)
  const inventoryWithGuests = useMemo(() => [...inventory, ...guestItemsAsInventory(guestStoreItems)], [inventory, guestStoreItems])

  useEffect(() => {
    localStorage.setItem('pawsitive_bookings', JSON.stringify(bookings))
  }, [bookings])

  // Real bookings for the Pet Owner's own "My Bookings" page only — the
  // broader `bookings` state above stays local/demo since it's threaded
  // through ServiceBookingPage's existingBookings and other flows not yet
  // audited for real-data compatibility. Scoping this to just the one page
  // keeps the change isolated, same apiX || localX fallback pattern used
  // throughout ManagerView.jsx.
  const [apiMyBookings, setApiMyBookings] = useState(null)
  // GAP FIX: apiX === null was doing double duty as both "still loading"
  // and "no session, use the demo/local fallback" -- indistinguishable from
  // the render's point of view, so every page load briefly showed fake
  // demo bookings as if real, for every authenticated user, until the real
  // fetch landed and replaced them. An explicit loading flag separates the
  // two: demo data now only ever shows for a genuinely unauthenticated/
  // offline session, never as a transient stand-in for a real one.
  const [myBookingsLoading, setMyBookingsLoading] = useState(true)
  const refetchMyBookings = ({ silent = false } = {}) => {
    // GET /booking/my-bookings is Pet-Owner-only (403 for every staff role,
    // confirmed live) -- skip the call entirely for staff instead of firing
    // a guaranteed-to-fail request on every load.
    if (!token || !isAuthenticated || role !== 'pet_owner') { setMyBookingsLoading(false); return }
    if (!silent) setMyBookingsLoading(true)
    // GAP FIX: this sorts newest-booking_date-first server-side, with no
    // date filter -- at 100 rows, an owner with more history (e.g. the
    // shared test account's 200+ real bookings) can have a just-made
    // booking pushed off the end entirely if its date isn't among the
    // furthest-future ones. Backend is working on a real fix (upcoming-
    // first ordering + a cap on this endpoint specifically); 500 is the
    // agreed future cap, raised now so nothing is silently missing from
    // the list in the meantime.
    getMyBookings({ token, page_size: 500 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setApiMyBookings(res.data.map((b) => ({
            id: b.booking_id,
            petId: b.pet_id || null,
            service: BOOKING_SERVICE_TYPE_LABEL[b.service_type] || b.service_type,
            location: 'Pawsitive Makati City',
            date: b.booking_date,
            time: b.appointment_time,
            pet: b.pet_name,
            // GAP FIX: this used to always read the booking's own `status`
            // field, which only ever moves through pending/confirmed/
            // cancelled -- confirmed live, it stays "confirmed" forever
            // even after a real check-in/check-out, so a booking could
            // never actually reach "In Progress" or "Completed" here. The
            // real completion signal lives in the separate
            // `service_request_status` field (checked_in/under_care/
            // completed/closed), which normalizeStatus() was already
            // written to handle -- just never actually received it.
            // Cancellation always wins regardless: confirmed live,
            // cancelling a confirmed booking sets status to "cancelled"
            // but leaves service_request_status exactly as it was (still
            // "pending", not cleared) -- naively preferring
            // service_request_status there would wrongly resurrect a
            // cancelled booking as "Upcoming". Same terminal-status priority
            // for "expired" (the 15-min payment window lapsed unpaid) --
            // also never confirmed, so service_request_status is null there
            // too, but made explicit rather than relying on that incidentally.
            status: (b.status === 'cancelled' || b.status === 'expired') ? b.status : (b.service_request_status || b.status),
            staff: b.assigned_staff_name || undefined,
            notes: b.notes || undefined,
            serviceRequestId: b.service_request_id || null,
            totalPrice: b.total_price ?? null,
            amountDueNow: b.amount_due_now ?? null,
            // GAP FIX: real 15-minute payment-proof-upload window (new
            // backend field) -- null means no active countdown (proof
            // already uploaded, any outcome, or a pre-feature historical
            // booking), never "already expired". Drives PaymentCountdown on
            // My Bookings.
            paymentDeadline: b.payment_deadline ?? null,
            // GAP FIX: a rejected waiver no longer blocks check-in -- it
            // falls back to manual signing automatically (confirmed live).
            // Surfaced here so the owner knows that's what's happening,
            // never framed as something they need to act on.
            waiverStatus: b.waiver_status || null,
            waiverRejectReason: b.waiver_reject_reason || null,
            addOns: getAddOnLabels(b.service_type, b.add_on_keys),
          })))
        }
      })
      .catch(() => {})
      .finally(() => setMyBookingsLoading(false))
  }
  // GAP FIX: this used to only fetch once on login/page-load, so a brand-new
  // booking never appeared on My Bookings until a manual reload -- confirmed
  // live. ServiceBookingPage now calls this directly after a real
  // submitBooking succeeds (see onBookingSubmitted below).
  useEffect(() => {
    refetchMyBookings()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAuthenticated])

  // Real shop orders for the Pet Owner's own "My Orders" page -- same
  // apiX || localX fallback pattern as apiMyBookings above. The real
  // backend has no payment-method concept for shop orders (checkout only
  // takes delivery_method), so mapped orders simply have no paymentMethod;
  // OrdersPage already falls back to showing the raw value (or blank).
  const [apiOrders, setApiOrders] = useState(null)
  // GAP FIX: same apiX-doing-double-duty issue as myBookingsLoading above.
  const [myOrdersLoading, setMyOrdersLoading] = useState(true)
  const refetchMyOrders = ({ silent = false } = {}) => {
    // GET /shop/orders is Pet-Owner-only (403 for every staff role,
    // confirmed live) -- skip the call entirely for staff instead of firing
    // a guaranteed-to-fail request on every load.
    if (!token || !isAuthenticated || role !== 'pet_owner') { setMyOrdersLoading(false); return }
    if (!silent) setMyOrdersLoading(true)
    getMyOrders({ token, page_size: 100 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setApiOrders(res.data.map((o) => ({
            id: o.order_id,
            placedAt: o.created_at,
            items: (o.items || []).map((line) => ({
              id: line.item_id,
              name: line.product?.name || 'Item',
              price: line.unit_price,
              quantity: line.quantity,
            })),
            deliveryMethod: o.delivery_method,
            total: o.total,
            status: o.status,
          })))
        }
      })
      .catch(() => {})
      .finally(() => setMyOrdersLoading(false))
  }
  // GAP FIX: this used to only fetch once on login/page-load (same bug
  // already fixed for My Bookings), so a brand-new order never appeared on
  // My Orders until a manual reload -- confirmed live. onPlaceOrder below
  // now calls this directly after a real checkout succeeds.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { refetchMyOrders() }, [token, isAuthenticated])

  // Pet Owner's own payment-proof uploads, across both orders and bookings
  // -- matched to a specific card by reference_type + reference_id in
  // OrdersPage.jsx / BookedServicesPage.jsx. refetchPaymentProofs is passed
  // down so each page can refresh this right after a successful upload,
  // without a full page reload.
  const [apiPaymentProofs, setApiPaymentProofs] = useState([])
  const refetchPaymentProofs = () => {
    // GET /payments/mine is Pet-Owner-only (403 for every staff role) --
    // skip the call entirely for staff instead of firing a guaranteed-to-fail
    // request on every load.
    if (!token || !isAuthenticated || role !== 'pet_owner') return
    getMyPaymentProofs({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) setApiPaymentProofs(res.data)
      })
      .catch(() => {})
  }
  useEffect(() => {
    refetchPaymentProofs()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAuthenticated, role])

  // GAP FIX: see PAWBOT_DATA_CHANGED_EVENT's own comment in
  // PawBotWidget.jsx -- a chat-triggered booking/order/payment-proof action
  // left whichever of these screens was already open reading its own stale
  // fetch, since the widget had no way to tell any of them to refresh.
  // Refetching all three unconditionally here (each already no-ops for a
  // role/auth state it doesn't apply to) covers every chat action the agent
  // currently supports without needing to know which one specifically ran.
  // Order updates for the customer: My Orders refreshes quietly every minute
  // while the app is open, and any order that moved to a new stage (payment
  // approved, ready, completed, cancelled, proof rejected) shows up in their
  // notification bell. The last stage seen is remembered per account, so the
  // first load after signing in doesn't re-announce old orders.
  // GAP FIX: My Bookings was the one apiX of this trio NOT in this poll --
  // confirmed live, a booking's service_request_status (set the instant an
  // attendant scans the kennel QR) never reached an already-open My
  // Bookings/Booking Details page until the owner logged out/in or ran a
  // PawBot chat action, so Booking Details kept showing "Upcoming" while
  // the real-world kennel scan already said "checked_in". Same silent-poll
  // treatment as refetchMyOrders right above.
  useVisiblePolling(() => {
    if (!token || !isAuthenticated || role !== 'pet_owner') return
    refetchMyBookings({ silent: true })
    refetchMyOrders({ silent: true })
    refetchPaymentProofs()
  }, 60000)
  useEffect(() => {
    if (!apiOrders || role !== 'pet_owner' || !userEmail) return
    const key = `pawsitive_order_stages:${userEmail.toLowerCase()}`
    let seen = null
    try { seen = JSON.parse(localStorage.getItem(key) || 'null') } catch { seen = null }
    const now = {}
    apiOrders.forEach((order) => {
      const proof = apiPaymentProofs.find((p) => p.reference_type === 'order' && p.reference_id === order.id)
      const stage = orderStage(order, proof)
      const snapshot = `${stage}|${proof?.status || ''}`
      now[order.id] = snapshot
      if (seen && seen[order.id] && seen[order.id] !== snapshot) {
        const message = orderUpdateMessage(order, stage, proof?.status)
        if (message) notify({ audience: userAudience(userEmail), ...message, link: 'orders', targetId: order.id })
      }
    })
    try { localStorage.setItem(key, JSON.stringify(now)) } catch { /* storage blocked: no change tracking this session */ }
  }, [apiOrders, apiPaymentProofs, role, userEmail])

  useEffect(() => {
    const onPawbotDataChanged = () => {
      refetchMyBookings()
      refetchMyOrders()
      refetchPaymentProofs()
    }
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, onPawbotDataChanged)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, onPawbotDataChanged)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAuthenticated, role])

  // GAP FIX: logging into Account B in a second tab with "Remember me"
  // checked overwrites Account A's own localStorage out from under it --
  // this tab's auth state is only ever read from storage once, at mount
  // (getStoredAuth() above), so it kept silently rendering the stale,
  // now-wrong account until a manual refresh. Every other local store in
  // this codebase (localStore.js, feedbackStore.js, groomingStore.js,
  // inquiryStore.js, auditLog.js) already resyncs on the native 'storage'
  // event; auth state was the one place this was never applied. A full
  // reload (not a hot-swap) matches how this app already treats "signed in
  // elsewhere" everywhere else, and is the only safe option given how much
  // per-role view state this app carries in memory.
  // authStorage !== 'local' guards the sessionStorage ("Remember me"
  // unchecked) path deliberately: that path is already correctly
  // tab-isolated, but the native 'storage' event still fires in every tab
  // whenever ANY tab's localStorage changes -- without this guard, a
  // sessionStorage-based tab would wrongly reload in response to a
  // completely unrelated login happening in another tab.
  useEffect(() => {
    const onAuthStorageChange = (e) => {
      if (authStorage !== 'local') return
      // GAP FIX: apiClient.js's own silentRefresh (used by every API call
      // across the whole app, not just this tab's) writes the renewed
      // access_token straight to storage -- which fires this SAME native
      // 'storage' event in every OTHER open tab, indistinguishable by key
      // alone from a genuine different login. This used to reload
      // unconditionally, wiping every other tab's in-memory state --
      // including PawBotWidget's chat history -- for what's actually just
      // the same session quietly renewing itself. e.oldValue === token is
      // the signal: it means storage already held exactly what this tab
      // itself was using before the write, so the write can only be this
      // tab's own session being refreshed elsewhere, not a different one
      // replacing it -- same case apiClient's own
      // API_CLIENT_TOKEN_REFRESHED_EVENT already handles with a quiet
      // setToken for the tab that triggered the refresh; this is that
      // same handling for every tab that DIDN'T trigger it. A real login
      // after this tab's own session had already gone stale/logged-out
      // (oldValue won't match) still reloads, same as before -- and a
      // logout (newValue empty) always reloads regardless, since that's a
      // genuine security-relevant state change, not a renewal.
      if (e.key === 'access_token') {
        if (e.newValue === token) return
        if (e.newValue && e.oldValue === token) { setToken(e.newValue); return }
        window.location.reload()
      } else if (e.key === 'currentUserEmail' && e.newValue !== userEmail) {
        window.location.reload()
      }
    }
    window.addEventListener('storage', onAuthStorageChange)
    return () => window.removeEventListener('storage', onAuthStorageChange)
  }, [token, userEmail, authStorage])

  useEffect(() => {
    localStorage.setItem('currentView', view)
  }, [view])

  // Real browser Back/Forward support for top-level navigation. The app
  // never used the History API before -- every `setView(...)` call (there
  // are dozens, across this file and nested views) just swapped local
  // state, so the browser's own Back button had no app navigation to go
  // back to and fell straight through to whatever real page was open
  // before this app loaded. This observes `view` changes passively --
  // doesn't touch any existing setView call site -- and keeps the
  // browser's history stack in sync: the first render tags the current
  // entry (no extra back-stack entry for the page you're already on),
  // every later view change pushes a new one, and a real Back/Forward
  // press is caught and turned into the matching setView call instead of
  // leaving the app. Scoped to top-level views only -- modal open/close
  // and in-component tabs (e.g. a staff dashboard's own Inventory/Staff/
  // Promotions switching) are separate local state this doesn't cover.
  const isFirstViewRender = useRef(true)
  const isSyncingFromPopState = useRef(false)
  useEffect(() => {
    if (isFirstViewRender.current) {
      isFirstViewRender.current = false
      window.history.replaceState({ view }, '', window.location.pathname)
      return
    }
    if (isSyncingFromPopState.current) {
      isSyncingFromPopState.current = false
      return
    }
    window.history.pushState({ view }, '', window.location.pathname)
  }, [view])

  useEffect(() => {
    const onPopState = (e) => {
      const previousView = e.state?.view
      if (previousView) {
        isSyncingFromPopState.current = true
        setView(previousView)
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  // Redirect stale or removed views to landing
  useEffect(() => {
    const validViews = ['landing', 'login', 'signup', 'reset-password', 'services', 'cart', 'checkout', 'about', 'gallery', 'mypet', 'shop', 'bookings', 'orders', 'pawlor', 'pawtel', 'pawcademy', 'pawtect', 'vet', 'petprofile', 'pettracking', 'settings', 'manager', 'frontdesk', 'grommer_attendant', 'bussowner', 'booking', 'booking-details']
    if (!validViews.includes(view)) {
      setView('landing')
    }
  }, [])

  // `view` persists to localStorage independently of `role` (see above), so a
  // page reload restores whatever view the tab last showed — even if that was
  // a customer-facing page left over from a different, earlier session in the
  // same browser. A fresh login already routes staff correctly via
  // handleLoginSuccess's own roleViewMap; this covers the reload/restore path,
  // which didn't have an equivalent guard.
  useEffect(() => {
    const staffViewMap = {
      manager: 'manager',
      frontdesk: 'frontdesk',
      pet_attendant: 'grommer_attendant',
      pet_groomer: 'grommer_attendant',
      grommer_attendant: 'grommer_attendant',
      bussowner: 'bussowner',
    }
    const requiredView = staffViewMap[role]
    if (requiredView && view !== requiredView) {
      setView(requiredView)
    }
  }, [role])

  useEffect(() => {
    const storage = getAuthStorage()
    if (role) {
      storage.setItem('role', role)
    } else {
      storage.removeItem('role')
    }
  }, [role, authStorage])

  const getAuthStorage = () => (authStorage === 'session' ? sessionStorage : localStorage)

  useEffect(() => {
    getAuthStorage().setItem('isAuthenticated', isAuthenticated ? 'true' : 'false')
  }, [isAuthenticated, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (userName) {
      storage.setItem('userName', userName)
    } else {
      storage.removeItem('userName')
    }
  }, [userName, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (userPhone) {
      storage.setItem('userPhone', userPhone)
    } else {
      storage.removeItem('userPhone')
    }
  }, [userPhone, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (userCountry) {
      storage.setItem('userCountry', userCountry)
    } else {
      storage.removeItem('userCountry')
    }
  }, [userCountry, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (userEmail) {
      storage.setItem('currentUserEmail', userEmail)
    } else {
      storage.removeItem('currentUserEmail')
    }
  }, [userEmail, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (token) {
      storage.setItem('access_token', token)
    } else {
      storage.removeItem('access_token')
    }
  }, [token, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (refreshToken) {
      storage.setItem('refresh_token', refreshToken)
    } else {
      storage.removeItem('refresh_token')
    }
  }, [refreshToken, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (authProvider) {
      storage.setItem('auth_provider', authProvider)
    } else {
      storage.removeItem('auth_provider')
    }
  }, [authProvider, authStorage])

  useEffect(() => {
    const storage = getAuthStorage()
    if (userId) {
      storage.setItem('user_id', userId)
    } else {
      storage.removeItem('user_id')
    }
  }, [userId, authStorage])


  useEffect(() => {
    if (!userName) {
      setPets([])
      return
    }
    try {
      const saved = localStorage.getItem(`pawsitive_pets_${userName}`)
      const savedPets = saved ? JSON.parse(saved) : []
      setPets(userName === 'Irene Kim' ? withDefaultPets(savedPets) : savedPets)
    } catch {
      setPets([])
    }
  }, [userName])

  useEffect(() => {
    if (userName) {
      localStorage.setItem(`pawsitive_pets_${userName}`, JSON.stringify(pets))
    }
  }, [pets, userName])

  // Real login (token present) -> hydrate pets from the actual backend
  // records instead of trusting whatever was cached locally, so every
  // pet's id is a real UUID the booking endpoint will accept.
  useEffect(() => {
    // GET /qr-tracking/core/pets is Pet-Owner-only (403 for every staff
    // role, confirmed live) -- skip the call entirely for staff instead of
    // firing a guaranteed-to-fail request on every load.
    if (!token || !userName || role !== 'pet_owner') return
    let cancelled = false
    listMyPets({ token }).then((response) => {
      if (cancelled || !response?.success || !Array.isArray(response.data)) return
      let cachedPets = []
      try {
        const parsed = JSON.parse(localStorage.getItem(`pawsitive_pets_${userName}`) || '[]')
        if (Array.isArray(parsed)) cachedPets = parsed
      } catch {
        // A malformed local cache should not prevent pets from loading from the API.
      }
      setPets(mapOwnerApiPets(response.data, cachedPets))
    }).catch(() => {})
    return () => { cancelled = true }
  }, [token, userName])

  // Real cart sync (Pet Owner only). Local `cartItems` stays the source of
  // truth for the UI (unchanged, zero regression) -- this is a best-effort
  // side channel that mirrors product lines (not services, which have no
  // backend concept) to the real backend cart, keyed by the server's own
  // cart_item_id. Safe now that checkout supports a partial cart_item_ids
  // list (backend GAP FIX) -- before that, syncing every add/remove live
  // would have risked checkout silently selling items the user left
  // unselected, since checkout used to always operate on the whole cart.
  const cartLineIdByLocalId = useRef({})

  // Hydrate from the real cart on login/reload -- this is what makes the
  // cart actually persist across a reload, which it never did before.
  useEffect(() => {
    // GET /shop/cart is Pet-Owner-only (403 for every staff role, confirmed
    // live) -- skip the call entirely for staff instead of firing a
    // guaranteed-to-fail request on every load.
    if (!token || !isAuthenticated || role !== 'pet_owner') return
    getCart({ token }).then((res) => {
      if (!res?.success || !Array.isArray(res.data)) return
      const toAdd = []
      res.data.forEach((line) => {
        const localId = LOCAL_ID_BY_REAL_ITEM_ID[line.item_id]
        if (localId == null) return
        cartLineIdByLocalId.current[localId] = line.cart_item_id
        toAdd.push({ localId, quantity: line.quantity, unitPrice: line.unit_price })
      })
      if (toAdd.length === 0) return
      setCartItems((prev) => {
        const next = [...prev]
        toAdd.forEach(({ localId, quantity, unitPrice }) => {
          if (next.some((i) => i.id === localId)) return
          const product = allProducts.find((p) => p.id === localId)
          if (!product) return
          next.push({ ...product, price: unitPrice, quantity })
        })
        return next
      })
    }).catch(() => {})
  }, [token, isAuthenticated])

  const addToCart = (productOrItem) => {
    let localId, addedQty
    if (typeof productOrItem === 'number' || typeof productOrItem === 'string') {
      const product = allProducts.find(p => p.id === productOrItem)
      if (!product) return
      localId = product.id
      addedQty = 1
      setCartItems(prev => {
        const existing = prev.some(item => item.id === product.id)
        if (existing) {
          return prev.map(item =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        }
        return [...prev, { ...product, quantity: 1 }]
      })
    } else {
      const item = productOrItem
      localId = item.id
      addedQty = item.quantity || 1
      setCartItems(prev => {
        const existing = prev.some(i => i.id === item.id)
        if (existing) {
          return prev.map(i =>
            i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i
          )
        }
        return [...prev, { ...item, quantity: item.quantity || 1 }]
      })
    }

    const realItemId = REAL_ITEM_ID_BY_LOCAL_ID[localId]
    if (token && realItemId) {
      addToCartApi({ token, item_id: realItemId, quantity: addedQty })
        .then((res) => {
          if (!res?.success) return
          // First-time add for this product -- discover its real
          // cart_item_id so later remove/update-quantity calls can target it.
          if (cartLineIdByLocalId.current[localId]) return
          getCart({ token }).then((cartRes) => {
            if (!cartRes?.success || !Array.isArray(cartRes.data)) return
            const line = cartRes.data.find((l) => l.item_id === realItemId)
            if (line) cartLineIdByLocalId.current[localId] = line.cart_item_id
          }).catch(() => {})
        })
        .catch(() => {})
    }
  }

  const removeFromCart = (productId) => {
    setCartItems(cartItems.filter(item => item.id !== productId))
    const cartItemId = cartLineIdByLocalId.current[productId]
    if (token && cartItemId) {
      removeCartItemApi({ token, cart_item_id: cartItemId }).catch(() => {})
      delete cartLineIdByLocalId.current[productId]
    }
  }

  const updateCartQuantity = (productId, quantity) => {
    if (quantity < 1) return
    setCartItems(prev => prev.map(item => (
      item.id === productId ? { ...item, quantity } : item
    )))
    const cartItemId = cartLineIdByLocalId.current[productId]
    if (token && cartItemId) {
      updateCartItemApi({ token, cart_item_id: cartItemId, quantity }).catch(() => {})
    }
  }

  // GAP FIX: this used to be local React state only, with no backend call
  // at all -- a real wishlist_id/item_id row exists server-side
  // (shop/wishlist, @Roles(4)), this just wires it the same way the cart
  // above does: hydrate once on login, then optimistic local update + a
  // fire-and-forget real call on every toggle.
  useEffect(() => {
    if (!token || !isAuthenticated || role !== 'pet_owner') return
    getWishlist({ token }).then((res) => {
      if (!res?.success || !Array.isArray(res.data)) return
      const localIds = res.data
        .map((entry) => LOCAL_ID_BY_REAL_ITEM_ID[entry.product?.item_id])
        .filter((id) => id != null)
      if (localIds.length) setWishlist((prev) => new Set([...prev, ...localIds]))
    }).catch(() => {})
  }, [token, isAuthenticated])

  const toggleWishlist = (productId) => {
    let adding = false
    setWishlist(prev => {
      const next = new Set(prev)
      if (next.has(productId)) {
        next.delete(productId)
      } else {
        next.add(productId)
        adding = true
      }
      return next
    })

    const realItemId = REAL_ITEM_ID_BY_LOCAL_ID[productId]
    if (token && realItemId) {
      if (adding) {
        addToWishlistApi({ token, item_id: realItemId }).catch(() => {})
      } else {
        removeFromWishlistApi({ token, item_id: realItemId }).catch(() => {})
      }
    }
  }

  const handleAddInventoryItem = (item) => {
    setInventory(prev => [...prev, { ...item, id: `inv-${Date.now()}` }])
  }

  const handleAdjustInventoryStock = (id, delta) => {
    if (isGuestInventoryId(id)) { adjustGuestInventoryStock(id, delta); return }
    setInventory(prev =>
      prev.map(i => (i.id === id ? { ...i, stock: Math.max(0, i.stock + delta) } : i))
    )
  }

  const handleUpdateInventoryItem = (id, updates) => {
    if (isGuestInventoryId(id)) { updateGuestInventoryItem(id, updates); return }
    setInventory(prev =>
      prev.map(i => (i.id === id ? { ...i, ...updates } : i))
    )
  }

  const openBooking = (serviceType) => {
    setBookingService(serviceType)
    setView('booking')
  }

  const serviceDropdown = [
    { label: 'Pet Grooming', onClick: () => setView('pawlor') },
    { label: 'Pet Hotel', onClick: () => setView('pawtel') },
    { label: 'Pet Daycare', onClick: () => setView('pawtect') },
    { label: 'Pet Training', onClick: () => setView('pawcademy') },
    { label: 'Vet Consultation', onClick: () => setView('vet') },
    { label: 'Pet Essentials', onClick: () => setView('shop') },
  ]

  const aboutDropdown = [
    { label: 'FAQs', onClick: () => { setAboutScrollTarget({ section: 'faq' }); setView('about') } },
    { label: 'Location Map', onClick: () => { setAboutScrollTarget({ section: 'map' }); setView('about') } },
  ]

  const goToLogin = () => {
    setView('login')
  }

  const handleLoginSuccess = (account, rememberMe = false) => {
    const storage = rememberMe ? localStorage : sessionStorage
    const source = rememberMe ? 'local' : 'session'

    // Clear previous auth from both storages
    ;[localStorage, sessionStorage].forEach((s) => {
      s.removeItem('isAuthenticated')
      s.removeItem('role')
      s.removeItem('userName')
      s.removeItem('userPhone')
      s.removeItem('userCountry')
      s.removeItem('currentUserEmail')
      s.removeItem('userCreatedAt')
      s.removeItem('access_token')
      s.removeItem('refresh_token')
      s.removeItem('auth_provider')
      s.removeItem('user_id')
      s.removeItem('specialization')
    })

    setAuthStorage(source)
    setIsAuthenticated(true)
    setRole(account.role)
    setUserName(account.name || '')
    setUserCountry('Philippines')
    setUserPhone(account.phone || '')
    setUserEmail(account.email || '')
    setUserCreatedAt(account.created_at || '')
    setToken(account.token || '')
    setRefreshToken(account.refreshToken || '')
    setAuthProvider(account.authProvider || '')
    setUserId(account.userId || '')
    setSpecialization(account.specialization || null)

    storage.setItem('isAuthenticated', 'true')
    storage.setItem('role', account.role)
    storage.setItem('userName', account.name || '')
    storage.setItem('userPhone', account.phone || '')
    storage.setItem('currentUserEmail', account.email || '')
    if (account.created_at) storage.setItem('userCreatedAt', account.created_at)
    storage.setItem('access_token', account.token || '')
    if (account.refreshToken) storage.setItem('refresh_token', account.refreshToken)
    if (account.authProvider) storage.setItem('auth_provider', account.authProvider)
    storage.setItem('user_id', account.userId || '')
    if (account.specialization) storage.setItem('specialization', account.specialization)


    const roleViewMap = {
      manager: 'manager',
      frontdesk: 'frontdesk',
      pet_attendant: 'grommer_attendant',
      pet_groomer: 'grommer_attendant',
      grommer_attendant: 'grommer_attendant',
      bussowner: 'bussowner',
    }

    const nextView = roleViewMap[account.role]
    if (nextView) {
      setView(nextView)
    } else {
      setView('landing')
    }
  }

  const googleSyncHandledRef = useRef(false)

  // Catches the session Supabase leaves behind after a Google OAuth
  // redirect completes, syncs it with our own Gateway via
  // POST /api/auth/google-sync, then logs the user in exactly like a
  // normal email/password login.
  //
  // Deliberately only listens on onAuthStateChange('SIGNED_IN'), not
  // supabase.auth.getSession() on mount. Right after the OAuth redirect
  // lands, the SDK is still parsing the URL fragment into a fresh
  // session -- calling getSession() at that moment can read a stale
  // pre-redirect session out of localStorage and hand that stale
  // access_token to the Gateway, which then correctly 401s it as
  // "Invalid or expired token" (confirmed live: one real attempt synced
  // with 201, a later one 401'd on the exact same endpoint). The
  // onAuthStateChange event only fires once the SDK has fully finished
  // processing the redirect, so it's always the fresh session.
  //
  // The "already handled" guard still lives in a ref, not a variable
  // local to this effect: React.StrictMode (see main.jsx) intentionally
  // mounts every effect twice in development, and a local `let` gets
  // re-created fresh on each mount, which would let two SIGNED_IN
  // deliveries both race to POST /api/auth/google-sync with the same
  // token.
  useEffect(() => {
    if (!supabase) return undefined

    const mapGoogleRole = (roleId) => {
      switch (roleId) {
        case 1: return 'bussowner'
        case 2: return 'frontdesk'
        case 3: return 'grommer_attendant'
        case 4: return 'pet_owner'
        case 5: return 'manager'
        default: return 'landing'
      }
    }

    const syncGoogleSession = async (session) => {
      if (googleSyncHandledRef.current || !session?.access_token) return
      googleSyncHandledRef.current = true
      try {
        const response = await googleSync({ access_token: session.access_token })
        if (response?.success && response.data?.access_token) {
          sessionStorage.removeItem('googleSignInIntent')
          const user = response.data.user || {}
          handleLoginSuccess(
            {
              role: mapGoogleRole(user.role_id),
              name: user.name || '',
              email: user.email || '',
              phone: user.phone || '',
              token: response.data.access_token,
              refreshToken: session.refresh_token || '',
              authProvider: 'supabase',
              userId: user.user_id || '',
              specialization: user.specialization || null,
              created_at: user.created_at || '',
            },
            true
          )
        }
      } catch (err) {
        // Only sign out of the transient Supabase client session on
        // failure. googleSync() echoes back this exact access_token as the
        // app's ongoing bearer token — calling signOut() unconditionally
        // (e.g. in a finally block) revokes that same token server-side
        // right after a successful sync, killing every session on arrival.
        console.error('Google sign-in sync failed:', err)
        // GAP FIX: this listener is global and fires on every page load,
        // not just the login page — a stale/expired Supabase session left
        // in the browser auto-fires SIGNED_IN anywhere, including pages
        // completely unrelated to signing in (e.g. /reset-password). Only
        // the login button's own click sets this flag right before calling
        // signInWithOAuth, so its absence here means this failure is a
        // silent background restore the user never asked for — sign out
        // quietly (already happening below) with no alert.
        if (sessionStorage.getItem('googleSignInIntent')) {
          sessionStorage.removeItem('googleSignInIntent')
          alert('Google sign-in could not be completed. Please try again.')
        }
        googleSyncHandledRef.current = false
        supabase.auth.signOut().catch(() => {})
      }
    }

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session) void syncGoogleSession(session)
      if (event === 'TOKEN_REFRESHED' && session) {
        setToken(session.access_token)
        setRefreshToken(session.refresh_token || '')
        setAuthProvider('supabase')
      }
    })

    return () => {
      authListener?.subscription?.unsubscribe()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleLogout = () => {
    // GAP FIX, 2026-12-01: this app's own storage keys were cleared below, but
    // a Google-authenticated session lives in Supabase's OWN SDK session
    // (separate from these keys) and survived logout untouched. The global
    // onAuthStateChange listener (~line 1030) then asynchronously resurfaced
    // it on the next page load/refresh, silently reverting the user back to
    // the old Google-signed-in account a couple seconds later. Explicitly
    // signing out of Supabase here closes that session for good.
    if (supabase) supabase.auth.signOut().catch(() => {})
    ;[localStorage, sessionStorage].forEach((s) => {
      s.removeItem('isAuthenticated')
      s.removeItem('role')
      s.removeItem('userName')
      s.removeItem('userPhone')
      s.removeItem('userCountry')
      s.removeItem('currentUserEmail')
      s.removeItem('userCreatedAt')
      s.removeItem('access_token')
      s.removeItem('refresh_token')
      s.removeItem('auth_provider')
      s.removeItem('user_id')
    })
    setAuthStorage('local')
    setIsAuthenticated(false)
    setRole(null)
    setUserName('')
    setUserPhone('')
    setUserEmail('')
    setUserCreatedAt('')
    setToken('')
    setRefreshToken('')
    setAuthProvider('')
    setUserId('')
    setSpecialization(null)
    setView('landing')
  }

  const refreshSession = (failedToken = token) => {
    if (!token || !refreshToken || failedToken !== token) return Promise.resolve(false)
    if (refreshInFlightRef.current) return refreshInFlightRef.current

    const refreshRequest = authProvider === 'supabase' && supabase
      ? supabase.auth.refreshSession().then(({ data, error }) => {
        if (error || !data.session) throw error || new Error('Could not refresh the Supabase session.')
        return {
          success: true,
          data: {
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
          },
        }
      })
      : refreshAccessToken({ refresh_token: refreshToken })

    const request = Promise.resolve(refreshRequest)
      .then((response) => {
        if (!response?.success || !response.data?.access_token || !response.data?.refresh_token) {
          throw new Error('The session refresh response did not include both tokens.')
        }
        setToken(response.data.access_token)
        setRefreshToken(response.data.refresh_token)
        return true
      })
      .catch((err) => {
        console.error('Session refresh failed:', err)
        if (err?.status === 401) handleLogout()
        return false
      })
      .finally(() => {
        if (refreshInFlightRef.current === request) refreshInFlightRef.current = null
      })

    refreshInFlightRef.current = request
    return request
  }

  useEffect(() => {
    if (!token || !refreshToken || authProvider === 'supabase') return undefined
    const expiresAt = getJwtExpiryMs(token)
    if (!expiresAt) return undefined

    let timerId
    let cancelled = false
    const attemptRefresh = async () => {
      const refreshed = await refreshSession(token)
      if (!refreshed && !cancelled && Date.now() < expiresAt) {
        timerId = window.setTimeout(attemptRefresh, Math.min(60_000, expiresAt - Date.now()))
      }
    }

    timerId = window.setTimeout(attemptRefresh, Math.max(0, expiresAt - Date.now() - 5 * 60_000))
    return () => {
      cancelled = true
      window.clearTimeout(timerId)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, refreshToken, authProvider])

  useEffect(() => {
    const onRefreshRequired = (event) => {
      if (event.detail?.token === token) void refreshSession(event.detail.token)
    }
    window.addEventListener(AUTH_REFRESH_REQUIRED_EVENT, onRefreshRequired)
    return () => window.removeEventListener(AUTH_REFRESH_REQUIRED_EVENT, onRefreshRequired)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, refreshToken, authProvider])

  // GAP FIX: apiClient.js now silently refreshes and retries a call itself
  // on a stale-token 401 (so the call the user just made doesn't have to
  // fail once while a background refresh catches up for next time) -- this
  // just syncs this tab's own React state with what it already wrote to
  // storage, so every OTHER part of the app stops using the now-replaced
  // token too instead of waiting for its own refresh cycle.
  useEffect(() => {
    const onApiClientTokenRefreshed = (event) => {
      if (event.detail?.oldToken !== token) return
      setToken(event.detail.newToken)
      if (event.detail.refreshToken) setRefreshToken(event.detail.refreshToken)
    }
    window.addEventListener(API_CLIENT_TOKEN_REFRESHED_EVENT, onApiClientTokenRefreshed)
    return () => window.removeEventListener(API_CLIENT_TOKEN_REFRESHED_EVENT, onApiClientTokenRefreshed)
  }, [token])

  // When the session can't be kept alive -- the token is past its expiry or
  // the backend rejects it as invalid/expired -- first try renewing it with
  // the refresh token (refreshSession above). Only if that fails, or there's
  // no refresh token (sessions saved before renewal existed), sign out and
  // open the login page with a message, instead of every page quietly
  // failing or loading forever. Demo logins have no token: never affected.
  const [sessionNotice, setSessionNotice] = useState('')
  const expireSession = () => {
    handleLogout()
    setSessionNotice('Your session expired. Please sign in again.')
    setView('login')
  }
  const expireSessionRef = useRef(expireSession)
  expireSessionRef.current = expireSession
  const refreshSessionRef = useRef(refreshSession)
  refreshSessionRef.current = refreshSession
  useEffect(() => {
    if (!isAuthenticated) return undefined
    // GAP FIX: a real (password/Google) login always sets token, userName
    // and userEmail together via handleLoginSuccess -- they can never be
    // legitimately split. A restored session missing any of them (token
    // cleared while isAuthenticated lingered, or identity fields blanked
    // out) used to fall straight through to rendering the dashboard with
    // holes in it instead of being caught by the expiry check below, which
    // only ever ran once a token existed. Demo/offline logins (authProvider
    // '') never carry a token by design and stay exempt.
    if ((authProvider && !token) || (!userName && !userEmail)) {
      expireSessionRef.current()
      return undefined
    }
    if (!token) return undefined
    let handling = false
    const renewOrExpire = async () => {
      if (handling) return
      handling = true
      const renewed = refreshToken ? await refreshSessionRef.current(token) : false
      handling = false
      if (!renewed) expireSessionRef.current()
    }
    const onExpired = (event) => { if (!event.detail?.token || event.detail.token === token) void renewOrExpire() }
    window.addEventListener(SESSION_EXPIRED_EVENT, onExpired)
    const check = () => { if (isTokenExpired(token)) void renewOrExpire() }
    check()
    const id = setInterval(check, 60000)
    return () => { window.removeEventListener(SESSION_EXPIRED_EVENT, onExpired); clearInterval(id) }
  }, [isAuthenticated, authProvider, token, refreshToken, userName, userEmail])

  const handleUpdateProfile = ({ name, phone, country } = {}) => {
    if (name !== undefined) setUserName(name)
    if (phone !== undefined) setUserPhone(phone)
    if (country !== undefined) setUserCountry(country)
    // GAP FIX: this used to only flip local state -- country has no
    // backend column to persist to (local-only, by design), but name/phone
    // now write through to the real account row via PATCH /auth/me.
    if (token && (name !== undefined || phone !== undefined)) {
      updateProfileApi({ token, name, phone }).catch(() => {})
    }
  }

  useEffect(() => {
    if (view !== 'about') {
      if (aboutScrollTarget) setAboutScrollTarget(null)
      return
    }
    if (aboutScrollTarget) {
      const timer = setTimeout(() => {
        setAboutScrollTarget(null)
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [view, aboutScrollTarget])

  useEffect(() => {
    if (view !== 'landing') {
      if (landingScrollTarget) setLandingScrollTarget(null)
      return
    }
    if (landingScrollTarget) {
      const timer = setTimeout(() => {
        setLandingScrollTarget(null)
      }, 600)
      return () => clearTimeout(timer)
    }
  }, [view, landingScrollTarget])

  // Scroll to top on every page switch, except for special anchor links inside About Us / Landing
  useEffect(() => {
    if (view === 'about' && aboutScrollTarget) return
    if (view === 'landing' && landingScrollTarget) return
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [view])

  const navbarProps = useMemo(() => {
    const goToLoginWithReturn = () => {
      setView('login')
    }

    if (view === 'landing') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
        links: [
          { label: 'Home', onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }), active: true },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'services') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => {}, active: true, dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'cart' || view === 'checkout') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart'), active: view === 'cart' },
          { label: 'Orders', onClick: () => setView('orders'), active: view === 'orders' },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'about') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => {}, active: true, dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'gallery') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'mypet') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => {}, active: true },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'shop') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => {}, active: true },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'bookings' || view === 'booking-details' || view === 'orders') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings'), active: view !== 'orders' },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders'), active: view === 'orders' },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'pawlor' || view === 'pawtel' || view === 'pawcademy' || view === 'pawtect' || view === 'vet' || view === 'booking') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'petprofile' || view === 'pettracking') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    if (view === 'settings') {
      return {
        brandText: 'PAWSITIVE MAKATI CITY',
        onBrandClick: () => setView('landing'),
        links: [
          { label: 'Home', onClick: () => setView('landing') },
          { label: 'Services', onClick: () => setView('services'), dropdown: serviceDropdown },
          { label: 'About Us', onClick: () => setView('about'), dropdown: aboutDropdown },
          { label: 'My Pet', onClick: () => setView('mypet') },
          { label: 'Bookings', onClick: () => setView('bookings') },
          { label: 'Shop', onClick: () => setView('shop') },
        ],
        rightLinks: [
          { label: 'Cart', onClick: () => setView('cart') },
          { label: 'Orders', onClick: () => setView('orders') },
        ],
        rightAction: isAuthenticated
          ? { icon: 'user', onClick: () => setView('settings') }
          : [
              { label: 'Sign in', onClick: goToLoginWithReturn },
              { label: 'Sign up', onClick: () => setView('signup') },
            ],
        pets,
      }
    }
    return null
  }, [view, isAuthenticated, pets])

  const showNavbar = view === 'landing' || view === 'services' || view === 'cart' || view === 'checkout' || view === 'about' || view === 'gallery' || view === 'mypet' || view === 'shop' || view === 'bookings' || view === 'orders' || view === 'booking-details' || view === 'pawlor' || view === 'pawtel' || view === 'pawcademy' || view === 'pawtect' || view === 'vet' || view === 'petprofile' || view === 'pettracking' || view === 'booking' || (view === 'settings' && !['manager', 'frontdesk', 'grommer_attendant', 'bussowner'].includes(role))
  return (
    <>
      <LoadingScreen />
      {showNavbar && navbarProps && (
        <Navbar
          {...navbarProps}
          userName={userName}
          pets={pets}
          notificationAudiences={isAuthenticated && ['pet_owner', 'user'].includes(role)
            ? [...new Set([userName, userEmail].filter(Boolean).map(userAudience))]
            : []}
          token={token}
          onNotificationNavigate={(link, targetId) => {
            // Inquiry replies open the PawBot chat on that conversation
            if (link === 'pawbot') window.dispatchEvent(new CustomEvent('pawsitive:open-pawbot'))
            else if (link) {
              setView(link)
              setFocusTarget(buildFocusTarget(targetId))
            }
          }}
          onSelectPet={(pet) => {
            setSelectedPet(pet)
            setView('petprofile')
          }}
        />
      )}
      <Suspense fallback={<PageLoadingFallback />}>
      {view === 'landing' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
            <LandingPage isAuthenticated={isAuthenticated} scrollTarget={landingScrollTarget} onGoToServices={() => setView('services')} onGoToAbout={() => { setAboutScrollTarget({ section: 'team' }); setView('about') }} onGoToService={(target) => setView(target || 'services')} onRequireSignUp={() => setView('signup')} onBookVisit={() => setView('services')} onGoToGallery={() => setView('gallery')} />
        </AuthGuard>
      )}
      {view === 'login' && (
        <LoginPage
          accounts={demoAccounts}
          onSwitchToSignUp={() => setView('signup')}
          onSwitchToLanding={() => setView('landing')}
          onLoginSuccess={(account, rememberMe) => { setSessionNotice(''); handleLoginSuccess(account, rememberMe) }}
          notice={sessionNotice}
        />
      )}
      {view === 'signup' && (
        <SignUpPage onSwitchToLogin={() => setView('login')} onSwitchToLanding={() => setView('landing')} />
      )}
      {view === 'reset-password' && (
        <ResetPasswordPage
          token={resetPasswordToken}
          onDone={(notice) => { setSessionNotice(notice || ''); setView('login') }}
        />
      )}
      {view === 'services' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <ServicesPage
            onSwitchToLanding={() => setView('landing')}
            onGoToService={(serviceKey) => setView(serviceKey)}
            isAuthenticated={isAuthenticated}
            onRequireAuth={goToLogin}
            onRequireSignUp={() => setView('signup')}
            onLogout={handleLogout}
            onBookService={openBooking}
          />
        </AuthGuard>
      )}
      {view === 'shop' && (
        <ShopPage
          cartItems={cartItems}
          wishlist={wishlist}
          onAddToCart={addToCart}
          onRemoveFromCart={removeFromCart}
          onToggleWishlist={toggleWishlist}
          onGoToCart={() => setView('cart')}
          inventory={inventory}
        />
      )}
      {view === 'cart' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <CartPage
            onSwitchToLanding={() => setView('landing')}
            onSwitchToServices={() => setView('services')}
            onGoToShop={() => setView('shop')}
            onGoToCheckout={(selectedItems, selectedDeliveryMethod) => {
              setCheckoutItems(selectedItems)
              setCheckoutDeliveryMethod(selectedDeliveryMethod)
              setView('checkout')
            }}
            cartItems={cartItems}
            onRemoveFromCart={removeFromCart}
            onUpdateQuantity={updateCartQuantity}
          />
        </AuthGuard>
      )}
      {view === 'checkout' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <CheckoutPage
            token={token}
            cartItems={checkoutItems}
            cartLineIdByLocalId={cartLineIdByLocalId}
            userName={userName}
            userEmail={userEmail}
            userPhone={userPhone}
            deliveryMethod={checkoutDeliveryMethod}
            onBack={() => setView('cart')}
            onPlaceOrder={(order) => {
              const orderedIds = new Set((order?.items || []).map((item) => item.id))
              setCartItems((prev) => prev.filter((item) => !orderedIds.has(item.id)))
              // The real cart rows for these ids no longer exist server-side
              // (checkout just deleted them) -- drop the stale mapping too,
              // so re-adding the same product later discovers a fresh
              // cart_item_id instead of targeting a deleted one.
              orderedIds.forEach((id) => { delete cartLineIdByLocalId.current[id] })
              setCheckoutItems([])
              setOrders((prev) => [{ ...order, placedAt: new Date().toISOString(), status: 'Processing' }, ...prev])
              // No backend session: take the sold units off the shop item's
              // inventory stock here (the backend does this itself at checkout)
              if (!token) {
                ;(order?.items || []).forEach((item) => handleAdjustInventoryStock(`shop-${item.id}`, -(Number(item.quantity) || 1)))
              }
              refetchMyOrders()
            }}
            onContinueShopping={() => setView('shop')}
            onViewOrders={() => setView('orders')}
          />
        </AuthGuard>
      )}
      {view === 'about' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
            <AboutUsPage scrollTarget={aboutScrollTarget} />
        </AuthGuard>
      )}
      {view === 'gallery' && (
        <GalleryPage onBack={() => { setLandingScrollTarget({ section: 'gallery' }); setView('landing') }} />
      )}
      {view === 'mypet' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <MyPetPage
            token={token}
            pets={pets}
            userName={userName}
            userPhone={userPhone}
            onAddPet={(newPet) => {
              const petWithId = {
                ...newPet,
                color: '#0b3c3f'
              }
              setPets([...pets, petWithId])
            }}
            onViewPet={(pet) => {
              setSelectedPet(pet)
              setView('petprofile')
            }}
            onBack={() => setView('landing')}
            focusTarget={focusTarget}
          />
        </AuthGuard>
      )}
      {view === 'petprofile' && selectedPet && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PetProfilePage
            token={token}
            pet={selectedPet}
            // GAP FIX: this used to pass the raw, unmapped `bookings` (only
            // ever pending/confirmed/cancelled), so findPetBooking's status
            // check could never see a real check-in/check-out -- "Track"
            // was reachable only for a local-demo booking whose own status
            // was literally stamped "Checked In"/"Checked Out". Matches the
            // same apiMyBookings || bookings fallback already used for My
            // Bookings below.
            bookings={isAuthenticated ? (myBookingsLoading ? [] : (apiMyBookings || bookings)) : []}
            onBack={() => {
              setSelectedPet(null)
              setView('mypet')
            }}
            onDelete={async (petToDelete) => {
              const isRealPet = token && typeof petToDelete.id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(petToDelete.id)
              if (isRealPet) {
                try {
                  const response = await deactivatePet({ token, pet_id: petToDelete.id })
                  if (!response?.success) {
                    alert(response?.message || 'Could not delete this pet. Please try again.')
                    return false
                  }
                } catch (err) {
                  alert(err?.message || 'Could not delete this pet. Please try again.')
                  return false
                }
              }
              setPets(prev => prev.filter(p => p.id !== petToDelete.id))
              setSelectedPet(null)
            }}
            onUpdatePet={async (updatedPet) => {
              // GAP FIX: this used to only update local React state -- the
              // edit was never sent to the backend at all, so it silently
              // vanished on the next refetch/reload. PATCH
              // /qr-tracking/core/pets/{id} now exists; only persist the
              // fields its real DTO actually supports (confirmed live --
              // triggers/compatibility/disability/ownerName/contactNo have
              // no backend field yet, so those stay local-only for now,
              // same as disability already was).
              const isRealPet = token && typeof updatedPet.id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(updatedPet.id)
              if (isRealPet) {
                try {
                  const response = await updatePet({
                    token,
                    pet_id: updatedPet.id,
                    name: updatedPet.name,
                    breed: updatedPet.breed,
                    age: getPetAgeYears(updatedPet.birthdate) ?? updatedPet.age,
                    weight: parseFloat(updatedPet.weight) || undefined,
                    sex: updatedPet.sex,
                    vaccination_status: updatedPet.vaccinationRecords,
                    allergies: updatedPet.allergies,
                    medications: updatedPet.medications,
                    dietary_restrictions: updatedPet.dietaryRestrictions,
                    temperament: updatedPet.temperament,
                    social_preference: updatedPet.socialPreference,
                  })
                  if (!response?.success) {
                    alert(response?.message || 'Could not save your changes. Please try again.')
                    return
                  }
                } catch (err) {
                  alert(err?.message || 'Could not save your changes. Please try again.')
                  return
                }
              }
              setPets(prev => prev.map(p => (p.id === updatedPet.id ? updatedPet : p)))
              setSelectedPet(updatedPet)
            }}
            onTrackPet={(booking, liveStatus) => {
              setTrackedBookingStatus(booking ? normalizeStatus(booking.status) : null)
              setTrackedLiveStatus(liveStatus || null)
              setView('pettracking')
            }}
            isAuthenticated={isAuthenticated}
          />
        </AuthGuard>
      )}
      {view === 'pettracking' && selectedPet && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PetTrackingPage
            token={token}
            pet={selectedPet}
            liveStatus={trackedLiveStatus}
            bookingStatus={trackedBookingStatus}
            onBack={() => setView('petprofile')}
          />
        </AuthGuard>
      )}
      {view === 'bookings' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          {isAuthenticated && myBookingsLoading ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#64748b' }}>Loading your bookings…</div>
          ) : (
          <BookedServicesPage
            token={token}
            isAuthenticated={isAuthenticated}
            bookings={isAuthenticated ? (apiMyBookings || bookings) : []}
            pets={pets}
            paymentProofs={apiPaymentProofs}
            onProofUploaded={refetchPaymentProofs}
            onRemoveBooking={async (id) => {
              const isRealBooking = token && typeof id === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)
              if (isRealBooking) {
                try {
                  const response = await cancelBooking({ token, booking_id: id })
                  if (!response?.success) {
                    alert(response?.message || 'Could not cancel this booking. Please try again.')
                    return
                  }
                } catch (err) {
                  alert(err?.message || 'Could not cancel this booking. Please try again.')
                  return
                }
              }
              setBookings((prev) => prev.map((booking) => (
                booking.id === id ? { ...booking, status: 'Cancelled' } : booking
              )))
              if (apiMyBookings) {
                setApiMyBookings((prev) => prev.map((booking) => (
                  booking.id === id ? { ...booking, status: 'cancelled' } : booking
                )))
              }
            }}
            onViewBooking={(booking) => {
              setSelectedBooking(booking)
              setView('booking-details')
            }}
          />
          )}
        </AuthGuard>
      )}
      {view === 'orders' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          {isAuthenticated && myOrdersLoading ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: '#64748b' }}>Loading your orders…</div>
          ) : (
          <OrdersPage
            orders={isAuthenticated ? (apiOrders || orders) : []}
            onBack={() => setView('shop')}
            token={token}
            paymentProofs={apiPaymentProofs}
            onProofUploaded={refetchPaymentProofs}
            focusTarget={focusTarget}
          />
          )}
        </AuthGuard>
      )}
      {view === 'booking-details' && selectedBooking && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <BookingDetailsPage
            token={token}
            userName={userName}
            booking={selectedBooking}
            pets={pets}
            onBack={() => setView('bookings')}
            onTrackPet={(pet, bookingStatus) => {
              setSelectedPet(pet)
              setTrackedBookingStatus(bookingStatus || null)
              setTrackedLiveStatus(null)
              setView('pettracking')
            }}
          />
        </AuthGuard>
      )}
      {view === 'pawlor' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PawlorPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} onBookGrooming={() => openBooking('pawlor')} />
        </AuthGuard>
      )}
      {view === 'booking' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <ServiceBookingPage
            token={token}
            serviceType={bookingService}
            pets={pets}
            existingBookings={bookings}
            userName={userName}
            onBack={() => setView(bookingService === 'daycare' ? 'pawtect' : bookingService)}
            onAddPet={() => setView('mypet')}
            onBookingSubmitted={refetchMyBookings}
            onGoToBookings={() => setView('bookings')}
          />
        </AuthGuard>
      )}
      {view === 'pawtel' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PawtelPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} onBookService={openBooking} />
        </AuthGuard>
      )}
      {view === 'pawtect' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PawtectPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} onBookService={openBooking} />
        </AuthGuard>
      )}
      {view === 'pawcademy' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <PawcademyPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} onBookService={openBooking} />
        </AuthGuard>
      )}
      {view === 'vet' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <VetConsultationsPage onSwitchToServices={() => setView('services')} isAuthenticated={isAuthenticated} onBookService={openBooking} />
        </AuthGuard>
      )}
      {view === 'bussowner' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <BussOwnerView token={token} userName={userName} userEmail={userEmail} userPhone={userPhone} userCountry={userCountry} memberSince={formatMemberSince(userCreatedAt)} role={role} onLogout={handleLogout} onSettings={() => setView('settings')} onUpdateProfile={handleUpdateProfile} inventory={inventoryWithGuests} onAddInventoryItem={handleAddInventoryItem} onAdjustInventoryStock={handleAdjustInventoryStock} onUpdateInventoryItem={handleUpdateInventoryItem} />
        </AuthGuard>
      )}
      {view === 'frontdesk' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <FrontdeskView
            token={token}
            userName={userName}
            userEmail={userEmail}
            userPhone={userPhone}
            userCountry={userCountry}
            memberSince={formatMemberSince(userCreatedAt)}
            role={role}
            onLogout={handleLogout}
            onSettings={() => setView('settings')}
            inventory={inventoryWithGuests}
            onAddInventoryItem={handleAddInventoryItem}
            onUpdateInventoryItem={handleUpdateInventoryItem}
            onUpdateProfile={handleUpdateProfile}
          />
        </AuthGuard>
      )}
      {view === 'grommer_attendant' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
            <GrommerAttendantView
            token={token}
            userId={userId}
            userName={userName}
            userEmail={userEmail}
            userPhone={userPhone}
            userCountry={userCountry}
            memberSince={formatMemberSince(userCreatedAt)}
            role={role}
            specialization={specialization}
            onLogout={handleLogout}
            onSettings={() => setView('grommer_attendant_settings')}
            inventory={inventoryWithGuests}
            onAdjustInventoryStock={handleAdjustInventoryStock}
            onUpdateInventoryItem={handleUpdateInventoryItem}
            onUpdateProfile={handleUpdateProfile}
          />
        </AuthGuard>
      )}
      {view === 'manager' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          <ManagerView
            token={token}
            userName={userName}
            userEmail={userEmail}
            userPhone={userPhone}
            userCountry={userCountry}
            memberSince={formatMemberSince(userCreatedAt)}
            role={role}
            onLogout={handleLogout}
            onSettings={() => setView('settings')}
            inventory={inventoryWithGuests}
            onAddInventoryItem={handleAddInventoryItem}
            onAdjustInventoryStock={handleAdjustInventoryStock}
            onUpdateInventoryItem={handleUpdateInventoryItem}
            onUpdateProfile={handleUpdateProfile}
          />
        </AuthGuard>
      )}
      {view === 'settings' && (
        <AuthGuard isAuthenticated={isAuthenticated} onRequireAuth={goToLogin} onRequireSignUp={() => setView('signup')}>
          {['manager', 'frontdesk', 'grommer_attendant', 'bussowner'].includes(role) ? (
            <RoleSettingsPage
              role={role}
              onLogout={handleLogout}
              onBack={() => setView(role)}
            />
          ) : (
            <SettingsPage
              token={token}
              userName={userName}
              userPhone={userPhone}
              userEmail={userEmail}
              memberSince={formatMemberSince(userCreatedAt)}
              onUpdateProfile={handleUpdateProfile}
              onLogout={handleLogout}
              onBack={() => setView('landing')}
            />
          )}
        </AuthGuard>
      )}
      </Suspense>
      <ScrollToTop resetKey={view} />
      {view !== 'login' && view !== 'signup' && <PawBotWidget userName={userName} userEmail={userEmail} token={token} role={isAuthenticated ? role : null} onRequireAuth={(target) => setView(target)} />}
    </>
  )
}

export default App
