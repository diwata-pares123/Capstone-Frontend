const DashboardCard = ({ title, children, className = '', headerRight }) => {
  return (
    <>
      <style>{`
        .dashboard-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          overflow: hidden;
        }
        .dashboard-card--fixed-list {
          height: 420px;
          display: flex;
          flex-direction: column;
        }
        .dashboard-card--fixed-list .dashboard-card__body {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
        }
        .dashboard-card__header {
          padding: 1rem 1.25rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .dashboard-card__title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
          margin: 0;
        }
        .dashboard-card__body {
          padding: 1.25rem;
        }
      `}</style>
      <div className={`dashboard-card ${className}`}>
        {title && (
          <div className="dashboard-card__header">
            <h3 className="dashboard-card__title">{title}</h3>
            {headerRight && <div className="dashboard-card__right">{headerRight}</div>}
          </div>
        )}
        <div className="dashboard-card__body">{children}</div>
      </div>
    </>
  )
}

export default DashboardCard
