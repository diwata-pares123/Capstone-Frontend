import { useState, useEffect } from 'react'
import { PetIcon, getPetColor, getPetTypeStyle, getPetAge, getPetAgeYears, formatPetWeight } from '../utils/petIcons.jsx'
import { getLatestWeighIn, resolveLatestWeight } from '../services/petCareService.js'

// "2026-10-11" -> "Oct 11, 2026"
const formatShortDate = (iso) => {
  const d = new Date(`${iso}T00:00:00`)
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
import { findPetBooking } from '../utils/bookingStatus.js'
import LiveTrackingSection from '../components/LiveTrackingSection.jsx'
import BackButton from '../components/BackButton.jsx'
import {
  DOG_BREEDS,
  CAT_BREEDS,
  PET_FORM_ERROR_MESSAGES,
  FieldError,
  CustomSelect,
  BirthdatePicker,
} from '../components/PetFormFields.jsx'

const EDITABLE_REQUIRED_FIELDS = ['name', 'breed', 'birthdate', 'sex', 'weight', 'vaccinationRecords', 'dietaryRestrictions', 'allergies', 'medications', 'disability', 'temperament', 'triggers', 'socialPreference', 'compatibility', 'ownerName', 'contactNo']

const PetProfilePage = ({ pet, bookings = [], onBack, onDelete, onUpdatePet, isAuthenticated, userMenuItems, onTrackPet, token }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState(null)
  const [fieldErrors, setFieldErrors] = useState({})
  // GAP FIX: pulled from the real backend now (GET /pet-care/:pet_id/
  // weigh-in), not the local-only petCareStore -- a weigh-in Pawsitive staff
  // record is now visible here on its own, from any device.
  const [weighIn, setWeighIn] = useState(null)
  useEffect(() => {
    if (!token || !pet?.id) return
    getLatestWeighIn({ token, pet_id: pet.id }).then((res) => setWeighIn(res?.success ? res.data : null)).catch(() => {})
  }, [token, pet?.id])

  if (!pet) return null

  const latestWeight = resolveLatestWeight(weighIn, pet)

  const matched = findPetBooking(pet.name, bookings)
  const hasActiveTracking = matched && (matched.status === 'In Progress' || matched.status === 'Completed')
  const trackingPet = hasActiveTracking
    ? {
        ...pet,
        locationStatus: matched.status === 'In Progress'
          ? `${matched.booking.service} — in progress`
          : `${matched.booking.service} — completed`,
        lastUpdated: matched.status === 'In Progress' ? 'just now' : matched.booking.date,
      }
    : pet

  const handleTrackClick = () => {
    if (onTrackPet) {
      onTrackPet(matched?.booking, hasActiveTracking
        ? { locationStatus: trackingPet.locationStatus, lastUpdated: trackingPet.lastUpdated }
        : null)
    }
  }

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true)
  }

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false)
    if (onDelete) {
      const result = await onDelete(pet)
      if (result === false) return
    }
    if (onBack) {
      onBack()
    }
  }

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false)
  }

  const handleStartEdit = () => {
    // Weight may be stored as '25 kg' — the number input needs just 25
    setEditData({ ...pet, weight: latestWeight?.weightKg ?? '' })
    setFieldErrors({})
    setIsEditing(true)
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setEditData(null)
    setFieldErrors({})
  }

  const handleEditImageChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      handleEditFieldChange('image', event.target.result)
    }
    reader.readAsDataURL(file)
  }

  const handleEditFieldChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }))
    setFieldErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  const handleSaveEdit = () => {
    const missingFields = EDITABLE_REQUIRED_FIELDS.filter((field) => !editData[field])
    if (missingFields.length > 0) {
      const errors = {}
      missingFields.forEach((field) => {
        errors[field] = PET_FORM_ERROR_MESSAGES[field] || 'This field is required.'
      })
      setFieldErrors(errors)
      return
    }
    if (!/^\d{11}$/.test(editData.contactNo)) {
      setFieldErrors((prev) => ({ ...prev, contactNo: 'Contact number must be exactly 11 digits.' }))
      return
    }
    const weightChanged = parseFloat(editData.weight) !== parseFloat(pet.weight)
    if (onUpdatePet) {
      onUpdatePet({
        ...editData,
        age: getPetAgeYears(editData.birthdate) ?? editData.age,
        ...(weightChanged ? { weightUpdatedAt: new Date().toISOString().slice(0, 10) } : {}),
      })
    }
    setIsEditing(false)
    setEditData(null)
    setFieldErrors({})
  }

  const display = isEditing ? editData : pet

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
          --danger: #e76f51;
          --danger-dark: #c0532f;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-lg: 24px;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .petprofile-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          color: var(--text);
        }

        .petprofile-hero {
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .petprofile-hero__actions {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          display: flex;
          gap: 0.6rem;
          z-index: 2;
        }

        .petprofile-hero__action {
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.3);
          color: var(--white);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .petprofile-hero__action:hover {
          background: rgba(255,255,255,0.22);
        }

        .petprofile-hero__action--delete {
          background: rgba(229,62,62,0.2);
          border-color: rgba(229,62,62,0.5);
          color: #ffd2d2;
        }

        .petprofile-hero__action--delete:hover {
          background: #e53e3e;
          color: var(--white);
          border-color: #e53e3e;
        }

        .petprofile-hero__action--cancel {
          background: rgba(255,255,255,0.12);
        }

        .petprofile-hero__action--save {
          background: var(--gold);
          border-color: var(--gold);
          color: var(--teal-dark);
          font-weight: 700;
        }

        .petprofile-hero__action--save:hover {
          background: #d4b87e;
        }

        .petprofile-hero__content {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .petprofile-hero__image {
          position: relative;
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: var(--white);
          border: 4px solid rgba(255,255,255,0.3);
          flex-shrink: 0;
        }

        .petprofile-hero__image-inner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
        }

        .petprofile-hero__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .petprofile-hero__image-edit {
          position: absolute;
          bottom: -4px;
          right: -4px;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--gold);
          color: var(--teal-dark);
          border: 2px solid var(--white);
          cursor: pointer;
          transition: background 0.2s ease;
          box-shadow: 0 2px 6px rgba(0,0,0,0.25);
        }

        .petprofile-hero__image-edit:hover {
          background: #d4b87e;
        }

        .petprofile-hero__image-edit input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
        }

        .petprofile-hero__info {
          flex: 0 1 auto;
          min-width: 180px;
        }

        .petprofile-hero__title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .petprofile-hero__breed {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.85);
          margin-bottom: 0.5rem;
        }

        .petprofile-hero__id {
          font-size: 1rem;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
        }

        .petprofile-hero__qr {
          width: 100px;
          height: 100px;
          border-radius: var(--radius-sm);
          background: var(--white);
          border: 1px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
        }

        .petprofile-hero__qr img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .petprofile-hero__qr-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: repeating-linear-gradient(
            45deg,
            #f8f8f8,
            #f8f8f8 4px,
            #eeeeee 4px,
            #eeeeee 8px
          );
          color: var(--text-muted);
        }

        .petprofile-hero__qr-placeholder svg {
          width: 40px;
          height: 40px;
          opacity: 0.5;
        }

        .petprofile-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
        }

        .petprofile-content {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          animation: slideUp 0.3s ease-out;
        }

        .petprofile-section {
          padding: 2rem;
          border-bottom: 1px solid #e0e0e0;
        }

        .petprofile-section:last-child {
          border-bottom: none;
        }

        .petprofile-section__title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 2px solid var(--gold);
        }

        .petprofile-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .petprofile-item {
          display: flex;
          flex-direction: column;
        }

        .petprofile-item__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.4rem;
        }

        .petprofile-item__value {
          font-size: 1rem;
          color: var(--text);
          font-weight: 500;
        }

        .petprofile-item__hint {
          font-size: 0.8rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .petprofile-item__input {
          padding: 0.55rem 0.7rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm, 10px);
          font-family: inherit;
          font-size: 0.9rem;
          color: var(--text);
          background-color: #fff;
          transition: all 0.2s ease;
        }

        .petprofile-item__input:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1);
        }

        .petprofile-item.has-error .petprofile-item__label {
          color: #e53e3e;
        }

        .petprofile-item.has-error .petprofile-item__input,
        .petprofile-item.has-error .custom-select__trigger,
        .petprofile-item.has-error .birthdate-select__trigger {
          border-color: #e53e3e;
          background-color: #fff5f5;
        }

        .petprofile-hero__name-input {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
          padding: 0.3rem 0.6rem;
          border-radius: var(--radius-sm, 10px);
          border: 1px solid rgba(255,255,255,0.4);
          background: rgba(255,255,255,0.12);
          color: var(--white);
          font-family: inherit;
          width: 100%;
        }

        .petprofile-hero__name-input::placeholder {
          color: rgba(255,255,255,0.6);
        }

        .petprofile-hero__name-input.has-error {
          border-color: #ffb4a8;
          background: rgba(231,111,81,0.25);
        }

        .petprofile-hero__name-input:focus {
          outline: none;
          border-color: var(--gold);
        }

        .pet-form-field-error {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: #e53e3e;
          font-size: 0.8rem;
          font-weight: 600;
          margin-top: 0.4rem;
        }

        .pet-form-field-error-icon {
          width: 14px;
          height: 14px;
          flex-shrink: 0;
        }

        /* Custom Breed Dropdown */
        .custom-select {
          position: relative;
        }

        .custom-select__trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.55rem 0.7rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm, 10px);
          font-family: inherit;
          font-size: 0.9rem;
          color: var(--text);
          background-color: #fff;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .custom-select__trigger:hover {
          border-color: var(--gold);
        }

        .custom-select__trigger--open {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1);
        }

        .custom-select__placeholder {
          color: #9aa0a6;
        }

        .custom-select__chevron {
          flex-shrink: 0;
          color: var(--teal);
          transition: transform 0.2s ease;
        }

        .custom-select__trigger--open .custom-select__chevron {
          transform: rotate(180deg);
        }

        .custom-select__menu {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          right: 0;
          z-index: 20;
          margin: 0;
          padding: 0.4rem;
          list-style: none;
          max-height: 260px;
          overflow-y: auto;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: 0 12px 28px rgba(11, 60, 63, 0.18);
          border: 1px solid rgba(11, 60, 63, 0.08);
          animation: petSelectMenuOpen 0.15s ease-out;
          scrollbar-width: thin;
          scrollbar-color: var(--gold) transparent;
        }

        @keyframes petSelectMenuOpen {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .custom-select__menu::-webkit-scrollbar {
          width: 7px;
        }

        .custom-select__menu::-webkit-scrollbar-track {
          background: transparent;
        }

        .custom-select__menu::-webkit-scrollbar-thumb {
          background-color: var(--gold);
          border-radius: 999px;
        }

        .custom-select__option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.55rem 0.7rem;
          border-radius: var(--radius-sm, 10px);
          font-size: 0.88rem;
          color: var(--text);
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .custom-select__option--placeholder {
          color: #9aa0a6;
          font-style: italic;
        }

        .custom-select__option:hover {
          background: rgba(201, 169, 110, 0.14);
          color: var(--teal-dark);
        }

        .custom-select__option--selected {
          background: var(--teal);
          color: var(--white);
          font-weight: 600;
        }

        .custom-select__option--selected:hover {
          background: var(--teal-light);
          color: var(--white);
        }

        .custom-select__check {
          flex-shrink: 0;
        }

        /* Custom Birthdate Picker */
        .birthdate-select {
          position: relative;
        }

        .birthdate-select__trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.55rem 0.7rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm, 10px);
          font-family: inherit;
          font-size: 0.9rem;
          color: var(--text);
          background-color: #fff;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .birthdate-select__trigger:hover {
          border-color: var(--gold);
        }

        .birthdate-select__trigger--open {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1);
        }

        .birthdate-select__placeholder {
          color: #9aa0a6;
        }

        .birthdate-select__icon {
          flex-shrink: 0;
          color: var(--teal);
        }

        .birthdate-select__panel {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          z-index: 20;
          width: 280px;
          padding: 0.85rem;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: 0 12px 28px rgba(11, 60, 63, 0.18);
          border: 1px solid rgba(11, 60, 63, 0.08);
          animation: petSelectMenuOpen 0.15s ease-out;
        }

        .birthdate-select__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.6rem;
        }

        .birthdate-select__nav {
          background: none;
          border: none;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal);
          cursor: pointer;
          transition: background 0.15s ease;
        }

        .birthdate-select__nav:hover:not(:disabled) {
          background: rgba(201, 169, 110, 0.14);
        }

        .birthdate-select__nav:disabled {
          color: #cfcfcf;
          cursor: not-allowed;
        }

        .birthdate-select__label {
          background: none;
          border: none;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--teal-dark);
          cursor: pointer;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
          transition: background 0.15s ease;
        }

        .birthdate-select__label:hover {
          background: rgba(201, 169, 110, 0.14);
        }

        .birthdate-select__weekdays {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          margin-bottom: 0.25rem;
        }

        .birthdate-select__weekdays span {
          text-align: center;
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--text-light);
        }

        .birthdate-select__grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 2px;
        }

        .birthdate-select__day {
          aspect-ratio: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          background: none;
          border: none;
          border-radius: 50%;
          font-size: 0.82rem;
          color: var(--text);
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .birthdate-select__day--empty {
          cursor: default;
        }

        .birthdate-select__day:hover:not(:disabled):not(.birthdate-select__day--empty) {
          background: rgba(201, 169, 110, 0.18);
        }

        .birthdate-select__day--today {
          font-weight: 700;
          color: var(--gold);
        }

        .birthdate-select__day--selected {
          background: var(--teal);
          color: var(--white);
          font-weight: 700;
        }

        .birthdate-select__day--selected:hover {
          background: var(--teal-light);
        }

        .birthdate-select__day--disabled {
          color: #d8d8d8;
          cursor: not-allowed;
        }

        .birthdate-select__years {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.35rem;
          max-height: 220px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: var(--gold) transparent;
        }

        .birthdate-select__years::-webkit-scrollbar {
          width: 7px;
        }

        .birthdate-select__years::-webkit-scrollbar-track {
          background: transparent;
        }

        .birthdate-select__years::-webkit-scrollbar-thumb {
          background-color: var(--gold);
          border-radius: 999px;
        }

        .birthdate-select__year {
          padding: 0.5rem 0.4rem;
          background: none;
          border: 1px solid transparent;
          border-radius: var(--radius-sm, 10px);
          font-size: 0.85rem;
          color: var(--text);
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .birthdate-select__year:hover {
          border-color: var(--gold);
          background: rgba(201, 169, 110, 0.1);
        }

        .birthdate-select__year--selected {
          background: var(--teal);
          color: var(--white);
          font-weight: 700;
        }

        /* Delete Confirmation Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease-out;
        }

        .delete-confirm-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          max-width: 420px;
          width: 90%;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease-out;
          text-align: center;
          font-family: 'Poppins', sans-serif;
        }

        .delete-confirm-modal__icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 1rem;
          border-radius: 50%;
          background: rgba(231,111,81,0.1);
          color: var(--danger);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .delete-confirm-modal__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .delete-confirm-modal__text {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .delete-confirm-modal__text strong {
          color: var(--text);
        }

        .delete-confirm-modal__actions {
          display: flex;
          gap: 0.75rem;
        }

        .modal-btn {
          flex: 1;
          padding: 0.75rem;
          border-radius: 999px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
          font-family: inherit;
        }

        .modal-btn--danger {
          background: var(--danger);
          color: var(--white);
        }

        .modal-btn--danger:hover {
          background: var(--danger-dark);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(231,111,81,0.4);
        }

        .modal-btn--secondary {
          background: #f0f0f0;
          color: var(--text);
        }

        .modal-btn--secondary:hover {
          background: #e0e0e0;
        }

        @media (max-width: 768px) {
          .petprofile-grid {
            grid-template-columns: 1fr;
          }
          .petprofile-hero__content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          .petprofile-hero__image {
            width: 100px;
            height: 100px;
          }
          .petprofile-hero__qr {
            width: 80px;
            height: 80px;
          }
          .petprofile-hero__title {
            font-size: 2rem;
          }
          .petprofile-container {
            padding: 1rem;
          }
          .petprofile-section {
            padding: 1.5rem;
          }
          .petprofile-hero__action span {
            display: none;
          }
        }
      `}</style>

      <div className="petprofile-page">
        <div className="petprofile-hero">
          <BackButton onClick={onBack} />
          <div className="petprofile-hero__actions">
            {isEditing ? (
              <>
                <button className="petprofile-hero__action petprofile-hero__action--cancel" onClick={handleCancelEdit}>
                  <span>Cancel</span>
                </button>
                <button className="petprofile-hero__action petprofile-hero__action--save" onClick={handleSaveEdit}>
                  <span>Save</span>
                </button>
              </>
            ) : (
              <>
                <button className="petprofile-hero__action" onClick={handleStartEdit}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z" />
                  </svg>
                  <span>Edit</span>
                </button>
                <button className="petprofile-hero__action petprofile-hero__action--delete" onClick={handleDeleteClick}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                  <span>Delete</span>
                </button>
              </>
            )}
          </div>
          <div className="petprofile-hero__content">
            <div
              className={`petprofile-hero__image${isEditing ? ' petprofile-hero__image--editable' : ''}`}
              style={display.image ? { background: pet.color || getPetColor(pet.id || pet.name) } : getPetTypeStyle(pet.type)}
            >
              <div className="petprofile-hero__image-inner">
                {display.image ? (
                  <img src={display.image} alt={pet.name} />
                ) : (
                  <PetIcon type={pet.type} breed={pet.breed} size={48} />
                )}
              </div>
              {isEditing && (
                <label className="petprofile-hero__image-edit" htmlFor="petprofile-image-input">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  <input
                    id="petprofile-image-input"
                    type="file"
                    accept="image/*"
                    onChange={handleEditImageChange}
                  />
                </label>
              )}
            </div>
            <div className="petprofile-hero__info">
              {isEditing ? (
                <>
                  <input
                    type="text"
                    className={`petprofile-hero__name-input${fieldErrors.name ? ' has-error' : ''}`}
                    value={display.name}
                    onChange={(e) => handleEditFieldChange('name', e.target.value)}
                    placeholder="Pet name"
                  />
                  <FieldError message={fieldErrors.name} />
                </>
              ) : (
                <h1 className="petprofile-hero__title">{pet.name}</h1>
              )}
              <p className="petprofile-hero__breed">Breed: {display.breed || '—'}</p>
              <p className="petprofile-hero__id">ID: {pet.id}</p>
            </div>
            <div className="petprofile-hero__qr">
              {pet.qrCode ? (
                <img src={pet.qrCode} alt="QR Code" />
              ) : (
                <div className="petprofile-hero__qr-placeholder">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="petprofile-container">
          <div className="petprofile-content">
            {/* Live Tracking */}
            <LiveTrackingSection pet={trackingPet} onTrack={handleTrackClick} />

            {/* Basic Information */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Basic Information</h2>
              <div className="petprofile-grid">
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Pet ID</span>
                  <span className="petprofile-item__value">{pet.id}</span>
                </div>
                <div className={`petprofile-item${fieldErrors.breed ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Breed</span>
                  {isEditing ? (
                    <CustomSelect
                      value={display.breed}
                      options={pet.type === 'Dog' ? DOG_BREEDS : CAT_BREEDS}
                      onChange={(breed) => handleEditFieldChange('breed', breed)}
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.breed}</span>
                  )}
                  <FieldError message={fieldErrors.breed} />
                </div>
                <div className={`petprofile-item${fieldErrors.birthdate ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Birthdate</span>
                  {isEditing ? (
                    <BirthdatePicker
                      value={display.birthdate}
                      onChange={(date) => handleEditFieldChange('birthdate', date)}
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.birthdate}</span>
                  )}
                  <FieldError message={fieldErrors.birthdate} />
                </div>
                <div className="petprofile-item">
                  <span className="petprofile-item__label">Age</span>
                  {/* Always worked out from the birthdate, so it never goes stale */}
                  <span className="petprofile-item__value">{getPetAge(display)}</span>
                  {isEditing && <span className="petprofile-item__hint">Updates automatically from the birthdate</span>}
                </div>
                <div className={`petprofile-item${fieldErrors.sex ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Sex</span>
                  {isEditing ? (
                    <CustomSelect
                      value={display.sex}
                      options={['Male', 'Female']}
                      placeholder="Select"
                      onChange={(sex) => handleEditFieldChange('sex', sex)}
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.sex}</span>
                  )}
                  <FieldError message={fieldErrors.sex} />
                </div>
                <div className={`petprofile-item${fieldErrors.weight ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Weight</span>
                  {isEditing ? (
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      className="petprofile-item__input"
                      value={display.weight}
                      onChange={(e) => handleEditFieldChange('weight', e.target.value)}
                      placeholder="e.g., 8.5"
                    />
                  ) : (
                    <span className="petprofile-item__value">
                      {latestWeight ? formatPetWeight(latestWeight.weightKg) : formatPetWeight(pet.weight)}
                      {latestWeight?.recordedAt && (
                        <span className="petprofile-item__hint">
                          {' '}· as of {formatShortDate(String(latestWeight.recordedAt).slice(0, 10))}
                          {latestWeight.source === 'staff' ? ' (weighed at Pawsitive)' : ''}
                        </span>
                      )}
                    </span>
                  )}
                  <FieldError message={fieldErrors.weight} />
                </div>
              </div>
            </div>

            {/* Health Information */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Health Information</h2>
              <div className="petprofile-grid">
                <div className={`petprofile-item${fieldErrors.vaccinationRecords ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Vaccination Records</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.vaccinationRecords}
                      onChange={(e) => handleEditFieldChange('vaccinationRecords', e.target.value)}
                      placeholder="e.g., None"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.vaccinationRecords}</span>
                  )}
                  <FieldError message={fieldErrors.vaccinationRecords} />
                </div>
                <div className={`petprofile-item${fieldErrors.dietaryRestrictions ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Dietary Restrictions</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.dietaryRestrictions}
                      onChange={(e) => handleEditFieldChange('dietaryRestrictions', e.target.value)}
                      placeholder="e.g., None"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.dietaryRestrictions}</span>
                  )}
                  <FieldError message={fieldErrors.dietaryRestrictions} />
                </div>
                <div className={`petprofile-item${fieldErrors.allergies ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Allergies</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.allergies}
                      onChange={(e) => handleEditFieldChange('allergies', e.target.value)}
                      placeholder="e.g., None"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.allergies}</span>
                  )}
                  <FieldError message={fieldErrors.allergies} />
                </div>
                <div className={`petprofile-item${fieldErrors.medications ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Medications</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.medications}
                      onChange={(e) => handleEditFieldChange('medications', e.target.value)}
                      placeholder="e.g., Vitamins"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.medications}</span>
                  )}
                  <FieldError message={fieldErrors.medications} />
                </div>
                <div className={`petprofile-item${fieldErrors.disability ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Disability</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.disability}
                      onChange={(e) => handleEditFieldChange('disability', e.target.value)}
                      placeholder="e.g., None"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.disability || 'None'}</span>
                  )}
                  <FieldError message={fieldErrors.disability} />
                </div>
              </div>
            </div>

            {/* Behavioral Information */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Behavioral Information</h2>
              <div className="petprofile-grid">
                <div className={`petprofile-item${fieldErrors.temperament ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Temperament</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.temperament}
                      onChange={(e) => handleEditFieldChange('temperament', e.target.value)}
                      placeholder="e.g., Amicable"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.temperament}</span>
                  )}
                  <FieldError message={fieldErrors.temperament} />
                </div>
                <div className={`petprofile-item${fieldErrors.triggers ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Triggers</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.triggers}
                      onChange={(e) => handleEditFieldChange('triggers', e.target.value)}
                      placeholder="e.g., Loud Noise"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.triggers}</span>
                  )}
                  <FieldError message={fieldErrors.triggers} />
                </div>
                <div className={`petprofile-item${fieldErrors.socialPreference ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Social Preference</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.socialPreference}
                      onChange={(e) => handleEditFieldChange('socialPreference', e.target.value)}
                      placeholder="e.g., Solo"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.socialPreference}</span>
                  )}
                  <FieldError message={fieldErrors.socialPreference} />
                </div>
                <div className={`petprofile-item${fieldErrors.compatibility ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Compatibility</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.compatibility}
                      onChange={(e) => handleEditFieldChange('compatibility', e.target.value)}
                      placeholder="e.g., Dogs"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.compatibility}</span>
                  )}
                  <FieldError message={fieldErrors.compatibility} />
                </div>
              </div>
            </div>

            {/* Owner Contact */}
            <div className="petprofile-section">
              <h2 className="petprofile-section__title">Owner Information</h2>
              <div className="petprofile-grid">
                <div className={`petprofile-item${fieldErrors.ownerName ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Owner Name</span>
                  {isEditing ? (
                    <input
                      type="text"
                      className="petprofile-item__input"
                      value={display.ownerName}
                      onChange={(e) => handleEditFieldChange('ownerName', e.target.value)}
                      placeholder="e.g., Paolo De Jesus"
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.ownerName}</span>
                  )}
                  <FieldError message={fieldErrors.ownerName} />
                </div>
                <div className={`petprofile-item${fieldErrors.contactNo ? ' has-error' : ''}`}>
                  <span className="petprofile-item__label">Contact Number</span>
                  {isEditing ? (
                    <input
                      type="tel"
                      className="petprofile-item__input"
                      value={display.contactNo}
                      onChange={(e) => handleEditFieldChange('contactNo', e.target.value.replace(/\D/g, '').slice(0, 11))}
                      placeholder="e.g., 09123456789"
                      maxLength={11}
                    />
                  ) : (
                    <span className="petprofile-item__value">{pet.contactNo}</span>
                  )}
                  <FieldError message={fieldErrors.contactNo} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay" onClick={handleCancelDelete}>
          <div className="delete-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="delete-confirm-modal__icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                <path d="M10 11v6" />
                <path d="M14 11v6" />
              </svg>
            </div>
            <h3 className="delete-confirm-modal__title">Delete this profile?</h3>
            <p className="delete-confirm-modal__text">
              Are you sure you want to delete <strong>{pet.name}</strong>'s profile? This action cannot be undone.
            </p>
            <div className="delete-confirm-modal__actions">
              <button className="modal-btn modal-btn--secondary" onClick={handleCancelDelete}>Cancel</button>
              <button className="modal-btn modal-btn--danger" onClick={handleConfirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default PetProfilePage
