const DashboardTable = ({ columns, data, renderRow, centered = false, emptyMessage = 'No data available' }) => {
  return (
    <>
      <style>{`
        .dashboard-table-wrapper {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }

        .dashboard-table {
          width: 100%;
          min-width: 100%;
          border-collapse: collapse;
        }
        .dashboard-table__head {
          text-align: ${centered ? 'center' : 'left'};
        }
        .dashboard-table__head th {
          padding: 0.75rem 1rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
        }
        .dashboard-table__body td {
          padding: 1rem;
          font-size: 0.9rem;
          color: var(--text);
          border-bottom: 1px solid var(--border);
          text-align: ${centered ? 'center' : 'left'};
        }
        .dashboard-table__row:last-child td {
          border-bottom: none;
        }
        .dashboard-table__body td.dashboard-table__empty {
          padding: 2rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
      `}</style>
      <div className="dashboard-table-wrapper">
        <table className="dashboard-table">
          <thead className="dashboard-table__head">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="dashboard-table__body">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="dashboard-table__empty">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((item, idx) => (
                <tr key={item?.id ?? idx} className="dashboard-table__row">
                  {renderRow(item, idx)}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default DashboardTable
