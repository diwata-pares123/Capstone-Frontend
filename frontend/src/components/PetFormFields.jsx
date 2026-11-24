import { useState, useEffect, useLayoutEffect, useRef } from 'react'
import { Check, ChevronDown, ChevronLeft, ChevronRight, Calendar } from 'lucide-react'

export const DOG_BREEDS = [
  'Akita', 'Australian Shepherd',
  'Beagle', 'Bichon Frise', 'Border Collie', 'Boxer', 'Brittany Spaniel', 'Bulldog',
  'Chihuahua', 'Chow Chow', 'Cocker Spaniel', 'Corgi',
  'Dachshund', 'Dalmatian', 'Doberman Pinscher',
  'German Shepherd', 'Golden Retriever', 'Great Dane', 'Greyhound',
  'Husky',
  'Jack Russell Terrier',
  'Labrador Retriever', 'Lhasa Apso',
  'Maltese', 'Mastiff', 'Miniature Pinscher',
  'Newfoundland',
  'Papillon', 'Pitbull', 'Pomeranian', 'Poodle', 'Pug',
  'Rottweiler',
  'Saint Bernard', 'Samoyed', 'Schnauzer', 'Shar Pei', 'Shiba Inu', 'Shih Tzu',
  'Yorkshire Terrier'
].sort()

export const CAT_BREEDS = [
  'Abyssinian', 'American Shorthair',
  'Balinese', 'Bengal', 'Birman', 'Bombay', 'British Shorthair', 'Burmese',
  'Cornish Rex', 'Cymric',
  'Devon Rex',
  'Egyptian Mau', 'Exotic Shorthair',
  'Javanese',
  'Korat',
  'LaPerm',
  'Maine Coon', 'Manx',
  'Norwegian Forest Cat',
  'Ocicat',
  'Persian', 'Peterbald',
  'Ragamuffin', 'Ragdoll', 'Russian Blue',
  'Savannah', 'Scottish Fold', 'Selkirk Rex', 'Siamese', 'Siberian', 'Singapura', 'Sphynx',
  'Tonkinese', 'Turkish Angora', 'Turkish Van'
].sort()

export const PET_FORM_ERROR_MESSAGES = {
  name: "Please enter your pet's name.",
  breed: 'Please select a breed.',
  birthdate: 'Please select a birthdate.',
  age: "Please enter your pet's age.",
  sex: 'Please select a sex.',
  weight: "Please enter your pet's weight.",
  vaccinationRecords: 'Please enter vaccination records.',
  dietaryRestrictions: 'Please enter dietary restrictions.',
  allergies: 'Please enter allergies.',
  disability: 'Please enter disability information.',
  medications: 'Please enter medications.',
  temperament: 'Please enter temperament.',
  triggers: 'Please enter triggers.',
  socialPreference: 'Please enter social preference.',
  compatibility: 'Please enter compatibility.',
  ownerName: "Please enter the owner's name.",
  contactNo: 'Please enter a contact number.',
}

// How long form error messages stay up before clearing themselves
export const ERROR_DISPLAY_MS = 3000

// Clears a form's error object a few seconds after errors appear
export const useAutoClearErrors = (errors, setErrors, ms = ERROR_DISPLAY_MS) => {
  const hasErrors = errors && Object.keys(errors).length > 0
  useEffect(() => {
    if (!hasErrors) return undefined
    const id = setTimeout(() => setErrors({}), ms)
    return () => clearTimeout(id)
  }, [errors, hasErrors, setErrors, ms])
}

// For <input type="number">: browsers still accept e, E, + and - there
// (e.g. "15.1e"). Blocks those keys so only digits and a decimal point go in.
export const numbersOnlyKeyDown = (e) => {
  if (['e', 'E', '+', '-'].includes(e.key)) e.preventDefault()
}
// Same, for counts (stock, quantities): no decimal point either
export const wholeNumbersOnlyKeyDown = (e) => {
  if (['e', 'E', '+', '-', '.'].includes(e.key)) e.preventDefault()
}
export const numbersOnlyPaste = (e) => {
  const text = e.clipboardData?.getData('text') ?? ''
  if (!/^\d*\.?\d*$/.test(text.trim())) e.preventDefault()
}

