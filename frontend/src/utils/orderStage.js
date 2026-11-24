// Shared by My Orders (filters/badges) and App's order-status notifications.
// An order's stage depends on the order's own status AND its payment proof:
// it stays "To Pay" until Frontdesk approves the proof.
const DONE_STATUSES = new Set(['completed', 'complete', 'delivered', 'picked up', 'picked_up', 'fulfilled', 'done'])

export const orderStage = (order, proof) => {
  const status = String(order.status || '').toLowerCase()
  if (status.includes('cancel')) return 'Cancelled'
  if (DONE_STATUSES.has(status)) return 'Completed'
  if (proof?.status !== 'approved') return 'To Pay'
  return order.deliveryMethod === 'delivery' ? 'To Ship' : 'To Pick Up'
}

const shortId = (id) => `#${String(id || '').slice(0, 8).toUpperCase()}`

// What to tell the customer when an order moves to a new stage (or its proof
// is rejected). null = nothing worth a notification.
export const orderUpdateMessage = (order, stage, proofStatus) => {
  const ref = shortId(order.id)
  if (stage === 'To Pay' && proofStatus === 'rejected') {
    return { title: 'Payment proof not accepted', body: `Frontdesk couldn't verify the payment for order ${ref}. Please upload a new proof of payment on My Orders.` }
  }
  if (stage === 'To Ship') return { title: 'Order confirmed', body: `Payment approved — order ${ref} is being prepared for delivery.` }
  if (stage === 'To Pick Up') return { title: 'Order confirmed', body: `Payment approved — order ${ref} is confirmed. We'll have it ready for pick-up at the store.` }
  if (stage === 'Completed') return { title: 'Order completed', body: `Order ${ref} is complete. Thank you for shopping with Pawsitive!` }
  if (stage === 'Cancelled') return { title: 'Order cancelled', body: `Order ${ref} was cancelled. Message us through PawBot if you have questions.` }
  return null
}
