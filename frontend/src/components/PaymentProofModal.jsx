import { useState, useRef } from 'react'
import { uploadPaymentProof } from '../services/paymentsService.js'
import { FieldError } from './PetFormFields.jsx'

// Same downscale-then-JPEG pattern already used for Promotions images and
// pet photos -- a raw phone screenshot can be several MB, well past the
// backend's request size limit, so this keeps the encoded payload small.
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

const dataUrlToBase64 = (dataUrl) => {
  const [header, base64] = dataUrl.split(',')
  const mime_type = header.match(/data:(.*?);base64/)?.[1] || 'image/jpeg'
  return { base64, mime_type }
}

// Deterministic pseudo-QR pattern -- NOT a real scannable code. Placeholder
// only, until the business provides their actual GCash QR image to swap in.
const PLACEHOLDER_QR_CELLS = (() => {
  const size = 11
  let seed = 42
  const rand = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff }
  const cells = []
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const isFinder = (row < 3 && col < 3) || (row < 3 && col >= size - 3) || (row >= size - 3 && col < 3)
      if (isFinder || rand() > 0.52) cells.push({ row, col })
    }
  }
  return cells
})()

const PlaceholderQrCode = () => (
  <svg viewBox="0 0 110 110" width="120" height="120" role="img" aria-label="Sample QR code placeholder">
    <rect width="110" height="110" fill="#ffffff" />
    {PLACEHOLDER_QR_CELLS.map(({ row, col }) => (
      <rect key={`${row}-${col}`} x={col * 10} y={row * 10} width="10" height="10" fill="#0b3c3f" />
    ))}
  </svg>
)

