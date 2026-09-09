import { X } from 'lucide-react'

const Lightbox = ({ item, onClose }) => {
  if (!item) return null

  return (
    <>
      <style>{`
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
          animation: lightboxFadeIn 0.2s ease;
          cursor: zoom-out;
        }
        .lightbox-content {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
          cursor: default;
        }
        .lightbox-content img,
        .lightbox-content video {
          max-width: 90vw;
          max-height: 90vh;
          display: block;
          border-radius: var(--radius-md, 12px);
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(0, 0, 0, 0.4));
        }
        .lightbox-close {
          position: absolute;
          top: -2.5rem;
          right: -0.5rem;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          padding: 0.25rem;
          display: flex;
        }
        .lightbox-close:hover {
          color: var(--gold, #c9a96e);
        }
        @keyframes lightboxFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 640px) {
          .lightbox-close { top: -2.2rem; right: 0; }
        }
      `}</style>
      <div className="lightbox-overlay" onClick={onClose}>
        <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
          <button className="lightbox-close" onClick={onClose} aria-label="Close">
            <X size={28} />
          </button>
          {item.isVideo ? (
            <video src={item.src} controls autoPlay />
          ) : (
            <img src={item.src} alt={item.alt || ''} />
          )}
        </div>
      </div>
    </>
  )
}

export default Lightbox
