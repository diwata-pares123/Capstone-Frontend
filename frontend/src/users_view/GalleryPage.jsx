import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Lightbox from '../components/Lightbox'

const VIDEO_NUMBERS = new Set([26, 27, 28, 29])

const galleryItems = Array.from({ length: 30 }, (_, i) => i + 1).map((num) => ({
  num,
  isVideo: VIDEO_NUMBERS.has(num),
  src: `/${num}.${VIDEO_NUMBERS.has(num) ? 'mp4' : 'JPG'}`,
  alt: `Pawsitive moment ${num}`,
}))

const GalleryPage = ({ onBack }) => {
  const [activeItem, setActiveItem] = useState(null)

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
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.25rem;
        }
        .gallery-page__item {
          position: relative;
          border-radius: var(--radius-md, 12px);
          overflow: hidden;
          background: linear-gradient(135deg, #e0e0e0, #d0d0d0);
          aspect-ratio: 4 / 3;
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
            {galleryItems.map((item) => (
              <div key={item.num} className="gallery-page__item">
                {item.isVideo ? (
                  <video src={item.src} controls preload="metadata" />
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
        </div>
      </div>

      <Lightbox item={activeItem} onClose={() => setActiveItem(null)} />
    </>
  )
}

export default GalleryPage
