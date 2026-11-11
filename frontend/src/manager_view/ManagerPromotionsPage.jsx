import { useState, useRef, useEffect } from 'react'
import { createPromotion, updatePromotion, archivePromotion as archivePromotionApi, restorePromotion as restorePromotionApi } from '../services/promotionsService.js'
import { FieldError } from '../components/PetFormFields.jsx'
import { useLocalStore } from '../utils/localStore.js'
import {
  fetchStaffPromotions, localPromotionsStore, promoArchiveStore, isPromoArchived, isLocalPromotion, archivePromotion, restorePromotion,
} from '../utils/promotionsStore.js'

const serviceOptions = [
  { key: 'pawlor', label: 'Pet Grooming' },
  { key: 'pawtel', label: 'Pet Hotel' },
  { key: 'daycare', label: 'Pet Daycare' },
  { key: 'pawcademy', label: 'Pet Training' },
  { key: 'vet', label: 'Vet Consultation' },
  { key: 'shop', label: 'Pet Essentials' },
]

const emptyPromotion = {
  image: '',
  alt: '',
  heading: '',
  text: '',
  btnText: '',
  services: [],
}

const APPROVAL_BADGE = {
  pending: { label: 'Pending Owner Approval', bg: '#fff4d6', color: '#8a5d00' },
  approved: { label: 'Approved · Live', bg: '#e6f6e8', color: '#2e7d32' },
  rejected: { label: 'Rejected by Owner', bg: '#ffebee', color: '#c62828' },
}

const formatDate = (iso) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

