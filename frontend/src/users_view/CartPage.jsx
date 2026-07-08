import { useState } from 'react'

const CartPage = ({ onSwitchToLanding, onSwitchToServices, onGoToCheckout, cartItems = [], onRemoveFromCart }) => {
  const [deliveryMethod, setDeliveryMethod] = useState('delivery')

  const sampleItems = cartItems

  const total = sampleItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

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
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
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

        .cart-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .cart-item__info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .cart-item__icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.05));
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
        }

        .cart-item__name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text);
        }

        .cart-item__qty {
          font-size: 0.9rem;
          color: var(--text-light);
          margin-top: 0.15rem;
        }

        .cart-item__price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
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
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1.5rem;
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

        @media (max-width: 768px) {
          .cart-content { padding: 2rem 1.5rem 3rem; }
          .cart-card, .cart-summary { padding: 1.5rem; }
          .cart-summary__row { flex-direction: column; align-items: flex-start; gap: 1rem; }
          .cart-actions { flex-direction: column; }
          .cart-btn { width: 100%; justify-content: center; }
          .cart-hero__title { font-size: 2.4rem; }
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
              sampleItems.map((item, idx) => (
                <div key={idx} className="cart-item">
                  <div className="cart-item__info">
                    <div className="cart-item__icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </div>
                    <div>
                      <p className="cart-item__name">{item.name}</p>
                      <p className="cart-item__qty">Qty: {item.quantity} × ₱{item.price.toFixed(2)}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <span className="cart-item__price">₱{(item.price * item.quantity).toFixed(2)}</span>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#c9a96e',
                        cursor: 'pointer',
                        fontSize: '1.1rem',
                        padding: '0.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'color 0.3s'
                      }}
                      onMouseEnter={(e) => e.target.style.color = '#e74c3c'}
                      onMouseLeave={(e) => e.target.style.color = '#c9a96e'}
                      title="Remove item"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))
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
                  Delivery
                </label>
                <label className="cart-option">
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={deliveryMethod === 'pickup'}
                    onChange={() => setDeliveryMethod('pickup')}
                  />
                  Pickup
                </label>
              </div>

              <div className="cart-total">
                <span className="cart-total__label">Total</span>
                <span className="cart-total__value">₱{total.toLocaleString()}</span>
              </div>
            </div>

            <hr className="cart-divider" />

            <div className="cart-actions">
              <button className="cart-btn cart-btn--secondary" onClick={onSwitchToServices}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Add More Items
              </button>
              <button className="cart-btn cart-btn--primary" onClick={onGoToCheckout} data-require-auth="true">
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