export const FieldError = ({ message }) => {
  if (!message) return null
  return (
    <span className="pet-form-field-error">
      <svg className="pet-form-field-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      {message}
    </span>
  )
}

// Dropdown menu box height: ~4 options visible, the rest scroll inside it
const MENU_MAX_HEIGHT = 180
const MENU_MIN_HEIGHT = 120

// Options are plain strings, or { value, label } when the two differ.
// variant matches the inputs next to it: 'field' for the larger page and modal
// inputs, 'compact' for the smaller ones in dense forms.
export const CustomSelect = ({ value, options, onChange, placeholder = '-- Select a Breed --', hidePlaceholderOption = true, className = '', ariaLabel, variant }) => {
  const [open, setOpen] = useState(false)
  const items = options.map((opt) => (typeof opt === 'object' ? opt : { value: opt, label: opt }))
  const selected = items.find((item) => item.value === value)
  const displayLabel = selected ? selected.label : value
  const wrapRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  // Every menu opens downward in the same fixed-height box (about 4 options
  // tall); longer lists scroll inside the menu instead of moving the page.
  // Measured before paint: the box only shrinks if the window is shorter than
  // that below the field, and only flips upward as a last resort when there's
  // less than MENU_MIN_HEIGHT of room below at all.
  const [placement, setPlacement] = useState({ up: false, maxHeight: MENU_MAX_HEIGHT })
  useLayoutEffect(() => {
    if (!open || !wrapRef.current) return
    const gap = 16
    const rect = wrapRef.current.getBoundingClientRect()
    const below = window.innerHeight - rect.bottom - gap
    const above = rect.top - gap
    const up = below < MENU_MIN_HEIGHT && above > below
    const room = up ? above : below
    setPlacement({ up, maxHeight: Math.max(MENU_MIN_HEIGHT, Math.min(MENU_MAX_HEIGHT, room)) })
  }, [open])

  useEffect(() => {
    if (open && listRef.current) {
      // Scroll only the menu itself to the selected option -- scrollIntoView
      // would also scroll the page when the menu sits near the window's edge
      const list = listRef.current
      const selectedEl = list.querySelector('.custom-select__option--selected')
      if (selectedEl) {
        const top = selectedEl.offsetTop
        const bottom = top + selectedEl.offsetHeight
        if (top < list.scrollTop) list.scrollTop = top - 8
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 8
      }
    }
  }, [open, placement])

  return (
    <div className={`custom-select ${variant ? `custom-select--${variant}` : ''} ${className}`.replace(/\s+/g, ' ').trim()} ref={wrapRef}>
      <style>{`
        .custom-select { position: relative; }
        /* Cards and table wrappers clip their overflow, which would cut the menu off */
        .dashboard-card:has(.custom-select__trigger--open),
        .dashboard-card:has(.custom-select__trigger--open) .dashboard-card__body,
        .dashboard-table-wrapper:has(.custom-select__trigger--open) { overflow: visible; }
        .custom-select__trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.65rem 1.1rem 0.65rem 0.85rem;
          border: 1px solid #d0d0d0;
          border-radius: 16px;
          font-family: inherit;
          font-size: 0.95rem;
          color: var(--text, #333333);
          background-color: #fff;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          box-sizing: border-box;
        }
        .custom-select__trigger:hover { border-color: var(--gold, #c9a96e); }
        .custom-select__trigger--open { border-color: var(--gold, #c9a96e); box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1); }
        .custom-select__placeholder { color: #9aa0a6; }
        .custom-select--field .custom-select__trigger { padding: 0.75rem 1rem 0.75rem 0.8rem; border-radius: var(--radius-sm, 12px); border-color: var(--border, #e5e5e5); }
        .custom-select--compact .custom-select__trigger { padding: 0.55rem 0.8rem 0.55rem 0.6rem; border-radius: 10px; border-color: var(--border, #e5e5e5); font-size: 0.88rem; }
        .custom-select--field .custom-select__trigger:hover, .custom-select--compact .custom-select__trigger:hover,
        .custom-select--field .custom-select__trigger--open, .custom-select--compact .custom-select__trigger--open { border-color: var(--gold, #c9a96e); }
        /* Arrow first, then the text filling the rest (beats page-level space-between overrides) */
        .custom-select .custom-select__trigger { justify-content: flex-start; gap: 0.5rem; }
        .custom-select__label { flex: 1; min-width: 0; text-align: left; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .custom-select__chevron { flex-shrink: 0; color: var(--teal, #0b3c3f); transition: transform 0.2s ease; }
        .custom-select__trigger--open .custom-select__chevron { transform: rotate(180deg); }
        .custom-select__menu {
          position: absolute;
          top: calc(100% + 0.6rem);
          left: 0;
          right: 0;
          z-index: 20;
          margin: 0;
          padding: 0.5rem;
          list-style: none;
          max-height: ${MENU_MAX_HEIGHT}px;
          overflow-y: auto;
          overscroll-behavior: contain;
          /* Grow to fit the longest option instead of being locked to the
             trigger's width (narrow two-column forms like Plan Content cut
             "Educational" off and scrolled sideways), never narrower than it */
          right: auto;
          width: max-content;
          min-width: 100%;
          max-width: min(320px, calc(100vw - 32px));
          overflow-x: hidden;
          box-sizing: border-box;
          /* Inside a <label> the menu inherited the label's uppercase/bold
             styling (e.g. .mk-cal__form label), widening every option */
          text-transform: none;
          letter-spacing: normal;
          font-weight: 400;
          white-space: normal;
          overflow-wrap: anywhere;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 12px 28px rgba(11, 60, 63, 0.18);
          border: 1px solid rgba(11, 60, 63, 0.08);
          animation: customSelectOpen 0.15s ease-out;
        }
        .custom-select .custom-select__menu.custom-select__menu--up { top: auto; bottom: calc(100% + 0.6rem); }
        @keyframes customSelectOpen {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .custom-select__option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 0.6rem 0.75rem;
          border-radius: 12px;
          font-size: 0.9rem;
          color: var(--text, #333333);
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease;
        }
        .custom-select__option--placeholder { color: #9aa0a6; font-style: italic; }
        .custom-select__option:hover { background: rgba(201, 169, 110, 0.14); color: var(--teal-dark, var(--teal, #0b3c3f)); }
        .custom-select__option--selected { background: var(--teal, #0b3c3f); color: #fff; font-weight: 600; }
        .custom-select__option--selected:hover { background: var(--teal-light, #164f52); color: #fff; }
        .custom-select__check { flex-shrink: 0; }
      `}</style>
      <button
        type="button"
        className={`custom-select__trigger${open ? ' custom-select__trigger--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
      >
        {/* Arrow on the left of the text (revision: every dropdown, every role) */}
        <ChevronDown size={18} className="custom-select__chevron" />
        <span className={`custom-select__label${displayLabel ? '' : ' custom-select__placeholder'}`}>{displayLabel || placeholder}</span>
      </button>
      {/* preventDefault: inside a <label>, clicking an option would otherwise
          also activate the trigger button and reopen the menu. */}
      {open && (
        <ul
          className={`custom-select__menu${placement.up ? ' custom-select__menu--up' : ''}`}
          style={{ maxHeight: placement.maxHeight }}
          role="listbox"
          ref={listRef}
          onClick={(e) => e.preventDefault()}
        >
          {!hidePlaceholderOption && (
            <li
              role="option"
              aria-selected={!value}
              className={`custom-select__option custom-select__option--placeholder${!value ? ' custom-select__option--selected' : ''}`}
              onClick={() => { onChange(''); setOpen(false) }}
            >
              {placeholder}
            </li>
          )}
          {items.map((item) => (
            <li
              key={item.value}
              role="option"
              aria-selected={value === item.value}
              className={`custom-select__option${value === item.value ? ' custom-select__option--selected' : ''}`}
              onClick={() => { onChange(item.value); setOpen(false) }}
            >
              <span>{item.label}</span>
              {value === item.value && <Check size={16} className="custom-select__check" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

const WEEKDAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const MONTH_LABELS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const parseISODate = (value) => {
  if (!value) return null
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return null
  return new Date(y, m - 1, d)
}

const toISODate = (date) => {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export const formatDateDisplay = (value) => {
  const date = parseISODate(value)
  if (!date) return ''
  return `${MONTH_LABELS[date.getMonth()].slice(0, 3)} ${date.getDate()}, ${date.getFullYear()}`
}

const isSameCalendarDay = (a, b) => (
  !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
)

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

export const BirthdatePicker = ({ value, onChange, placeholder = 'Select birthdate' }) => {
  const today = startOfDay(new Date())
  const selectedDate = parseISODate(value)
  const [open, setOpen] = useState(false)
  const [view, setView] = useState('days') // 'days' | 'years'
  const [viewDate, setViewDate] = useState(selectedDate || today)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) return
    setView('days')
    setViewDate(selectedDate || today)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false)
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const isCurrentMonth = year === today.getFullYear() && month === today.getMonth()

  const calendarDays = (() => {
    const firstDay = new Date(year, month, 1)
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const days = Array(firstDay.getDay()).fill(null)
    for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i))
    return days
  })()

  const goPrevMonth = () => setViewDate(new Date(year, month - 1, 1))
  const goNextMonth = () => { if (!isCurrentMonth) setViewDate(new Date(year, month + 1, 1)) }

  const handlePickDay = (date) => {
    if (!date || date > today) return
    onChange(toISODate(date))
    setOpen(false)
  }

  const yearOptions = Array.from({ length: today.getFullYear() - 1980 + 1 }, (_, i) => today.getFullYear() - i)

  return (
    <div className="birthdate-select" ref={wrapRef}>
      <button
        type="button"
        className={`birthdate-select__trigger${open ? ' birthdate-select__trigger--open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className={value ? '' : 'birthdate-select__placeholder'}>{value ? formatDateDisplay(value) : placeholder}</span>
        <Calendar size={16} className="birthdate-select__icon" />
      </button>
      {open && (
        <div className="birthdate-select__panel" role="dialog">
          {view === 'days' ? (
            <>
              <div className="birthdate-select__header">
                <button type="button" className="birthdate-select__nav" onClick={goPrevMonth} aria-label="Previous month">
                  <ChevronLeft size={16} />
                </button>
                <button type="button" className="birthdate-select__label" onClick={() => setView('years')}>
                  {MONTH_LABELS[month]} {year}
                </button>
                <button
                  type="button"
                  className="birthdate-select__nav"
                  onClick={goNextMonth}
                  disabled={isCurrentMonth}
                  aria-label="Next month"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <div className="birthdate-select__weekdays">
                {WEEKDAY_LABELS.map((d, i) => <span key={i}>{d}</span>)}
              </div>
              <div className="birthdate-select__grid">
                {calendarDays.map((date, idx) => {
                  if (!date) return <span key={idx} className="birthdate-select__day birthdate-select__day--empty" />
                  const disabled = date > today
                  const selected = isSameCalendarDay(date, selectedDate)
                  const isToday = isSameCalendarDay(date, today)
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={[
                        'birthdate-select__day',
                        selected ? 'birthdate-select__day--selected' : '',
                        isToday && !selected ? 'birthdate-select__day--today' : '',
                        disabled ? 'birthdate-select__day--disabled' : '',
                      ].filter(Boolean).join(' ')}
                      onClick={() => handlePickDay(date)}
                      disabled={disabled}
                    >
                      {date.getDate()}
                    </button>
                  )
                })}
              </div>
            </>
          ) : (
            <div className="birthdate-select__years">
              {yearOptions.map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`birthdate-select__year${y === year ? ' birthdate-select__year--selected' : ''}`}
                  onClick={() => { setViewDate(new Date(y, month, 1)); setView('days') }}
                >
                  {y}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
