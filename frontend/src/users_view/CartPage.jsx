import { useState, useEffect, useRef } from 'react'
import { isServiceItem, cartItemDisplayName as displayName, getCartItemImage as getItemImage } from '../utils/cartItems.js'

const DELIVERY_FEE = 50

const CART_SELECTION_KEY = 'pawsitive_cart_selection'

const CartPage = ({ onSwitchToLanding, onSwitchToServices, onGoToShop, onGoToCheckout, cartItems = [], onRemoveFromCart, onUpdateQuantity }) => {
  const [deliveryMethod, setDeliveryMethod] = useState('pickup')
  // Remembers what was ticked, so coming Back from checkout doesn't re-select
  // everything. Only a first visit (nothing saved yet) starts all selected.
  // `known` = items the cart has already shown, so only items added since then
  // start ticked; ones the user unticked stay unticked.
  const [saved] = useState(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(CART_SELECTION_KEY) || 'null')
      if (s && Array.isArray(s.selected) && Array.isArray(s.known)) return s
    } catch { /* storage unavailable: fall through */ }
    return null
  })
  const [selectedIds, setSelectedIds] = useState(() => new Set(saved ? saved.selected : cartItems.map((item) => item.id)))
  const knownIdsRef = useRef(new Set(saved ? saved.known : cartItems.map((item) => item.id)))

  const sampleItems = cartItems

  // Keep selection in sync as items are added/removed elsewhere (e.g. shop):
  // drop stale ids, default newly-added items to selected.
  const itemIdsKey = sampleItems.map((i) => i.id).join(',')
  useEffect(() => {
    const known = knownIdsRef.current
    setSelectedIds((prev) => {
      const validIds = new Set(sampleItems.map((item) => item.id))
      const next = new Set([...prev].filter((id) => validIds.has(id)))
      sampleItems.forEach((item) => {
        if (!known.has(item.id)) next.add(item.id)
      })
      return next
    })
    knownIdsRef.current = new Set(sampleItems.map((item) => item.id))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [itemIdsKey])

  useEffect(() => {
    try {
      sessionStorage.setItem(CART_SELECTION_KEY, JSON.stringify({ selected: [...selectedIds], known: [...knownIdsRef.current] }))
    } catch { /* ignore */ }
  }, [selectedIds])

  const toggleItem = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const allSelected = sampleItems.length > 0 && sampleItems.every((item) => selectedIds.has(item.id))
  const toggleAll = () => {
    setSelectedIds(allSelected ? new Set() : new Set(sampleItems.map((item) => item.id)))
  }

  const selectedItems = sampleItems.filter((item) => selectedIds.has(item.id))
  const subtotal = selectedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const deliveryFee = selectedItems.length > 0 && deliveryMethod === 'delivery' ? DELIVERY_FEE : 0
  const total = subtotal + deliveryFee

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

        .cart-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: 'Poppins', sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .cart-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .cart-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .cart-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .cart-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .cart-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .cart-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .cart-hero__label {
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

        .cart-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .cart-hero__title span { color: var(--gold); }

        .cart-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .cart-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
        }

        .cart-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          margin-bottom: 1.5rem;
          transition: all 0.4s;
        }

        .cart-card:hover {
          box-shadow: var(--shadow-md);
        }

        .cart-select-all {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text);
          padding-bottom: 1rem;
          margin-bottom: 0.25rem;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          cursor: pointer;
        }

        .cart-select-all input[type="checkbox"],
        .cart-item__checkbox {
          width: 20px;
          height: 20px;
          accent-color: var(--teal);
          cursor: pointer;
          flex-shrink: 0;
        }

        .cart-item__checkbox {
          margin-top: 0.4rem;
        }

        .cart-item {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1.25rem;
          padding: 1.5rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .cart-item__info {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          flex: 1;
          min-width: 0;
        }

        .cart-item__icon {
          width: 96px;
          height: 96px;
          flex-shrink: 0;
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.05));
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          overflow: hidden;
        }

        .cart-item__icon img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .cart-item__details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.4rem;
          min-width: 0;
          flex: 1;
        }

        .cart-item__name-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          width: 100%;
        }

        .cart-item__name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text);
          line-height: 1.4;
          word-break: break-word;
        }

        .cart-item__badge {
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.4px;
          padding: 0.2rem 0.6rem;
          border-radius: 999px;
        }

        .cart-item__badge--product {
          background: rgba(11,60,63,0.08);
          color: var(--teal);
        }

        .cart-item__badge--service {
          background: rgba(201,169,110,0.18);
          color: #8a6d3b;
        }

        .cart-item__qty-control {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.15rem;
        }

        .cart-item__qty-btn {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 1.5px solid rgba(0,0,0,0.1);
          background: var(--white);
          color: var(--teal);
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          transition: all 0.2s;
        }

        .cart-item__qty-btn:hover:not(:disabled) {
          border-color: var(--teal);
          background: var(--cream);
        }

        .cart-item__qty-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .cart-item__qty-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text);
          min-width: 1.25rem;
          text-align: center;
        }

        .cart-item__qty-unit {
          font-size: 0.9rem;
          color: var(--text-light);
          margin-left: 0.25rem;
        }

        .cart-item__aside {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        .cart-item__price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          white-space: nowrap;
        }

        .cart-item__remove {
          background: none;
          border: none;
          color: var(--gold);
          cursor: pointer;
          font-size: 1.1rem;
          padding: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: color 0.3s;
        }

        .cart-item__remove:hover {
          color: #e74c3c;
        }

        .cart-empty {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-light);
        }

        .cart-empty__icon {
          width: 80px;
          height: 80px;
          color: rgba(201,169,110,0.3);
          margin-bottom: 1rem;
        }

        .cart-empty__text {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--teal);
          margin-bottom: 0.25rem;
        }

        .cart-empty__hint {
          font-size: 0.9rem;
        }

        .cart-summary {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s;
        }

        .cart-summary:hover {
          box-shadow: var(--shadow-md);
        }

        .cart-summary__row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .cart-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .cart-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: var(--text);
          cursor: pointer;
          padding: 0.5rem 0;
          font-weight: 500;
        }

        .cart-option input[type="radio"] {
          width: 20px;
          height: 20px;
          accent-color: var(--teal);
          cursor: pointer;
        }

        .cart-total {
          text-align: right;
        }

        .cart-total__label {
          font-size: 1rem;
          color: var(--text-light);
          display: block;
          margin-bottom: 0.25rem;
        }

        .cart-total__value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--teal);
        }

        .cart-divider {
          border: none;
          border-top: 1px solid rgba(0,0,0,0.06);
          margin: 1.5rem 0;
        }

        .cart-actions {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-top: 1.5rem;
        }

        .cart-actions__secondary {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
        }

        .cart-actions__secondary .cart-btn {
          flex: 1;
          justify-content: center;
        }

        .cart-btn--checkout {
          width: 100%;
          justify-content: center;
          padding: 1rem 2rem;
          font-size: 1.05rem;
        }

        .cart-btn {
          padding: 0.875rem 2rem;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .cart-btn:hover {
          transform: translateY(-2px);
        }

        .cart-btn--secondary {
          background: var(--white);
          color: var(--text);
          border: 1.5px solid rgba(0,0,0,0.1);
        }

        .cart-btn--secondary:hover {
          background: var(--cream);
          border-color: var(--teal);
          color: var(--teal);
        }

        .cart-btn--primary {
          background: var(--teal);
          color: var(--white);
          box-shadow: var(--shadow-md);
        }

        .cart-btn--primary:hover {
          background: var(--teal-light);
          box-shadow: var(--shadow-lg);
        }

        .cart-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        @media (max-width: 768px) {
          .cart-content { padding: 2rem 1.5rem 3rem; }
          .cart-card, .cart-summary { padding: 1.5rem; }
          .cart-summary__row { flex-direction: column; align-items: flex-start; gap: 1rem; }
          .cart-actions__secondary { flex-direction: column; }
          .cart-btn { width: 100%; justify-content: center; }
          .cart-hero__title { font-size: 2.4rem; }
          .cart-item__name-row { flex-wrap: wrap; }
        }

        @media (max-width: 480px) {
          /* Small phones: tighter spacing, and the quantity row may wrap, so
             nothing in a cart item spills past the card's edge */
          .cart-card, .cart-summary { padding: 1.1rem; }
          .cart-content { padding: 1.5rem 1rem 2.5rem; }
          .cart-item { gap: .65rem; padding: 1.1rem 0; }
          .cart-item__info { gap: .7rem; }
          .cart-item__icon { width: 64px; height: 64px; }
          .cart-item__name-row { flex-direction: column; align-items: flex-start; gap: 0.35rem; }
          .cart-item__name { font-size: .92rem; overflow-wrap: anywhere; }
          .cart-item__qty-control { flex-wrap: wrap; row-gap: .25rem; }
          .cart-item__qty-unit { margin-left: 0; font-size: .82rem; }
        }
      `}</style>

      <div className="cart-page">
        <section className="cart-hero">
          <div className="cart-hero__bg">
            <div className="cart-hero__blob cart-hero__blob--1" />
            <div className="cart-hero__blob cart-hero__blob--2" />
          </div>
          <div className="cart-hero__content">
            <div className="cart-hero__label">Shopping</div>
            <h1 className="cart-hero__title">Your <span>Cart</span></h1>
            <p className="cart-hero__subtitle">Review your items and proceed to checkout when ready.</p>
          </div>
        </section>

        <main className="cart-content">
          <div className="cart-card">
            {sampleItems.length > 0 ? (
              <>
                <label className="cart-select-all">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleAll}
                  />
                  Select All ({sampleItems.length})
                </label>
                {sampleItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <input
                    type="checkbox"
                    className="cart-item__checkbox"
                    checked={selectedIds.has(item.id)}
                    onChange={() => toggleItem(item.id)}
                    aria-label={`Select ${item.name}`}
                  />
                  <div className="cart-item__info">
                    <div className="cart-item__icon">
                      {getItemImage(item) ? (
                        <img
                          src={getItemImage(item)}
                          alt={item.name}
                          onError={(e) => { e.target.style.display = 'none' }}
                        />
                      ) : isServiceItem(item) ? (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2" />
                          <line x1="16" y1="2" x2="16" y2="6" />
                          <line x1="8" y1="2" x2="8" y2="6" />
                          <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                      ) : (
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                          <path d="M3 6h18" />
                          <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                      )}
                    </div>
                    <div className="cart-item__details">
                      <span className={`cart-item__badge ${isServiceItem(item) ? 'cart-item__badge--service' : 'cart-item__badge--product'}`}>
                        {isServiceItem(item) ? 'Service' : 'Product'}
                      </span>
                      <div className="cart-item__name-row">
                        <p className="cart-item__name">{displayName(item)}</p>
                        <div className="cart-item__aside">
                          <span className="cart-item__price">₱{(item.price * item.quantity).toFixed(2)}</span>
                          <button
                            className="cart-item__remove"
                            onClick={() => onRemoveFromCart(item.id)}
                            title="Remove item"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                      <div className="cart-item__qty-control">
                        <button
                          type="button"
                          className="cart-item__qty-btn"
                          onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, item.quantity - 1)}
                          disabled={isServiceItem(item) || item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="cart-item__qty-value">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-item__qty-btn"
                          onClick={() => onUpdateQuantity && onUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={isServiceItem(item)}
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                        <span className="cart-item__qty-unit">× ₱{item.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                ))}
              </>
            ) : (
              <div className="cart-empty">
                <svg className="cart-empty__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
                <p className="cart-empty__text">Your cart is empty.</p>
                <p className="cart-empty__hint">Add items from our shop to get started.</p>
              </div>
            )}
          </div>

          <div className="cart-summary">
            <div className="cart-summary__row">
              <div className="cart-options">
                <label className="cart-option">
                  <input
                    type="radio"
                    name="delivery"
                    value="delivery"
                    checked={deliveryMethod === 'delivery'}
                    onChange={() => setDeliveryMethod('delivery')}
                  />
                  Delivery (₱{DELIVERY_FEE.toFixed(2)})
                </label>
                <label className="cart-option">
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => setDeliveryMethod('pickup')}
                  />
                  Pickup (Free)
                </label>
              </div>

              <div className="cart-total">
                <span className="cart-total__label">
                  Subtotal: ₱{subtotal.toLocaleString()} + {deliveryMethod === 'delivery' ? `Delivery (₱${deliveryFee.toLocaleString()})` : 'Pickup (Free)'}
                </span>
                <span className="cart-total__value">₱{total.toLocaleString()}</span>
              </div>
            </div>

            <hr className="cart-divider" />

            <div className="cart-actions">
              <div className="cart-actions__secondary">
                <button className="cart-btn cart-btn--secondary" onClick={onGoToShop}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  Add More Items
                </button>
                <button className="cart-btn cart-btn--secondary" onClick={onSwitchToServices}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Book a Service
                </button>
              </div>
              <button
                className="cart-btn cart-btn--primary cart-btn--checkout"
                onClick={() => onGoToCheckout(selectedItems, deliveryMethod)}
                disabled={selectedItems.length === 0}
                data-require-auth="true"
              >
                Checkout
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default CartPage
