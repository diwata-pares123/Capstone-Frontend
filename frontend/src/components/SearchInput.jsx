import { Search } from 'lucide-react'

// Search field with a leading magnifier icon. `className` goes on the input,
// `wrapClassName` on the wrapper (which grows to fill a flex toolbar).
const SearchInput = ({ value, onChange, placeholder = 'Search', className = '', wrapClassName = '', ariaLabel }) => (
  <div className={`search-input ${wrapClassName}`.trim()}>
    <style>{`
      .search-input { position: relative; flex: 1; min-width: 200px; display: flex; align-items: center; }
      .search-input__icon { position: absolute; left: 0.9rem; color: var(--text-muted); pointer-events: none; }
      .search-input__field { width: 100%; box-sizing: border-box; padding: 0.75rem 1rem 0.75rem 2.5rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
      .search-input__field:focus { border-color: var(--gold); }
    `}</style>
    <Search size={16} className="search-input__icon" aria-hidden="true" />
    <input
      className={`search-input__field ${className}`.trim()}
      type="text"
      placeholder={placeholder}
      aria-label={ariaLabel || placeholder}
      value={value}
      onChange={onChange}
    />
  </div>
)

export default SearchInput