// Manager and Business Owner manage the same promotions customers see on the
// landing page. 'backend' when the API has promotions, otherwise the local
// copy (see promotionsStore.js). Promos are archived, never deleted, so they
// can be restored later.
const ManagerPromotionsPage = ({ token, userName }) => {
  const [promotions, setPromotions] = useState([])
  const [source, setSource] = useState('local')
  const [section, setSection] = useState('active')
  const archive = useLocalStore(promoArchiveStore)
  const [pageError, setPageError] = useState('')

  // Until the first load finishes, show "Loading" rather than an empty list:
  // when the backend is slow or offline the request can take seconds to fail,
  // and "No active promotions" looked like the landing page's promos were gone
  const [loaded, setLoaded] = useState(false)
  const requestSeq = useRef(0)
  const refetchPromotions = () => {
    const seq = ++requestSeq.current
    fetchStaffPromotions({ token }).then((result) => {
      if (seq !== requestSeq.current) return
      setSource(result.source)
      setPromotions(result.promotions)
      setLoaded(true)
    })
  }
  useEffect(() => {
    refetchPromotions()
    return localPromotionsStore.subscribe(refetchPromotions)
  }, [])

  const activePromotions = promotions.filter((p) => !isPromoArchived(p, archive))
  const archivedPromotions = promotions.filter((p) => isPromoArchived(p, archive))
  const visiblePromotions = section === 'archived' ? archivedPromotions : activePromotions

  const [showModal, setShowModal] = useState(false)
  const [modalMode, setModalMode] = useState('add')
  const [editId, setEditId] = useState(null)
  const [formData, setFormData] = useState({ ...emptyPromotion })

  const [confirm, setConfirm] = useState(null)
  const [modalError, setModalError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const fileInputRef = useRef(null)

  // Downscales + re-encodes as JPEG before embedding as base64 — a raw
  // phone photo can be several MB, which blows past the backend's request
  // size limit on its own. Capping the longest edge and compression quality
  // keeps the encoded payload well under that ceiling.
  const compressImage = (file, maxDimension = 1000, quality = 0.72) =>
    new Promise((resolve, reject) => {
      const img = new Image()
      const objectUrl = URL.createObjectURL(file)
      img.onload = () => {
        URL.revokeObjectURL(objectUrl)
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', quality))
      }
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl)
        reject(new Error('Could not read this image file.'))
      }
      img.src = objectUrl
    })

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setModalError('')
    // URL.createObjectURL alone (the old approach) made a blob: reference
    // that only resolves inside this browser tab — saving that string meant
    // the image "worked" until the tab closed or it was viewed anywhere
    // else, then silently broke. compressImage embeds the actual image as
    // a real, persistent base64 string, same pattern already used for pet
    // photos (MyPetPage.jsx), just resized so it doesn't hit the backend's
    // request size limit.
    compressImage(file)
      .then((dataUrl) => setFormData((prev) => ({ ...prev, image: dataUrl, alt: file.name })))
      .catch((err) => setModalError(err.message))
  }

  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, image: '', alt: '' }))
  }

  const openAddModal = () => {
    setModalMode('add')
    setEditId(null)
    setFormData({ ...emptyPromotion })
    setPageError('')
    setModalError('')
    setFieldErrors({})
    setShowModal(true)
  }

  const openEditModal = (promo) => {
    setModalMode('edit')
    setEditId(promo.promotion_id)
    setFormData({ ...emptyPromotion, ...promo })
    setPageError('')
    setModalError('')
    setFieldErrors({})
    setShowModal(true)
  }

  const closeModal = () => {
    setShowModal(false)
    setFormData({ ...emptyPromotion })
    setPageError('')
    setModalError('')
    setFieldErrors({})
  }

  const toggleService = (key) => {
    setFormData((prev) => {
      const services = prev.services.includes(key)
        ? prev.services.filter((s) => s !== key)
        : [...prev.services, key]
      return { ...prev, services }
    })
  }

  const savePromotion = () => {
    // Validate before checking for a token — otherwise, without one, the
    // button looked entirely dead (no feedback at all) no matter what was
    // typed, since the old `if (!token) return` short-circuited first.
    const errors = {}
    if (!formData.heading.trim()) errors.heading = 'Please enter a heading.'
    if (!formData.text.trim()) errors.text = 'Please enter a description.'
    if (!formData.btnText.trim()) errors.btnText = 'Please enter the button text.'
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }
    setFieldErrors({})
    if (source === 'backend' && !token) {
      setModalError('Could not save — you need an active session to manage promotions.')
      return
    }
    setConfirm({
      type: 'save',
      title: modalMode === 'add' ? 'Add promotion?' : 'Save changes?',
      message: `${modalMode === 'add'
        ? 'Are you sure you want to add this promotion?'
        : 'Are you sure you want to save these changes?'} It will show on the landing page once the Business Owner approves it.`,
      onConfirm: () => {
        const editedId = editId
        const submitted = { ...formData }
        // Local copy (backend has no promotions yet): save straight to it
        if (source === 'local') {
          const saved = modalMode === 'add'
            ? { ...submitted, promotion_id: `local-promo-${Date.now()}` }
            : { ...submitted, promotion_id: editedId }
          localPromotionsStore.update((all) => (modalMode === 'add'
            ? [...all, saved]
            : all.map((p) => (p.promotion_id === editedId ? saved : p))))
          setConfirm(null)
          setShowModal(false)
          setFormData({ ...emptyPromotion })
          return
        }
        const request = modalMode === 'add'
          ? createPromotion({ token, ...formData })
          : updatePromotion({ token, promotion_id: editedId, ...formData })
        // Close both popups immediately on Confirm, rather than waiting on
        // the network. An edit also updates the card on screen right away
        // (optimistic) instead of waiting on the refetch to land — without
        // that, there's a visible gap right after the popups close where
        // the card still shows the old data until the background request
        // finishes, which looks like the save silently failed.
        setConfirm(null)
        setShowModal(false)
        if (modalMode === 'edit') {
          // This page is Manager-only (Business Owner reviews via Approvals
          // instead) -- a Manager's edit always reopens the promo to
          // pending server-side, so reflect that immediately instead of
          // showing the old approval_status until the refetch lands.
          setPromotions((prev) => prev.map((p) => (p.promotion_id === editedId ? { ...p, ...formData, approval_status: 'pending', review_reason: null } : p)))
        }
        setFormData({ ...emptyPromotion })
        request
          .then((res) => {
            if (!res?.success) {
              setPageError(res?.message || 'Could not save this promotion. Please try again.')
              refetchPromotions()
              return
            }
            refetchPromotions()
          })
          .catch((err) => {
            setPageError(err?.message || 'Could not save this promotion. Please try again.')
            refetchPromotions()
          })
      },
    })
  }

  // Archived promos leave the landing page but stay here to restore later.
  // Backend-sourced promos archive/restore via the real API (is_active
  // flag); local-sourced ones (no backend row to carry that flag) keep
  // using the local archive layer, same as before.
  const confirmArchive = (promo) => {
    setConfirm({
      type: 'archive',
      title: 'Archive promotion?',
      message: `"${promo.heading}" will be removed from the landing page. You can bring it back anytime from the Archived tab.`,
      onConfirm: () => {
        setConfirm(null)
        if (source === 'backend' && token) {
          setPromotions((prev) => prev.map((p) => (p.promotion_id === promo.promotion_id ? { ...p, is_active: false } : p)))
          archivePromotionApi({ token, promotion_id: promo.promotion_id })
            .then((res) => {
              if (!res?.success) setPageError(res?.message || 'Could not archive this promotion.')
              // GAP FIX: refetch on success too, not just failure -- an
              // earlier save's own refetch can still be in flight and
              // resolve AFTER this optimistic update, silently reverting it
              // back to "active" with stale data. Refetching here too means
              // the latest real state always wins the race.
              refetchPromotions()
            })
            .catch((err) => { setPageError(err?.message || 'Could not archive this promotion.'); refetchPromotions() })
          return
        }
        archivePromotion(promo, userName)
      },
    })
  }

  const confirmRestore = (promo) => {
    const isApproved = isLocalPromotion(promo) || promo.approval_status === 'approved'
    setConfirm({
      type: 'restore',
      title: 'Restore promotion?',
      message: isApproved
        ? `"${promo.heading}" will show on the landing page again.`
        : `"${promo.heading}" will move back to Active Promotions. It shows on the landing page once the Business Owner approves it.`,
      onConfirm: () => {
        setConfirm(null)
        if (source === 'backend' && token) {
          setPromotions((prev) => prev.map((p) => (p.promotion_id === promo.promotion_id ? { ...p, is_active: true } : p)))
          restorePromotionApi({ token, promotion_id: promo.promotion_id })
            .then((res) => {
              if (!res?.success) setPageError(res?.message || 'Could not restore this promotion.')
              refetchPromotions()
            })
            .catch((err) => { setPageError(err?.message || 'Could not restore this promotion.'); refetchPromotions() })
          return
        }
        restorePromotion(promo)
      },
    })
  }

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
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }
        .promo-page { display: flex; flex-direction: column; gap: 1.5rem; }
        .promo-page__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .promo-page__title { font-size: 1.25rem; font-weight: 700; color: var(--teal); margin: 0; }
        .promo-page__add {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: var(--radius-sm);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }
        .promo-page__add:hover { background: var(--teal-light); }
        .promo-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .promo-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.3s;
        }
        .promo-card:hover { box-shadow: var(--shadow-md); }
        .promo-card__image-wrap { width: 100%; height: 200px; background: linear-gradient(135deg, var(--teal-dark), var(--teal)); overflow: hidden; position: relative; }
        .promo-card__image { width: 100%; height: 100%; object-fit: cover; display: block; }
        .promo-card__body { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.75rem; }
        .promo-card__heading { font-size: 1.15rem; font-weight: 700; color: var(--teal); margin: 0; }
        .promo-card__text { font-size: 0.95rem; color: var(--text-light); line-height: 1.6; }
        .promo-card__btn {
          width: fit-content;
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
        .promo-card__services { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.5rem; }
        .promo-card__tag {
          background: rgba(11,60,63,0.06);
          color: var(--teal);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
        }
        .promo-card__actions { display: flex; gap: 0.5rem; margin-top: auto; padding-top: 1rem; }
        .promo-card__edit, .promo-card__delete {
          flex: 1;
          padding: 0.55rem 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: none;
          transition: all 0.2s;
        }
        .promo-card__edit { background: var(--teal); color: var(--white); }
        .promo-card__edit:hover { background: var(--teal-light); }
        .promo-card__delete { background: #f3efe6; color: #8a6d3b; }
        .promo-card__delete:hover { background: #8a6d3b; color: var(--white); }
        .promo-page__tabs { display: flex; gap: 0.5rem; flex-wrap: wrap; }
        .promo-page__tab { border: 1.5px solid #e3e3e3; background: var(--white); color: var(--text); border-radius: 999px; padding: 0.45rem 1rem; font: inherit; font-size: 0.85rem; font-weight: 700; cursor: pointer; }
        .promo-page__tab--active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .promo-page__empty { color: var(--text-light); font-size: 0.9rem; margin: 0; }
        .promo-card--archived .promo-card__image-wrap { filter: grayscale(0.7); opacity: 0.8; }
        .promo-card__archived-note { font-size: 0.78rem; color: var(--text-light); }
        .promo-form { display: flex; flex-direction: column; gap: 1rem; }
        .promo-form__field { display: flex; flex-direction: column; gap: 0.35rem; }
        .promo-form__label { font-size: 0.85rem; font-weight: 600; color: var(--text-light); }
        .promo-form__input, .promo-form__textarea {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-size: 0.95rem;
          color: var(--text);
          font-family: inherit;
          width: 100%;
        }
        .promo-form__textarea { min-height: 100px; resize: vertical; }
        .promo-form__input:focus, .promo-form__textarea:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .promo-required { color: #e53e3e; margin-left: 0.15rem; }
        .promo-form__file-input { display: none; }
        .promo-form__dropzone {
          position: relative;
          width: 100%;
          height: 140px;
          border-radius: var(--radius-sm);
          border: 2px dashed rgba(11, 60, 63, 0.25);
          background: var(--cream);
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }
        .promo-form__dropzone:hover { border-color: var(--gold); background: #f5f0e8; }
        .promo-form__dropzone-empty {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          color: var(--teal);
          font-size: 0.9rem;
          font-weight: 600;
        }
        .promo-form__dropzone-img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .promo-form__dropzone-actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 0.6rem;
        }
        .promo-form__dropzone-link {
          background: none;
          border: none;
          padding: 0;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--teal);
          cursor: pointer;
          font-family: inherit;
        }
        .promo-form__dropzone-link:hover { text-decoration: underline; }
        .promo-form__dropzone-link--remove { color: #c62828; margin-left: auto; }
        .promo-form__services { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .promo-form__service {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.45rem 0.75rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--cream);
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text);
          transition: all 0.2s;
          user-select: none;
        }
        .promo-form__service--active { background: rgba(201,169,110,0.3); border-color: var(--gold); color: var(--teal-dark); font-weight: 700; }
        .promo-form__actions { display: flex; gap: 0.75rem; margin-top: 0.5rem; }
        .promo-form__save, .promo-form__cancel {
          flex: 1;
          padding: 0.65rem 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: none;
          transition: all 0.2s;
        }
        .promo-form__save { background: var(--gold); color: var(--teal-dark); }
        .promo-form__save:hover { background: var(--gold-light); }
        .promo-form__cancel { background: #f0f0f0; color: var(--text); }
        .promo-form__cancel:hover { background: #e0e0e0; }

        .promo-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
          animation: fadeIn 0.2s ease-out;
        }
        .promo-modal__card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 2rem;
          max-width: 560px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          scrollbar-width: thin;
          scrollbar-color: var(--gold) transparent;
        }
        .promo-modal__card::-webkit-scrollbar { width: 7px; }
        .promo-modal__card::-webkit-scrollbar-track { background: transparent; }
        .promo-modal__card::-webkit-scrollbar-thumb { background-color: var(--gold); border-radius: 999px; }
        .promo-modal__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin: 0 0 0.5rem;
        }
        .promo-modal__text {
          font-size: 0.95rem;
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }
        .promo-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; }
        .promo-modal__btn {
          padding: 0.65rem 1.5rem;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: none;
          transition: all 0.2s;
        }
        .promo-modal__btn--confirm { background: var(--gold); color: var(--teal-dark); }
        .promo-modal__btn--confirm:hover { background: var(--gold-light); }
        .promo-modal__btn--cancel { background: #f0f0f0; color: var(--text); }
        .promo-modal__btn--cancel:hover { background: #e0e0e0; }
        .promo-modal__close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: none;
          border: none;
          color: var(--text-light);
          cursor: pointer;
          padding: 0.25rem;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 768px) {
          .promo-grid { grid-template-columns: 1fr; }
          .promo-page__header { flex-direction: column; align-items: flex-start; }
          .promo-page__add { width: 100%; justify-content: center; }
          .promo-card__body { padding: 1.25rem; }
          .promo-modal { align-items: flex-end; padding: 0; }
          .promo-modal__card {
            max-width: 100%;
            width: 100%;
            border-radius: var(--radius-md) var(--radius-md) 0 0;
            max-height: 90vh;
            padding: 1.5rem 1rem 1.5rem;
          }
          .promo-modal__title { font-size: 1.15rem; }
          .promo-modal__text { font-size: 0.9rem; }
          .promo-form__input, .promo-form__textarea { padding: 0.85rem 1rem; font-size: 1rem; }
          .promo-form__textarea { min-height: 120px; }
          .promo-form__label { font-size: 0.9rem; }
          .promo-form__actions { flex-direction: column; }
          .promo-form__save, .promo-form__cancel { width: 100%; padding: 0.85rem; }
          .promo-form__file { flex-direction: column; align-items: flex-start; }
          .promo-form__file-btn { width: 100%; justify-content: center; padding: 0.75rem; }
          .promo-form__file-preview { height: 160px; }
          .promo-form__service { padding: 0.55rem 0.85rem; font-size: 0.85rem; }
        }
        @media (max-width: 480px) {
          .promo-page { gap: 1rem; }
          .promo-card__image-wrap { height: 160px; }
          .promo-card__heading { font-size: 1.05rem; }
          .promo-card__text { font-size: 0.9rem; }
          .promo-modal__title { font-size: 1.1rem; }
          .promo-form__service { padding: 0.45rem 0.7rem; font-size: 0.8rem; }
        }
      `}</style>

      <div className="promo-page">
        <div className="promo-page__header">
          <h2 className="promo-page__title">{section === 'archived' ? 'Archived Promotions' : 'Latest Promotions'}</h2>
          {section === 'active' && <button className="promo-page__add" onClick={openAddModal}><span>+</span> Add Promotion</button>}
        </div>
        <div className="promo-page__tabs">
          <button type="button" className={`promo-page__tab ${section === 'active' ? 'promo-page__tab--active' : ''}`} onClick={() => setSection('active')}>
            Active{loaded ? ` (${activePromotions.length})` : ''}
          </button>
          <button type="button" className={`promo-page__tab ${section === 'archived' ? 'promo-page__tab--active' : ''}`} onClick={() => setSection('archived')}>
            Archived{loaded ? ` (${archivedPromotions.length})` : ''}
          </button>
        </div>
        {pageError && <p style={{ color: '#c62828', fontSize: '0.9rem', margin: 0 }}>{pageError}</p>}
        {!loaded && <p className="promo-page__empty">Loading promotions…</p>}
        {loaded && visiblePromotions.length === 0 && (
          <p className="promo-page__empty">
            {section === 'archived' ? 'No archived promotions.' : 'No active promotions — the promotions section is hidden on the landing page until one is added or restored.'}
          </p>
        )}

        <div className="promo-grid">
          {visiblePromotions.map((promo, idx) => (
            <div key={promo.promotion_id || idx} className={`promo-card ${section === 'archived' ? 'promo-card--archived' : ''}`}>
              <div className="promo-card__image-wrap">
                <img
                  key={promo.image}
                  className="promo-card__image"
                  src={promo.image}
                  alt={promo.alt}
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </div>
              <div className="promo-card__body">
                {(() => {
                  const status = isLocalPromotion(promo) ? 'approved' : (promo.approval_status || 'approved')
                  const badge = APPROVAL_BADGE[status]
                  return (
                    <span
                      title={promo.review_reason ? `Reason: ${promo.review_reason}` : undefined}
                      style={{ alignSelf: 'flex-start', background: badge.bg, color: badge.color, borderRadius: 999, padding: '.2rem .65rem', fontSize: '.72rem', fontWeight: 700 }}
                    >
                      {badge.label}{promo.review_reason ? ` — ${promo.review_reason}` : ''}
                    </span>
                  )
                })()}
                <h3 className="promo-card__heading">{promo.heading}</h3>
                <p className="promo-card__text">{promo.text}</p>
                <button type="button" className="promo-card__btn">{promo.btnText}</button>
                <div className="promo-card__services">
                  {promo.services.length > 0 ? (
                    promo.services.map((key) => {
                      const svc = serviceOptions.find((s) => s.key === key)
                      return <span key={key} className="promo-card__tag">{svc?.label || key}</span>
                    })
                  ) : (
                    <span className="promo-card__tag">All services</span>
                  )}
                </div>
                {section === 'archived' && (
                  archive[promo.promotion_id] ? (
                    <span className="promo-card__archived-note">
                      Archived {formatDate(archive[promo.promotion_id].archivedAt)} by {archive[promo.promotion_id].archivedBy}
                    </span>
                  ) : promo.updated_at ? (
                    // Backend-sourced: is_active flips but no archived-by is tracked server-side.
                    <span className="promo-card__archived-note">Archived {formatDate(promo.updated_at)}</span>
                  ) : null
                )}
                <div className="promo-card__actions">
                  {section === 'archived' ? (
                    <button type="button" className="promo-card__edit" onClick={() => confirmRestore(promo)}>Restore</button>
                  ) : (
                    <>
                      <button type="button" className="promo-card__edit" onClick={() => openEditModal(promo)}>Edit</button>
                      <button type="button" className="promo-card__delete" onClick={() => confirmArchive(promo)}>Archive</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="promo-modal" onClick={closeModal}>
          <div className="promo-modal__card" onClick={(e) => e.stopPropagation()}>
            <button className="promo-modal__close" onClick={closeModal} aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h3 className="promo-modal__title">{modalMode === 'add' ? 'Add Promotion' : 'Edit Promotion'}</h3>
            <p className="promo-modal__text">
              {modalMode === 'add'
                ? 'Create a new promotion with image, content, and service choices.'
                : 'Update this promotion with image, content, and service choices.'}
            </p>
            <div className="promo-form">
              <div className="promo-form__field">
                <label className="promo-form__label" htmlFor="promo-heading">Heading<span className="promo-required">*</span></label>
                <input
                  id="promo-heading"
                  className="promo-form__input"
                  value={formData.heading}
                  onChange={(e) => { setFormData((p) => ({ ...p, heading: e.target.value })); setFieldErrors((p) => ({ ...p, heading: '' })) }}
                />
                <FieldError message={fieldErrors.heading} />
              </div>
              <div className="promo-form__field">
                <label className="promo-form__label" htmlFor="promo-text">Description<span className="promo-required">*</span></label>
                <textarea
                  id="promo-text"
                  className="promo-form__textarea"
                  value={formData.text}
                  onChange={(e) => { setFormData((p) => ({ ...p, text: e.target.value })); setFieldErrors((p) => ({ ...p, text: '' })) }}
                />
                <FieldError message={fieldErrors.text} />
              </div>
              <div className="promo-form__field">
                <label className="promo-form__label" htmlFor="promo-btn-text">Button Text<span className="promo-required">*</span></label>
                <input
                  id="promo-btn-text"
                  className="promo-form__input"
                  value={formData.btnText}
                  onChange={(e) => { setFormData((p) => ({ ...p, btnText: e.target.value })); setFieldErrors((p) => ({ ...p, btnText: '' })) }}
                />
                <FieldError message={fieldErrors.btnText} />
              </div>
              <div className="promo-form__field">
                <label className="promo-form__label" htmlFor="promo-image">Promotion Image</label>
                <input
                  id="promo-image"
                  type="file"
                  accept="image/*"
                  className="promo-form__file-input"
                  ref={fileInputRef}
                  onChange={handleImageSelect}
                />
                <div
                  className="promo-form__dropzone"
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click() }}
                >
                  {formData.image ? (
                    <img className="promo-form__dropzone-img" src={formData.image} alt="Preview" />
                  ) : (
                    <div className="promo-form__dropzone-empty">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      <span>Upload Picture</span>
                    </div>
                  )}
                </div>
                {formData.image && (
                  <div className="promo-form__dropzone-actions">
                    <button type="button" className="promo-form__dropzone-link" onClick={() => fileInputRef.current?.click()}>
                      Change Picture
                    </button>
                    <button type="button" className="promo-form__dropzone-link promo-form__dropzone-link--remove" onClick={handleRemoveImage}>
                      Remove
                    </button>
                  </div>
                )}
                {modalError && <p style={{ color: '#c62828', fontSize: '0.85rem', margin: '0.5rem 0 0' }}>{modalError}</p>}
              </div>
              <div className="promo-form__field">
                <label className="promo-form__label">Applies to Services</label>
                <div className="promo-form__services">
                  {serviceOptions.map((svc) => (
                    <button
                      key={svc.key}
                      type="button"
                      className={`promo-form__service ${formData.services.includes(svc.key) ? 'promo-form__service--active' : ''}`}
                      onClick={() => toggleService(svc.key)}
                    >
                      {svc.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="promo-form__actions">
                <button type="button" className="promo-form__cancel" onClick={closeModal}>Cancel</button>
                <button type="button" className="promo-form__save" onClick={savePromotion}>
                  {modalMode === 'add' ? 'Save' : 'Update'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {confirm && (
        <div className="promo-modal" onClick={() => setConfirm(null)}>
          <div className="promo-modal__card" onClick={(e) => e.stopPropagation()}>
            <h3 className="promo-modal__title">{confirm.title}</h3>
            <p className="promo-modal__text">{confirm.message}</p>
            <div className="promo-modal__actions">
              <button type="button" className="promo-modal__btn promo-modal__btn--cancel" onClick={() => setConfirm(null)}>Cancel</button>
              <button type="button" className="promo-modal__btn promo-modal__btn--confirm" onClick={confirm.onConfirm}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default ManagerPromotionsPage
