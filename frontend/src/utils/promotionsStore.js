// One source of truth for promotions across the Promotions page, the
// Business Owner's approvals, and the landing page carousel.
//
// The backend's list is used whenever it has promotions. Otherwise (offline,
// or nothing added there yet) a local copy seeded with the same defaults the
// landing page shows is used — so staff can edit exactly what customers see.
//
// GAP FIX: archiving used to be a local-only layer for both sources, since
// the backend only had delete. Real PATCH .../archive and .../restore now
// exist (confirmed live: archive sets is_active: false and the promotion
// drops out of the public /promotions list immediately; restore reverses
// it) -- promoArchiveStore stays only as the fallback for the local-seeded
// source, which has no backend row to carry an is_active flag at all.
import { createLocalStore } from './localStore.js'
import { listPromotions, listAllPromotions } from '../services/promotionsService.js'
import { defaultPromotions } from '../hooks/usePromotions.js'

export const localPromotionsStore = createLocalStore(
  'pawsitive_promotions_local',
  () => defaultPromotions.map((p, i) => ({ ...p, promotion_id: `local-promo-${i + 1}` })),
)

// promotion_id → { archivedAt, archivedBy } -- local-source fallback only
export const promoArchiveStore = createLocalStore('pawsitive_promotions_archived', {})

export const isLocalPromotion = (promo) => String(promo?.promotion_id || '').startsWith('local-')

// Backend-sourced promos carry their own is_active; local-sourced ones have
// no such field at all, so they fall back to the local archive layer.
export const isPromoArchived = (promo, archive = promoArchiveStore.get()) =>
  (typeof promo?.is_active === 'boolean' ? !promo.is_active : false) || Boolean(archive[promo?.promotion_id])

// The backend's promotions table only holds test data ("Mechanics Test
// Promo", "E2E Promo …", etc.). The real promos are the 4 built-in ones the
// client posted on their social media (defaultPromotions), so every page --
// landing carousel, Manager Promotions, Owner Approvals -- uses the local
// copy for now. Flip to false once real promos are entered in the backend.
export const USE_LOCAL_PROMOTIONS = true

const localResult = () => Promise.resolve({ source: 'local', promotions: localPromotionsStore.get() })

// Resolves to { source: 'backend' | 'local', promotions } — never rejects.
// Public list only (excludes archived) -- used by the landing page.
export const fetchPromotions = () => (USE_LOCAL_PROMOTIONS ? localResult() : listPromotions()
  .then((res) => (res?.success && Array.isArray(res.data) && res.data.length > 0
    ? { source: 'backend', promotions: res.data }
    : { source: 'local', promotions: localPromotionsStore.get() }))
  .catch(() => ({ source: 'local', promotions: localPromotionsStore.get() })))

// Staff-only variant (includes archived) -- used by the Promotions management
// page so the Archived tab actually has something to show for backend-sourced
// promos. Falls back the same way fetchPromotions does when there's no token
// or the backend has nothing yet.
export const fetchStaffPromotions = ({ token }) => {
  if (!token || USE_LOCAL_PROMOTIONS) return fetchPromotions()
  return listAllPromotions({ token })
    .then((res) => (res?.success && Array.isArray(res.data) && res.data.length > 0
      ? { source: 'backend', promotions: res.data }
      : { source: 'local', promotions: localPromotionsStore.get() }))
    .catch(() => ({ source: 'local', promotions: localPromotionsStore.get() }))
}

// What customers see: approved by the Business Owner (real approval_status
// from the backend now) and not archived. Local-sourced promos (pure
// fallback, no backend row at all, so no approval_status to read) have no
// review step -- they're the hardcoded defaults and are always visible.
export const isPromoVisibleToCustomers = (promo, archive) =>
  (isLocalPromotion(promo) || promo.approval_status === 'approved') && !isPromoArchived(promo, archive)

// Local-source fallback only -- backend-sourced promos archive/restore via
// the real API directly (see ManagerPromotionsPage.jsx).
export const archivePromotion = (promo, archivedBy) => {
  promoArchiveStore.update((all) => ({ ...all, [promo.promotion_id]: { archivedAt: new Date().toISOString(), archivedBy: archivedBy || 'Manager' } }))
}

export const restorePromotion = (promo) => {
  promoArchiveStore.update((all) => {
    const next = { ...all }
    delete next[promo.promotion_id]
    return next
  })
}
