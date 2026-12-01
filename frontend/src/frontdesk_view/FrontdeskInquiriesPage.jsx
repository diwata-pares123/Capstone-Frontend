import { useState, useEffect, useCallback } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import { Gauge, MessageCircleQuestion, MessageCircleReply, MessagesSquare } from 'lucide-react'
import { listInquiries, answerInquiry as answerInquiryApi } from '../services/inquiryService.js'
import { listAccounts } from '../services/accountsService.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { useFocusHighlight } from '../hooks/useFocusHighlight.js'
import { useVisiblePolling } from '../hooks/useVisiblePolling.js'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'
import SearchInput from '../components/SearchInput.jsx'
import TablePagination, { paginate } from '../components/TablePagination.jsx'

const POLL_INTERVAL_MS = 30000

// Questions clients asked PawBot that it couldn't answer by itself. Front
// Desk replies here; the reply shows up in the client's PawBot chat.
//
// GAP FIX: this used to be entirely local (inquiryStore.js) -- a question
// asked on one device, or answered by one staff member, was invisible
// everywhere else. Real GET/PATCH /inquiries now wired in, same polling
// convention as the Payments views since new questions arrive without a
// page action to trigger a refetch.
const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'unanswered', label: 'Unanswered' },
  { key: 'answered', label: 'Answered' },
]

const formatWhen = (iso) => new Date(iso).toLocaleString('en-US', {
  month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
})

const STATUS_COLORS = {
  Unanswered: { bg: 'rgba(230, 168, 23, 0.15)', color: '#b8860b', border: '1px solid rgba(230,168,23,0.35)' },
  Answered: { bg: '#e6f6e8', color: '#2e7d32' },
}

const toRow = (inq, nameById) => ({
  id: inq.inquiry_id,
  name: inq.name,
  text: inq.text,
  status: inq.status,
  reply: inq.reply,
  answeredBy: inq.answered_by ? (nameById[inq.answered_by] || 'Frontdesk') : null,
  answeredAt: inq.answered_at,
  createdAt: inq.created_at,
  source: inq.source,
})

