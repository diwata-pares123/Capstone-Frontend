import { useState, useEffect } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import ManagerInventoryPage from './ManagerInventoryPage.jsx'
import ManagerAccountsPage from './ManagerAccountsPage.jsx'
import ManagerStaffPage from './ManagerStaffPage.jsx'
import ManagerStaffProfilePage from './ManagerStaffProfilePage.jsx'
import ManagerPetProfilesPage from './ManagerPetProfilesPage.jsx'
import ManagerPetProfilePage from './ManagerPetProfilePage.jsx'
import { mapApiPet } from '../utils/petProfileMapper.js'
import PetTrackingPage from '../users_view/PetTrackingPage.jsx'
import ManagerPromotionsPage from './ManagerPromotionsPage.jsx'
import AuditTrailPage from '../dashboard/AuditTrailPage.jsx'
import ManagerPaymentsPage from './ManagerPaymentsPage.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import FacilityCarePage from '../dashboard/FacilityCarePage.jsx'
import SearchInput from '../components/SearchInput.jsx'
import { normalizeStatus } from '../utils/bookingStatus.js'
import { SprayCan } from 'lucide-react'
import { demoPets } from '../data/petData.js'
import { bookings, staff, alerts } from '../data/dashboardData.js'
import { getCatalog } from '../services/inventoryService.js'
import { getLowStockItems, getOutOfStockItems } from '../data/inventoryData.js'
import { listBookings, listAllBookings, listWaivers, reassignStaff } from '../services/bookingService.js'
import { listAllOrders } from '../services/shopService.js'
import FrontdeskOrdersPage, { toClientOrder } from '../frontdesk_view/FrontdeskOrdersPage.jsx'
import { getExecutiveStats } from '../services/dashboardService.js'
import { listAllPets } from '../services/qrTrackingService.js'
import { listAccounts } from '../services/accountsService.js'
import { getAttendanceBulk } from '../services/staffService.js'
import { getServiceInfo } from '../utils/serviceTypes.js'
import { PetProfilesNavIcon } from '../utils/petIcons.jsx'
import FrontdeskBookingsPage, { toClientBooking, dateFilterToRange } from '../frontdesk_view/FrontdeskBookingsPage.jsx'
import FrontdeskTaskAssignmentPage from '../frontdesk_view/FrontdeskTaskAssignmentPage.jsx'
import FrontdeskInquiriesPage from '../frontdesk_view/FrontdeskInquiriesPage.jsx'
import FrontdeskFeedbackPage from '../frontdesk_view/FrontdeskFeedbackPage.jsx'
import CashTallyPage from '../dashboard/CashTallyPage.jsx'
import InventoryDeliveryTallyPage from '../dashboard/InventoryDeliveryTallyPage.jsx'
import SopCompliancePage from '../dashboard/SopCompliancePage.jsx'
import MarketingCalendarPage from '../dashboard/MarketingCalendarPage.jsx'
import OwnerApprovalsPage from '../bussowner_view/OwnerApprovalsPage.jsx'
import PhotoChecksPage from '../dashboard/PhotoChecksPage.jsx'
import { useClientBookings, newCustomersInMonth } from '../hooks/useClientBookings.js'
import { useLocalStore } from '../utils/localStore.js'
import { staffAssignmentStore } from '../utils/operationsStore.js'
import { fetchStaffPromotions } from '../utils/promotionsStore.js'
import { listCashTallies } from '../services/cashTallyService.js'
import WaiversPage from '../dashboard/WaiversPage.jsx'
import BookingAvailabilityPage from '../dashboard/BookingAvailabilityPage.jsx'
import SummaryReportsPage from '../dashboard/SummaryReportsPage.jsx'
import { FileBarChart, FileSignature, CalendarClock } from 'lucide-react'
import { listInquiries } from '../services/inquiryService.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'
import { listFoodAlerts } from '../services/petCareService.js'
import { CalendarCheck, ClipboardCheck, MessageCircleQuestion, MessageSquareHeart, ListChecks, Megaphone, BadgeCheck, ShieldCheck, Package } from 'lucide-react'

const STAFF_ROLE_LABEL = { 2: 'Frontdesk', 3: 'Attendant/Groomer', 5: 'Manager' }

// Bookings carry 12-hour times like "09:00 AM" / "01:00 PM" — plain string
// sorting puts "01:00 PM" before "09:00 AM" (comparing the leading digit),
// so the schedule needs an actual minutes-since-midnight comparison.
const timeToMinutes = (value) => {
  const match = String(value || '').trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!match) return Number.MAX_SAFE_INTEGER
  let [, hour, minute, meridiem] = match
  hour = parseInt(hour, 10) % 12
  if (meridiem.toUpperCase() === 'PM') hour += 12
  return hour * 60 + parseInt(minute, 10)
}

const MANAGER_TAB_ICONS = {
  Dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Inventory: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="M3.27 6.96 12 12.01l8.73-5.05" />
      <path d="M12 22.08V12" />
    </svg>
  ),
  Accounts: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  Staff: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  ),
  'Pet Profiles': <PetProfilesNavIcon />,
  Promotions: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" />
    </svg>
  ),
  Feedback: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  'Audit Trail': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6M9 17h6M9 9h1" />
    </svg>
  ),
  Payments: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <line x1="2" y1="10" x2="22" y2="10" />
      <circle cx="12" cy="15" r="2" />
    </svg>
  ),
  Settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  ),
}

// Same purchase request / delivery slip mapping as Frontdesk's inventory,
// for the Requested vs Delivered tally
const mapSlips = (item) => ({
  purchaseRequest: item.purchase_request ? {
    id: item.purchase_request.request_id,
    quantityRequested: item.purchase_request.quantity_requested,
    requestedBy: item.purchase_request.requested_by,
    dateRequested: item.purchase_request.date_requested,
    status: item.purchase_request.status,
  } : null,
  deliverySlip: item.delivery_slip ? {
    id: item.delivery_slip.delivery_id,
    quantityReceived: item.delivery_slip.quantity_received,
    supplier: item.delivery_slip.supplier,
    dateDelivered: item.delivery_slip.date_delivered,
    status: item.delivery_slip.status,
  } : null,
})

