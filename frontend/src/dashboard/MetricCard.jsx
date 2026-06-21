const MetricCard = ({ label, value, icon }) => {
  return (
    <>
      <style>{`
        .metric-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .metric-card__icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(201, 169, 110, 0.15);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .metric-card__icon svg {
          width: 24px;
          height: 24px;
        }
        .metric-card__value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        .metric-card__label {
          font-size: 0.85rem;
          color: var(--text-light);
          font-weight: 500;
        }
      `}</style>
      <div className="metric-card">
        <div className="metric-card__icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {icon}
          </svg>
        </div>
        <div>
          <div className="metric-card__value">{value}</div>
          <div className="metric-card__label">{label}</div>
        </div>
      </div>
    </>
  )
}

export default MetricCard