// Shared by Pet Owner's Orders and Bookings cards -- uploads a screenshot as
// proof of payment for one specific order/booking. amount is required for a
// booking (no backend price list to check against) and not asked for an
// order (the server resolves the real total itself).
const PaymentProofModal = ({ isOpen, onClose, token, referenceType, referenceId, requireAmount, onUploaded }) => {
  const [image, setImage] = useState('')
  const [amount, setAmount] = useState('')
  const [referenceNumber, setReferenceNumber] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})
  const [modalError, setModalError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const fileInputRef = useRef(null)

  if (!isOpen) return null

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setModalError('')
    compressImage(file)
      .then((dataUrl) => setImage(dataUrl))
      .catch((err) => setModalError(err.message))
  }

  const handleRemoveImage = () => setImage('')

  const reset = () => {
    setImage('')
    setAmount('')
    setReferenceNumber('')
    setFieldErrors({})
    setModalError('')
    setSubmitting(false)
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleSubmit = async () => {
    const errors = {}
    if (!image) errors.image = 'Please upload a screenshot of your payment.'
    if (requireAmount && !amount.trim()) errors.amount = 'Please enter the amount you paid.'
    if (requireAmount && amount.trim() && (Number.isNaN(Number(amount)) || Number(amount) <= 0)) {
      errors.amount = 'Please enter a valid amount.'
    }
    if (!referenceNumber.trim()) errors.referenceNumber = 'Please enter your GCash/bank transfer reference number.'
    else if (referenceNumber.trim().length > 100) errors.referenceNumber = 'Reference number is too long (max 100 characters).'
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }
    setFieldErrors({})
    if (!token) {
      setModalError('Could not upload -- you need an active session to do this.')
      return
    }
    setSubmitting(true)
    setModalError('')
    try {
      const { base64, mime_type } = dataUrlToBase64(image)
      const response = await uploadPaymentProof({
        token,
        reference_type: referenceType,
        reference_id: referenceId,
        ...(requireAmount ? { amount: Number(amount) } : {}),
        reference_number: referenceNumber.trim(),
        image_base64: base64,
        mime_type,
      })
      if (response?.success) {
        if (onUploaded) onUploaded(response)
        handleClose()
      } else {
        setModalError(response?.message || 'Could not upload your payment proof. Please try again.')
      }
    } catch (err) {
      setModalError(err?.message || 'Could not upload your payment proof. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <style>{`
        .payment-proof-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
          animation: paymentProofFadeIn 0.2s ease-out;
        }
        @keyframes paymentProofFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .payment-proof-modal__card {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(11,60,63,0.15));
          padding: 2rem;
          max-width: 480px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
        }
        .payment-proof-modal__title { font-size: 1.25rem; font-weight: 700; color: var(--teal, #0b3c3f); margin: 0 0 0.5rem; }
        .payment-proof-modal__text { font-size: 0.95rem; color: var(--text-light, #666666); margin-bottom: 1.5rem; line-height: 1.5; }
        .payment-proof-form { display: flex; flex-direction: column; gap: 1rem; }
        .payment-proof-form__field { display: flex; flex-direction: column; gap: 0.35rem; }
        .payment-proof-form__label { font-size: 0.85rem; font-weight: 600; color: var(--text-light, #666666); }
        .payment-proof-form__input {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm, 12px);
          font-size: 0.95rem;
          color: var(--text, #333333);
          font-family: inherit;
          width: 100%;
        }
        .payment-proof-form__input:focus { outline: none; border-color: var(--gold, #c9a96e); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .payment-proof-required { color: #e53e3e; margin-left: 0.15rem; }
        .payment-proof-form__file-input { display: none; }
        .payment-proof-form__dropzone {
          position: relative;
          width: 100%;
          height: 160px;
          border-radius: var(--radius-sm, 12px);
          border: 2px dashed rgba(11, 60, 63, 0.25);
          background: var(--cream, #faf8f5);
          overflow: hidden;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }
        .payment-proof-form__dropzone:hover { border-color: var(--gold, #c9a96e); background: #f5f0e8; }
        .payment-proof-form__dropzone-empty {
          width: 100%; height: 100%;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 0.5rem; color: var(--teal, #0b3c3f); font-size: 0.9rem; font-weight: 600;
        }
        .payment-proof-form__dropzone-img { width: 100%; height: 100%; object-fit: contain; display: block; }
        .payment-proof-form__dropzone-actions { display: flex; align-items: center; justify-content: space-between; margin-top: 0.6rem; }
        .payment-proof-form__dropzone-link {
          background: none; border: none; padding: 0; font-size: 0.85rem; font-weight: 600;
          color: var(--teal, #0b3c3f); cursor: pointer; font-family: inherit;
        }
        .payment-proof-form__dropzone-link:hover { text-decoration: underline; }
        .payment-proof-form__dropzone-link--remove { color: #c62828; margin-left: auto; }
        .payment-proof-form__actions { display: flex; gap: 0.75rem; margin-top: 0.5rem; }
        .payment-proof-form__save, .payment-proof-form__cancel {
          flex: 1; padding: 0.65rem 1rem; border-radius: var(--radius-sm, 12px); font-size: 0.9rem;
          font-weight: 700; cursor: pointer; font-family: inherit; border: none; transition: all 0.2s;
        }
        .payment-proof-form__save { background: var(--gold, #c9a96e); color: var(--teal-dark, #061d1e); }
        .payment-proof-form__save:hover { background: var(--gold-light, #d4b87e); }
        .payment-proof-form__save:disabled { opacity: 0.6; cursor: not-allowed; }
        .payment-proof-form__cancel { background: #f0f0f0; color: var(--text, #333333); }
        .payment-proof-form__cancel:hover { background: #e0e0e0; }
        .pet-form-field-error {
          display: inline-flex; align-items: center; gap: 0.35rem;
          color: #e53e3e; font-size: 0.8rem; font-weight: 600; margin-top: 0.4rem;
        }
        .pet-form-field-error-icon { width: 14px; height: 14px; flex-shrink: 0; }
      `}</style>
      <div className="payment-proof-modal" onClick={handleClose}>
        <div className="payment-proof-modal__card" onClick={(e) => e.stopPropagation()}>
          <h3 className="payment-proof-modal__title">Upload Payment Proof</h3>

          <div className="payment-proof-howto">
            <span className="payment-proof-howto__badge">Sample — not a real GCash account</span>
            <div className="payment-proof-howto__body">
              <PlaceholderQrCode />
              <div className="payment-proof-howto__details">
                <div className="payment-proof-howto__step">Step 1 — Pay via GCash</div>
                <div className="payment-proof-howto__name">Pawsitive Pet Care Services</div>
                <div className="payment-proof-howto__number">0917-000-0000</div>
                <p className="payment-proof-howto__text">
                  Scan the QR or send your payment to the GCash number above, then take a screenshot of the confirmation.
                </p>
              </div>
            </div>
          </div>

          <p className="payment-proof-modal__text">
            Step 2 — Upload that screenshot below with your reference number{requireAmount ? ' and the amount you paid' : ''}.
            Front Desk will review it, and you'll see the result right here on your {referenceType === 'booking' ? 'Bookings' : 'Orders'} tab.
          </p>
          <div className="payment-proof-form">
            <div className="payment-proof-form__field">
              <label className="payment-proof-form__label" htmlFor="payment-proof-reference-number">
                GCash/Bank Reference Number<span className="payment-proof-required">*</span>
              </label>
              <input
                id="payment-proof-reference-number"
                type="text"
                maxLength={100}
                className="payment-proof-form__input"
                value={referenceNumber}
                onChange={(e) => { setReferenceNumber(e.target.value); setFieldErrors((p) => ({ ...p, referenceNumber: '' })) }}
                placeholder="e.g. GC-998877665544"
              />
              <FieldError message={fieldErrors.referenceNumber} />
            </div>
            {requireAmount && (
              <div className="payment-proof-form__field">
                <label className="payment-proof-form__label" htmlFor="payment-proof-amount">
                  Amount Paid<span className="payment-proof-required">*</span>
                </label>
                <input
                  id="payment-proof-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  className="payment-proof-form__input"
                  value={amount}
                  onChange={(e) => { setAmount(e.target.value); setFieldErrors((p) => ({ ...p, amount: '' })) }}
                  placeholder="0.00"
                />
                <FieldError message={fieldErrors.amount} />
              </div>
            )}
            <div className="payment-proof-form__field">
              <label className="payment-proof-form__label" htmlFor="payment-proof-image">
                Screenshot<span className="payment-proof-required">*</span>
              </label>
              <input
                id="payment-proof-image"
                type="file"
                accept="image/*"
                className="payment-proof-form__file-input"
                ref={fileInputRef}
                onChange={handleImageSelect}
              />
              <div
                className="payment-proof-form__dropzone"
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click() }}
              >
                {image ? (
                  <img className="payment-proof-form__dropzone-img" src={image} alt="Payment proof preview" />
                ) : (
                  <div className="payment-proof-form__dropzone-empty">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    <span>Upload Screenshot</span>
                  </div>
                )}
              </div>
              {image && (
                <div className="payment-proof-form__dropzone-actions">
                  <button type="button" className="payment-proof-form__dropzone-link" onClick={() => fileInputRef.current?.click()}>
                    Change Screenshot
                  </button>
                  <button type="button" className="payment-proof-form__dropzone-link payment-proof-form__dropzone-link--remove" onClick={handleRemoveImage}>
                    Remove
                  </button>
                </div>
              )}
              <FieldError message={fieldErrors.image} />
              {modalError && <p style={{ color: '#c62828', fontSize: '0.85rem', margin: '0.5rem 0 0' }}>{modalError}</p>}
            </div>
            <div className="payment-proof-form__actions">
              <button type="button" className="payment-proof-form__cancel" onClick={handleClose}>Cancel</button>
              <button type="button" className="payment-proof-form__save" onClick={handleSubmit} disabled={submitting}>
                {submitting ? 'Uploading...' : 'Submit'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default PaymentProofModal
