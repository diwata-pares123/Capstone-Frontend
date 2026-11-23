import { useState } from 'react'

// Shared by BookedServicesPage/OrdersPage cards (truncated) and
// BookingDetailsPage (full) -- same copy-with-feedback behavior, three
// call sites, so this stays one small component instead of three copies.
const CopyableId = ({ id, label, truncate = false, truncateLength = 8 }) => {
  const [copied, setCopied] = useState(false)
  if (id === null || id === undefined || id === '') return null

  // GAP FIX: some entries in this account's real booking history return a
  // non-string id (found live -- "id.slice is not a function" crashed the
  // whole card list). Coerce once here so truncate/copy never care what
  // type the caller actually passed.
  const idStr = String(id)
  const displayId = truncate ? `${idStr.slice(0, truncateLength)}…` : idStr

  const handleCopy = async (e) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(idStr)
    } catch {
      // Clipboard API unavailable (older browser, denied permission) --
      // nothing safe to fall back to, so just skip the "Copied!" feedback.
      return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4em' }}>
      {label ? <span>{label}: </span> : null}
      <span>{displayId}</span>
      <button
        type="button"
        onClick={handleCopy}
        title="Copy full ID"
        aria-label="Copy full ID"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          // 32px tap area (was ~17px -- too small on phones); the negative
          // margin keeps the icon's visual size and the line height unchanged
          width: '32px',
          height: '32px',
          margin: '-8px -8px -8px -6px',
          padding: 0,
          border: 'none',
          background: 'transparent',
          color: 'inherit',
          cursor: 'pointer',
          opacity: 0.7,
        }}
      >
        {copied ? (
          <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : (
          <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
      </button>
    </span>
  )
}

export default CopyableId
