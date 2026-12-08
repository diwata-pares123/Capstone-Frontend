import { useState } from 'react'
import { sendMarketingEmail } from '../services/authService.js'

// GAP FIX: canSendMarketingEmail/sendMarketingEmail existed backend-side
// with no UI calling them. Reuses the inline-settings__* classes already
// defined by InlineSettings.jsx, which is this component's only mount
// point, instead of redeclaring the same styles here.
const MarketingEmailSettings = ({ token, onSaved }) => {
  const [subject, setSubject] = useState('')
  const [html, setHtml] = useState('')
  const [testEmail, setTestEmail] = useState('')
  const [sendingPreview, setSendingPreview] = useState(false)
  const [sendingAll, setSendingAll] = useState(false)
  const [error, setError] = useState('')

  const ready = subject.trim() && html.trim()

  const handleSendPreview = async (e) => {
    e.preventDefault()
    if (!ready || !testEmail.trim()) return
    setError('')
    setSendingPreview(true)
    try {
      const res = await sendMarketingEmail({
        token,
        subject,
        html,
        test_email: testEmail.trim(),
      })
      if (res?.success) {
        onSaved(res.message || `Preview sent to ${testEmail.trim()}.`)
      } else {
        setError(
          res?.message || 'Could not send the preview. Please try again.',
        )
      }
    } catch (err) {
      setError(err?.message || 'Could not send the preview. Please try again.')
    } finally {
      setSendingPreview(false)
    }
  }

  const handleSendAll = async (e) => {
    e.preventDefault()
    if (!ready) return
    if (
      !window.confirm(
        'This sends the email to every active, opted-in Pet Owner right now. This cannot be undone. Continue?',
      )
    )
      return
    setError('')
    setSendingAll(true)
    try {
      const res = await sendMarketingEmail({ token, subject, html })
      if (res?.success) {
        onSaved(
          res.message ||
            `Queued for ${res.recipient_count} recipient${res.recipient_count === 1 ? '' : 's'}.`,
        )
        setSubject('')
        setHtml('')
        setTestEmail('')
      } else {
        setError(res?.message || 'Could not send the email. Please try again.')
      }
    } catch (err) {
      setError(err?.message || 'Could not send the email. Please try again.')
    } finally {
      setSendingAll(false)
    }
  }

  return (
    <form onSubmit={handleSendAll}>
      <div className="inline-settings__header">
        <h2 className="inline-settings__title">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          Marketing Email
        </h2>
      </div>

      <p
        className="inline-settings__placeholder"
        style={{ marginBottom: '1.5rem' }}
      >
        Sends to every active Pet Owner who hasn&apos;t opted out of marketing
        emails. Send a preview to one address first to check how it renders.
      </p>

      <div className="inline-settings__form" style={{ maxWidth: 640 }}>
        <div className="inline-settings__field">
          <label className="inline-settings__label">
            Subject <span className="inline-settings__required">*</span>
          </label>
          <input
            className="inline-settings__input"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Pawsitive December Grooming Special"
            maxLength={200}
          />
        </div>

        <div className="inline-settings__field">
          <label className="inline-settings__label">
            Email body (HTML){' '}
            <span className="inline-settings__required">*</span>
          </label>
          <textarea
            className="inline-settings__input"
            style={{
              minHeight: 180,
              resize: 'vertical',
              fontFamily: 'monospace',
              fontSize: '0.85rem',
            }}
            value={html}
            onChange={(e) => setHtml(e.target.value)}
            placeholder="<p>Book a full groom this December and save 15%!</p>"
          />
        </div>

        {error && <span className="inline-settings__error">{error}</span>}

        <div className="inline-settings__field">
          <label className="inline-settings__label">
            Preview to one address first
          </label>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <input
              className="inline-settings__input"
              style={{ flex: '1 1 260px' }}
              type="email"
              value={testEmail}
              onChange={(e) => setTestEmail(e.target.value)}
              placeholder="you@example.com"
            />
            <button
              type="button"
              className="inline-settings__btn"
              disabled={!ready || !testEmail.trim() || sendingPreview}
              onClick={handleSendPreview}
            >
              {sendingPreview ? 'Sending…' : 'Send Preview'}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="inline-settings__btn inline-settings__btn--gold"
          disabled={!ready || sendingAll}
        >
          {sendingAll ? 'Sending…' : 'Send to All Pet Owners'}
        </button>
      </div>
    </form>
  )
}

export default MarketingEmailSettings
