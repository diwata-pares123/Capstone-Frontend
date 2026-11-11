const statusStyles = {
  upcoming:      { bg: 'rgba(200, 200, 200, 0.2)',    color: '#888888',  border: '1px solid rgba(180,180,180,0.4)' },
  confirmed:     { bg: 'rgba(230, 168, 23, 0.15)',   color: '#b8860b',  border: '1px solid rgba(230,168,23,0.35)' },
  'in progress': { bg: '#e3f2fd',                    color: '#1565c0',  border: '1px solid rgba(21,101,192,0.25)' },
  completed:     { bg: '#e6f6e8',                    color: '#2e7d32',  border: 'none' },
  cancelled:     { bg: '#ffebee',                    color: '#c62828',  border: 'none' },
  // GAP FIX: a real, distinct backend status (15-min payment-proof window
  // lapsed unpaid, slot auto-released) -- same amber "warning" color already
  // used here, kept visually apart from the red used for a deliberate cancel.
  expired:       { bg: '#fff3e0',                    color: '#ef6c00',  border: 'none' },
  'checked in':  { bg: 'rgba(123, 31, 162, 0.12)',   color: '#7b1fa2',  border: '1px solid rgba(123,31,162,0.25)' },
  'checked out': { bg: 'transparent',                 color: '#495057',  border: '1px solid #adb5bd' },
  pending:       { bg: 'rgba(230, 168, 23, 0.15)',   color: '#b8860b',  border: '1px solid rgba(230,168,23,0.35)' },
  'pending review': { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b',  border: '1px solid rgba(230,168,23,0.35)' },
  warning:       { bg: '#fff3e0',                    color: '#ef6c00',  border: 'none' },
  critical:      { bg: '#ffebee',                    color: '#c62828',  border: 'none' },
  'in stock':    { bg: '#e6f6e8',                    color: '#2e7d32',  border: 'none' },
  'low stock':   { bg: '#fff3e0',                    color: '#ef6c00',  border: 'none' },
  'out of stock':{ bg: '#ffebee',                    color: '#c62828',  border: 'none' },
  active:        { bg: 'rgba(40, 167, 69, 0.13)',    color: '#28a745',  border: '1px solid rgba(40,167,69,0.25)' },
  off:           { bg: 'rgba(200, 200, 200, 0.2)',   color: '#888888',  border: '1px solid rgba(180,180,180,0.4)' },
  'day off':     { bg: 'rgba(200, 200, 200, 0.2)',   color: '#888888',  border: '1px solid rgba(180,180,180,0.4)' },
  'on time':     { bg: '#e6f6e8',                    color: '#2e7d32',  border: 'none' },
  'clocked in':  { bg: 'rgba(40, 167, 69, 0.13)',    color: '#28a745',  border: '1px solid rgba(40,167,69,0.25)' },
  late:          { bg: '#fff3e0',                    color: '#ef6c00',  border: 'none' },
  absent:        { bg: '#ffebee',                    color: '#c62828',  border: 'none' },
  'on leave':    { bg: '#e3f2fd',                    color: '#1565c0',  border: 'none' },
  approved:      { bg: '#e3f2fd',                    color: '#1565c0',  border: 'none' },
  received:      { bg: '#e6f6e8',                    color: '#2e7d32',  border: 'none' },
  rejected:      { bg: '#ffebee',                    color: '#c62828',  border: 'none' },
  partial:       { bg: '#fff3e0',                    color: '#ef6c00',  border: 'none' },
  'no request':  { bg: 'rgba(200, 200, 200, 0.2)',   color: '#888888',  border: '1px solid rgba(180,180,180,0.4)' },
}

const StatusBadge = ({ status, colorOverride }) => {
  const key = String(status).toLowerCase()
  const style = colorOverride || statusStyles[key] || { bg: '#f5f5f5', color: '#333333' }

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
          white-space: nowrap;
        }
      `}</style>
      <span
        className="status-badge"
        style={{ backgroundColor: style.bg, color: style.color, border: style.border || 'none' }}
      >
        {status}
      </span>
    </>
  )
}

export default StatusBadge
