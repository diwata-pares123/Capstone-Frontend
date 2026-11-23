import { useState, useEffect } from 'react'
import DashboardCard from './DashboardCard.jsx'
import StatusBadge from './StatusBadge.jsx'
import { isoDay } from '../utils/localStore.js'
import { MARKETING_PLATFORMS, MARKETING_TYPES, MARKETING_STATUSES } from '../utils/operationsStore.js'
import { logAuditEvent } from '../utils/auditLog.js'
import { listMarketingCalendar, createMarketingEntry, updateMarketingEntry, deleteMarketingEntry } from '../services/marketingService.js'
import { CustomSelect, FieldError, useAutoClearErrors } from '../components/PetFormFields.jsx'
import { PAWBOT_DATA_CHANGED_EVENT } from '../components/PawBotWidget.jsx'
import MetricCard from './MetricCard.jsx'
import { CalendarClock, CircleCheck, Lightbulb, PenLine } from 'lucide-react'

// Icon + color per content status (Idea → Drafting → Scheduled → Posted)
const STATUS_STAT = {
  Idea: { color: 'yellow', Icon: Lightbulb },
  Drafting: { color: 'blue', Icon: PenLine },
  Scheduled: { color: 'purple', Icon: CalendarClock },
  Posted: { color: 'green', Icon: CircleCheck },
}

// Calendar chips are colored by content type (not platform) so a day's
// plans can be told apart at a glance -- two TikTok posts used to both be black.
const TYPE_COLORS = {
  Promo: '#c62828',
  Event: '#6a1b9a',
  Educational: '#1565c0',
  'Pet Feature': '#2e7d32',
  Testimonial: '#ef6c00',
  Announcement: '#0b3c3f',
}
const STATUS_COLORS = {
  Idea: { bg: 'rgba(200,200,200,0.2)', color: '#777' },
  Drafting: { bg: '#fff3e0', color: '#ef6c00' },
  Scheduled: { bg: '#e3f2fd', color: '#1565c0' },
  Posted: { bg: '#e6f6e8', color: '#2e7d32' },
}
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const formatDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

const emptyForm = () => ({ id: null, date: isoDay(0), title: '', platform: 'Facebook', type: 'Promo', status: 'Idea', notes: '' })

const toClientEntry = (e) => ({
  id: e.entry_id,
  date: e.entry_date,
  title: e.title,
  platform: e.platform,
  type: e.type,
  status: e.status,
  notes: e.notes || '',
})

