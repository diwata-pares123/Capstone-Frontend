const LiveTrackingSection = ({ pet, onTrack, showTitle = true }) => {
  const hasTrackingActivity = Boolean(pet?.locationStatus)
  const locationStatus = pet?.locationStatus || 'No tracking activity yet'
  const lastUpdated = pet?.lastUpdated

  return (
    <>
      <style>{`
        .live-tracking {
          padding: 2rem;
        }

        .live-tracking--compact {
          padding: 0;
        }

        .live-tracking__title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 2px solid var(--gold);
        }

        .live-tracking__row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }

        .live-tracking__status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          color: var(--text);
          font-weight: 500;
          min-width: 0;
        }

        .live-tracking__dot {
          width: 10px;
          height: 10px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #2a9d8f;
          box-shadow: 0 0 0 3px rgba(42, 157, 143, 0.2);
          animation: pulseDot 1.5s infinite;
        }

        .live-tracking__dot--idle {
          background: #b0b0b0;
          box-shadow: 0 0 0 3px rgba(176, 176, 176, 0.2);
          animation: none;
        }

        @keyframes pulseDot {
          0% { box-shadow: 0 0 0 3px rgba(42, 157, 143, 0.2); }
          50% { box-shadow: 0 0 0 6px rgba(42, 157, 143, 0.1); }
          100% { box-shadow: 0 0 0 3px rgba(42, 157, 143, 0.2); }
        }

        .live-tracking__button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 1.25rem;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          flex-shrink: 0;
        }

        .live-tracking__button:hover {
          background: var(--teal-light);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(11, 60, 63, 0.25);
        }

        @media (max-width: 768px) {
          .live-tracking__row {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>

      <div className={`live-tracking${showTitle ? '' : ' live-tracking--compact'}`}>
        {showTitle && <h2 className="live-tracking__title">Live Tracking</h2>}
        <div className="live-tracking__row">
          <div className="live-tracking__status">
            <span className={`live-tracking__dot${hasTrackingActivity ? '' : ' live-tracking__dot--idle'}`} />
            <span>{hasTrackingActivity ? `${locationStatus} · updated ${lastUpdated}` : locationStatus}</span>
          </div>
          <button className="live-tracking__button" onClick={onTrack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 10c0 6-8 10-8 10s-8-4-8-10a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Track {pet?.name || 'Pet'}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </button>
        </div>
      </div>
    </>
  )
}

export default LiveTrackingSection