// isOwner: Business Owner reuses every Manager tab, with its own dashboard
// (ownerDashboard) and the Approvals tab for promos and discounts.
const ManagerView = ({ token, userName, userEmail, userPhone, userCountry, memberSince, role, onLogout, inventory, onAddInventoryItem, onAdjustInventoryStock, onUpdateInventoryItem, onUpdateProfile, isOwner = false, ownerDashboard = null }) => {
  const [activeAlerts] = useState(alerts)
  const [activeTab, setActiveTab] = useState('Dashboard')
  const [inventorySection, setInventorySection] = useState('list')
  const [paymentsSection, setPaymentsSection] = useState('history')
  // clientBookings (unfiltered, full history) stays exactly as-is -- it's
  // shared by Staff Assignments, Waivers, Booking Availability, Owner
  // Approvals, and the dashboard's own stats/newCustomersInMonth, all of
  // which genuinely need the full set, not just an "Upcoming" window.
  const [clientBookings, refetchClientBookings, clientBookingsLoadError] = useClientBookings(token)
  const bookingsErrorBanner = clientBookingsLoadError && (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600, background: '#ffebee', color: '#c62828' }}>
      <span>{clientBookingsLoadError}</span>
      <button type="button" onClick={refetchClientBookings} style={{ border: '1.5px solid #c62828', background: 'none', color: '#c62828', borderRadius: 999, padding: '0.3rem 0.8rem', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit' }}>Retry</button>
    </div>
  )

  // GAP FIX, 2026-12-01: the Client Bookings TAB specifically (unlike its
  // sibling tabs above) only ever displays what its own date filter asks
  // for, so it gets its own small, independently-scoped fetch instead of
  // sharing the broad, always-unfiltered one above -- same reasoning, and
  // same already-accepted pattern, as FrontdeskView keeping its own
  // separate fetch rather than reusing useClientBookings. Lazy: only
  // fetches once this tab is actually opened, since Manager/BO may never
  // visit it in a given session.
  const [tabDateFilter, setTabDateFilter] = useState('Upcoming')
  const [tabClientBookings, setTabClientBookings] = useState(null)
  const [tabBookingsLoadError, setTabBookingsLoadError] = useState('')
  const refetchTabClientBookings = () => {
    if (!token) return
    setTabBookingsLoadError('')
    const { fromDate, toDate } = dateFilterToRange(tabDateFilter)
    listAllBookings({ token, fromDate, toDate })
      .then((res) => {
        if (res?.success && Array.isArray(res.bookings)) {
          setTabClientBookings(res.bookings.map(toClientBooking))
        } else {
          setTabBookingsLoadError('Could not load the full bookings list — showing the last data loaded, which may be incomplete or out of date.')
        }
      })
      .catch(() => setTabBookingsLoadError('Could not load the full bookings list — showing the last data loaded, which may be incomplete or out of date.'))
  }
  useEffect(() => {
    if (activeTab === 'Client Bookings') refetchTabClientBookings()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, tabDateFilter, activeTab])
  // GAP FIX, 2026-12-01: read-only Orders oversight tab -- same new
  // staff-only endpoint Front Desk's own Orders tab uses, lazy-fetched
  // only once this tab is actually opened.
  const [apiOrders, setApiOrders] = useState(null)
  const [ordersLoadError, setOrdersLoadError] = useState('')
  const refetchOrders = () => {
    if (!token) return
    setOrdersLoadError('')
    listAllOrders({ token, page_size: 200 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setApiOrders(res.data.map(toClientOrder))
        } else {
          setOrdersLoadError('Could not load orders — showing the last data loaded, which may be incomplete or out of date.')
        }
      })
      .catch(() => setOrdersLoadError('Could not load orders — showing the last data loaded, which may be incomplete or out of date.'))
  }
  useEffect(() => {
    if (activeTab === 'Orders') refetchOrders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, activeTab])
  const ordersErrorBanner = ordersLoadError && (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600, background: '#ffebee', color: '#c62828' }}>
      <span>{ordersLoadError}</span>
      <button type="button" onClick={refetchOrders} style={{ border: '1.5px solid #c62828', background: 'none', color: '#c62828', borderRadius: 999, padding: '0.3rem 0.8rem', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit' }}>Retry</button>
    </div>
  )

  const tabBookingsErrorBanner = tabBookingsLoadError && (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600, background: '#ffebee', color: '#c62828' }}>
      <span>{tabBookingsLoadError}</span>
      <button type="button" onClick={refetchTabClientBookings} style={{ border: '1.5px solid #c62828', background: 'none', color: '#c62828', borderRadius: 999, padding: '0.3rem 0.8rem', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit' }}>Retry</button>
    </div>
  )
  const staffAssignments = useLocalStore(staffAssignmentStore)
  // GAP FIX: pulled from the real backend now (GET /pet-care/food-alerts),
  // not the local-only petCareStore.
  const [foodAlerts, setFoodAlerts] = useState([])
  useEffect(() => {
    if (!token) return
    listFoodAlerts({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setFoodAlerts(res.data.map((a) => ({ customerNotifiedAt: a.customer_notified_at }))) })
      .catch(() => {})
  }, [token])
  // GAP FIX: pulled from the real backend's own approval_status now, not a
  // local-only approvals layer -- needs the staff variant (includes
  // pending/rejected ones, not just what's already public).
  const [promotions, setPromotions] = useState([])
  useEffect(() => {
    if (!token) return
    fetchStaffPromotions({ token }).then((result) => setPromotions(result.promotions))
  }, [token])
  const thisMonth = new Date().toISOString().slice(0, 7)
  const newCustomers = newCustomersInMonth(clientBookings, thisMonth)
  const pendingPromos = promotions.filter((p) => p.approval_status === 'pending').length
  // GAP FIX: discount requests now live on the real booking record itself
  // (discountStatus from toClientBooking), not a local store.
  const pendingApprovals = clientBookings.filter((b) => b.discountStatus === 'pending').length + pendingPromos
  // Sidebar badges
  // GAP FIX: pulled from the real backend now (GET /booking/waivers), not
  // the local-only waiverStore -- same switch as WaiversPage.jsx itself.
  const [pendingWaivers, setPendingWaivers] = useState(0)
  useEffect(() => {
    if (!token) return
    listWaivers({ token, status: 'pending_review', pageSize: 1 })
      .then((res) => { if (res?.success) setPendingWaivers(res.pagination?.total ?? (res.data || []).length) })
      .catch(() => {})
  }, [token])
  const unassignedConfirmed = clientBookings.filter((b) => b.status === 'Confirmed' && !(staffAssignments[b.id] || b.staff)).length
  // GAP FIX: pulled from the real backend now (GET /billing/cash-tally/
  // list), not the local-only cashTallyStore. Refetches on mount and again
  // whenever the Client Payments tab becomes active, to pick up a review
  // done on this same tab a moment ago.
  const [cashTallies, setCashTallies] = useState([])
  useEffect(() => {
    if (!token) return
    listCashTallies({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setCashTallies(res.data.map((t) => ({ countedCash: t.counted_cash, expectedCash: t.expected_cash, reviewed: t.reviewed }))) })
      .catch(() => {})
  }, [token, activeTab === 'Client Payments'])
  const cashToReview = cashTallies.filter((t) => !t.reviewed && t.countedCash !== t.expectedCash).length
  // GAP FIX: this badge used to read the local-only inquiryStore -- the
  // tab's own content already renders FrontdeskInquiriesPage (real,
  // backend-fed), but this count sat on the old local store and could
  // disagree with what that tab actually shows. Same real endpoint +
  // refresh event FrontdeskView's own badge already uses.
  const [unansweredInquiries, setUnansweredInquiries] = useState(0)
  useEffect(() => {
    if (!token) return undefined
    const refetch = () => {
      listInquiries({ token, status: 'unanswered' })
        .then((res) => { if (res?.success && Array.isArray(res.data)) setUnansweredInquiries(res.data.length) })
        .catch(() => {})
    }
    refetch()
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
  }, [token])
  // GAP FIX: same flash-of-fake-data fix as FrontdeskView's own petList --
  // this always started as demoPets regardless of whether a real session
  // existed, so a real logged-in Manager/BO saw fake demo pets for however
  // long the real fetch took, then jump to the real list.
  const [pets, setPets] = useState(token ? null : demoPets)
  const [selectedPet, setSelectedPet] = useState(null)
  const [selectedStaff, setSelectedStaff] = useState(null)
  const [schedulePage, setSchedulePage] = useState(1)
  const [scheduleSearch, setScheduleSearch] = useState('')
  const [alertsExpanded, setAlertsExpanded] = useState(false)
  // Alerts show a few at a time so this column lines up with Today's Schedule
  const ALERTS_SHOWN = 3
  const [apiInventory, setApiInventory] = useState(null)
  const [inventoryLoading, setInventoryLoading] = useState(true)
  const [apiSchedule, setApiSchedule] = useState(null)
  const [scheduleLoading, setScheduleLoading] = useState(true)
  const [apiActivePets, setApiActivePets] = useState(null)
  const [apiMonthlyRevenue, setApiMonthlyRevenue] = useState(null)
  const [apiStaff, setApiStaff] = useState(null)
  const [staffLoading, setStaffLoading] = useState(true)

  const refreshInventory = () => {
    if (!token) { setInventoryLoading(false); return }
    setInventoryLoading(true)
    getCatalog({ token })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setApiInventory(res.data.map((item) => ({
            id: item.item_id,
            name: item.name,
            category: item.type,
            stock: item.stock_quantity,
            unit: 'pcs',
            lowStockThreshold: item.low_stock_threshold,
            barcode: item.barcode_id,
            price: item.price,
            is_active: item.is_active,
            ...mapSlips(item),
          })))
        }
      })
      .catch(() => {})
      .finally(() => setInventoryLoading(false))
  }

  // Dashboard's Alerts card needs real inventory too, not just the Inventory
  // tab — fetch once on mount regardless of which tab is active.
  useEffect(() => {
    refreshInventory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    if (!token) { setScheduleLoading(false); return }
    setScheduleLoading(true)
    listBookings({ token, date: new Date().toISOString().slice(0, 10) })
      .then((res) => {
        if (res?.success && Array.isArray(res.bookings)) {
          setApiSchedule(res.bookings.map((b) => ({
            time: b.appointment_time,
            service: b.service_type,
            type: b.service_type,
            pet: b.pet_name || b.pet_id,
            customer: b.owner_name || 'Customer',
            staff: b.assigned_staff_name || 'Unassigned',
            // GAP FIX: this used to collapse every booking to either
            // 'Cancelled' or 'Upcoming', regardless of real check-in/
            // check-out state -- confirmed live, the real completion
            // signal lives in the separate service_request_status field
            // (checked_in/under_care/completed/closed), not the booking's
            // own status (which only ever reaches pending/confirmed/
            // cancelled). Same root cause as the Pet Owner My Bookings fix.
            // Cancellation always wins regardless of service_request_status
            // -- confirmed live, cancelling leaves service_request_status
            // untouched (still "pending"), so naively preferring it would
            // wrongly resurrect a cancelled booking as "Upcoming".
            status: normalizeStatus(b.status === 'cancelled' ? 'cancelled' : (b.service_request_status || b.status)),
          })))
        }
      })
      .catch(() => {})
      .finally(() => setScheduleLoading(false))
  }, [token])

  useEffect(() => {
    if (!token) return
    const now = new Date()
    getExecutiveStats({ token, month: String(now.getMonth() + 1).padStart(2, '0'), year: String(now.getFullYear()) })
      .then((res) => {
        if (res?.success) {
          setApiActivePets(res.overview?.total_active_pets_today ?? null)
          setApiMonthlyRevenue(res.overview?.total_revenue ?? null)
        }
      })
      .catch(() => {})
  }, [token])

  const refetchPets = () => {
    if (!token) return
    listAllPets({ token, page_size: 2000 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setPets(res.data.map(mapApiPet))
        }
      })
      .catch(() => {})
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(refetchPets, [token])

  useEffect(() => {
    if (!token) { setStaffLoading(false); return }
    let cancelled = false
    setStaffLoading(true)
    listAccounts({ token })
      .then(async (res) => {
        if (cancelled || !res?.success || !Array.isArray(res.data)) return
        const staffAccounts = res.data.filter((acc) => [2, 3, 5].includes(acc.role_id))
        // GAP FIX (backend): this used to fire getAttendance for every staff
        // account at once on every mount (batched as a stopgap) -- now uses
        // the real bulk endpoint, one request for the whole roster. Same
        // apiStaff output shape as before.
        const staffIds = staffAccounts.map((acc) => acc.user_id)
        const attendanceRes = await getAttendanceBulk({ token, staff_ids: staffIds }).catch(() => null)
        if (cancelled) return
        setApiStaff(staffAccounts.map((acc) => {
          const rows = attendanceRes?.success ? attendanceRes.data[acc.user_id] || [] : []
          const latest = rows[0] || null
          const onDuty = !!latest && !!latest.clock_in && !latest.clock_out
          return {
            name: acc.name,
            role: STAFF_ROLE_LABEL[acc.role_id] || `Role ${acc.role_id}`,
            status: onDuty ? 'Clocked In' : (acc.is_active ? 'Active' : 'Inactive'),
          }
        }))
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setStaffLoading(false) })
    return () => { cancelled = true }
  }, [token])

  useEffect(() => {
    if (!token || activeTab !== 'Inventory') return
    let cancelled = false
    setInventoryLoading(true)
    getCatalog({ token })
      .then((res) => {
        if (cancelled) return
        if (res?.success && Array.isArray(res.data)) {
          setApiInventory(res.data.map((item) => ({
            id: item.item_id,
            name: item.name,
            category: item.type,
            stock: item.stock_quantity,
            unit: 'pcs',
            lowStockThreshold: item.low_stock_threshold,
            barcode: item.barcode_id,
            price: item.price,
            is_active: item.is_active,
            ...mapSlips(item),
          })))
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setInventoryLoading(false) })
    return () => { cancelled = true }
  }, [token, activeTab])

  // Grouped by what Manager / Business Owner check most: the overview (and
  // the owner's approvals) first, then money and clients, then operations,
  // team, marketing, and admin last.
  // Per the role matrix, the Business Owner oversees (reports, inventory,
  // approvals, view-only client pages) but doesn't do the Manager's hands-on
  // work: pet profiles, tasks, staff assignment, accounts, promo editing
  // (promos are approved in Approvals instead). `managerOnly` hides those.
  const allNavItems = [
    { section: 'Overview', label: 'Dashboard', icon: MANAGER_TAB_ICONS.Dashboard, onClick: () => setActiveTab('Dashboard') },
    ...(isOwner ? [{ section: 'Overview', label: 'Approvals', icon: <BadgeCheck size={20} strokeWidth={2} />, onClick: () => setActiveTab('Approvals'), badge: pendingApprovals }] : []),
    // D5 of the shared cross-repo "AI photo check" plan: Business Owner
    // only -- Manager (role 3) must never see this, so it's spread
    // conditionally like Approvals above, not a plain shared item with a
    // managerOnly flag (managerOnly only hides from Owner, the opposite
    // of what's needed here).
    ...(isOwner ? [{ section: 'Overview', label: 'Photo Checks', icon: <ShieldCheck size={20} strokeWidth={2} />, onClick: () => setActiveTab('Photo Checks') }] : []),
    { section: 'Overview', label: 'Summary Reports', icon: <FileBarChart size={20} strokeWidth={2} />, onClick: () => setActiveTab('Summary Reports') },
    { section: 'Clients & Sales', label: 'Client Bookings', icon: <CalendarCheck size={20} strokeWidth={2} />, onClick: () => setActiveTab('Client Bookings'), badge: isOwner ? 0 : clientBookings.filter((b) => b.status === 'Pending').length },
    { section: 'Clients & Sales', label: 'Client Payments', icon: MANAGER_TAB_ICONS.Payments, onClick: () => setActiveTab('Client Payments'), badge: cashToReview },
    { section: 'Clients & Sales', label: 'Waivers', icon: <FileSignature size={20} strokeWidth={2} />, onClick: () => setActiveTab('Waivers'), badge: pendingWaivers, managerOnly: true },
    { section: 'Clients & Sales', label: 'Client Inquiries', icon: <MessageCircleQuestion size={20} strokeWidth={2} />, onClick: () => setActiveTab('Client Inquiries'), badge: isOwner ? 0 : unansweredInquiries },
    { section: 'Clients & Sales', label: 'Client Feedback', icon: <MessageSquareHeart size={20} strokeWidth={2} />, onClick: () => setActiveTab('Client Feedback') },
    { section: 'Operations', label: 'Inventory', icon: MANAGER_TAB_ICONS.Inventory, onClick: () => setActiveTab('Inventory') },
    { section: 'Operations', label: 'Orders', icon: <Package size={20} strokeWidth={2} />, onClick: () => setActiveTab('Orders') },
    { section: 'Operations', label: 'Staff Assignments', icon: <ClipboardCheck size={20} strokeWidth={2} />, onClick: () => setActiveTab('Staff Assignments'), badge: unassignedConfirmed, managerOnly: true },
    { section: 'Operations', label: 'Booking Availability', icon: <CalendarClock size={20} strokeWidth={2} />, onClick: () => setActiveTab('Booking Availability'), managerOnly: true },
    { section: 'Operations', label: 'Pet Profiles', icon: MANAGER_TAB_ICONS['Pet Profiles'], onClick: () => { setSelectedPet(null); setActiveTab('Pet Profiles') }, managerOnly: true },
    { section: 'Operations', label: 'Facility Care', icon: <SprayCan size={20} strokeWidth={2} />, onClick: () => setActiveTab('Facility Care'), managerOnly: true },
    { section: 'Team', label: 'Staff', icon: MANAGER_TAB_ICONS.Staff, onClick: () => { setSelectedStaff(null); setActiveTab('Staff') } },
    { section: 'Team', label: 'SOP Compliance', icon: <ListChecks size={20} strokeWidth={2} />, onClick: () => setActiveTab('SOP Compliance') },
    { section: 'Team', label: 'Accounts', icon: MANAGER_TAB_ICONS.Accounts, onClick: () => setActiveTab('Accounts') },
    { section: 'Marketing', label: 'Promotions', icon: MANAGER_TAB_ICONS.Promotions, onClick: () => setActiveTab('Promotions'), managerOnly: true },
    { section: 'Marketing', label: 'Marketing Calendar', icon: <Megaphone size={20} strokeWidth={2} />, onClick: () => setActiveTab('Marketing Calendar') },
    { section: 'System', label: 'Audit Trail', icon: MANAGER_TAB_ICONS['Audit Trail'], onClick: () => setActiveTab('Audit Trail') },
    { section: 'System', label: 'Settings', icon: MANAGER_TAB_ICONS.Settings, onClick: () => setActiveTab('Settings') },
  ]
  const navItems = isOwner ? allNavItems.filter((item) => !item.managerOnly) : allNavItems

  const activeNav = activeTab === 'Pet Profile' || activeTab === 'Pet Tracking'
    ? 'Pet Profiles'
    : activeTab === 'Staff Profile'
      ? 'Staff'
      : activeTab

  // GAP FIX: fall through to [] (not the local demo `bookings`/`staff`)
  // while an authenticated user's real fetch is still in flight, so fake
  // rows don't flash before the real schedule/staff list loads.
  const effectiveSchedule = token ? (scheduleLoading ? [] : (apiSchedule || bookings)) : bookings
  const scheduleSourceAll = [...effectiveSchedule].sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time))
  const todayBookings = token ? effectiveSchedule.length : bookings.length
  // GAP FIX: "Today's Schedule" had no way to search/filter at all -- on a
  // real day with many appointments, finding one specific pet/customer to
  // check in meant paging through 10-row pages one at a time. Matches by
  // pet, customer, or staff name since those are what someone would
  // actually be searching for.
  const scheduleTerm = scheduleSearch.trim().toLowerCase()
  const scheduleSource = scheduleTerm
    ? scheduleSourceAll.filter((item) =>
        [item.pet, item.customer, item.staff].some((field) => (field || '').toLowerCase().includes(scheduleTerm))
      )
    : scheduleSourceAll
  const activePets = apiActivePets ?? bookings.filter((b) => b.status === 'Checked In').length
  const effectiveStaff = token ? (staffLoading ? [] : (apiStaff || staff)) : staff
  const staffSource = effectiveStaff
  const activeStaff = token
    ? effectiveStaff.filter((s) => s.status === 'Clocked In').length
    : staff.filter((s) => s.status === 'Active').length
  // dashboard/executive's total_revenue is month-scoped, not daily — card is
  // labeled "This Month's Revenue" accordingly, not "Today's Revenue".
  // GAP FIX: this used to fall back to a hardcoded demo formula
  // (bookings.length * 1250) whenever apiMonthlyRevenue hadn't loaded --
  // showing a fake number as if real. Business Owner's own equivalent
  // metric fell back to a DIFFERENT unrelated demo formula, so the two
  // dashboards could show two different "revenue" figures for the same
  // month side by side, neither real -- confirmed live, this is what
  // "monthly revenue of BO and manager is not aligned" was. null here
  // (rendered as "—" below) is honest about not having loaded instead of
  // answering with a number that was never real.
  const monthlyRevenue = apiMonthlyRevenue ?? null

  const bookingsPerPage = 10
  const totalSchedulePages = Math.max(1, Math.ceil(scheduleSource.length / bookingsPerPage))
  const clampedSchedulePage = Math.min(schedulePage, totalSchedulePages)
  const paginatedBookings = scheduleSource.slice(
    (clampedSchedulePage - 1) * bookingsPerPage,
    clampedSchedulePage * bookingsPerPage
  )

  // GAP FIX: fall through to [] (not the local demo `inventory`) while an
  // authenticated user's real fetch is still in flight, so fake stock
  // alerts/rows don't flash before the real catalog loads.
  const effectiveInventory = token ? (inventoryLoading ? [] : (apiInventory || inventory)) : inventory
  const alertInventory = effectiveInventory
  const displayAlerts = [
    ...getOutOfStockItems(alertInventory).map((i) => ({ id: `out-${i.id}`, type: 'critical', title: 'Out of Stock', detail: `${i.name} — 0 remaining` })),
    ...getLowStockItems(alertInventory).map((i) => ({ id: `low-${i.id}`, type: 'warning', title: 'Low Stock', detail: `${i.name} — only ${i.stock} left` })),
    // Non-stock demo alerts, for sessions with no backend data
    ...(token ? [] : activeAlerts),
  ]

  // The bell: supply / purchase requests reach the people who buy
  // (Manager, Business Owner)
  return (
    <SidebarLayout
      title={activeTab}
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={() => setActiveTab('Settings')}
      activeNav={activeNav}
      navItems={navItems}
      notificationAudiences={[isOwner ? 'bussowner' : 'manager']}
      token={token}
      onNotificationNavigate={(tab) => navItems.some((item) => item.label === tab) && setActiveTab(tab)}
    >
      <style>{`
        .manager-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        /* The peso sign isn't in every font's glyph set, so browsers can silently
           substitute a fallback font just for that character — making it render
           at a visibly different size/weight than the digits beside it. Pinning
           the size/weight explicitly keeps it looking like one piece of text. */
        .metric-card__currency { font-size: 1.75rem; font-weight: 800; }
        .manager-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; align-items: stretch; }
        /* Each column's last card grows, so both columns end on the same line */
        .manager-grid > div { display: flex; flex-direction: column; min-width: 0; }
        .manager-grid > div > .dashboard-card:only-child { flex: 1; }
        .manager-schedule-search-wrap { margin-bottom: 1rem; }
        /* Six columns in the narrower left column: the shared 1rem cell padding
           pushed Status past the card edge (badges cut off) and wrapped times */
        .manager-schedule-table .dashboard-table__head th { padding: 0.7rem 0.5rem; }
        .manager-schedule-table .dashboard-table__body td { padding: 0.8rem 0.5rem; font-size: 0.85rem; }
        .manager-schedule-table td:first-child, .manager-schedule-table td:last-child { white-space: nowrap; }
        .manager-staff { margin-top: 1.5rem; flex: 1; display: flex; flex-direction: column; }
        .manager-staff > .dashboard-card { flex: 1; }
        .manager-staff-list { max-height: 360px; overflow: auto; overscroll-behavior: contain; }
        .manager-staff-list .dashboard-table-wrapper { overflow: visible; }
        .manager-staff-list .dashboard-table__head th { position: sticky; top: 0; z-index: 1; background: var(--white); }
        /* Narrow right column: compact cells so Status isn't cut off at the card edge */
        .manager-staff-card .dashboard-table__head th { padding: 0.7rem 0.5rem; }
        .manager-staff-card .dashboard-table__body td { padding: 0.75rem 0.5rem; font-size: 0.85rem; }
        .manager-staff-card .dashboard-table__body td:last-child { white-space: nowrap; }
        .manager-alert:last-of-type { margin-bottom: 0.75rem; }
        .manager-alert { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .manager-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .manager-alert__text { min-width: 0; }
        .manager-alert__title { font-size: 0.9rem; font-weight: 700; color: var(--text); }
        .manager-alert__detail { font-size: 0.82rem; color: var(--text-light); margin-top: 0.15rem; }
        .manager-alerts-more { width: 100%; padding: 0.55rem; border-radius: var(--radius-sm); border: 1px dashed var(--border); background: none; color: var(--teal); font-weight: 600; font-size: 0.85rem; cursor: pointer; font-family: inherit; }
        .manager-alerts-more:hover { background: rgba(11,60,63,0.06); }
        .manager-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); }
        .manager-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; transition: all 0.2s ease; }
        .manager-pagination__btn:hover:not(:disabled) { background: rgba(11,60,63,0.06); border-color: var(--teal); }
        .manager-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .manager-pagination__label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }
        .manager-extras { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1.5rem; align-items: stretch; }
        .manager-extras__list { display: flex; flex-direction: column; }
        .manager-extras__row { display: flex; align-items: center; justify-content: space-between; gap: .75rem; padding: .65rem .2rem; border-bottom: 1px solid var(--border); font-size: .9rem; color: var(--text); }
        .manager-extras__row:last-child { border-bottom: none; }
        .manager-extras__row div { display: flex; flex-direction: column; }
        .manager-extras__row div span { font-size: .78rem; color: var(--text-muted); }
        .manager-extras__row--btn { background: none; border: none; border-bottom: 1px solid var(--border); width: 100%; text-align: left; font: inherit; cursor: pointer; }
        .manager-extras__row--btn:disabled { cursor: default; }
        .manager-extras__row--btn:not(:disabled):hover { background: rgba(11,60,63,0.04); }
        .manager-extras__row strong { color: var(--teal); }
        .manager-extras__count--warn { color: #ef6c00 !important; }
        .manager-extras__date { font-size: .78rem; color: var(--text-muted); white-space: nowrap; }
        .manager-extras__empty { color: var(--text-muted); font-size: .88rem; margin: 0; }
        .manager-subtabs { display: flex; gap: .5rem; margin-bottom: 1.25rem; flex-wrap: wrap; }
        .manager-subtab { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .45rem 1rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .manager-subtab--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        @media (max-width: 1024px) {
          .manager-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        /* Below 1280px the side-by-side columns left Today's Schedule too
           narrow for its six columns (Status got cut off) -- stack them */
        @media (max-width: 1279px) {
          .manager-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .manager-metrics { grid-template-columns: 1fr; }
          .manager-grid { grid-template-columns: 1fr; }
          .manager-extras { grid-template-columns: 1fr; }
        }
      `}</style>

      {activeTab === 'Dashboard' && isOwner && ownerDashboard}

      {activeTab === 'Dashboard' && !isOwner && (
        <>
          <div className="manager-metrics">
            <MetricCard label="Today's Bookings" value={todayBookings} iconColor="blue" icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />} />
            <MetricCard
              label="Active Pets"
              value={activePets}
              iconColor="green"
              icon={
                <>
                  <circle cx="11" cy="4" r="2" />
                  <circle cx="18" cy="8" r="2" />
                  <circle cx="20" cy="16" r="2" />
                  <path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" />
                </>
              }
            />
            <MetricCard
              label="Staff on Duty"
              value={activeStaff}
              iconColor="indigo"
              icon={
                <>
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </>
              }
            />
            <MetricCard
              label="This Month's Revenue"
              value={monthlyRevenue == null ? '—' : <><span className="metric-card__currency">₱</span>{monthlyRevenue.toLocaleString()}</>}
              iconColor="gold"
              icon={
                <>
                  <line x1="12" y1="2" x2="12" y2="22" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </>
              }
            />
          </div>

          <div className="manager-grid">
            <div>
              <DashboardCard title="Today's Schedule">
                <SearchInput
                  className="manager-schedule-search"
                  wrapClassName="manager-schedule-search-wrap"
                  placeholder="Search"
                  value={scheduleSearch}
                  onChange={(e) => { setScheduleSearch(e.target.value); setSchedulePage(1) }}
                />
                <div className="manager-schedule-table">
                <DashboardTable
                  columns={['Time', 'Service', 'Pet', 'Customer', 'Staff', 'Status']}
                  data={paginatedBookings}
                  emptyMessage={token && scheduleLoading ? 'Loading today’s schedule…' : 'No data available'}
                  renderRow={(item) => (
                    <>
                      <td>{item.time}</td>
                      <td>{getServiceInfo(item.type, item.service).label}</td>
                      <td>{item.pet}</td>
                      <td>{item.customer}</td>
                      <td>{item.staff}</td>
                      <td><StatusBadge status={item.status} /></td>
                    </>
                  )}
                />
                </div>
                {totalSchedulePages > 1 && (
                  <div className="manager-pagination" aria-label="Schedule pages">
                    <button
                      className="manager-pagination__btn"
                      type="button"
                      disabled={clampedSchedulePage === 1}
                      onClick={() => setSchedulePage((p) => Math.max(1, p - 1))}
                      aria-label="Previous page"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                    </button>
                    <span className="manager-pagination__label">{clampedSchedulePage} of {totalSchedulePages}</span>
                    <button
                      className="manager-pagination__btn"
                      type="button"
                      disabled={clampedSchedulePage >= totalSchedulePages}
                      onClick={() => setSchedulePage((p) => Math.min(totalSchedulePages, p + 1))}
                      aria-label="Next page"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                    </button>
                  </div>
                )}
              </DashboardCard>
            </div>

            <div>
              <DashboardCard title="Alerts">
                {/* GAP FIX: this list was fully unbounded -- with a real
                    catalog of 1,700+ items, every out-of-stock/low-stock one
                    rendered here at once, making this column (and the whole
                    row, since the grid stretched to match it) dramatically
                    taller than Today's Schedule next to it. Capped with an
                    explicit expand toggle instead. */}
                {(alertsExpanded ? displayAlerts : displayAlerts.slice(0, ALERTS_SHOWN)).map((alert) => (
                  <div key={alert.id} className="manager-alert">
                    <div
                      className="manager-alert__icon"
                      style={{
                        background: alert.type === 'critical' ? '#ffebee' : alert.type === 'warning' ? '#fff3e0' : '#e3f2fd',
                        color: alert.type === 'critical' ? '#c62828' : alert.type === 'warning' ? '#ef6c00' : '#1565c0',
                      }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {alert.type === 'warning' && (
                          <>
                            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                            <path d="M12 9v4" />
                            <path d="M12 17h.01" />
                          </>
                        )}
                        {alert.type === 'critical' && (
                          <>
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                          </>
                        )}
                        {alert.type !== 'warning' && alert.type !== 'critical' && (
                          <>
                            <path d="M8 2v4" />
                            <path d="M16 2v4" />
                            <rect width="18" height="18" x="3" y="4" rx="2" />
                            <path d="M3 10h18" />
                          </>
                        )}
                      </svg>
                    </div>
                    <div className="manager-alert__text">
                      <div className="manager-alert__title">{alert.title}</div>
                      <div className="manager-alert__detail">{alert.detail}</div>
                    </div>
                  </div>
                ))}
                {displayAlerts.length === 0 && (
                  <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', margin: 0 }}>No alerts right now.</p>
                )}
                {displayAlerts.length > ALERTS_SHOWN && (
                  <button
                    type="button"
                    className="manager-alerts-more"
                    onClick={() => setAlertsExpanded((v) => !v)}
                  >
                    {alertsExpanded ? 'Show fewer' : `+${displayAlerts.length - ALERTS_SHOWN} more alerts`}
                  </button>
                )}
              </DashboardCard>

              <div className="manager-staff">
                <DashboardCard title="Staff on Duty" className="manager-staff-card">
                  <div className="manager-staff-list">
                    <DashboardTable
                      columns={['Name', 'Role', 'Status']}
                      data={staffSource}
                      emptyMessage={token && staffLoading ? 'Loading staff…' : 'No data available'}
                      renderRow={(item) => (
                        <>
                          <td>{item.name}</td>
                          <td>{item.role}</td>
                          <td><StatusBadge status={item.status} /></td>
                        </>
                      )}
                    />
                  </div>
                </DashboardCard>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ── Shared dashboard extras: what needs attention + new customers ── */}
      {activeTab === 'Dashboard' && (
        <div className="manager-extras">
          <DashboardCard title={`New Customers This Month (${newCustomers.length})`} className="dashboard-card--fixed-list">
            {newCustomers.length === 0 ? (
              <p className="manager-extras__empty">No first-time customers booked this month yet.</p>
            ) : (
              <div className="manager-extras__list">
                {newCustomers.map((c) => (
                  <div key={c.customer} className="manager-extras__row">
                    <div>
                      <strong>{c.customer}</strong>
                      <span>{c.pet} · {getServiceInfo(c.type, c.service).label}</span>
                    </div>
                    <span className="manager-extras__date">
                      First booking {new Date(`${c.date}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>
          <DashboardCard title="Needs Attention">
            <div className="manager-extras__list">
              {[
                { label: 'Bookings waiting for confirmation', value: clientBookings.filter((b) => b.status === 'Pending').length, tab: 'Client Bookings' },
                { label: 'Confirmed bookings with no staff', value: clientBookings.filter((b) => b.status === 'Confirmed' && !(staffAssignments[b.id] || b.staff)).length, tab: isOwner ? null : 'Staff Assignments' },
                { label: 'Pets low on owner-supplied food', value: foodAlerts.filter((a) => !a.customerNotifiedAt).length, tab: null },
                ...(isOwner ? [{ label: 'Promos & discounts to approve', value: pendingApprovals, tab: 'Approvals' }] : [
                  { label: 'Promos waiting for owner approval', value: pendingPromos, tab: 'Promotions' },
                ]),
              ].map((item) => (
                <button key={item.label} type="button" className="manager-extras__row manager-extras__row--btn" disabled={!item.tab} onClick={() => item.tab && setActiveTab(item.tab)}>
                  <span>{item.label}</span>
                  <strong className={item.value > 0 ? 'manager-extras__count--warn' : ''}>{item.value}</strong>
                </button>
              ))}
            </div>
          </DashboardCard>
        </div>
      )}

      {activeTab === 'Client Bookings' && (
        <>
          {tabBookingsErrorBanner}
          <FrontdeskBookingsPage
            bookings={tabClientBookings || []}
            assignments={staffAssignments}
            readOnly
            dateFilter={tabDateFilter}
            onDateFilterChange={setTabDateFilter}
          />
        </>
      )}

      {activeTab === 'Orders' && (
        <>
          {ordersErrorBanner}
          <FrontdeskOrdersPage orders={apiOrders || []} token={token} readOnly />
        </>
      )}

      {activeTab === 'Client Payments' && (
        <>
          <div className="manager-subtabs">
            <button type="button" className={`manager-subtab ${paymentsSection === 'history' ? 'manager-subtab--active' : ''}`} onClick={() => setPaymentsSection('history')}>Payment History</button>
            <button type="button" className={`manager-subtab ${paymentsSection === 'cash' ? 'manager-subtab--active' : ''}`} onClick={() => setPaymentsSection('cash')}>Cash Tally</button>
          </div>
          {paymentsSection === 'history'
            ? <ManagerPaymentsPage token={token} />
            : <CashTallyPage canReview userName={userName} role={role} token={token} />}
        </>
      )}

      {activeTab === 'Client Inquiries' && <FrontdeskInquiriesPage userName={userName} token={token} readOnly />}

      {activeTab === 'Client Feedback' && <FrontdeskFeedbackPage token={token} userName={userName} reviewer />}

      {/* Manager assigns staff too (role matrix: Task Assignation) */}
      {activeTab === 'Staff Assignments' && !isOwner && (
        <>
          {bookingsErrorBanner}
          <FrontdeskTaskAssignmentPage
            token={token}
            bookings={clientBookings}
            assignments={staffAssignments}
            onAssign={(booking, staffName, staffId) => {
              staffAssignmentStore.update((prev) => ({ ...prev, [booking.id]: staffName || null }))
              reassignStaff({ token, booking_id: booking.id, staff_id: staffId || null })
                .then((res) => {
                  if (!res?.success) { alert(res?.message || 'Could not update this assignment. Please try again.'); return }
                  refetchClientBookings()
                })
                .catch((err) => alert(err?.message || 'Could not update this assignment. Please try again.'))
              // GAP FIX: the real backend already fires its own staff-assigned
              // notification to the attendant/groomer -- this local one only
              // ever reached the manager's own browser.
            }}
            onReviewPending={() => setActiveTab('Client Bookings')}
          />
        </>
      )}

      {activeTab === 'Summary Reports' && <SummaryReportsPage token={token} userName={userName} isOwner={isOwner} />}

      {activeTab === 'Waivers' && !isOwner && (
        <>
          {bookingsErrorBanner}
          <WaiversPage userName={userName} role={role} token={token} bookings={clientBookings} />
        </>
      )}

      {activeTab === 'Booking Availability' && !isOwner && <BookingAvailabilityPage bookings={clientBookings} userName={userName} role={role} token={token} />}

      {activeTab === 'SOP Compliance' && <SopCompliancePage token={token} />}

      {activeTab === 'Marketing Calendar' && <MarketingCalendarPage canEdit={!isOwner} userName={userName} role={role} token={token} />}

      {activeTab === 'Approvals' && isOwner && <OwnerApprovalsPage userName={userName} role={role} token={token} bookings={clientBookings} onBookingsChanged={refetchClientBookings} />}

      {activeTab === 'Photo Checks' && isOwner && <PhotoChecksPage token={token} canEditSettings />}

      {activeTab === 'Inventory' && (
        <>
          <div className="manager-subtabs">
            <button type="button" className={`manager-subtab ${inventorySection === 'list' ? 'manager-subtab--active' : ''}`} onClick={() => setInventorySection('list')}>Inventory List</button>
            <button type="button" className={`manager-subtab ${inventorySection === 'tally' ? 'manager-subtab--active' : ''}`} onClick={() => setInventorySection('tally')}>Requested vs Delivered</button>
          </div>
          {token && inventoryLoading ? (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>Loading inventory…</p>
          ) : inventorySection === 'list' ? (
            <ManagerInventoryPage
              token={token}
              userEmail={userEmail}
              inventory={effectiveInventory}
              onAddItem={onAddInventoryItem}
              onAdjustStock={onAdjustInventoryStock}
              onUpdateItem={onUpdateInventoryItem}
              onRefresh={refreshInventory}
            />
          ) : (
            <InventoryDeliveryTallyPage inventory={effectiveInventory} />
          )}
        </>
      )}

      {activeTab === 'Accounts' && (
        <ManagerAccountsPage
          token={token}
          currentUserEmail={userEmail}
        />
      )}

      {activeTab === 'Staff' && (
        <ManagerStaffPage
          token={token}
          onViewStaff={(member) => {
            setSelectedStaff(member)
            setActiveTab('Staff Profile')
          }}
        />
      )}

      {activeTab === 'Staff Profile' && selectedStaff && (
        <ManagerStaffProfilePage
          staff={selectedStaff}
          token={token}
          // Reached by both Manager and Business Owner (BussOwnerView
          // renders this same ManagerView with isOwner) -- backend allows
          // both to write a schedule, so this isn't gated on isOwner.
          canEdit
          onBack={() => {
            setSelectedStaff(null)
            setActiveTab('Staff')
          }}
        />
      )}

      {activeTab === 'Pet Profiles' && !isOwner && (
        <ManagerPetProfilesPage
          pets={pets || []}
          onViewPet={(pet) => {
            setSelectedPet(pet)
            setActiveTab('Pet Profile')
          }}
        />
      )}

      {activeTab === 'Pet Profile' && selectedPet && (
        <ManagerPetProfilePage
          pet={selectedPet}
          token={token}
          onBack={() => {
            setSelectedPet(null)
            setActiveTab('Pet Profiles')
          }}
          onTrackPet={() => setActiveTab('Pet Tracking')}
        />
      )}

      {activeTab === 'Pet Tracking' && selectedPet && (
        <PetTrackingPage
          token={token}
          pet={selectedPet}
          onBack={() => setActiveTab('Pet Profile')}
        />
      )}

      {activeTab === 'Facility Care' && !isOwner && <FacilityCarePage canEdit role={role} userName={userName} token={token} />}

      {activeTab === 'Promotions' && !isOwner && <ManagerPromotionsPage token={token} userName={userName} />}

      {activeTab === 'Audit Trail' && <AuditTrailPage canClear token={token} />}

      {activeTab === 'Settings' && <InlineSettings token={token} userName={userName} userEmail={userEmail} userPhone={userPhone} userCountry={userCountry} memberSince={memberSince} role={role} onUpdateProfile={onUpdateProfile} showBusinessTab={isOwner} />}
    </SidebarLayout>
  )
}

export default ManagerView
