import { useState, useEffect, useRef } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import InlineSettings from '../dashboard/InlineSettings.jsx'
import AuditTrailPage from '../dashboard/AuditTrailPage.jsx'
import FrontdeskPaymentsPage from './FrontdeskPaymentsPage.jsx'
import ManagerStaffPage from '../manager_view/ManagerStaffPage.jsx'
import ManagerStaffProfilePage from '../manager_view/ManagerStaffProfilePage.jsx'
import FrontdeskInventoryPage from './FrontdeskInventoryPage.jsx'
import FrontdeskTaskAssignmentPage from './FrontdeskTaskAssignmentPage.jsx'
import ConfirmModal from '../components/ConfirmModal.jsx'
import BelongingsModal from './BelongingsModal.jsx'
import FinalBillModal from './FinalBillModal.jsx'
import FacilityCarePage from '../dashboard/FacilityCarePage.jsx'
import FrontdeskBookingsPage, { toClientBooking, demoClientBookings, dateFilterToRange } from './FrontdeskBookingsPage.jsx'
import FrontdeskOrdersPage, { toClientOrder } from './FrontdeskOrdersPage.jsx'
import { listAllOrders } from '../services/shopService.js'
import FrontdeskInquiriesPage from './FrontdeskInquiriesPage.jsx'
import PhotoChecksPage from '../dashboard/PhotoChecksPage.jsx'
import FrontdeskFeedbackPage from './FrontdeskFeedbackPage.jsx'
import SopChecklistPage from '../dashboard/SopChecklistPage.jsx'
import { ClipboardCheck, SprayCan, CalendarCheck, MessageCircleQuestion, MessageSquareHeart, ListChecks, FileSignature, CalendarClock, PawPrint, Warehouse, ShieldCheck, Package } from 'lucide-react'
import { useLocalStore } from '../utils/localStore.js'
import { staffAssignmentStore, recordBookingProgress, applyBookingProgress } from '../utils/operationsStore.js'
import { listWaivers, reassignStaff } from '../services/bookingService.js'
import { listInquiries } from '../services/inquiryService.js'
import { notify, audienceForService } from '../utils/notificationStore.js'
import { buildFocusTarget } from '../hooks/useFocusHighlight.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'
import WaiversPage from '../dashboard/WaiversPage.jsx'
import KennelsPage from './KennelsPage.jsx'
import ManagerPetProfilesPage from '../manager_view/ManagerPetProfilesPage.jsx'
import ManagerPetProfilePage from '../manager_view/ManagerPetProfilePage.jsx'
import PetTrackingPage from '../users_view/PetTrackingPage.jsx'
import { mapApiPet } from '../utils/petProfileMapper.js'
import { demoPets } from '../data/petData.js'
import BookingAvailabilityPage from '../dashboard/BookingAvailabilityPage.jsx'
import { getBelongingsBulk, saveBelongings } from '../services/facilityService.js'
import { bookings } from '../data/dashboardData.js'
import { getLowStockItems, getOutOfStockItems } from '../data/inventoryData.js'
import { listAllBookings, confirmBooking } from '../services/bookingService.js'
import { checkIn, listAllPets } from '../services/qrTrackingService.js'
import { checkOutKennel, getKennelList } from '../services/trackingService.js'
import { getCatalog } from '../services/inventoryService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { listFoodAlerts, markFoodAlertNotified as markFoodAlertNotifiedApi } from '../services/petCareService.js'
import { projectedDaysLeft, projectedFoodLeft } from '../utils/petCareStore.js'
import { listAccounts } from '../services/accountsService.js'
import { SERVICE_COLORS, OTHERS_COLOR } from '../utils/serviceTypes.js'
import { getAttendanceBulk } from '../services/staffService.js'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'
import TablePagination, { paginate } from '../components/TablePagination.jsx'

// Real booking.status is only ever 'pending' | 'confirmed' | 'cancelled'
// (the booking's own lifecycle) — physical presence lives on the separate
// service_request_status field ('checked_in', etc.). The FE's badge/button
// logic expects a single 'Upcoming' | 'In Progress' | 'Checked Out' |
// 'Cancelled' value, so derive it from both real fields instead of passing
// booking.status straight through (which never literally equals 'Upcoming'
// and silently hid every action button).
const deriveDisplayStatus = (b) => {
  if (b.status === 'cancelled') return 'Cancelled'
  if (['checked_in', 'under_care'].includes(b.service_request_status)) return 'In Progress'
  if (['completed', 'closed'].includes(b.service_request_status)) return 'Checked Out'
  // GAP FIX: a real, distinct backend status (15-min payment-proof window
  // lapsed unpaid, slot auto-released) -- without this branch it fell
  // through to 'Upcoming', which wrongly rendered a live Confirm + Check In
  // for a booking the system already released.
  if (b.status === 'expired') return 'Expired'
  return 'Upcoming'
}

const TAB_ICONS = {
  Dashboard: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Settings: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z" />
    </svg>
  ),
  Staff: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <polyline points="16 11 18 13 22 9" />
    </svg>
  ),
  Inventory: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="M3.27 6.96 12 12.01l8.73-5.05" />
      <path d="M12 22.08V12" />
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
}

// Appointments' Status column reuses the exact colors from the Today's Overview
// pie chart below (and Service reuses SERVICE_COLORS from Services Breakdown),
// so a glance at either table column matches its corresponding chart slice.
// Belongings recorded while signed in without a backend session (demo login)
const DEMO_BELONGINGS_KEY = 'pawsitive_demo_belongings'
const loadDemoBelongings = () => {
  try { return JSON.parse(localStorage.getItem(DEMO_BELONGINGS_KEY) || '{}') || {} } catch { return {} }
}
const saveDemoBelongings = (map) => {
  try { localStorage.setItem(DEMO_BELONGINGS_KEY, JSON.stringify(map)) } catch { /* ignore */ }
}

// "07:30 AM" / "1:00 PM" -> minutes since midnight, for sorting by time
const timeToMinutes = (time) => {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)?/i.exec(String(time || '').trim())
  if (!m) return -1
  let h = Number(m[1]) % 12
  if ((m[3] || '').toUpperCase() === 'PM') h += 12
  return h * 60 + Number(m[2])
}

const STATUS_TAG_COLORS = {
  Completed:     { bg: '#2e7d3220', color: '#2e7d32' },
  'In Progress': { bg: '#1565c020', color: '#1565c0' },
  Upcoming:      { bg: '#88888820', color: '#6c757d' },
  Confirmed:     { bg: `${OTHERS_COLOR}20`, color: OTHERS_COLOR },
}

const polarToCartesian = (cx, cy, radius, angleInDegrees) => {
  const angleInRadians = (angleInDegrees - 90) * (Math.PI / 180)
  return {
    x: cx + radius * Math.cos(angleInRadians),
    y: cy + radius * Math.sin(angleInRadians),
  }
}

const PieChart = ({ segments }) => {
  const totalValue = segments.reduce((sum, s) => sum + s.count, 0)
  if (totalValue === 0) return null
  return (
    <svg viewBox="0 0 200 200" className="fd-pie">
      {segments.reduce((slices, item, index) => {
        const previousValue = segments.slice(0, index).reduce((sum, i) => sum + i.count, 0)
        const startAngle = (previousValue / totalValue) * 360
        const endAngle = startAngle + (item.count / totalValue) * 360
        const start = polarToCartesian(100, 100, 80, endAngle)
        const end = polarToCartesian(100, 100, 80, startAngle)
        const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1
        const pathData = `M 100 100 L ${start.x} ${start.y} A 80 80 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`
        slices.push(
          <path key={item.label} d={pathData} fill={item.color} stroke="var(--white)" strokeWidth="2" />
        )
        return slices
      }, [])}
    </svg>
  )
}

