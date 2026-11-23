// "‹ 1 of 2 ›" pager shown under long tables (same look as the Payments page's).
// Hidden when everything fits on one page.
export const PAGE_SIZE = 10

// Clamps the page and returns the slice to render, so callers can't end up
// on an empty page after a filter shrinks the list.
export const paginate = (items, page, pageSize = PAGE_SIZE) => {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const current = Math.min(Math.max(1, page), totalPages)
  return { totalPages, current, pageItems: items.slice((current - 1) * pageSize, current * pageSize) }
}

const TablePagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null
  return (
    <div className="table-pagination">
      <style>{`
        .table-pagination { display: flex; align-items: center; justify-content: center; gap: 1rem; margin-top: 1rem; }
        .table-pagination__btn { display: flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid var(--border, rgba(0,0,0,0.06)); background: var(--white, #fff); color: var(--teal, #0b3c3f); cursor: pointer; }
        .table-pagination__btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .table-pagination__label { font-weight: 600; color: var(--text, #333); font-size: 0.85rem; min-width: 60px; text-align: center; }
      `}</style>
      <button className="table-pagination__btn" type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Previous page">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
      </button>
      <span className="table-pagination__label">{page} of {totalPages}</span>
      <button className="table-pagination__btn" type="button" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Next page">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>
      </button>
    </div>
  )
}

export default TablePagination
