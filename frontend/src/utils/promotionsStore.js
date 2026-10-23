// One source of truth for promotions across the Promotions page, the
// Business Owner's approvals, and the landing page carousel.
//
// The backend's list is used whenever it has promotions. Otherwise (offline,
// or nothing added there yet) a local copy seeded with the same defaults the
// landing page shows is used — so staff can edit exactly what customers see.
// Archiving is a local layer for both, since the backend only has delete.
import { createLocalStore } from './localStore.js'
import { listPromotions } from '../services/promotionsService.js'
import { defaultPromotions } from '../hooks/usePromotions.js'
import { isPromoLive } from './operationsStore.js'

export const localPromotionsStore = createLocalStore(
  'pawsitive_promotions_local',
  () => defaultPromotions.map((p, i) => ({ ...p, promotion_id: `local-promo-${i + 1}` })),
)

// promotion_id → { archivedAt, archivedBy }
export const promoArchiveStore = createLocalStore('pawsitive_promotions_archived', {})

export const isLocalPromotion = (promo) => String(promo?.promotion_id || '').startsWith('local-')

export const isPromoArchived = (promo, archive = promoArchiveStore.get()) => Boolean(archive[promo?.promotion_id])

// Resolves to { source: 'backend' | 'local', promotions } — never rejects
export const fetchPromotions = () => listPromotions()
  .then((res) => (res?.success && Array.isArray(res.data) && res.data.length > 0
    ? { source: 'backend', promotions: res.data }
    : { source: 'local', promotions: localPromotionsStore.get() }))
  .catch(() => ({ source: 'local', promotions: localPromotionsStore.get() }))

// What customers see: approved by the Business Owner and not archived
export const isPromoVisibleToCustomers = (promo, approvals, archive) => isPromoLive(promo, approvals) && !isPromoArchived(promo, archive)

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