const FrontdeskView = ({ token, userName, userEmail, userPhone, userCountry, memberSince, role, onLogout, inventory, onAddInventoryItem, onUpdateInventoryItem, onUpdateProfile }) => {
  const [activeTab, setActiveTab] = useState('Dashboard')
  // GAP FIX: a notification click used to only ever switch tabs -- a
  // no-op when already on the matching tab. Carries which specific row
  // (if any) the clicked notification was about, consumed by
  // useFocusHighlight on whichever page renders that tab.
  const [focusTarget, setFocusTarget] = useState(null)
  const handleNotificationNavigate = (tab, targetId) => {
    setActiveTab(tab)
    setFocusTarget(buildFocusTarget(targetId))
  }
  const [search, setSearch] = useState('')
  const [appointmentPage, setAppointmentPage] = useState(1)
  const [activityPage, setActivityPage] = useState(1)
  const [foodAlertPage, setFoodAlertPage] = useState(1)
  const [confirmingId, setConfirmingId] = useState(null)
  // Confirm/Check-Out fire real, hard-to-reverse backend actions (confirm
  // sends a real email and creates a real ITIL service request; check-out
  // changes real kennel occupancy) and neither is backend-gated behind a
  // confirmation step the way cancel/checkout/pay are. This gates the click
  // itself with the same ConfirmModal already used elsewhere, instead of
  // firing immediately on click. Check-In's equivalent gate is the
  // Belongings modal below, which already requires an explicit Save.
  const [pendingAction, setPendingAction] = useState(null)
  const [belongingsFor, setBelongingsFor] = useState(null) // { id, mode: 'checkin' | 'edit' }
  // Keyed by booking id. Fetched for every currently-checked-in booking (not
  // per-click) so the "Basket X" button label and the taken-baskets check in
  // the modal both have real data without a separate request per interaction.
  const [belongingsMap, setBelongingsMap] = useState(() => (token ? {} : loadDemoBelongings()))
  const [selectedStaff, setSelectedStaff] = useState(null)
  // Demo schedule picks up any confirm/check-in/check-out already recorded
  // (Dashboard uses 'Upcoming' + confirmed flag and 'Checked Out' wording)
  const [schedule, setSchedule] = useState(() =>
    bookings.map((booking) => {
      const base = booking.status === 'Checked In' ? { ...booking, status: 'In Progress' } : booking
      const progressed = applyBookingProgress(base)
      if (progressed.status === 'Completed') return { ...progressed, status: 'Checked Out' }
      if (progressed.status === 'Confirmed') return { ...progressed, status: 'Upcoming', confirmed: true }
      return progressed
    })
  )
  const [apiInventory, setApiInventory] = useState(null)
  const [inventoryLoading, setInventoryLoading] = useState(true)
  // Every booking (past + upcoming) for Client Bookings and Staff
  // Assignments. Frontdesk confirms Pending ones first, then assigns staff.
  // GAP FIX: this used to always start as demoClientBookings regardless of
  // whether a real session existed -- confirmed as the exact cause of a
  // real report: Client Bookings showed only the small 2-page demo set,
  // a specific booking couldn't be found, then the view "jumped" to the
  // real, much larger, many-page set once the fetch resolved. null
  // (loading) when a real session exists; every direct usage below is
  // guarded with `|| []` so nothing downstream breaks on the loading state.
  const [clientBookings, setClientBookings] = useState(() => (token ? null : demoClientBookings.map((b) => applyBookingProgress(b))))
  // No staff-assignment endpoint exists yet, so assignments made here are
  // kept in localStorage on top of the real assigned_staff_name (shared with
  // the Manager / Business Owner views). Keyed by booking id.
  const staffAssignments = useLocalStore(staffAssignmentStore)
  const [assignFocusId, setAssignFocusId] = useState(null)
  // GAP FIX: pulled from the real backend now (GET /pet-care/food-alerts),
  // not the local-only petCareStore -- a food count Pet Attendants record is
  // now visible here from any device. The real alert record only carries
  // pet_id/recorded_by (both UUIDs), so names are resolved from the same
  // staff-wide pet list Manager's Pet Profiles tab already uses
  // (listAllPets) and the account list, rather than re-fetching per alert.
  //
  // Boarding pets whose owner-supplied food runs out in 2 days or less,
  // recorded by Pet Attendants — Frontdesk calls the owner to restock.
  const [rawFoodAlerts, setRawFoodAlerts] = useState([])
  const refetchFoodAlerts = () => {
    if (!token) return
    listFoodAlerts({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setRawFoodAlerts(res.data) })
      .catch(() => {})
  }
  useEffect(() => { refetchFoodAlerts() }, [token])
  const [petInfoById, setPetInfoById] = useState({})
  // GAP FIX: this used to always start as demoPets, even for a real logged-in
  // session -- a real user saw fake demo pets flash on screen for however
  // long the real fetch below took, then jump to the real list. Only show
  // demo data in actual no-token demo sign-in mode; null (loading) otherwise,
  // same convention KennelsPage.jsx already uses correctly.
  const [petList, setPetList] = useState(token ? null : demoPets)
  // pet_id -> kennel number for pets checked in right now, so the dashboard
  // shows which kennel each checked-in pet is in (real GET /tracking/kennels)
  const [kennelByPetId, setKennelByPetId] = useState({})
  const refreshKennels = () => {
    if (!token) return
    getKennelList({ token, status: 'occupied' })
      .then((res) => {
        if (Array.isArray(res?.data)) {
          setKennelByPetId(Object.fromEntries(res.data.filter((k) => k.current_pet_id).map((k) => [k.current_pet_id, k.kennel_number])))
        }
      })
      .catch(() => {})
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(refreshKennels, [token])
  const [selectedPet, setSelectedPet] = useState(null)
  const [staffNameById, setStaffNameById] = useState({})
  const [staffOnDuty, setStaffOnDuty] = useState([])
  const [staffAttendanceLoading, setStaffAttendanceLoading] = useState(Boolean(token))
  const [staffAttendanceError, setStaffAttendanceError] = useState('')
  const staffAttendanceRequestId = useRef(0)
  const refetchStaffOnDuty = (showLoading = false) => {
    if (!token) {
      setStaffOnDuty([])
      setStaffAttendanceLoading(false)
      return
    }
    const requestId = ++staffAttendanceRequestId.current
    if (showLoading) setStaffAttendanceLoading(true)
    setStaffAttendanceError('')
    listAccounts({ token })
      .then(async (res) => {
        if (requestId !== staffAttendanceRequestId.current) return
        if (!res?.success || !Array.isArray(res.data)) {
          throw new Error('Could not load staff accounts.')
        }
        setStaffNameById(Object.fromEntries(res.data.map((account) => [account.user_id, account.name])))
        const staffAccounts = res.data.filter((account) =>
          account.is_active && [2, 3, 5].includes(account.role_id)
        )
        const staffIds = staffAccounts.map((account) => account.user_id)
        if (staffIds.length === 0) {
          setStaffOnDuty([])
          return
        }
        const attendanceRes = await getAttendanceBulk({ token, staff_ids: staffIds })
        if (requestId !== staffAttendanceRequestId.current) return
        if (!attendanceRes?.success || !attendanceRes.data) {
          throw new Error('Could not load staff attendance.')
        }
        setStaffOnDuty(staffAccounts.flatMap((account) => {
          const latest = attendanceRes.data[account.user_id]?.[0]
          if (!latest?.clock_in || latest.clock_out) return []
          return [{
            id: account.user_id,
            name: account.name,
            role: { 2: 'Frontdesk', 3: 'Attendant/Groomer', 5: 'Manager' }[account.role_id],
            status: 'Clocked In',
          }]
        }))
      })
      .catch(() => {
        if (requestId === staffAttendanceRequestId.current) {
          setStaffAttendanceError('Could not refresh live staff attendance.')
        }
      })
      .finally(() => {
        if (requestId === staffAttendanceRequestId.current) setStaffAttendanceLoading(false)
      })
  }
  useEffect(() => {
    setStaffOnDuty([])
    setStaffAttendanceError('')
    refetchStaffOnDuty(true)
    const handleStaffDataChanged = () => refetchStaffOnDuty()
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, handleStaffDataChanged)
    return () => {
      staffAttendanceRequestId.current += 1
      window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, handleStaffDataChanged)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])
  useVisiblePolling(() => {
    if (activeTab === 'Dashboard') refetchStaffOnDuty()
  }, 30000)
  const refetchPets = () => {
    if (!token) return
    listAllPets({ token, page_size: 2000 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data)) {
          setPetInfoById(Object.fromEntries(res.data.map((p) => [p.pet_id, { name: p.name, ownerName: p.owner_name, contactNo: p.owner_contact_number }])))
          setPetList(res.data.map(mapApiPet))
        }
      })
      .catch(() => {})
  }
  useEffect(() => {
    if (!token) return
    refetchPets()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])
  const foodAlerts = rawFoodAlerts.map((a) => ({
    petKey: a.pet_id,
    petName: petInfoById[a.pet_id]?.name || 'Unknown pet',
    ownerName: petInfoById[a.pet_id]?.ownerName || '',
    contactNo: petInfoById[a.pet_id]?.contactNo || '',
    foodName: a.food_name || '',
    foodLeftGrams: a.food_left_grams,
    gramsPerDay: a.grams_per_day,
    recordedBy: staffNameById[a.recorded_by] || a.recorded_by,
    recordedAt: a.recorded_at,
    customerNotifiedAt: a.customer_notified_at,
  }))
  const openFoodAlerts = foodAlerts.filter((a) => !a.customerNotifiedAt)
  const foodAlertPagination = paginate(foodAlerts, foodAlertPage, 5)
  // GAP FIX: pulled from the real backend now (GET /booking/waivers), not
  // the local-only waiverStore -- same switch as WaiversPage.jsx itself.
  const [pendingWaivers, setPendingWaivers] = useState(0)
  useEffect(() => {
    if (!token) return
    listWaivers({ token, status: 'pending_review', pageSize: 1 })
      .then((res) => { if (res?.success) setPendingWaivers(res.pagination?.total ?? (res.data || []).length) })
      .catch(() => {})
  }, [token])
  // Sidebar badge for PawBot questions still waiting on a reply.
  // GAP FIX: this used to read the local-only inquiryStore -- real
  // GET /inquiries?status=unanswered now wired in, same PAWBOT_DATA_CHANGED_EVENT
  // refresh every other sidebar badge on this page already uses.
  const [unansweredInquiries, setUnansweredInquiries] = useState(0)
  const refetchUnansweredInquiries = () => {
    if (!token) return
    listInquiries({ token, status: 'unanswered' })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setUnansweredInquiries(res.data.length) })
      .catch(() => {})
  }
  useEffect(() => {
    refetchUnansweredInquiries()
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchUnansweredInquiries)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchUnansweredInquiries)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    if (!token) { setInventoryLoading(false); return }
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
            purchaseRequest: item.purchase_request ? {
              id: item.purchase_request.request_id,
              quantityRequested: item.purchase_request.quantity_requested,
              requestedBy: item.purchase_request.requested_by,
              dateRequested: item.purchase_request.date_requested,
              status: item.purchase_request.status,
              notes: item.purchase_request.notes || '',
            } : null,
            deliverySlip: item.delivery_slip ? {
              id: item.delivery_slip.delivery_id,
              quantityReceived: item.delivery_slip.quantity_received,
              supplier: item.delivery_slip.supplier,
              receivedBy: item.delivery_slip.received_by,
              dateDelivered: item.delivery_slip.date_delivered,
              status: item.delivery_slip.status,
              notes: item.delivery_slip.notes || '',
            } : null,
          })))
        }
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setInventoryLoading(false) })
    return () => { cancelled = true }
  }, [token])

  // Reused on mount and after any action that changes booking/service-request
  // state (confirm, check-in, check-out) — the optimistic local update already
  // gives instant feedback, this catches up with server truth afterward so a
  // page reload (or a change made elsewhere, e.g. by another staff member)
  // isn't stuck showing stale data until the component remounts.
  // GAP FIX: listAllBookings pages through the full real table and returns
  // success:false if any single page in that loop fails (a transient
  // network blip or Supabase 5xx partway through) -- this used to just
  // no-op on that res?.success check, leaving clientBookings on whatever it
  // already was (the hardcoded demoClientBookings seed on first load) with
  // no error shown anywhere. Waivers/Staff Assignments read that same
  // clientBookings state, so the same silent gap showed up there too
  // (missing client/pet names, missing bookings) -- one error state here
  // covers all three tabs at once since they all key off this one fetch.
  const [bookingsLoadError, setBookingsLoadError] = useState('')
  // GAP FIX, 2026-12-01: Client Bookings' own date filter (default now
  // 'Upcoming', not 'All Dates' -- this tab's main job is reviewing/
  // accepting upcoming requests, including everything Pending) used to only
  // apply client-side AFTER a single shared, always-unfiltered fetch that
  // also fed Today's Schedule below -- confirmed live as the real cause of
  // this view's ~81s load on the real 7,700+-row table. Split into two
  // independently-scoped fetches: Schedule only ever needs today onward
  // (already discarded everything else client-side below, now scoped
  // server-side too), Client Bookings gets whatever range dateFilter asks
  // for (see dateFilterToRange in FrontdeskBookingsPage.jsx).
  const [dateFilter, setDateFilter] = useState('Upcoming')
  const refetchBookings = () => {
    if (!token) return
    setBookingsLoadError('')
    const todayISO = new Date().toISOString().slice(0, 10)
    // GAP FIX, 2026-12-01 (follow-up): unbounded "today onward" barely
    // helped (93.5s vs 111.4s unfiltered, live-confirmed) -- this
    // environment's integration tests create real rows 60-400 days out
    // against this same shared Supabase project, so unbounded forward still
    // swept up all of that. Bounded to the same rolling 60-day window as
    // Client Bookings' own 'Upcoming' filter (dateFilterToRange) -- cut to
    // ~1.9s live. A real appointment further out than that still shows up
    // once it's within 60 days, same as it always eventually would anyway.
    const scheduleWindowEnd = new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)

    listAllBookings({ token, fromDate: todayISO, toDate: scheduleWindowEnd })
      .then((res) => {
        if (res?.success && Array.isArray(res.bookings)) {
          const mapped = res.bookings
            .map((b) => ({
              id: b.booking_id,
              petId: b.pet_id,
              service: b.service_type,
              pet: b.pet_name || b.pet_id,
              customer: b.owner_name || 'Customer',
              date: b.booking_date,
              time: b.appointment_time,
              status: deriveDisplayStatus(b),
              bookingStatus: b.status || null,
              staff: b.assigned_staff_name || 'Unassigned',
              type: b.service_type,
              petQrCodeId: b.pet_qr_code_id || null,
              serviceRequestId: b.service_request_id || null,
              serviceRequestStatus: b.service_request_status || null,
              // GAP FIX, 2026-12-01: same reason as toClientBooking in
              // FrontdeskBookingsPage.jsx -- lets the Confirm modal warn
              // when payment still isn't verified.
              paymentStatus: b.payment_status || 'unpaid',
            }))
            .filter((b) => b.date >= todayISO)
            .sort((a, b) => (a.date === b.date ? a.time.localeCompare(b.time) : a.date.localeCompare(b.date)))
          setSchedule(mapped)
        } else {
          setBookingsLoadError("Could not load today's schedule — showing the last data loaded, which may be incomplete or out of date.")
        }
      })
      .catch(() => setBookingsLoadError("Could not load today's schedule — showing the last data loaded, which may be incomplete or out of date."))

    const { fromDate, toDate } = dateFilterToRange(dateFilter)
    listAllBookings({ token, fromDate, toDate })
      .then((res) => {
        if (res?.success && Array.isArray(res.bookings)) {
          setClientBookings(res.bookings.map(toClientBooking).map((b) => applyBookingProgress(b)))
        } else {
          setBookingsLoadError('Could not load the full bookings list — showing the last data loaded, which may be incomplete or out of date.')
        }
      })
      .catch(() => setBookingsLoadError('Could not load the full bookings list — showing the last data loaded, which may be incomplete or out of date.'))
  }
  // GAP FIX, 2026-12-01: new Orders tab -- staff had no screen to view or
  // fulfill shop orders at all. page_size 200 (not a full pagination loop
  // like listAllBookings) -- sorted newest-first, so the orders that still
  // need action surface first; older history beyond that isn't fetched by
  // default, same reasoning as not fetching 7,700+ bookings unfiltered.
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
    refetchOrders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])
  const ordersErrorBanner = ordersLoadError && (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600, background: '#ffebee', color: '#c62828' }}>
      <span>{ordersLoadError}</span>
      <button type="button" onClick={refetchOrders} style={{ border: '1.5px solid #c62828', background: 'none', color: '#c62828', borderRadius: 999, padding: '0.3rem 0.8rem', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit' }}>Retry</button>
    </div>
  )

  const bookingsErrorBanner = bookingsLoadError && (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', marginBottom: '1rem', fontSize: '0.85rem', fontWeight: 600, background: '#ffebee', color: '#c62828' }}>
      <span>{bookingsLoadError}</span>
      <button type="button" onClick={refetchBookings} style={{ border: '1.5px solid #c62828', background: 'none', color: '#c62828', borderRadius: 999, padding: '0.3rem 0.8rem', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer', fontFamily: 'inherit' }}>Retry</button>
    </div>
  )

  useEffect(() => {
    refetchBookings()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, dateFilter])

  // GAP FIX: this view keeps its own separate clientBookings/schedule fetch
  // (not the shared useClientBookings hook ManagerView/BO use) -- a
  // chat-confirmed/cancelled/rescheduled/reassigned booking left this page's
  // own Client Bookings table and Today's Schedule reading their stale fetch.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchBookings)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetchBookings)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  // Belongings only matter (and only exist) for bookings currently checked
  // in — fetch them as a batch whenever the set of in-progress bookings
  // changes, rather than per-click, so both the "Basket X" label and the
  // modal's taken-baskets check have real data ready.
  const inProgressIds = schedule.filter((b) => b.status === 'In Progress').map((b) => b.id).join(',')
  useEffect(() => {
    if (!token || !inProgressIds) return
    let cancelled = false
    // GAP FIX, 2026-12-01: `schedule`'s own initial state (above) always
    // seeds from demo data regardless of whether a real token exists --
    // `clientBookings` right below it already got fixed for this exact
    // reason, `schedule` never did. On every real Front Desk session's
    // first render, before the real listAllBookings fetch overwrites it,
    // this effect fired on whatever demo bookings happened to be "In
    // Progress" -- small-integer ids like 2/4/9, sent with a REAL token
    // straight to a UUID column. Confirmed live on the production VM:
    // repeating "invalid input syntax for type uuid: '2'" 500s on
    // GET /api/facility/belongings?booking_ids=2,4,9, recurring every time
    // a real session loaded the Dashboard. Filtering to real UUID-shaped
    // ids here is the minimal fix -- it's also exactly correct behavior
    // even after the real fetch resolves, since a genuine booking_id is
    // always a UUID.
    const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
    const ids = inProgressIds.split(',').filter((id) => UUID_RE.test(id))
    if (!ids.length) return
    // GAP FIX (backend): this used to fire getBelongings for every
    // in-progress booking at once (batched as a stopgap after it grew to
    // 140+ simultaneous requests) -- now uses the real bulk endpoint, one
    // request for every in-progress booking. Bulk response only includes
    // keys for bookings that actually have a recorded belongings entry, so
    // every id gets an explicit null default to match the old per-id
    // behavior (no silent "missing key" case downstream).
    getBelongingsBulk({ token, booking_ids: ids })
      .then((res) => {
        if (cancelled) return
        const data = res?.success ? res.data : {};
        setBelongingsMap((prev) => {
          const next = { ...prev }
          ids.forEach((id) => { next[id] = data[id] || null })
          return next
        })
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [token, inProgressIds])

  const checkIns  = schedule.filter((b) => b.status === 'In Progress').length
  const checkOuts = schedule.filter((b) => b.status === 'Checked Out').length
  const upcoming  = schedule.filter((b) => b.status === 'Upcoming').length
  const total     = schedule.length
  const staffOnDutyCount = token && !staffAttendanceLoading && !staffAttendanceError
    ? staffOnDuty.length
    : '—'

  // Completion rate = share of today's appointments that are completed, so it
  // matches the Completed % in the legend beside it
  const completionRate = total > 0 ? Math.round((checkOuts / total) * 100) : 0

  const statusSegments = [
    { label: 'Completed',   count: checkOuts, color: '#2e7d32' },
    { label: 'In Progress', count: checkIns,  color: '#1565c0' },
    { label: 'Upcoming',    count: upcoming,   color: '#9e9e9e' },
    { label: 'Others',      count: schedule.filter(b => !['In Progress','Checked Out','Upcoming'].includes(b.status)).length, color: OTHERS_COLOR },
  ].filter(s => s.count > 0)

  const serviceBreakdown = Object.entries(
    schedule.reduce((acc, b) => {
      const key = b.type || 'other'
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})
  ).map(([type, count]) => ({
    type,
    count,
    ...(SERVICE_COLORS[type] || { color: OTHERS_COLOR, label: 'Others' }),
  })).sort((a, b) => b.count - a.count)

  // Most recent time first ("01:00 PM" before "09:00 AM")
  const recentActivitySorted = [...schedule].sort((a, b) => timeToMinutes(b.time) - timeToMinutes(a.time))
  const activityPerPage = 6
  const totalActivityPages = Math.max(1, Math.ceil(recentActivitySorted.length / activityPerPage))
  const recentActivity = recentActivitySorted.slice(
    (activityPage - 1) * activityPerPage,
    activityPage * activityPerPage
  )

  // Real check-in needs no scanning step at all — the booking list already
  // carries pet_qr_code_id + service_request_id directly (per the backend's
  // enrichment). Only attempted once the service request is actually
  // "pending" (i.e. the booking has been confirmed); anything else falls
  // back to the previous instant local flip, same as demo data.
  const handleCheckIn = async (id) => {
    const booking = schedule.find((b) => b.id === id)
    if (!booking) return

    if (token && booking.serviceRequestStatus === 'pending' && booking.petQrCodeId && booking.serviceRequestId) {
      try {
        const response = await checkIn({
          token,
          qr_string: booking.petQrCodeId,
          service_request_id: booking.serviceRequestId,
        })
        if (!response?.success) {
          alert(response?.message || 'Could not check in this pet. Please try again.')
          return
        }
        setSchedule((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: 'In Progress', serviceRequestStatus: 'checked_in' } : b))
        )
        markProgress(id, 'In Progress')
        refreshKennels() // check-in assigned a kennel on the server -- show it on the row
        logAuditEvent({
          role: 'frontdesk',
          actor: userName,
          module: 'Appointments',
          action: 'Checked in booking',
          details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
        })
        refetchBookings()
      } catch (err) {
        alert(err?.message || 'Could not check in this pet. Please try again.')
      }
      return
    }

    setSchedule((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'In Progress' } : b))
    )
    markProgress(id, 'In Progress')
    logAuditEvent({
      role: 'frontdesk',
      actor: userName,
      module: 'Appointments',
      action: 'Checked in booking',
      details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
    })
  }

  // Every Frontdesk step (confirm → check in → check out) is recorded so the
  // Attendant/Groomer and Manager views follow the same booking flow
  const markProgress = (id, status) => {
    recordBookingProgress(id, status)
    setClientBookings((prev) => (prev || []).map((b) => (b.id === id ? { ...b, status } : b)))
    // Check-in starts the live session: prompt the assigned staff to send
    // the owner a live photo/clip right away
    if (status === 'In Progress') {
      const booking = (clientBookings || []).find((b) => b.id === id) || schedule.find((b) => b.id === id)
      if (booking) {
        const staff = staffAssignments[id] || booking.staff
        notify({
          audience: audienceForService(booking.type || booking.service),
          title: `${booking.pet} is checked in`,
          body: `${staff ? `${staff}, ` : ''}${booking.pet} (${booking.service}) just arrived. Send ${booking.customer} a live photo or clip from Live Updates.`,
          link: 'Live Updates',
          targetId: id,
        })
      }
    }
  }

  // No data needs to be persisted from check-in for this step: look up the
  // pet's currently-occupied kennel fresh, then release it.
  // GAP FIX, 2026-12-01: compile_bill/pay_bill (billing-service) already
  // correctly tallies any scanned extras into a real total and closes the
  // ITIL service request on payment -- confirmed working on the backend,
  // but had zero Frontend caller anywhere, so extras scanned during a
  // stay were never actually billed to anyone. Settling the bill now
  // happens here, right before the kennel actually releases (see
  // handleCheckOut below) -- this is the exact same kennel-release logic
  // that used to run immediately on Check Out, now deferred until after
  // FinalBillModal's payment succeeds.
  const [billFor, setBillFor] = useState(null)
  const completeCheckOutAfterPayment = async (booking) => {
    const id = booking.id
    if (token && booking.petId && booking.serviceRequestStatus === 'checked_in') {
      try {
        const kennelsRes = await getKennelList({ token, status: 'occupied' })
        const match = Array.isArray(kennelsRes?.data)
          ? kennelsRes.data.find((k) => k.current_pet_id === booking.petId)
          : null
        if (!match) {
          alert("Could not find this pet's occupied kennel. Please try again.")
          return
        }
        const response = await checkOutKennel({ token, kennel_id: match.kennel_id })
        if (!response?.success) {
          alert(response?.message || 'Could not check out this pet. Please try again.')
          return
        }
        refreshKennels() // kennel freed
        setSchedule((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: 'Checked Out', serviceRequestStatus: 'checked_out' } : b))
        )
        markProgress(id, 'Completed')
        logAuditEvent({
          role: 'frontdesk',
          actor: userName,
          module: 'Appointments',
          action: 'Checked out booking',
          details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
        })
        refetchBookings()
      } catch (err) {
        alert(err?.message || 'Could not check out this pet. Please try again.')
      }
      return
    }

    setSchedule((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'Checked Out' } : b))
    )
    markProgress(id, 'Completed')
    logAuditEvent({
      role: 'frontdesk',
      actor: userName,
      module: 'Appointments',
      action: 'Checked out booking',
      details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
    })
  }

  const handleCheckOut = async (id) => {
    const booking = schedule.find((b) => b.id === id)
    if (!booking) return

    // A real service request exists and is still open -- settle its bill
    // (even if ₱0, zero scanned extras) before releasing the kennel. Falls
    // straight through to the existing behavior otherwise (demo data, or a
    // booking with no service request at all), unchanged.
    if (token && booking.serviceRequestId && booking.serviceRequestStatus === 'checked_in') {
      setBillFor(booking)
      return
    }

    await completeCheckOutAfterPayment(booking)
  }

  // GAP FIX (flagged by backend): this used to apply the optimistic
  // confirmed state, the audit log entry, and the customer notification
  // unconditionally up front, then silently swallow any backend failure
  // ("Local confirmation already applied; ignore backend sync failure for
  // the demo flow"). That was harmless while confirm could never actually
  // fail -- now that the backend correctly rejects it with a real 409 for
  // an expired/cancelled/already-confirmed booking, the old order would
  // falsely show staff a confirmed booking, log a false audit entry, and
  // tell the customer their booking is confirmed even though it was
  // rejected. Every local effect now only runs after a real success; a
  // real failure surfaces its actual message to staff instead of vanishing.
  const handleConfirm = async (id) => {
    setConfirmingId(id)
    // Confirm can come from the Dashboard (today onward) or Client Bookings
    // (any date), so look in both.
    const booking = schedule.find((b) => b.id === id) || (clientBookings || []).find((b) => b.id === id)
    if (!token) {
      // No backend session (demo login): confirm locally, the same way
      // check-in and check-out already fall back
      setSchedule((prev) => prev.map((b) => (b.id === id ? { ...b, confirmed: true } : b)))
      markProgress(id, 'Confirmed')
      if (booking) {
        logAuditEvent({
          role: 'frontdesk',
          actor: userName,
          module: 'Appointments',
          action: 'Confirmed booking',
          details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
        })
        setPendingAction({ type: 'assign', booking })
      }
      setConfirmingId(null)
      return
    }
    try {
      const response = await confirmBooking({ token, booking_id: id })
      setSchedule((prev) =>
        prev.map((b) => (b.id === id ? {
          ...b,
          confirmed: true,
          // Update immediately so Check-In becomes actionable without
          // waiting for the next list refresh.
          ...(response?.service_request_id ? { serviceRequestId: response.service_request_id, serviceRequestStatus: 'pending' } : {}),
        } : b))
      )
      markProgress(id, 'Confirmed')
      if (booking) {
        logAuditEvent({
          role: 'frontdesk',
          actor: userName,
          module: 'Appointments',
          action: 'Confirmed booking',
          details: `${booking.pet} (${booking.customer}) — ${booking.service}, ${booking.time}`,
        })
        // GAP FIX: the real backend already fires its own booking-confirmed
        // notification to the owner -- this local one only ever reached
        // the frontdesk actor's own browser.
        // Next step after confirming is giving the booking to a staff member
        setPendingAction({ type: 'assign', booking })
      }
      refetchBookings()
    } catch (err) {
      alert(err?.message || 'Could not confirm this booking. Please refresh and try again.')
    } finally {
      setConfirmingId(null)
    }
  }

  // GAP FIX: this used to only write to a local, per-browser store -- the
  // real assigned_staff_name on the booking never changed, so the
  // reassignment was invisible to anyone else (another Frontdesk session,
  // Manager, or the actual attendant/groomer). Real PATCH
  // booking/manage/:id/assign-staff is now wired in; the optimistic local
  // update still gives instant feedback, and refetchBookings() catches the
  // real assigned_staff_name up with server truth right after.
  const handleAssignStaff = (booking, staffName, staffId) => {
    staffAssignmentStore.update((prev) => ({ ...prev, [booking.id]: staffName || null }))
    reassignStaff({ token, booking_id: booking.id, staff_id: staffId || null })
      .then((res) => {
        if (!res?.success) { alert(res?.message || 'Could not update this assignment. Please try again.'); return }
        refetchBookings()
      })
      .catch((err) => alert(err?.message || 'Could not update this assignment. Please try again.'))
    // GAP FIX: the real backend already fires its own staff-assigned
    // notification to the attendant/groomer -- this local one only ever
    // reached the frontdesk actor's own browser.
    logAuditEvent({
      role: 'frontdesk',
      actor: userName,
      module: 'Staff Assignments',
      action: staffName ? 'Assigned staff to booking' : 'Unassigned staff from booking',
      details: `${booking.pet} (${booking.customer})${staffName ? ` → ${staffName}` : ''}`,
    })
  }

  const openAssignment = (booking) => {
    setAssignFocusId(booking.id)
    setActiveTab('Staff Assignments')
  }

  const filtered = schedule.filter(
    (b) =>
      b.customer.toLowerCase().includes(search.toLowerCase()) ||
      b.pet.toLowerCase().includes(search.toLowerCase())
  )
  const appointmentsPerPage = 8
  const totalAppointmentPages = Math.max(1, Math.ceil(filtered.length / appointmentsPerPage))
  const paginatedAppointments = filtered.slice(
    (appointmentPage - 1) * appointmentsPerPage,
    appointmentPage * appointmentsPerPage
  )

  // GAP FIX: while a real fetch is in flight for an authenticated user,
  // fall through to [] instead of the local demo `inventory` -- otherwise
  // fake stock alerts briefly flash before the real catalog loads.
  const effectiveInventory = token ? (inventoryLoading ? [] : (apiInventory || inventory)) : inventory
  const lowStock   = getLowStockItems(effectiveInventory)
  const outOfStock = getOutOfStockItems(effectiveInventory)
  const hasInventoryAlerts = lowStock.length > 0 || outOfStock.length > 0

  const activeNav = activeTab === 'Staff Profile' ? 'Staff' : ['Pet Profile', 'Pet Tracking'].includes(activeTab) ? 'Pet Profiles' : activeTab

  const actionCopy = {
    confirm: {
      title: 'Confirm Booking',
      // GAP FIX, 2026-12-01: confirming has never required payment to be
      // verified first (by design -- a slot is already held the moment a
      // booking is made, confirming doesn't change that), and the booking's
      // own 15-minute payment-proof deadline keeps running after confirm
      // and will auto-release the slot if proof still never comes in. But
      // neither of those is visible to whoever's clicking Confirm, so this
      // warns them explicitly instead of relying on them to have separately
      // checked the Payments tab first.
      message: pendingAction
        ? `Confirm ${pendingAction.booking.pet} (${pendingAction.booking.customer})'s ${pendingAction.booking.service} appointment? This sends a confirmation email to the customer and cannot be undone from here.${pendingAction.booking.paymentStatus !== 'paid' ? ' Payment for this booking has not been verified yet -- check the Payments tab before confirming if you want to be sure the reservation fee actually came through.' : ''}`
        : '',
      confirmText: 'Confirm',
    },
    checkout: {
      title: 'Check Out Pet',
      message: pendingAction ? `Check out ${pendingAction.booking.pet} (${pendingAction.booking.customer}) and release their kennel? Only do this once the pet has actually left.` : '',
      confirmText: 'Check Out',
    },
    assign: {
      title: 'Booking Confirmed',
      message: pendingAction ? `${pendingAction.booking.pet} (${pendingAction.booking.customer})'s booking is confirmed. Assign a staff member to it now?` : '',
      confirmText: 'Assign Staff',
      cancelText: 'Later',
    },
  }

  return (
    <>
    <SidebarLayout
      title={activeTab}
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={() => setActiveTab('Settings')}
      activeNav={activeNav}
      notificationAudiences={['frontdesk']}
      token={token}
      onNotificationNavigate={handleNotificationNavigate}
      navItems={[
        // Grouped by how often Frontdesk uses them: the daily client flow
        // first (confirm → assign → collect payment → answer questions)
        { section: 'Daily', label: 'Dashboard', icon: TAB_ICONS.Dashboard, onClick: () => setActiveTab('Dashboard'), badge: openFoodAlerts.length },
        { section: 'Daily', label: 'Client Bookings', icon: <CalendarCheck size={20} strokeWidth={2} />, onClick: () => setActiveTab('Client Bookings'), badge: (clientBookings || []).filter((b) => b.status === 'Pending').length },
        { section: 'Daily', label: 'Staff Assignments', icon: <ClipboardCheck size={20} strokeWidth={2} />, onClick: () => setActiveTab('Staff Assignments'), badge: (clientBookings || []).filter((b) => b.status === 'Confirmed' && !(staffAssignments[b.id] || b.staff)).length },
        { section: 'Daily', label: 'Waivers', icon: <FileSignature size={20} strokeWidth={2} />, onClick: () => setActiveTab('Waivers'), badge: pendingWaivers },
        { section: 'Daily', label: 'Client Payments', icon: TAB_ICONS.Payments, onClick: () => setActiveTab('Client Payments') },
        { section: 'Daily', label: 'Client Inquiries', icon: <MessageCircleQuestion size={20} strokeWidth={2} />, onClick: () => setActiveTab('Client Inquiries'), badge: unansweredInquiries },
        { section: 'Daily', label: 'Photo Checks', icon: <ShieldCheck size={20} strokeWidth={2} />, onClick: () => setActiveTab('Photo Checks') },
        { section: 'Daily', label: 'SOP Checklist', icon: <ListChecks size={20} strokeWidth={2} />, onClick: () => setActiveTab('SOP Checklist') },
        { section: 'Clients & Facility', label: 'Pet Profiles', icon: <PawPrint size={20} strokeWidth={2} />, onClick: () => { setSelectedPet(null); setActiveTab('Pet Profiles') } },
        { section: 'Clients & Facility', label: 'Kennels', icon: <Warehouse size={20} strokeWidth={2} />, onClick: () => setActiveTab('Kennels') },
        { section: 'Clients & Facility', label: 'Booking Availability', icon: <CalendarClock size={20} strokeWidth={2} />, onClick: () => setActiveTab('Booking Availability') },
        { section: 'Clients & Facility', label: 'Client Feedback', icon: <MessageSquareHeart size={20} strokeWidth={2} />, onClick: () => setActiveTab('Client Feedback') },
        { section: 'Clients & Facility', label: 'Facility Care', icon: <SprayCan size={20} strokeWidth={2} />, onClick: () => setActiveTab('Facility Care') },
        { section: 'Clients & Facility', label: 'Inventory', icon: TAB_ICONS.Inventory, onClick: () => setActiveTab('Inventory') },
        { section: 'Clients & Facility', label: 'Orders', icon: <Package size={20} strokeWidth={2} />, onClick: () => setActiveTab('Orders'), badge: (apiOrders || []).filter((o) => o.status === 'pending').length },
        { section: 'Team & Records', label: 'Staff', icon: TAB_ICONS.Staff, onClick: () => { setSelectedStaff(null); setActiveTab('Staff') } },
        { section: 'Team & Records', label: 'Audit Trail', icon: TAB_ICONS['Audit Trail'], onClick: () => setActiveTab('Audit Trail') },
        { section: 'Team & Records', label: 'Settings', icon: TAB_ICONS.Settings, onClick: () => setActiveTab('Settings') },
      ]}
    >
      <style>{`
        .frontdesk-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .fd-staff-on-duty { margin-bottom: 1.5rem; }
        .fd-staff-on-duty__list { max-height: 360px; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: #b7c8c4 transparent; }
        .fd-staff-on-duty__list::-webkit-scrollbar { width: 8px; height: 8px; }
        .fd-staff-on-duty__list::-webkit-scrollbar-track { background: transparent; }
        .fd-staff-on-duty__list::-webkit-scrollbar-thumb { background: #b7c8c4; border-radius: 999px; }
        .fd-staff-on-duty__list .dashboard-table-wrapper { overflow: visible; }
        .fd-staff-on-duty__list .dashboard-table__head th { position: sticky; top: 0; z-index: 1; background: var(--white); }
        .fd-staff-on-duty__status { margin: 0 0 .75rem; color: var(--text-muted); font-size: .8rem; }
        .frontdesk-search-wrap { display: flex; align-items: center; gap: .5rem; background: var(--white); border: 1px solid var(--border); border-radius: 999px; padding: .45rem .9rem; margin-bottom: 1rem; transition: border-color 0.2s, box-shadow 0.2s; }
        .frontdesk-search-wrap:focus-within { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .frontdesk-search-wrap svg { color: var(--text-muted); flex-shrink: 0; }
        .frontdesk-search { flex: 1; border: none; outline: none; font-size: .88rem; font-family: inherit; background: transparent; color: var(--text); }
        .frontdesk-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; }
        .frontdesk-btn { background: var(--teal); color: var(--white); border: 2px solid transparent; border-radius: 999px; padding: 0.3rem 0.75rem; font-size: 0.75rem; font-weight: 700; text-transform: capitalize; letter-spacing: 0.3px; cursor: pointer; white-space: nowrap; transition: opacity 0.15s; }
        .frontdesk-btn--out { background: #fff; color: #1a6b3c; border: 2px solid #1a6b3c; }
        .frontdesk-btn--basket { background: #e1f3f3; color: #0b3c3f; border: 2px solid #b5dcdc; }
        .frontdesk-btn--done { background: #f0f0f0; color: #aaa; border: 2px solid #ddd; cursor: not-allowed; opacity: 0.65; }
        /* e.g. Check In before the booking is confirmed */
        .frontdesk-btn:disabled:not(.frontdesk-btn--done) { opacity: 0.4; cursor: not-allowed; }
        .frontdesk-service-tag { display: inline-block; padding: 0.35rem 0.75rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.3px; white-space: nowrap; }
        .frontdesk-kennel-tag { display: block; width: fit-content; margin-top: .25rem; padding: .12rem .5rem; border-radius: 6px; background: #e3f2fd; color: #1565c0; font-size: .7rem; font-weight: 700; white-space: nowrap; }

        /* Pet food alerts */
        .fd-food-alerts { display: flex; flex-direction: column; gap: .6rem; }
        .fd-food-alert { display: flex; align-items: center; justify-content: space-between; gap: .75rem; flex-wrap: wrap; padding: .7rem .85rem; border-radius: var(--radius-sm); background: #fff3e0; border-left: 4px solid #ef6c00; }
        .fd-food-alert--done { background: var(--bg); border-left-color: #2e7d32; }
        .fd-food-alert__info { flex: 1; min-width: 220px; font-size: .9rem; color: var(--text); }
        .fd-food-alert__info span { display: block; font-size: .8rem; color: var(--text-light); margin-top: .15rem; }
        .fd-food-alert__done { font-size: .8rem; font-weight: 700; color: #2e7d32; }

        /* Inventory alert styles */
        .inv-alert-list { display: flex; flex-direction: column; gap: 0.5rem; }
        .inv-alert-row { display: flex; align-items: center; gap: 0.85rem; padding: 0.6rem 0.75rem; border-radius: var(--radius-sm); background: var(--bg); border: 1px solid var(--border); }
        .inv-alert-dot { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
        .inv-alert-name { flex: 1; font-size: 0.875rem; color: var(--text); font-weight: 500; }
        .inv-alert-badge { font-size: 0.72rem; font-weight: 700; padding: 0.2rem 0.6rem; border-radius: 999px; letter-spacing: 0.3px; white-space: nowrap; }
        .inv-alert-section-label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: var(--text-muted); margin: 0.75rem 0 0.35rem; padding-left: 0.25rem; grid-column: 1 / -1; }
        .inv-alert-section-label:first-child { margin-top: 0; }
        .inv-alert-list.inv-alert-list--grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem 0.75rem; }

        /* Mini stats grid — bigger graphs, now the only cards in this row */
        .fd-graph-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; align-items: stretch; }
        .fd-graph-card { display: flex; flex-direction: column; }
        .fd-graph-card .dashboard-card__body { flex: 1; display: flex; flex-direction: column; justify-content: center; }
        .fd-activity-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1.5rem; align-items: stretch; }

        /* Today's overview */
        .fd-overview-header { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 1rem; }
        .fd-overview-title { font-size: 0.85rem; color: var(--text-light); font-weight: 500; }
        .fd-overview-rate { font-size: 1.8rem; font-weight: 800; color: var(--teal); }
        .fd-overview-sub { font-size: 0.75rem; color: var(--text-muted); }
        .fd-pie-row { display: flex; align-items: center; gap: 2.25rem; }
        .fd-pie-wrap { display: flex; justify-content: center; flex-shrink: 0; }
        .fd-pie { width: 250px; height: 250px; }
        .fd-legend { flex: 1; display: flex; flex-direction: column; gap: 1.35rem; }
        .fd-legend-row { display: flex; align-items: center; gap: 0.65rem; }
        .fd-legend-dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }
        .fd-legend-label { font-size: 1rem; color: var(--text-light); flex: 1; }
        .fd-legend-count { font-size: 1rem; font-weight: 700; color: var(--text); }

        /* Services breakdown */
        .fd-svc-list { display: flex; flex-direction: column; gap: 1.5rem; }
        .fd-svc-row { display: flex; align-items: center; gap: 0.85rem; }
        .fd-svc-label { width: 120px; flex-shrink: 0; font-size: 0.95rem; font-weight: 600; color: var(--text); }
        .fd-svc-bar-track { flex: 1; height: 32px; background: var(--bg, #f4f6f8); border-radius: 8px; overflow: hidden; }
        .fd-svc-bar-fill { height: 100%; border-radius: 8px; transition: width 0.4s ease; min-width: 4px; }
        .fd-svc-bar-value { width: 84px; flex-shrink: 0; text-align: right; font-size: 0.9rem; font-weight: 700; color: var(--text); white-space: nowrap; }

        /* Recent activity */
        .fd-activity-list { display: flex; flex-direction: column; }
        .fd-activity-item { display: flex; align-items: flex-start; gap: 0.75rem; padding: 0.55rem 0; border-bottom: 1px solid var(--border); }
        .fd-activity-item:last-child { border-bottom: none; }
        .fd-activity-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
        .fd-activity-info { flex: 1; }
        .fd-activity-name { font-size: 0.82rem; font-weight: 600; color: var(--text); }
        .fd-activity-sub { font-size: 0.75rem; color: var(--text-light); }
        .fd-activity-time { font-size: 0.72rem; color: var(--text-muted); white-space: nowrap; }
        .fd-activity-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; padding-top: 1rem; margin-top: 0.5rem; border-top: 1px solid var(--border); }
        .fd-activity-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; transition: all 0.2s ease; }
        .fd-activity-pagination__btn:hover:not(:disabled) { background: rgba(11,60,63,0.06); border-color: var(--teal); }
        .fd-activity-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .fd-activity-pagination__label { font-weight: 600; color: #333; font-size: 0.85rem; min-width: 60px; text-align: center; }


        @media (max-width: 900px) {
          .frontdesk-metrics { grid-template-columns: repeat(2, 1fr); }
          .fd-graph-row { grid-template-columns: 1fr; }
          .fd-activity-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 768px) {
          .frontdesk-metrics { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .fd-pie-row { flex-direction: column; }
          .inv-alert-list.inv-alert-list--grid { grid-template-columns: 1fr; }
          .fd-staff-on-duty__list { max-height: min(45vh, 280px); }
          .fd-staff-on-duty .dashboard-table__head th,
          .fd-staff-on-duty .dashboard-table__body td { padding-left: .4rem; padding-right: .4rem; }
          .fd-staff-on-duty .dashboard-table__body td { font-size: .78rem; }
        }
      `}</style>

      {activeTab === 'Dashboard' && (
        <>
          {/* ── Food supply alerts from Pet Attendants ── */}
          {foodAlerts.length > 0 && (
            <div style={{ marginBottom: '1.5rem' }}>
              <DashboardCard title={`Pet Food Running Low${openFoodAlerts.length ? ` (${openFoodAlerts.length} to call)` : ''}`}>
                <div className="fd-food-alerts">
                  {foodAlertPagination.pageItems.map((alert) => {
                    const days = projectedDaysLeft(alert)
                    return (
                      <div key={alert.petKey} className={`fd-food-alert ${alert.customerNotifiedAt ? 'fd-food-alert--done' : ''}`}>
                        <div className="fd-food-alert__info">
                          <strong>{alert.petName}</strong> — owner {alert.ownerName || 'unknown'}{alert.contactNo ? ` · ${alert.contactNo}` : ''}
                          <span>
                            {alert.foodName ? `${alert.foodName}: ` : ''}~{Math.round(projectedFoodLeft(alert))} g left, {days <= 0 ? 'already out' : `about ${days.toFixed(1)} day(s)`} at {alert.gramsPerDay} g/day · counted by {alert.recordedBy || 'Pet Attendant'}
                          </span>
                        </div>
                        {alert.customerNotifiedAt ? (
                          <span className="fd-food-alert__done">Owner notified ✓</span>
                        ) : (
                          <button
                            type="button"
                            className="frontdesk-btn"
                            onClick={() => {
                              markFoodAlertNotifiedApi({ token, pet_id: alert.petKey })
                                .then(() => {
                                  refetchFoodAlerts()
                                  logAuditEvent({
                                    role: 'frontdesk',
                                    actor: userName,
                                    module: 'Pet Food Alerts',
                                    action: 'Notified owner to restock pet food',
                                    details: `${alert.petName} (${alert.ownerName || 'owner'})`,
                                  })
                                })
                                .catch(() => {})
                            }}
                          >
                            Mark Owner Notified
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
                <TablePagination
                  page={foodAlertPagination.current}
                  totalPages={foodAlertPagination.totalPages}
                  onChange={setFoodAlertPage}
                />
              </DashboardCard>
            </div>
          )}

          {/* ── Metric cards ── */}
          <div className="frontdesk-metrics">
            {/* Checked In – checkbox check icon, green */}
            <MetricCard
              label="Checked In"
              value={checkIns}
              iconColor="green"
              icon={
                <>
                  <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
                  <path d="M7 13l3.5 3.5L17 9" strokeLinecap="round" strokeLinejoin="round" />
                </>
              }
            />
            {/* Completed – arrow-right icon, blue */}
            <MetricCard
              label="Completed"
              value={checkOuts}
              iconColor="blue"
              icon={
                <>
                  <path d="M5 12h14" />
                  <path d="M12 5l7 7-7 7" />
                </>
              }
            />
            {/* Upcoming – calendar icon, yellow */}
            <MetricCard
              label="Upcoming"
              value={upcoming}
              iconColor="yellow"
              icon={
                <>
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <rect x="7" y="13" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="11" y="13" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="15" y="13" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="7" y="17" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="11" y="17" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                  <rect x="15" y="17" width="2" height="2" rx="0.5" fill="currentColor" stroke="none" />
                </>
              }
            />
            <MetricCard
              label="Staff Clocked In Now"
              value={staffOnDutyCount}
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
          </div>

          <div className="fd-staff-on-duty">
            <DashboardCard title={`Staff on Duty (${staffOnDutyCount})`}>
              {staffAttendanceError && staffOnDuty.length > 0 && (
                <p className="fd-staff-on-duty__status" role="status">
                  Attendance refresh failed; showing the last loaded list.
                </p>
              )}
              <div className="fd-staff-on-duty__list" role="region" aria-label="Staff currently on duty" tabIndex={0}>
                <DashboardTable
                  columns={['Name', 'Role', 'Status']}
                  data={staffOnDuty}
                  emptyMessage={
                    staffAttendanceLoading
                      ? 'Loading attendance…'
                      : staffAttendanceError
                        ? staffAttendanceError
                        : token
                          ? 'No staff currently clocked in.'
                          : 'Live attendance is unavailable in demo mode.'
                  }
                  renderRow={(member) => (
                    <>
                      <td>{member.name}</td>
                      <td>{member.role}</td>
                      <td><StatusBadge status={member.status} /></td>
                    </>
                  )}
                />
              </div>
            </DashboardCard>
          </div>

          {/* ── Mini statistics ── */}
          <div className="fd-graph-row">

            {/* Today's Overview */}
            <DashboardCard title="Today's Overview" className="fd-graph-card">
              <div className="fd-overview-header">
                <div>
                  <div className="fd-overview-title">Completion Rate</div>
                  <div className="fd-overview-sub">{total} appointments loaded</div>
                </div>
                <div className="fd-overview-rate">{completionRate}%</div>
              </div>
              <div className="fd-pie-row">
                <div className="fd-pie-wrap">
                  <PieChart segments={statusSegments} />
                </div>
                <div className="fd-legend">
                  {statusSegments.map((seg) => (
                    <div key={seg.label} className="fd-legend-row">
                      <span className="fd-legend-dot" style={{ background: seg.color }} />
                      <span className="fd-legend-label">{seg.label}</span>
                      <span className="fd-legend-count">{seg.count} · {Math.round((seg.count / total) * 100)}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </DashboardCard>

            {/* Services Breakdown */}
            <DashboardCard title="Services Breakdown" className="fd-graph-card">
              <div className="fd-svc-list">
                {serviceBreakdown.map(({ type, count, label, color }) => {
                  const pct = Math.round((count / total) * 100)
                  return (
                    <div key={type} className="fd-svc-row">
                      <span className="fd-svc-label">{label}</span>
                      <div className="fd-svc-bar-track">
                        <div className="fd-svc-bar-fill" style={{ width: `${pct}%`, background: color }} />
                      </div>
                      <span className="fd-svc-bar-value">{count} · {pct}%</span>
                    </div>
                  )
                })}
              </div>
            </DashboardCard>

          </div>

          <div className="fd-activity-row">

            {/* Recent Activity */}
            <DashboardCard title="Recent Activity" className="dashboard-card--fixed-list">
              <div className="fd-activity-list">
                {recentActivity.map((b) => {
                  const cfg = SERVICE_COLORS[b.type] || { color: OTHERS_COLOR, label: b.service }
                  return (
                    <div key={b.id} className="fd-activity-item">
                      <span className="fd-activity-dot" style={{ background: cfg.color }} />
                      <div className="fd-activity-info">
                        <div className="fd-activity-name">{b.pet} — {cfg.label}</div>
                        <div className="fd-activity-sub">{b.customer}</div>
                      </div>
                      <span className="fd-activity-time">{b.time}</span>
                    </div>
                  )
                })}
              </div>
              {totalActivityPages > 1 && (
                <div className="fd-activity-pagination" aria-label="Recent activity pages">
                  <button
                    className="fd-activity-pagination__btn"
                    type="button"
                    disabled={activityPage === 1}
                    onClick={() => setActivityPage((p) => Math.max(1, p - 1))}
                    aria-label="Previous page"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                  </button>
                  <span className="fd-activity-pagination__label">{activityPage} of {totalActivityPages}</span>
                  <button
                    className="fd-activity-pagination__btn"
                    type="button"
                    disabled={activityPage >= totalActivityPages}
                    onClick={() => setActivityPage((p) => Math.min(totalActivityPages, p + 1))}
                    aria-label="Next page"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                  </button>
                </div>
              )}
            </DashboardCard>

            {/* Inventory Alerts — compact so it sits comfortably beside Recent Activity */}
            {hasInventoryAlerts && (
              <DashboardCard title="Inventory Alerts" className="dashboard-card--fixed-list">
                <div className="inv-alert-list inv-alert-list--grid">
                  {outOfStock.length > 0 && (
                    <>
                      <div className="inv-alert-section-label">Out of Stock</div>
                      {outOfStock.map((item) => (
                        <div key={item.id} className="inv-alert-row">
                          <span className="inv-alert-dot" style={{ background: '#dc3545' }} />
                          <span className="inv-alert-name">{item.name}</span>
                          <span className="inv-alert-badge" style={{ background: 'rgba(220,53,69,0.12)', color: '#dc3545' }}>No Stock</span>
                        </div>
                      ))}
                    </>
                  )}
                  {lowStock.length > 0 && (
                    <>
                      <div className="inv-alert-section-label">Low Stock</div>
                      {lowStock.map((item) => (
                        <div key={item.id} className="inv-alert-row">
                          <span className="inv-alert-dot" style={{ background: '#fd7e14' }} />
                          <span className="inv-alert-name">{item.name}</span>
                          <span className="inv-alert-badge" style={{ background: 'rgba(253,126,20,0.12)', color: '#fd7e14' }}>{item.stock} left</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </DashboardCard>
            )}

          </div>

          {/* ── Appointments table ── */}
          <DashboardCard title="Appointments">
            <div className="frontdesk-search-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                className="frontdesk-search"
                type="text"
                placeholder="Search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setAppointmentPage(1)
                }}
              />
            </div>
            <DashboardTable
              columns={['Time', 'Service', 'Pet', 'Customer', 'Status', 'Actions']}
              data={paginatedAppointments}
              renderRow={(item) => (
                <>
                  <td>{item.time}</td>
                  <td>
                    {(() => {
                      const svc = SERVICE_COLORS[item.type] || { color: OTHERS_COLOR, label: item.service }
                      return (
                        <span className="frontdesk-service-tag" style={{ background: `${svc.color}20`, color: svc.color }}>
                          {svc.label}
                        </span>
                      )
                    })()}
                  </td>
                  <td>
                    {item.pet}
                    {item.petId && kennelByPetId[item.petId] != null && (
                      <span className="frontdesk-kennel-tag">Kennel {kennelByPetId[item.petId]}</span>
                    )}
                  </td>
                  <td>{item.customer}</td>
                  <td>
                    {(() => {
                      const statusLabel =
                        item.status === 'Checked Out'
                          ? 'Completed'
                          : item.status === 'Upcoming' && item.confirmed
                          ? 'Confirmed'
                          : item.status
                      // GAP FIX, 2026-12-01: same reason as
                      // FrontdeskBookingsPage.jsx -- plain "Expired" doesn't
                      // tell staff this is specifically a lapsed payment
                      // window, the only reason this status ever occurs.
                      return (
                        <StatusBadge
                          status={statusLabel === 'Expired' ? 'Expired — No Payment Proof' : statusLabel}
                          colorOverride={STATUS_TAG_COLORS[statusLabel]}
                        />
                      )
                    })()}
                  </td>
                  <td>
                    <div className="frontdesk-actions">
                      {/* Upcoming → Confirm + Check In */}
                      {item.status === 'Upcoming' && (() => {
                        // A real booking's own authoritative confirm state (bookingStatus)
                        // takes priority over the local optimistic flag, so the button
                        // reflects reality again after a refetch, not just within-session.
                        const isConfirmed = item.confirmed || item.bookingStatus === 'confirmed'
                        return (
                          <>
                            <button
                              className={`frontdesk-btn ${isConfirmed ? 'frontdesk-btn--done' : ''}`}
                              onClick={() => setPendingAction({ type: 'confirm', booking: item })}
                              disabled={confirmingId === item.id || isConfirmed}
                            >
                              {confirmingId === item.id ? 'Confirming…' : isConfirmed ? 'Confirmed ✓' : 'Confirm'}
                            </button>
                            <button
                              className="frontdesk-btn"
                              onClick={() => setBelongingsFor({ id: item.id, mode: 'checkin' })}
                              disabled={!isConfirmed}
                              title={isConfirmed ? undefined : 'Confirm the booking first'}
                            >
                              Check In
                            </button>
                          </>
                        )
                      })()}
                      {/* Checked In / In Progress → Belongings + Check Out */}
                      {item.status === 'In Progress' && (
                        <>
                          <button
                            className="frontdesk-btn frontdesk-btn--basket"
                            onClick={() => setBelongingsFor({ id: item.id, mode: 'edit' })}
                            title={belongingsMap[item.id]?.items?.length ? `Inside: ${belongingsMap[item.id].items.join(', ')}` : 'View or edit belongings'}
                          >
                            {belongingsMap[item.id]?.basket ? `Basket ${belongingsMap[item.id].basket}` : '+ Belongings'}
                          </button>
                          <button className="frontdesk-btn frontdesk-btn--out" onClick={() => setPendingAction({ type: 'checkout', booking: item })}>Check Out</button>
                        </>
                      )}
                      {/* Checked Out → disabled, no action */}
                      {item.status === 'Checked Out' && (
                        <button className="frontdesk-btn frontdesk-btn--done" disabled>Completed</button>
                      )}
                      {/* Expired → disabled, no action -- the slot already auto-released */}
                      {item.status === 'Expired' && (
                        <button className="frontdesk-btn" disabled>Window Expired</button>
                      )}
                    </div>
                  </td>
                </>
              )}
            />
            {totalAppointmentPages > 1 && (
              <div className="fd-activity-pagination" aria-label="Appointment pages">
                <button
                  className="fd-activity-pagination__btn"
                  type="button"
                  disabled={appointmentPage === 1}
                  onClick={() => setAppointmentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                </button>
                <span className="fd-activity-pagination__label">{appointmentPage} of {totalAppointmentPages}</span>
                <button
                  className="fd-activity-pagination__btn"
                  type="button"
                  disabled={appointmentPage >= totalAppointmentPages}
                  onClick={() => setAppointmentPage((p) => Math.min(totalAppointmentPages, p + 1))}
                  aria-label="Next page"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
                </button>
              </div>
            )}
          </DashboardCard>
        </>
      )}

      {activeTab === 'Inventory' && (
        token && inventoryLoading ? (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>Loading inventory…</p>
        ) : (
        <FrontdeskInventoryPage
          token={token}
          inventory={effectiveInventory}
          onAddInventoryItem={onAddInventoryItem}
          onUpdateInventoryItem={onUpdateInventoryItem}
          focusTarget={focusTarget}
          userName={userName}
        />
        )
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
          showWorkCalendar
          onBack={() => {
            setSelectedStaff(null)
            setActiveTab('Staff')
          }}
        />
      )}

      {activeTab === 'Staff Assignments' && (
        <>
          {bookingsErrorBanner}
          <FrontdeskTaskAssignmentPage
            token={token}
            bookings={clientBookings || []}
            assignments={staffAssignments}
            onAssign={handleAssignStaff}
            focusBookingId={assignFocusId}
            onClearFocus={() => setAssignFocusId(null)}
            onReviewPending={() => setActiveTab('Client Bookings')}
          />
        </>
      )}

      {activeTab === 'Facility Care' && <FacilityCarePage canEdit role={role} userName={userName} token={token} />}

      {activeTab === 'Client Bookings' && (
        <>
          {bookingsErrorBanner}
          <FrontdeskBookingsPage
            bookings={clientBookings || []}
            assignments={staffAssignments}
            confirmingId={confirmingId}
            onConfirm={(booking) => setPendingAction({ type: 'confirm', booking })}
            onAssign={openAssignment}
            userName={userName}
            token={token}
            onBookingChanged={refetchBookings}
            dateFilter={dateFilter}
            onDateFilterChange={setDateFilter}
          />
        </>
      )}

      {activeTab === 'Orders' && (
        <>
          {ordersErrorBanner}
          <FrontdeskOrdersPage orders={apiOrders || []} token={token} onOrdersChanged={refetchOrders} />
        </>
      )}

      {activeTab === 'Client Payments' && <FrontdeskPaymentsPage token={token} userName={userName} />}

      {activeTab === 'SOP Checklist' && <SopChecklistPage sopRole="frontdesk" userName={userName} role="frontdesk" token={token} />}

      {activeTab === 'Kennels' && <KennelsPage token={token} petInfoById={petInfoById} />}
      {activeTab === 'Pet Profiles' && (
        <ManagerPetProfilesPage pets={petList || []} token={token} onPetAdded={refetchPets} onViewPet={(pet) => { setSelectedPet(pet); setActiveTab('Pet Profile') }} />
      )}
      {activeTab === 'Pet Profile' && selectedPet && (
        <ManagerPetProfilePage pet={selectedPet} token={token} onBack={() => { setSelectedPet(null); setActiveTab('Pet Profiles') }} onTrackPet={() => setActiveTab('Pet Tracking')} />
      )}
      {activeTab === 'Pet Tracking' && selectedPet && (
        <PetTrackingPage token={token} pet={selectedPet} onBack={() => setActiveTab('Pet Profile')} />
      )}
      {activeTab === 'Waivers' && (
        <>
          {bookingsErrorBanner}
          <WaiversPage userName={userName} role="frontdesk" token={token} bookings={clientBookings || []} />
        </>
      )}

      {activeTab === 'Booking Availability' && <BookingAvailabilityPage bookings={clientBookings || []} userName={userName} role="frontdesk" token={token} />}

      {activeTab === 'Client Inquiries' && <FrontdeskInquiriesPage userName={userName} token={token} focusTarget={focusTarget} />}

      {activeTab === 'Photo Checks' && <PhotoChecksPage token={token} canEditSettings={false} />}

      {activeTab === 'Client Feedback' && <FrontdeskFeedbackPage token={token} userName={userName} />}

      {activeTab === 'Audit Trail' && <AuditTrailPage canClear={false} />}

      {activeTab === 'Settings' && <InlineSettings token={token} userName={userName} userEmail={userEmail} userPhone={userPhone} userCountry={userCountry} memberSince={memberSince} role={role} onUpdateProfile={onUpdateProfile} />}

      {billFor && (
        <FinalBillModal
          booking={billFor}
          token={token}
          onCancel={() => setBillFor(null)}
          onPaid={() => {
            const booking = billFor
            setBillFor(null)
            completeCheckOutAfterPayment(booking)
          }}
        />
      )}

      {belongingsFor && (() => {
        const booking = schedule.find((b) => b.id === belongingsFor.id)
        if (!booking) return null
        const takenBaskets = schedule
          .filter((b) => b.id !== booking.id && b.status === 'In Progress')
          .map((b) => belongingsMap[b.id]?.basket)
          .filter(Boolean)
        return (
          <BelongingsModal
            booking={booking}
            mode={belongingsFor.mode}
            existing={belongingsMap[booking.id] || null}
            takenBaskets={takenBaskets}
            onCancel={() => setBelongingsFor(null)}
            onSave={(belongings) => {
              if (!token) {
                // No backend session (demo login): keep the record locally so the
                // basket shows as taken for other pets and Edit shows what's inside
                setBelongingsMap((prev) => {
                  const next = { ...prev, [booking.id]: { ...belongings, booking_id: booking.id } }
                  saveDemoBelongings(next)
                  return next
                })
                setBelongingsFor(null)
                if (belongingsFor.mode === 'checkin') handleCheckIn(booking.id)
                return
              }
              saveBelongings({ token, booking_id: booking.id, ...belongings })
                .then((res) => {
                  if (!res?.success) {
                    alert(res?.message || 'Could not save belongings. Please try again.')
                    return
                  }
                  setBelongingsMap((prev) => ({ ...prev, [booking.id]: res.data }))
                  setBelongingsFor(null)
                  if (belongingsFor.mode === 'checkin') handleCheckIn(booking.id)
                })
                .catch((err) => alert(err?.message || 'Could not save belongings. Please try again.'))
            }}
          />
        )
      })()}
    </SidebarLayout>
    <ConfirmModal
      isOpen={Boolean(pendingAction)}
      onClose={() => setPendingAction(null)}
      title={pendingAction ? actionCopy[pendingAction.type].title : ''}
      message={pendingAction ? actionCopy[pendingAction.type].message : ''}
      confirmText={pendingAction ? actionCopy[pendingAction.type].confirmText : 'Confirm'}
      cancelText={pendingAction?.type === 'assign' ? actionCopy.assign.cancelText : 'Cancel'}
      onConfirm={() => {
        if (!pendingAction) return
        const { type, booking } = pendingAction
        setPendingAction(null)
        if (type === 'confirm') handleConfirm(booking.id)
        if (type === 'checkout') handleCheckOut(booking.id)
        if (type === 'assign') openAssignment(booking)
      }}
    />
    </>
  )
}

export default FrontdeskView
