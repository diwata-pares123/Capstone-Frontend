import { useState, useMemo } from 'react'
import { Check, ClipboardList, Package, ShoppingCart, CreditCard } from 'lucide-react'
import ConfirmModal from '../components/ConfirmModal.jsx'
import BackButton from '../components/BackButton.jsx'
import { REAL_ITEM_ID_BY_LOCAL_ID, LOCAL_ID_BY_REAL_ITEM_ID } from '../data/shopData.js'
import { getCart, checkout } from '../services/shopService.js'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CheckoutPage = ({ token, cartItems = [], cartLineIdByLocalId, userName = '', userEmail = '', userPhone = '', deliveryMethod = 'pickup', onBack, onPlaceOrder, onContinueShopping, onViewOrders }) => {
  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [formData, setFormData] = useState({
    fullName: userName || '',
    phone: (userPhone || '').replace(/\D/g, '').slice(0, 11),
    email: userEmail || '',
    address: '',
    city: '',
    zip: '',
    notes: '',
    cardName: userName || '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    gcashNumber: (userPhone || '').replace(/\D/g, '').slice(0, 11),
  })
  const [fieldErrors, setFieldErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [placedOrder, setPlacedOrder] = useState(null)

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  )

  const deliveryFee = deliveryMethod === 'delivery' ? 50 : 0
  const total = subtotal + deliveryFee

  const isServiceItem = (item) => item.category === 'Service'

  // Excludes email on purpose: the button stays clickable when only the email is
  // invalid so handlePlaceOrder can show an inline error instead of a silent disable.
  const isNonEmailFormValid = () => {
    const { fullName, phone, address, city, zip, cardName, cardNumber, cardExpiry, cardCvv, gcashNumber } = formData
    if (!fullName.trim() || !phone.trim()) return false
    if (deliveryMethod === 'delivery' && (!address.trim() || !city.trim() || !zip.trim())) return false
    if (paymentMethod === 'card') {
      if (!cardName.trim() || cardNumber.length !== 16 || cardCvv.length < 3) return false
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) return false
    }
    if (paymentMethod === 'gcash' && gcashNumber.length !== 11) return false
    return true
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name === 'phone' || name === 'gcashNumber') {
      setFormData((prev) => ({ ...prev, [name]: value.replace(/\D/g, '').slice(0, 11) }))
      return
    }
    if (name === 'zip') {
      setFormData((prev) => ({ ...prev, zip: value.replace(/\D/g, '').slice(0, 4) }))
      return
    }
    if (name === 'cardNumber') {
      setFormData((prev) => ({ ...prev, cardNumber: value.replace(/\D/g, '').slice(0, 16) }))
      return
    }
    if (name === 'cardCvv') {
      setFormData((prev) => ({ ...prev, cardCvv: value.replace(/\D/g, '').slice(0, 4) }))
      return
    }
    if (name === 'cardExpiry') {
      const digits = value.replace(/\D/g, '').slice(0, 4)
      const formatted = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits
      setFormData((prev) => ({ ...prev, cardExpiry: formatted }))
      return
    }
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (name === 'email' && fieldErrors.email) {
      setFieldErrors((prev) => ({ ...prev, email: '' }))
    }
  }

  const handlePlaceOrder = () => {
    if (!formData.email.trim()) {
      setFieldErrors((prev) => ({ ...prev, email: 'Email address is required.' }))
      return
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      setFieldErrors((prev) => ({ ...prev, email: 'Enter a valid email address.' }))
      return
    }
    if (!isNonEmailFormValid()) return
    setShowConfirm(true)
  }

  const confirmOrder = async () => {
    setShowConfirm(false)
    setIsSubmitting(true)

    const shopLines = cartItems.filter((item) => !isServiceItem(item) && REAL_ITEM_ID_BY_LOCAL_ID[item.id])

    if (token && shopLines.length > 0) {
      try {
        // The real cart is now synced live as items are added/removed (not
        // replayed here anymore) -- checkout only needs to say WHICH of the
        // real cart lines this particular checkout covers, so unselected
        // items correctly stay in the cart instead of being sold too
        // (backend GAP FIX: checkout now supports a partial cart_item_ids
        // list). Refresh the id map once first to cover the rare case where
        // an earlier add's background sync hadn't resolved yet.
        const cartRes = await getCart({ token })
        if (cartRes?.success && Array.isArray(cartRes.data) && cartLineIdByLocalId) {
          cartRes.data.forEach((line) => {
            const localId = LOCAL_ID_BY_REAL_ITEM_ID[line.item_id]
            if (localId != null) cartLineIdByLocalId.current[localId] = line.cart_item_id
          })
        }
        const cartItemIds = shopLines
          .map((line) => cartLineIdByLocalId?.current?.[line.id])
          .filter(Boolean)
        if (cartItemIds.length !== shopLines.length) {
          throw new Error('Some items in your cart could not be confirmed with the server. Please go back to your cart and try again.')
        }
        const checkoutResponse = await checkout({ token, delivery_method: deliveryMethod, cart_item_ids: cartItemIds })
        if (!checkoutResponse?.success) {
          throw new Error(checkoutResponse?.message || 'Could not place your order. Please try again.')
        }
      } catch (err) {
        setIsSubmitting(false)
        alert(err?.message || 'Could not place your order. Please try again.')
        return
      }
    }

    const id = `ORD-${Date.now()}`
    const order = {
      id,
      items: [...cartItems],
      formData,
      deliveryMethod,
      paymentMethod,
      subtotal,
      deliveryFee,
      total,
    }

    setTimeout(() => {
      onPlaceOrder(order)
      setPlacedOrder(order)
      setIsSubmitting(false)
      setShowSuccess(true)
    }, 800)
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
          --border: rgba(0,0,0,0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .checkout-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        .checkout-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .checkout-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .checkout-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .checkout-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .checkout-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .checkout-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .checkout-hero__label {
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

        .checkout-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .checkout-hero__title span { color: var(--gold); }

        .checkout-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        .checkout-content {
          max-width: 700px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
          display: flex;
          flex-direction: column;
        }

        .checkout-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          margin-bottom: 1.5rem;
          transition: all 0.4s;
        }

        .checkout-card:hover { box-shadow: var(--shadow-md); }

        .checkout-card__title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .checkout-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }

        .checkout-item:last-child { border-bottom: none; }

        .checkout-item__info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .checkout-item__icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.05));
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          flex-shrink: 0;
          overflow: hidden;
        }

        .checkout-item__icon img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .checkout-item__name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text);
        }

        .checkout-item__meta {
          font-size: 0.85rem;
          color: var(--text-light);
          margin-top: 0.15rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .checkout-item__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(11, 60, 63, 0.08);
          color: var(--teal);
          padding: 0.15rem 0.5rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .checkout-item__price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          white-space: nowrap;
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .checkout-form__row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .checkout-form__group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .checkout-form__group--payment {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1.25rem;
          padding-top: 1.25rem;
          border-top: 1px solid rgba(0,0,0,0.06);
        }

        .checkout-form__field-hint {
          font-size: 0.8rem;
          color: var(--text-light);
        }

        .checkout-form__label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text);
        }

        .checkout-form__input,
        .checkout-form__textarea {
          padding: 0.85rem 1rem;
          border: 1.5px solid rgba(0,0,0,0.1);
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.95rem;
          transition: all 0.2s;
          background: var(--white);
          color: var(--text);
        }

        .checkout-form__input:focus,
        .checkout-form__textarea:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.12);
        }

        .checkout-form__textarea {
          resize: vertical;
          min-height: 80px;
        }

        .checkout-form__required {
          color: #e74c3c;
        }

        .checkout-form__input--error {
          border-color: #e74c3c;
        }

        .checkout-form__error {
          display: block;
          font-size: 0.8rem;
          color: #e74c3c;
          margin-top: 0.2rem;
        }

        .checkout-form__static {
          padding: 0.85rem 1rem;
          border: 1.5px solid rgba(0,0,0,0.1);
          border-radius: var(--radius-sm);
          background: var(--cream);
          color: var(--text);
          font-size: 0.95rem;
        }


        .checkout-summary__row {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem 0;
          color: var(--text);
        }

        .checkout-summary__row--total {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--teal);
          border-top: 2px solid var(--teal);
          margin-top: 0.75rem;
          padding-top: 1rem;
        }

        .checkout-summary__total-value {
          font-weight: 900;
          font-size: 1.4rem;
        }

        .checkout-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin: 1rem 0;
        }

        .checkout-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: var(--text);
          cursor: pointer;
          padding: 0.5rem 0;
          font-weight: 500;
        }

        .checkout-option input[type="radio"] {
          width: 20px;
          height: 20px;
          accent-color: var(--teal);
          cursor: pointer;
        }

        .checkout-btn {
          width: 100%;
          padding: 0.95rem 1rem;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .checkout-btn:hover { transform: translateY(-2px); }

        .checkout-btn--primary {
          background: var(--teal);
          color: var(--white);
          box-shadow: var(--shadow-md);
        }

        .checkout-btn--primary:hover { background: var(--teal-light); box-shadow: var(--shadow-lg); }

        .checkout-btn--primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .checkout-btn--secondary {
          background: var(--white);
          color: var(--text);
          border: 1.5px solid rgba(0,0,0,0.1);
          margin-top: 0.75rem;
        }

        .checkout-btn--secondary:hover {
          background: var(--cream);
          border-color: var(--teal);
          color: var(--teal);
        }

        .checkout-btn--place-order {
          display: flex;
          width: auto;
          min-width: 240px;
          margin: 0.5rem auto 0;
          background: #4caf7f;
          color: var(--white);
          box-shadow: 0 8px 24px rgba(76, 175, 127, 0.3);
        }

        .checkout-btn--place-order:hover { background: #2e7d52; box-shadow: 0 12px 30px rgba(76, 175, 127, 0.35); }

        .checkout-btn--place-order:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .checkout-empty {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-light);
        }

        .checkout-empty__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }
        .checkout-empty__btn {
          margin-top: 1.5rem;
          max-width: 240px;
          margin-inline: auto;
        }

        .success-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
          animation: fadeInUp 0.3s ease-out;
        }

        .success-card {
          position: relative;
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          max-width: 420px;
          width: 100%;
          text-align: center;
          box-shadow: var(--shadow-lg);
        }

        .success-card__close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          background: var(--cream);
          color: var(--text-light);
          font-size: 0.9rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .success-card__close:hover {
          background: rgba(0,0,0,0.08);
          color: var(--text);
        }

        .success-card__icon {
          width: 64px;
          height: 64px;
          background: rgba(201,169,110,0.15);
          color: var(--gold);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 1.5rem;
        }

        .success-card__title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.75rem;
        }

        .success-card__text {
          color: var(--text-light);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .success-card__order {
          background: var(--cream);
          border-radius: var(--radius-sm);
          padding: 1rem;
          margin-bottom: 1.5rem;
          text-align: left;
        }

        .success-card__order-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          margin-bottom: 0.35rem;
        }

        .success-card__order-row:last-child { margin-bottom: 0; }

        .success-card__order-row--total {
          padding-top: 0.5rem;
          margin-top: 0.15rem;
          border-top: 1px solid rgba(0,0,0,0.08);
          font-size: 1.05rem;
        }

        .success-card__order-row--total strong {
          color: var(--teal);
          font-size: 1.15rem;
        }

        @media (max-width: 768px) {
          .checkout-content {
            padding: 2rem 1.5rem 3rem;
          }
          .checkout-hero__title { font-size: 2.4rem; }
          .checkout-card { padding: 1.5rem; }
          .checkout-form__row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="checkout-page">
        <section className="checkout-hero">
          <div className="checkout-hero__bg">
            <div className="checkout-hero__blob checkout-hero__blob--1" />
            <div className="checkout-hero__blob checkout-hero__blob--2" />
          </div>
          <BackButton onClick={onBack} />
          <div className="checkout-hero__content">
            <div className="checkout-hero__label">Secure Checkout</div>
            <h1 className="checkout-hero__title">Complete Your <span>Order</span></h1>
            <p className="checkout-hero__subtitle">Review your items, fill in your details, and place your order.</p>
          </div>
        </section>

        <main className="checkout-content">
          {cartItems.length === 0 ? (
            <div className="checkout-card">
              <div className="checkout-empty">
                <div className="checkout-empty__title">Your cart is empty</div>
                <p>Add items to your cart before checking out.</p>
                <button className="checkout-btn checkout-btn--secondary checkout-empty__btn" onClick={onBack}>
                  Back to Cart
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="checkout-card">
                <div className="checkout-card__title"><Package size={20} /> Customer Details</div>
                <form className="checkout-form" onSubmit={(e) => e.preventDefault()}>
                  <div className="checkout-form__row">
                    <div className="checkout-form__group">
                      <label className="checkout-form__label">Full Name <span className="checkout-form__required">*</span></label>
                      <input className="checkout-form__input" type="text" name="fullName" value={formData.fullName} onChange={handleChange} required />
                    </div>
                    <div className="checkout-form__group">
                      <label className="checkout-form__label">Phone Number <span className="checkout-form__required">*</span></label>
                      <input
                        className="checkout-form__input"
                        type="tel"
                        inputMode="numeric"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="09XXXXXXXXX"
                        maxLength={11}
                        required
                      />
                    </div>
                  </div>
                  <div className="checkout-form__group">
                    <label className="checkout-form__label">Email Address <span className="checkout-form__required">*</span></label>
                    <input
                      className={`checkout-form__input${fieldErrors.email ? ' checkout-form__input--error' : ''}`}
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                    />
                    {fieldErrors.email && <span className="checkout-form__error">{fieldErrors.email}</span>}
                  </div>

                  <div className="checkout-form__group">
                    <label className="checkout-form__label">Delivery Method</label>
                    <p className="checkout-form__static">{deliveryMethod === 'delivery' ? 'Delivery (₱50)' : 'Pickup (Free)'}</p>
                  </div>

                  {deliveryMethod === 'delivery' && (
                    <>
                      <div className="checkout-form__group">
                        <label className="checkout-form__label">Street Address <span className="checkout-form__required">*</span></label>
                        <input className="checkout-form__input" type="text" name="address" value={formData.address} onChange={handleChange} placeholder="123 Main Street" required />
                      </div>
                      <div className="checkout-form__row">
                        <div className="checkout-form__group">
                          <label className="checkout-form__label">City <span className="checkout-form__required">*</span></label>
                          <input className="checkout-form__input" type="text" name="city" value={formData.city} onChange={handleChange} placeholder="Manila" required />
                        </div>
                        <div className="checkout-form__group">
                          <label className="checkout-form__label">ZIP Code <span className="checkout-form__required">*</span></label>
                          <input
                            className="checkout-form__input"
                            type="text"
                            inputMode="numeric"
                            name="zip"
                            value={formData.zip}
                            onChange={handleChange}
                            placeholder="1000"
                            maxLength={4}
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}
                  <div className="checkout-form__group">
                    <label className="checkout-form__label">Order Notes (optional)</label>
                    <textarea className="checkout-form__textarea" name="notes" value={formData.notes} onChange={handleChange} placeholder="Any special instructions..." />
                  </div>
                </form>
              </div>

              <div className="checkout-card">
                <div className="checkout-card__title"><ShoppingCart size={20} /> Order Items</div>
                {cartItems.map((item) => (
                  <div key={item.id} className="checkout-item">
                    <div className="checkout-item__info">
                      <div className="checkout-item__icon">
                        {isServiceItem(item) ? (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                          </svg>
                        ) : item.images && item.images.length > 0 ? (
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            onError={(e) => { e.target.style.display = 'none' }}
                          />
                        ) : (
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                            <path d="M3 6h18" />
                            <path d="M16 10a4 4 0 0 1-8 0" />
                          </svg>
                        )}
                      </div>
                      <div>
                        <p className="checkout-item__name">{item.name}</p>
                        <p className="checkout-item__meta">
                          <span className="checkout-item__badge">
                            {isServiceItem(item) ? 'Service' : 'Product'}
                          </span>
                          <span>Qty: {item.quantity} × ₱{item.price.toFixed(2)}</span>
                        </p>
                      </div>
                    </div>
                    <span className="checkout-item__price">₱{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="checkout-card">
                <div className="checkout-card__title"><CreditCard size={20} /> Payment Method</div>
                <div className="checkout-options">
                  <label className="checkout-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cash"
                      checked={paymentMethod === 'cash'}
                      onChange={() => setPaymentMethod('cash')}
                    />
                    Cash {deliveryMethod === 'delivery' ? 'on Delivery' : 'on Pickup'}
                  </label>
                  <label className="checkout-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="gcash"
                      checked={paymentMethod === 'gcash'}
                      onChange={() => setPaymentMethod('gcash')}
                    />
                    GCash
                  </label>
                  <label className="checkout-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    Credit/Debit Card
                  </label>
                </div>

                {paymentMethod === 'gcash' && (
                  <div className="checkout-form__group checkout-form__group--payment">
                    <label className="checkout-form__label">GCash Mobile Number <span className="checkout-form__required">*</span></label>
                    <input
                      className="checkout-form__input"
                      type="tel"
                      inputMode="numeric"
                      name="gcashNumber"
                      value={formData.gcashNumber}
                      onChange={handleChange}
                      placeholder="09XXXXXXXXX"
                      maxLength={11}
                    />
                    <span className="checkout-form__field-hint">The mobile number linked to your GCash account.</span>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="checkout-form__group--payment">
                    <div className="checkout-form__group">
                      <label className="checkout-form__label">Cardholder Name <span className="checkout-form__required">*</span></label>
                      <input
                        className="checkout-form__input"
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        placeholder="Name on card"
                      />
                    </div>
                    <div className="checkout-form__group">
                      <label className="checkout-form__label">Card Number <span className="checkout-form__required">*</span></label>
                      <input
                        className="checkout-form__input"
                        type="text"
                        inputMode="numeric"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        placeholder="0000000000000000"
                        maxLength={16}
                      />
                    </div>
                    <div className="checkout-form__row">
                      <div className="checkout-form__group">
                        <label className="checkout-form__label">Expiry (MM/YY) <span className="checkout-form__required">*</span></label>
                        <input
                          className="checkout-form__input"
                          type="text"
                          inputMode="numeric"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                      </div>
                      <div className="checkout-form__group">
                        <label className="checkout-form__label">CVV <span className="checkout-form__required">*</span></label>
                        <input
                          className="checkout-form__input"
                          type="text"
                          inputMode="numeric"
                          name="cardCvv"
                          value={formData.cardCvv}
                          onChange={handleChange}
                          placeholder="123"
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="checkout-card">
                <div className="checkout-card__title"><ClipboardList size={20} /> Order Summary</div>

                <div className="checkout-summary__row">
                  <span>Subtotal</span>
                  <span>₱{subtotal.toFixed(2)}</span>
                </div>
                <div className="checkout-summary__row">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee > 0 ? `₱${deliveryFee.toFixed(2)}` : 'Free'}</span>
                </div>
                <div className="checkout-summary__row checkout-summary__row--total">
                  <span>Total</span>
                  <span className="checkout-summary__total-value">₱{total.toFixed(2)}</span>
                </div>

                <button
                  className="checkout-btn checkout-btn--place-order"
                  onClick={handlePlaceOrder}
                  disabled={!isNonEmailFormValid() || isSubmitting}
                >
                  {isSubmitting ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </>
          )}
        </main>
      </div>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmOrder}
        title="Place Order"
        message={<>Are you sure you want to place this order for <strong>₱{total.toFixed(2)}</strong>?</>}
        confirmText="Place Order"
        cancelText="Cancel"
        confirmVariant="success"
      />

      {showSuccess && placedOrder && (
        <div className="success-overlay">
          <div className="success-card">
            <button className="success-card__close" onClick={onContinueShopping} aria-label="Close">
              ✕
            </button>
            <div className="success-card__icon"><Check size={40} /></div>
            <h2 className="success-card__title">Order Placed!</h2>
            <p className="success-card__text">
              Thank you for your order. Your booking and items are being processed.
            </p>
            <div className="success-card__order">
              <div className="success-card__order-row">
                <span>Order ID</span>
                <strong>{placedOrder.id}</strong>
              </div>
              <div className="success-card__order-row">
                <span>Method</span>
                <strong>{placedOrder.deliveryMethod === 'delivery' ? 'Delivery' : 'Pickup'}</strong>
              </div>
              <div className="success-card__order-row">
                <span>Payment</span>
                <strong>{{ cash: `Cash on ${placedOrder.deliveryMethod === 'delivery' ? 'Delivery' : 'Pickup'}`, gcash: 'GCash', card: 'Credit/Debit Card' }[placedOrder.paymentMethod]}</strong>
              </div>
              <div className="success-card__order-row success-card__order-row--total">
                <span>Total</span>
                <strong>₱{placedOrder.total.toFixed(2)}</strong>
              </div>
            </div>
            <button className="checkout-btn checkout-btn--primary" onClick={onContinueShopping}>
              Continue Shopping
            </button>
            {onViewOrders && (
              <button className="checkout-btn checkout-btn--secondary" onClick={onViewOrders}>
                View My Orders
              </button>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default CheckoutPage
