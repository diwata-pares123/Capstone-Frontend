import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'

const REFERENCE_LABEL = { order: 'Shop Order', booking: 'Booking' }

const formatDate = (iso) => {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

const PaymentProofTable = ({ payments, emptyMessage, onScreenshotClick, renderActions }) => {
  const columns = ['Screenshot', 'Date', 'Customer', 'Reference', 'Ref #', 'Amount', 'Status']
  if (renderActions) columns.push('Actions')

  return (
    <>
      <style>{`
        .payment-proof-table .dashboard-table-wrapper { max-height: 500px; overflow: auto; }
        .payment-proof-table .dashboard-table__head th { position: sticky; top: 0; z-index: 1; background: var(--white); }
        .payment-proof-table__thumb { width: 48px; height: 48px; object-fit: cover; border-radius: 8px; cursor: zoom-in; display: block; transition: opacity 0.15s; }
        .payment-proof-table__thumb:hover { opacity: 0.8; }
      `}</style>
      <div className="payment-proof-table">
        <DashboardTable
          columns={columns}
          data={payments}
          emptyMessage={emptyMessage}
          renderRow={(payment) => (
            <>
              <td>
                {payment.screenshot_url ? (
                  <img
                    src={payment.screenshot_url}
                    alt="Payment screenshot"
                    className="payment-proof-table__thumb"
                    onClick={() => onScreenshotClick?.(payment.screenshot_url)}
                  />
                ) : '—'}
              </td>
              <td>{formatDate(payment.created_at)}</td>
              <td>{payment.customer_name || '—'}</td>
              <td>{REFERENCE_LABEL[payment.reference_type] || payment.reference_type} #{String(payment.reference_id || '').slice(0, 8)}</td>
              <td>{payment.reference_number || '—'}</td>
              <td>₱{Number(payment.amount || 0).toFixed(2)}</td>
              <td><StatusBadge status={String(payment.status || '').replace(/_/g, ' ')} /></td>
              {renderActions && <td>{renderActions(payment)}</td>}
            </>
          )}
        />
      </div>
    </>
  )
}

export default PaymentProofTable
