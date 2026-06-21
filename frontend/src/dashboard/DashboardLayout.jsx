const DashboardLayout = ({ title, subtitle, onSettings, children }) => {
  return (
    <>
      <style>{`
        .dashboard-layout {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }
        .dashboard-header {
          background: var(--teal);
          color: var(--white);
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: var(--shadow-md);
          gap: 1rem;
        }
        .dashboard-header__title {
          font-size: 1.5rem;
          font-weight: 800;
          margin: 0;
        }
        .dashboard-header__subtitle {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.7);
          margin-top: 0.25rem;
        }
        .dashboard-header__actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .dashboard-header__role {
          background: var(--gold);
          color: var(--teal-dark);
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .dashboard-header__settings {
          background: rgba(255, 255, 255, 0.1);
          color: var(--white);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 999px;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .dashboard-header__settings:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .dashboard-main {
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
          .dashboard-main {
            padding: 1rem;
          }
        }
      `}</style>
      <div className="dashboard-layout">
        <header className="dashboard-header">
          <div>
            <h1 className="dashboard-header__title">{title}</h1>
            {subtitle && <div className="dashboard-header__subtitle">{subtitle}</div>}
          </div>
          <div className="dashboard-header__actions">
            <span className="dashboard-header__role">Dashboard</span>
            {onSettings && (
              <button className="dashboard-header__settings" onClick={onSettings}>Settings</button>
            )}
          </div>
        </header>
        <main className="dashboard-main">{children}</main>
      </div>
    </>
  )
}

export default DashboardLayout