// readOnly: Manager / Business Owner check that every inquiry got answered
const FrontdeskInquiriesPage = ({ userName, token, readOnly = false, focusTarget }) => {
  const [rawInquiries, setRawInquiries] = useState([])
  const [nameById, setNameById] = useState({})
  const [filter, setFilter] = useState('unanswered')
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [drafts, setDrafts] = useState({})
  const [sendingId, setSendingId] = useState(null)
  useFocusHighlight(focusTarget)

  const refetch = useCallback(() => {
    if (!token) return
    listInquiries({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setRawInquiries(res.data) })
      .catch(() => {})
  }, [token])
  useEffect(refetch, [refetch])
  useVisiblePolling(refetch, POLL_INTERVAL_MS)
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
  }, [refetch])

  useEffect(() => {
    if (!token) return
    listAccounts({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setNameById(Object.fromEntries(res.data.map((a) => [a.user_id, a.name]))) })
      .catch(() => {})
  }, [token])

  const inquiries = rawInquiries.map((inq) => toRow(inq, nameById))
  const unanswered = inquiries.filter((inq) => inq.status !== 'answered')
  const answered = inquiries.filter((inq) => inq.status === 'answered')
  const responseRate = inquiries.length ? Math.round((answered.length / inquiries.length) * 100) : 100
  const searchTerm = search.trim().toLowerCase()
  const visible = (filter === 'all' ? inquiries : filter === 'answered' ? answered : unanswered)
    .filter((inq) => !searchTerm || [inq.name, inq.text, inq.reply].some((value) => value?.toLowerCase().includes(searchTerm)))
  // Oldest unanswered first so nobody waits longest; answered newest first
  const sorted = [...visible].sort((a, b) => (
    filter === 'unanswered' ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt)
  ))
  const pagination = paginate(sorted, page)

  const sendReply = async (inq) => {
    const reply = (drafts[inq.id] || '').trim()
    if (!reply) return
    setSendingId(inq.id)
    try {
      const res = await answerInquiryApi({ token, inquiry_id: inq.id, reply })
      if (!res?.success) { alert(res?.message || 'Could not send this reply. Please try again.'); return }
      setDrafts((prev) => ({ ...prev, [inq.id]: '' }))
      refetch()
      logAuditEvent({
        role: 'frontdesk',
        actor: userName,
        module: 'Client Inquiries',
        action: 'Answered client inquiry',
        details: `${inq.name}: "${inq.text.slice(0, 60)}"`,
      })
    } catch (err) {
      alert(err?.message || 'Could not send this reply. Please try again.')
    } finally {
      setSendingId(null)
    }
  }

  return (
    <>
      <style>{`
        .inquiries__stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
        .inquiries__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .9rem 1rem; }
        .inquiries__stat-value { font-size: 1.5rem; font-weight: 800; color: var(--teal); }
        .inquiries__stat-value--warn { color: #b8860b; }
        .inquiries__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .inquiries__banner { display: flex; align-items: center; gap: .6rem; padding: .75rem 1rem; border-radius: var(--radius-sm); margin-bottom: 1.25rem; font-size: .9rem; font-weight: 600; }
        .inquiries__banner--ok { background: #e6f6e8; color: #2e7d32; }
        .inquiries__banner--warn { background: #fff4d6; color: #8a5d00; }
        .inquiries__toolbar { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
        .inquiries__tabs { display: flex; gap: .5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .inquiries__tab { border: 1.5px solid var(--border); background: var(--white); color: var(--text); border-radius: 999px; padding: .4rem .95rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; }
        .inquiries__tab--active { background: var(--teal); border-color: var(--teal); color: #fff; }
        .inquiries__list { display: flex; flex-direction: column; gap: .85rem; max-height: 560px; overflow-y: auto; padding-right: .25rem; }
        .inquiry { border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 1rem 1.1rem; background: var(--white); }
        .inquiry--open { border-left: 4px solid #e6a817; }
        .inquiry__head { display: flex; justify-content: space-between; align-items: center; gap: .75rem; margin-bottom: .5rem; flex-wrap: wrap; }
        .inquiry__who { font-weight: 700; color: var(--teal); }
        .inquiry__meta { font-size: .78rem; color: var(--text-muted); margin-left: .5rem; font-weight: 500; }
        .inquiry__text { margin: 0 0 .75rem; color: var(--text); line-height: 1.55; }
        .inquiry__reply { background: var(--cream, #faf8f5); border-radius: 10px; padding: .7rem .85rem; font-size: .9rem; color: var(--text-light); line-height: 1.55; }
        .inquiry__reply strong { display: block; color: var(--text); font-size: .78rem; margin-bottom: .2rem; }
        .inquiry__form { display: flex; gap: .5rem; align-items: flex-end; }
        .inquiry__input { flex: 1; min-height: 44px; resize: vertical; border: 1px solid var(--border); border-radius: 10px; padding: .6rem .75rem; font: inherit; font-size: .88rem; color: var(--text); background: var(--white); }
        .inquiry__input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .inquiry__send { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .6rem 1.1rem; font: inherit; font-size: .82rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .inquiry__send:disabled { opacity: .45; cursor: not-allowed; }
        .inquiries__empty { text-align: center; color: var(--text-muted); padding: 2rem 1rem; }
        @media (max-width: 900px) { .inquiries__stats { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .inquiry__form { flex-direction: column; align-items: stretch; } }
      `}</style>

      <div className="inquiries__stats">
        <MetricCard label="Total Inquiries" value={inquiries.length} iconType="node" iconColor="blue" icon={<MessagesSquare size={22} />} />
        <MetricCard label="Unanswered" value={unanswered.length} iconType="node" iconColor="amber" icon={<MessageCircleQuestion size={22} />} />
        <MetricCard label="Answered" value={answered.length} iconType="node" iconColor="green" icon={<MessageCircleReply size={22} />} />
        <MetricCard label="Response Rate" value={`${responseRate}%`} iconType="node" iconColor="purple" icon={<Gauge size={22} />} />
      </div>

      {unanswered.length === 0 ? (
        <div className="inquiries__banner inquiries__banner--ok">✓ All client inquiries have been answered.</div>
      ) : (
        <div className="inquiries__banner inquiries__banner--warn">
          {unanswered.length} client {unanswered.length === 1 ? 'inquiry is' : 'inquiries are'} still waiting for a reply.
        </div>
      )}

      <DashboardCard title="Inquiries from PawBot">
        <div className="inquiries__toolbar">
          <div className="inquiries__tabs">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                className={`inquiries__tab ${filter === f.key ? 'inquiries__tab--active' : ''}`}
                onClick={() => { setFilter(f.key); setPage(1) }}
              >
                {f.label} ({f.key === 'all' ? inquiries.length : f.key === 'answered' ? answered.length : unanswered.length})
              </button>
            ))}
          </div>
          <SearchInput
            placeholder="Search inquiries"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          />
        </div>

        {sorted.length === 0 ? (
          <div className="inquiries__empty">{searchTerm ? 'No inquiries match your search.' : 'No inquiries here.'}</div>
        ) : (
          <div className="inquiries__list">
            {pagination.pageItems.map((inq) => {
              const isAnswered = inq.status === 'answered'
              const statusLabel = isAnswered ? 'Answered' : 'Unanswered'
              return (
                <div key={inq.id} className={`inquiry ${isAnswered ? '' : 'inquiry--open'}`} data-focus-id={inq.id}>
                  <div className="inquiry__head">
                    <div>
                      <span className="inquiry__who">{inq.name}</span>
                      <span className="inquiry__meta">{formatWhen(inq.createdAt)} · via {inq.source || 'PawBot'}</span>
                    </div>
                    <StatusBadge status={statusLabel} colorOverride={STATUS_COLORS[statusLabel]} />
                  </div>
                  <p className="inquiry__text">{inq.text}</p>
                  {isAnswered ? (
                    <div className="inquiry__reply">
                      <strong>Reply by {inq.answeredBy} · {formatWhen(inq.answeredAt)}</strong>
                      {inq.reply}
                    </div>
                  ) : readOnly ? (
                    <div className="inquiry__reply"><strong>Waiting for Frontdesk to reply</strong></div>
                  ) : (
                    <div className="inquiry__form">
                      <textarea
                        className="inquiry__input"
                        rows={2}
                        placeholder="Write a reply to the client…"
                        value={drafts[inq.id] || ''}
                        onChange={(e) => setDrafts((prev) => ({ ...prev, [inq.id]: e.target.value }))}
                      />
                      <button
                        type="button"
                        className="inquiry__send"
                        disabled={!(drafts[inq.id] || '').trim() || sendingId === inq.id}
                        onClick={() => sendReply(inq)}
                      >
                        {sendingId === inq.id ? 'Sending...' : 'Send Reply'}
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
        <TablePagination page={pagination.current} totalPages={pagination.totalPages} onChange={setPage} />
      </DashboardCard>
    </>
  )
}

export default FrontdeskInquiriesPage
