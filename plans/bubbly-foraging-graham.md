# Checkout Page Implementation Plan

## Context
The frontend already has a `CartPage` (`frontend/src/users_view/CartPage.jsx`) that lists cart items and shows delivery/pickup options, but its **Checkout** button is currently a no-op. Service bookings from `ServiceBookingPage` and shop products both end up in the same `cartItems` state in `App.jsx`. We need a dedicated checkout page where users can review items, enter customer details, choose a delivery/pickup method, and place an order.

## Recommended Approach
Create a new `CheckoutPage.jsx` that mirrors the existing cart/shop visual style, wire it into `App.jsx` as the `'checkout'` view, and make the cart's **Checkout** button navigate to it. The checkout page will:

1. Display all cart items, distinguishing service bookings from shop products.
2. Show order summary with subtotal, delivery fee, and total.
3. Collect customer details (name, phone, email, address, notes). Name pre-fills from `userName`.
4. Let the user choose delivery method. Service bookings default to pickup (appointment-based).
5. Place the order, clear the cart, and show a success confirmation.

## Files to Modify

### 1. `frontend/src/users_view/CheckoutPage.jsx` (new file)
- Props: `cartItems`, `userName`, `onBack`, `onPlaceOrder`, `onContinueShopping`.
- State: `deliveryMethod`, `formData`, `isSubmitting`, `showSuccess`.
- UI sections:
  - Hero with teal gradient + gold accent title.
  - Two-column responsive layout (items/form left, summary right).
  - Cart items list with service vs product badges.
  - Customer info form (name, phone, email, address, city, ZIP, notes).
  - Order summary card with subtotal, delivery fee, total.
  - Success overlay after placing order.
- Reuse existing CSS variables and class-naming conventions from `CartPage`/`ShopPage`.

### 2. `frontend/src/App.jsx`
- Import `CheckoutPage`.
- Add `'checkout'` to the `validViews` array (line ~79).
- Add `view === 'checkout'` to the `showNavbar` expression.
- Add a new conditional render block wrapped in `AuthGuard`:
  ```jsx
  {view === 'checkout' && (
    <AuthGuard ...>
      <CheckoutPage
        cartItems={cartItems}
        userName={userName}
        onBack={() => setView('cart')}
        onPlaceOrder={(order) => {
          setCartItems([])
          // optional: persist order to localStorage/state
        }}
        onContinueShopping={() => setView('shop')}
      />
    </AuthGuard>
  )}
  ```

### 3. `frontend/src/users_view/CartPage.jsx`
- Add new prop `onGoToCheckout`.
- Attach `onClick={onGoToCheckout}` to the **Checkout** button.
- In `App.jsx`, pass `onGoToCheckout={() => setView('checkout')}` to `CartPage`.

## Design Details

### Item Distinguishing
- Service bookings have `category === 'Service'`. Display with a "Service" badge and calendar icon.
- Shop products display with the shopping-bag icon already used in `CartPage`.

### Pricing
- Subtotal = sum of `item.price * item.quantity`.
- Delivery fee = ₱50 for delivery, ₱0 for pickup.
- Total = subtotal + delivery fee.
- Fix the existing `CartPage` total display bug where `toFixed(2)` returns a string and `toLocaleString()` may misbehave.

### Customer Form
- Name (pre-filled from `userName`)
- Phone (required)
- Email (required)
- Address / City / ZIP (shown only when delivery is selected)
- Order notes (optional)

### Order Placement
- Validate required fields before enabling **Place Order**.
- On click, show the existing `ConfirmModal` asking "Place this order?"
- Simulate a brief submission, call `onPlaceOrder({ items, formData, deliveryMethod, total })`, then show a success overlay.
- Success overlay shows order ID, total, and a **Continue Shopping** button.

## Verification
1. Add items to cart (shop product + service booking), open cart, click **Checkout** → land on checkout page.
2. Verify auth guard: accessing checkout while logged out prompts login.
3. Verify service bookings show a service badge; products show product icon.
4. Verify totals and delivery fee update when switching delivery/pickup.
5. Fill form and place order → cart clears, success overlay appears.
6. Run `npm run build` in `frontend/` to confirm no errors.

## Open Questions / Assumptions
- Payment method will default to **Cash on Delivery / Pay on Pickup** (no external payment gateway is wired up).
- Orders are not persisted to backend; cart is simply cleared after placement. Order history can be added later via `localStorage` or API.
