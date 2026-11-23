import { useState } from 'react'
import { ArrowLeft, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import Lightbox from '../components/Lightbox'

const VIDEO_NUMBERS = new Set([26, 27, 28, 29])

const galleryItems = Array.from({ length: 30 }, (_, i) => i + 1).map((num) => ({
  num,
  isVideo: VIDEO_NUMBERS.has(num),
  src: `/${num}.${VIDEO_NUMBERS.has(num) ? 'mp4' : 'JPG'}`,
  alt: `Pawsitive moment ${num}`,
}))

const ITEMS_PER_PAGE = 15
const totalPages = Math.ceil(galleryItems.length / ITEMS_PER_PAGE)

const ROW_VARIANTS = {
  left: '2fr 1fr 1fr',
  middle: '1fr 2fr 1fr',
  right: '1fr 1fr 2fr',
}

// Cycles which tile is the "wide" one row by row: left, middle, right, middle, left, ...
const ROW_VARIANT_CYCLE = ['left', 'middle', 'right', 'middle']

const getRowTemplate = (row, rowIdx) => {
  if (row.length === 3) return ROW_VARIANTS[ROW_VARIANT_CYCLE[rowIdx % ROW_VARIANT_CYCLE.length]]
  if (row.length === 2) return '1fr 1fr'
  return '1fr'
}

const chunk = (arr, size) => {
  const rows = []
  for (let i = 0; i < arr.length; i += size) rows.push(arr.slice(i, i + size))
  return rows
}

const GalleryPage = ({ onBack }) => {
  const [activeItem, setActiveItem] = useState(null)
  const [page, setPage] = useState(0)

  const pageItems = galleryItems.slice(page * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE + ITEMS_PER_PAGE)
  const rows = chunk(pageItems, 3)

  const goToPage = (next) => {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <style>{`
        .gallery-page {
          background: var(--white);
          min-height: 100vh;
          padding: 3rem 2rem 5rem;
        }
        .gallery-page__container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .gallery-page__back {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: none;
          border: none;
          color: var(--teal);
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          font-family: inherit;
          padding: 0;
          min-height: 36px; /* 21px tall was too small to tap on phones */
          margin-bottom: 1.5rem;
        }
        .gallery-page__back:hover {
          color: var(--gold);
        }
        .gallery-page__header {
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .gallery-page__title {
          font-size: 2.25rem;
          font-weight: 800;
          color: var(--teal);
          margin: 0 0 0.5rem;
        }
        .gallery-page__subtitle {
          color: var(--text-muted, #666);
          margin: 0;
        }
        .gallery-page__grid {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .gallery-page__row {
          display: grid;
          gap: 1.25rem;
          height: 260px;
        }
        @media (max-width: 1024px) {
          .gallery-page__row {
            height: 220px;
          }
        }
        @media (max-width: 640px) {
          .gallery-page__row {
            grid-template-columns: 1fr !important;
            height: auto;
          }
        }
        .gallery-page__item {
          position: relative;
          border-radius: var(--radius-md, 12px);
          overflow: hidden;
          background: linear-gradient(135deg, #e0e0e0, #d0d0d0);
          height: 100%;
        }
        @media (max-width: 640px) {
          .gallery-page__item {
            height: 220px;
          }
        }
        .gallery-page__item img,
        .gallery-page__item video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .gallery-page__item img {
          cursor: pointer;
          transition: transform 0.25s ease;
        }
        .gallery-page__item img:hover {
          transform: scale(1.04);
        }
        .gallery-page__item--video {
          cursor: pointer;
          position: relative;
        }
        .gallery-page__play {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0, 0, 0, 0.15);
          color: #fff;
          pointer-events: none;
        }
        .gallery-page__play svg {
          filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5));
        }
        .gallery-page__pagination {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: 2.5rem;
        }
        .gallery-page__page-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1.5px solid #d0d0d0;
          background: var(--white);
          color: #555;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .gallery-page__page-btn:hover:not(:disabled) {
          background: #f5f5f5;
          border-color: #999;
          color: #333;
        }
        .gallery-page__page-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }
        .gallery-page__page-label {
          font-weight: 600;
          color: #333;
          font-size: 0.9rem;
          min-width: 60px;
          text-align: center;
        }
        @media (max-width: 640px) {
          .gallery-page { padding: 2rem 1rem 3rem; }
          .gallery-page__title { font-size: 1.75rem; }
        }
      `}</style>

      <div className="gallery-page">
        <div className="gallery-page__container">
          <button className="gallery-page__back" onClick={onBack}>
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <div className="gallery-page__header">
            <h1 className="gallery-page__title">Pawsitive's Gallery</h1>
            <p className="gallery-page__subtitle">All the snapshots and clips of joy, care, and tail-wagging moments at our facility.</p>
          </div>

          <div className="gallery-page__grid">
            {rows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="gallery-page__row"
                style={{ gridTemplateColumns: getRowTemplate(row, rowIdx) }}
              >
                {row.map((item) => (
                  <div
                    key={item.num}
                    className={`gallery-page__item${item.isVideo ? ' gallery-page__item--video' : ''}`}
                    onClick={item.isVideo ? () => setActiveItem(item) : undefined}
                  >
                    {item.isVideo ? (
                      <>
                        <video src={item.src} preload="metadata" muted />
                        <div className="gallery-page__play">
                          <Play size={40} fill="currentColor" />
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        onClick={() => setActiveItem(item)}
                      />
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="gallery-page__pagination">
              <button
                className="gallery-page__page-btn"
                onClick={() => goToPage(page - 1)}
                disabled={page === 0}
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="gallery-page__page-label">{page + 1} of {totalPages}</span>
              <button
                className="gallery-page__page-btn"
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages - 1}
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <Lightbox item={activeItem} onClose={() => setActiveItem(null)} />
    </>
  )
}

export default GalleryPage
