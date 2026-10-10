import { useEffect, useState } from 'react'
import { BASKETS, COMMON_BELONGINGS } from '../utils/belongingsStore.js'

// Front desk records where a pet's things are stored during check-in.
// `existing` (the real, already-fetched belongings record for this booking,
// or null) is passed in by the parent rather than fetched here, since the
// real backend call is async and this component stays simple/synchronous.
const BelongingsModal = ({ booking, mode = 'checkin', existing = null, takenBaskets = [], onCancel, onSave }) => {
  const [basket, setBasket] = useState(existing?.basket || BASKETS.find((b) => !takenBaskets.includes(b)) || 'A')
  const [items, setItems] = useState(existing?.items || [])
  const [other, setOther] = useState('')
  const [note, setNote] = useState(existing?.note || '')
  const [noBelongings, setNoBelongings] = useState(existing ? existing.basket === null : false)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onCancel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onCancel])

  const toggleItem = (item) =>
    setItems((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]))

  const addOther = () => {
    const value = other.trim()
    if (value && !items.includes(value)) setItems((prev) => [...prev, value])
    setOther('')
  }

  const customItems = items.filter((i) => !COMMON_BELONGINGS.includes(i))

  const submit = (e) => {
    e.preventDefault()
    // recorded_by is set server-side from the authenticated user — don't send it.
    onSave(noBelongings
      ? { basket: null, items: [], note: note.trim() }
      : { basket, items, note: note.trim() })
  }

  return (
    <div className="bm-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel() }}>
      <style>{`
        .bm-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.4); display: flex; align-items: center; justify-content: center; padding: 16px; z-index: 1000; }
        .bm-modal { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-md); width: 100%; max-width: 520px; max-height: calc(100vh - 32px); overflow-y: auto; padding: 1.5rem; display: flex; flex-direction: column; gap: 1.1rem; }
        .bm-modal h2 { margin: 0; font-size: 1.2rem; color: var(--teal); }
        .bm-sub { margin: .2rem 0 0; font-size: .85rem; color: var(--text-light); }
        .bm-label { display: block; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .4px; color: var(--text-muted); margin-bottom: .45rem; }
        .bm-baskets { display: grid; grid-template-columns: repeat(5, 1fr); gap: .4rem; }
        .bm-basket {
          border: 1.5px solid var(--border); background: var(--white); border-radius: 10px; padding: .55rem 0; font: inherit;
          font-weight: 800; font-size: 1rem; color: var(--teal); cursor: pointer; position: relative;
        }
        .bm-basket.active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .bm-basket:disabled { opacity: .4; cursor: not-allowed; text-decoration: line-through; }
        .bm-chips { display: flex; flex-wrap: wrap; gap: .4rem; }
        .bm-chip { border: 1.5px solid var(--border); background: var(--white); border-radius: 999px; padding: .35rem .75rem; font: inherit; font-size: .8rem; font-weight: 600; color: var(--text); cursor: pointer; }
        .bm-chip.active { background: #e1f3f3; border-color: var(--teal); color: var(--teal); }
        .bm-row { display: flex; gap: .5rem; margin-top: .5rem; }
        .bm-input, .bm-textarea { width: 100%; box-sizing: border-box; border: 1.5px solid var(--border); border-radius: 8px; padding: .55rem .7rem; font: inherit; font-size: .85rem; color: var(--text); background: var(--white); outline: none; transition: border-color 0.2s, box-shadow 0.2s; }
        .bm-input:focus, .bm-textarea:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .bm-textarea { min-height: 80px; resize: vertical; }
        .bm-check { display: flex; align-items: center; gap: .5rem; font-size: .85rem; color: var(--text); cursor: pointer; }
        .bm-actions { display: flex; justify-content: flex-end; gap: .5rem; }
        .bm-btn { border: 1.5px solid var(--teal); background: var(--teal); color: var(--white); border-radius: 8px; padding: .55rem 1.1rem; font: inherit; font-size: .85rem; font-weight: 700; cursor: pointer; }
        .bm-btn.ghost { background: var(--white); color: var(--teal); }
        .bm-btn.small { padding: .55rem .8rem; }
        .bm-btn:disabled { opacity: .45; cursor: not-allowed; }
      `}</style>
      <form className="bm-modal" role="dialog" aria-modal="true" aria-labelledby="bm-title" onSubmit={submit}>
        <div>
          <h2 id="bm-title">{mode === 'checkin' ? 'Check in' : 'Edit belongings'} · {booking.pet}</h2>
          <p className="bm-sub">{booking.customer} · {booking.service} · {booking.time}</p>
        </div>

        <label className="bm-check">
          <input type="checkbox" checked={noBelongings} onChange={(e) => setNoBelongings(e.target.checked)} />
          No belongings left with us
        </label>

        {!noBelongings && (
          <>
            <div>
              <span className="bm-label">Stored in basket</span>
              <div className="bm-baskets">
                {BASKETS.map((b) => {
                  const taken = takenBaskets.includes(b) && b !== existing?.basket
                  return (
                    <button
                      key={b}
                      type="button"
                      className={`bm-basket ${basket === b ? 'active' : ''}`}
                      disabled={taken}
                      title={taken ? 'In use by another pet' : `Basket ${b}`}
                      onClick={() => setBasket(b)}
                    >
                      {b}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <span className="bm-label">What&apos;s inside</span>
              <div className="bm-chips">
                {[...COMMON_BELONGINGS, ...customItems].map((item) => (
                  <button key={item} type="button" className={`bm-chip ${items.includes(item) ? 'active' : ''}`} onClick={() => toggleItem(item)}>
                    {item}
                  </button>
                ))}
              </div>
              <div className="bm-row">
                <input
                  className="bm-input"
                  value={other}
                  onChange={(e) => setOther(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addOther() } }}
                  placeholder="Other item (e.g. vitamins)"
                />
                <button type="button" className="bm-btn ghost small" onClick={addOther} disabled={!other.trim()}>Add</button>
              </div>
            </div>
          </>
        )}

        <div>
          <span className="bm-label">Note for the pet attendant / groomer</span>
          <textarea
            className="bm-textarea"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Wet food is in the fridge, labeled with the pet's name."
          />
        </div>

        <div className="bm-actions">
          <button type="button" className="bm-btn ghost" onClick={onCancel}>Cancel</button>
          <button type="submit" className="bm-btn">{mode === 'checkin' ? 'Save & check in' : 'Save'}</button>
        </div>
      </form>
    </div>
  )
}

export default BelongingsModal