// GAP FIX: this used to be entirely local (marketingStore) -- a plan made
// on one browser was invisible to anyone else. Real
// POST/PATCH/DELETE /marketing/calendar(/:entry_id) + GET /marketing/calendar
// are now wired in. Confirmed live: Manager can write, Business Owner gets
// a real 403 on create/update/delete (matches the existing canEdit prop
// exactly), both can read.
//
// Marketing & digital content calendar. Manager plans and updates posts;
// Business Owner can view (canEdit = false) or edit too.
const MarketingCalendarPage = ({ canEdit = false, userName, role, token }) => {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1) })
  const [form, setForm] = useState(null)
  const [fieldErrors, setFieldErrors] = useState({})
  useAutoClearErrors(fieldErrors, setFieldErrors)
  const [platformFilter, setPlatformFilter] = useState('All')

  const refetch = () => {
    listMarketingCalendar({ token })
      .then((res) => { if (res?.success && Array.isArray(res.data)) setPosts(res.data.map(toClientEntry)) })
      .catch(() => {})
  }
  useEffect(() => { refetch() }, [token])

  // GAP FIX: same PAWBOT_DATA_CHANGED_EVENT already wired elsewhere -- a
  // chat-created/updated/deleted marketing entry left an already-open
  // calendar reading its own stale fetch from mount.
  useEffect(() => {
    window.addEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    return () => window.removeEventListener(PAWBOT_DATA_CHANGED_EVENT, refetch)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const visible = posts.filter((p) => platformFilter === 'All' || p.platform === platformFilter)
  const firstWeekday = month.getDay()
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => toISO(new Date(month.getFullYear(), month.getMonth(), i + 1))),
  ]
  const today = isoDay(0)
  const upcoming = visible.filter((p) => p.date >= today && p.status !== 'Posted').sort((a, b) => a.date.localeCompare(b.date))
  // Stat cards match what the calendar is showing: the month on screen and
  // the platform filter (they used to count every plan ever, ignoring both)
  const monthKey = toISO(month).slice(0, 7)
  const monthPosts = visible.filter((p) => String(p.date).startsWith(monthKey))
  const counts = MARKETING_STATUSES.reduce((acc, s) => ({ ...acc, [s]: monthPosts.filter((p) => p.status === s).length }), {})

  const save = async (e) => {
    e.preventDefault()
    const errors = {}
    if (!form.title.trim()) errors.title = 'Title is required.'
    if (!form.date) errors.date = 'Date is required.'
    // These always start with a value, but entries edited from older or
    // backend data could come in blank -- every field except Notes is required
    if (!form.platform) errors.platform = 'Platform is required.'
    if (!form.type) errors.type = 'Content type is required.'
    if (!form.status) errors.status = 'Status is required.'
    setFieldErrors(errors)
    if (Object.keys(errors).length > 0) return
    const payload = { date: form.date, title: form.title.trim(), platform: form.platform, type: form.type, status: form.status, notes: form.notes.trim() }
    setSaving(true)
    setError('')
    try {
      if (form.id) await updateMarketingEntry({ token, entry_id: form.id, ...payload })
      else await createMarketingEntry({ token, ...payload })
      refetch()
      logAuditEvent({ role, actor: userName, module: 'Marketing Calendar', action: form.id ? 'Updated content plan' : 'Added content plan', details: `${payload.title} (${payload.platform}, ${payload.date})` })
      setForm(null)
    } catch (err) {
      setError(err?.message || 'Failed to save this entry.')
    } finally {
      setSaving(false)
    }
  }

  const remove = async (post) => {
    setSaving(true)
    setError('')
    try {
      await deleteMarketingEntry({ token, entry_id: post.id })
      refetch()
      setForm(null)
    } catch (err) {
      setError(err?.message || 'Failed to delete this entry.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <style>{`
        .mk-cal__stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.25rem; }
        .mk-cal__stat { background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-sm); box-shadow: var(--shadow-sm); padding: .85rem 1rem; }
        .mk-cal__stat-value { font-size: 1.4rem; font-weight: 800; color: var(--teal); }
        .mk-cal__stat-label { font-size: .78rem; color: var(--text-light); font-weight: 600; }
        .mk-cal__toolbar { display: flex; align-items: center; justify-content: space-between; gap: .75rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .mk-cal__nav { display: flex; align-items: center; gap: .5rem; }
        .mk-cal__nav strong { min-width: 150px; text-align: center; color: var(--teal); }
        .mk-cal__icon-btn { width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; font-weight: 700; }
        .mk-cal__filter { min-width: 160px; }
        .mk-cal__form input, .mk-cal__form textarea { width: 100%; box-sizing: border-box; min-width: 0; border: 1px solid var(--border); border-radius: 10px; padding: .5rem .65rem; font: inherit; font-size: .86rem; background: #fff; color: var(--text); }
        .mk-cal__btn { border: 0; border-radius: 999px; background: var(--teal); color: #fff; padding: .55rem 1.05rem; font: inherit; font-size: .8rem; font-weight: 700; cursor: pointer; }
        .mk-cal__btn--ghost { background: var(--cream, #faf8f5); color: var(--text); }
        .mk-cal__btn--danger { background: #ffebee; color: #c62828; }
        .mk-cal__grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
        .mk-cal__weekday { font-size: .7rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; text-align: center; padding: .3rem 0; }
        .mk-cal__day { min-height: 92px; border: 1px solid var(--border); border-radius: 8px; padding: .3rem; background: var(--white); display: flex; flex-direction: column; gap: 3px; }
        .mk-cal__day--today { border-color: var(--gold); box-shadow: inset 0 0 0 1px var(--gold); }
        .mk-cal__day--empty { background: transparent; border: none; }
        .mk-cal__day-num { font-size: .72rem; font-weight: 700; color: var(--text-muted); }
        .mk-cal__chip { border: 0; text-align: left; font: inherit; font-size: .7rem; font-weight: 600; color: #fff; border-radius: 5px; padding: 2px 5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
        .mk-cal__chip:disabled { cursor: default; }
        .mk-cal__chip--posted { opacity: .55; }
        .mk-cal__layout { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 1.25rem; align-items: start; }
        .mk-cal__list { display: flex; flex-direction: column; gap: .55rem; }
        .mk-cal__list-item { border: 1px solid var(--border); border-radius: 10px; padding: .6rem .75rem; }
        .mk-cal__list-item strong { display: block; font-size: .88rem; color: var(--text); }
        .mk-cal__list-item span { font-size: .76rem; color: var(--text-muted); }
        .mk-cal__form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .6rem; }
        .mk-cal__form label { display: flex; flex-direction: column; gap: .25rem; font-size: .72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; }
        .mk-cal__form .mk-cal__full { grid-column: 1 / -1; }
        .mk-cal__req { color: #e53e3e; margin-left: 2px; }
        .mk-cal__form input.mk-cal__input--error { border-color: #e53e3e; }
        .mk-cal__form .pet-form-field-error { display: inline-flex; align-items: center; gap: .35rem; color: #e53e3e; font-size: .74rem; font-weight: 600; text-transform: none; }
        .mk-cal__form .pet-form-field-error-icon { width: 13px; height: 13px; flex-shrink: 0; }
        .mk-cal__legend { display: flex; flex-wrap: wrap; gap: .4rem .9rem; margin-top: .75rem; font-size: .74rem; color: var(--text-muted); }
        .mk-cal__legend-item { display: inline-flex; align-items: center; gap: .35rem; }
        .mk-cal__swatch { display: inline-block; width: 10px; height: 10px; border-radius: 3px; flex-shrink: 0; }
        .mk-cal__form textarea { min-height: 56px; resize: vertical; }
        .mk-cal__form-actions { grid-column: 1 / -1; display: flex; gap: .4rem; justify-content: flex-end; flex-wrap: wrap; }
        .mk-cal__empty { color: var(--text-muted); font-size: .85rem; margin: 0; }
        @media (max-width: 1100px) { .mk-cal__layout { grid-template-columns: 1fr; } }
        @media (max-width: 700px) {
          .mk-cal__stats { grid-template-columns: repeat(2, 1fr); }
          .mk-cal__day { min-height: 60px; }
          .mk-cal__chip { font-size: 0; height: 8px; padding: 0; }
        }
      `}</style>

      <div className="mk-cal__stats">
        {MARKETING_STATUSES.map((s) => {
          const { color, Icon } = STATUS_STAT[s] || { color: 'gray', Icon: Lightbulb }
          return <MetricCard key={s} label={s} value={counts[s]} iconType="node" iconColor={color} icon={<Icon size={22} />} />
        })}
      </div>

      <div className="mk-cal__layout">
        <DashboardCard title="Content Calendar">
          <div className="mk-cal__toolbar">
            <div className="mk-cal__nav">
              <button type="button" className="mk-cal__icon-btn" aria-label="Previous month" onClick={() => setMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))}>‹</button>
              <strong>{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</strong>
              <button type="button" className="mk-cal__icon-btn" aria-label="Next month" onClick={() => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))}>›</button>
            </div>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
              <CustomSelect variant="compact" className="mk-cal__filter" ariaLabel="Filter by platform" value={platformFilter} options={['All', ...MARKETING_PLATFORMS]} onChange={setPlatformFilter} hidePlaceholderOption />
              {canEdit && <button type="button" className="mk-cal__btn" onClick={() => { setFieldErrors({}); setForm(emptyForm()) }}>+ Plan Content</button>}
            </div>
          </div>
          <div className="mk-cal__grid">
            {WEEKDAYS.map((d) => <div key={d} className="mk-cal__weekday">{d}</div>)}
            {cells.map((day, i) => (day ? (
              <div key={day} className={`mk-cal__day ${day === today ? 'mk-cal__day--today' : ''}`}>
                <span className="mk-cal__day-num">{Number(day.slice(8))}</span>
                {visible.filter((p) => p.date === day).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`mk-cal__chip ${p.status === 'Posted' ? 'mk-cal__chip--posted' : ''}`}
                    style={{ background: TYPE_COLORS[p.type] || 'var(--teal)' }}
                    title={`${p.title} — ${p.type} · ${p.platform} (${p.status})`}
                    disabled={!canEdit}
                    onClick={() => { setFieldErrors({}); setForm({ ...p }) }}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            ) : <div key={`empty-${i}`} className="mk-cal__day mk-cal__day--empty" />))}
          </div>
          <div className="mk-cal__legend" aria-label="Content type colors">
            {MARKETING_TYPES.map((t) => (
              <span key={t} className="mk-cal__legend-item"><span className="mk-cal__swatch" style={{ background: TYPE_COLORS[t] }} />{t}</span>
            ))}
          </div>
        </DashboardCard>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {form && canEdit && (
            <DashboardCard title={form.id ? 'Edit Content' : 'Plan Content'}>
              <form className="mk-cal__form" onSubmit={save} noValidate>
                <label className="mk-cal__full"><span>Title<span className="mk-cal__req">*</span></span>
                  <input
                    type="text"
                    className={fieldErrors.title ? 'mk-cal__input--error' : ''}
                    aria-invalid={Boolean(fieldErrors.title)}
                    value={form.title}
                    onChange={(e) => { const title = e.target.value; setForm((f) => ({ ...f, title })); if (title.trim()) setFieldErrors(({ title: _t, ...rest }) => rest) }}
                  />
                  <FieldError message={fieldErrors.title} />
                </label>
                <label><span>Date<span className="mk-cal__req">*</span></span>
                  <input
                    type="date"
                    className={fieldErrors.date ? 'mk-cal__input--error' : ''}
                    aria-invalid={Boolean(fieldErrors.date)}
                    value={form.date}
                    onChange={(e) => { const date = e.target.value; setForm((f) => ({ ...f, date })); if (date) setFieldErrors(({ date: _d, ...rest }) => rest) }}
                  />
                  <FieldError message={fieldErrors.date} />
                </label>
                <label><span>Platform<span className="mk-cal__req">*</span></span>
                  <CustomSelect variant="compact" value={form.platform} options={MARKETING_PLATFORMS} onChange={(platform) => { setForm((f) => ({ ...f, platform })); setFieldErrors(({ platform: _p, ...rest }) => rest) }} hidePlaceholderOption />
                  <FieldError message={fieldErrors.platform} />
                </label>
                <label><span>Content Type<span className="mk-cal__req">*</span></span>
                  <CustomSelect variant="compact" value={form.type} options={MARKETING_TYPES} onChange={(type) => { setForm((f) => ({ ...f, type })); setFieldErrors(({ type: _t, ...rest }) => rest) }} hidePlaceholderOption />
                  <FieldError message={fieldErrors.type} />
                </label>
                <label><span>Status<span className="mk-cal__req">*</span></span>
                  <CustomSelect variant="compact" value={form.status} options={MARKETING_STATUSES} onChange={(status) => { setForm((f) => ({ ...f, status })); setFieldErrors(({ status: _s, ...rest }) => rest) }} hidePlaceholderOption />
                  <FieldError message={fieldErrors.status} />
                </label>
                <label className="mk-cal__full">Notes
                  <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} />
                </label>
                {error && <p className="mk-cal__full" style={{ color: '#c62828', fontSize: '.78rem', margin: 0 }}>{error}</p>}
                <div className="mk-cal__form-actions">
                  {form.id && <button type="button" className="mk-cal__btn mk-cal__btn--danger" disabled={saving} onClick={() => remove(form)}>Delete</button>}
                  <button type="button" className="mk-cal__btn mk-cal__btn--ghost" disabled={saving} onClick={() => setForm(null)}>Cancel</button>
                  <button type="submit" className="mk-cal__btn" disabled={saving}>Save</button>
                </div>
              </form>
            </DashboardCard>
          )}

          <DashboardCard title="Coming Up">
            {upcoming.length === 0 ? (
              <p className="mk-cal__empty">Nothing planned yet.</p>
            ) : (
              <div className="mk-cal__list">
                {upcoming.map((p) => (
                  <div key={p.id} className="mk-cal__list-item">
                    <strong>{p.title}</strong>
                    <span>{formatDate(p.date)} · {p.platform} · <span className="mk-cal__swatch" style={{ background: TYPE_COLORS[p.type] || 'var(--teal)', marginRight: 4 }} />{p.type}</span>
                    <div style={{ marginTop: '.35rem' }}><StatusBadge status={p.status} colorOverride={STATUS_COLORS[p.status]} /></div>
                  </div>
                ))}
              </div>
            )}
          </DashboardCard>
        </div>
      </div>
    </>
  )
}

export default MarketingCalendarPage
