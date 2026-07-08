const statusStyles = {
  upcoming: { bg: '#e6f4f1', color: '#0b3c3f' },
  'in progress': { bg: '#fff6e5', color: '#b36d00' },
  completed: { bg: '#e6f6e8', color: '#2e7d32' },
  cancelled: { bg: '#ffebee', color: '#c62828' },
  'checked in': { bg: '#e3f2fd', color: '#1565c0' },
  'checked out': { bg: '#f3e5f5', color: '#6a1b9a' },
  pending: { bg: '#fff8e1', color: '#f57f17' },
  warning: { bg: '#fff3e0', color: '#ef6c00' },
  critical: { bg: '#ffebee', color: '#c62828' },
  'in stock': { bg: '#e6f6e8', color: '#2e7d32' },
  'low stock': { bg: '#fff3e0', color: '#ef6c00' },
  'out of stock': { bg: '#ffebee', color: '#c62828' },
}

const StatusBadge = ({ status }) => {
  const key = String(status).toLowerCase()
  const style = statusStyles[key] || { bg: '#f5f5f5', color: '#333333' }

  return (
    <>
      <style>{`
        .status-badge {
          display: inline-block;
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: capitalize;
          letter-spacing: 0.3px;
        }
      `}</style>
      <span
        className="status-badge"
        style={{ backgroundColor: style.bg, color: style.color }}
      >
        {status}
      </span>
    </>
  )
}

export default StatusBadge
