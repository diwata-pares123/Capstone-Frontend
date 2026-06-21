import { useState } from 'react'
import SidebarLayout from '../dashboard/SidebarLayout.jsx'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import MetricCard from '../dashboard/MetricCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import StatusBadge from '../dashboard/StatusBadge.jsx'
import { bookings, tasks as initialTasks } from '../data/dashboardData.js'

const GrommerAttendantView = ({ onSettings, userName, role, onLogout }) => {
  const [taskList, setTaskList] = useState(initialTasks)
  const myBookings = bookings.filter((b) => b.staff === 'Anna' || b.staff === 'Carlo')
  const inProgress = myBookings.filter((b) => b.status === 'In Progress').length
  const pending = myBookings.filter((b) => b.status === 'Upcoming').length
  const completed = myBookings.filter((b) => b.status === 'Completed' || b.status === 'Checked Out').length

  const toggleTask = (id) => {
    setTaskList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  return (
    <SidebarLayout
      title="Dashboard"
      userName={userName}
      role={role}
      onLogout={onLogout}
      onSettings={onSettings}
      activeNav="Dashboard"
      navItems={[{ label: 'Dashboard' }]}
    >
      <style>{`
        .grommer-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .grommer-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .grommer-task { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-bottom: 1px solid var(--border); }
        .grommer-task:last-child { border-bottom: none; }
        .grommer-task input { width: 18px; height: 18px; accent-color: var(--teal); cursor: pointer; }
        .grommer-task label { font-size: 0.9rem; color: var(--text); cursor: pointer; }
        .grommer-task.completed label { text-decoration: line-through; color: var(--text-muted); }
        @media (max-width: 768px) {
          .grommer-metrics { grid-template-columns: 1fr; }
          .grommer-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="grommer-metrics">
        <MetricCard label="In Progress" value={inProgress} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
        <MetricCard label="Pending" value={pending} icon={<path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z" />} />
        <MetricCard label="Completed" value={completed} icon={<path d="M4.5 12.75l6 6 9-13.5" />} />
      </div>

      <div className="grommer-grid">
        <DashboardCard title="My Schedule">
          <DashboardTable
            columns={['Time', 'Service', 'Pet', 'Customer', 'Status']}
            data={myBookings}
            renderRow={(item) => (
              <>
                <td>{item.time}</td>
                <td>{item.service}</td>
                <td>{item.pet}</td>
                <td>{item.customer}</td>
                <td><StatusBadge status={item.status} /></td>
              </>
            )}
          />
        </DashboardCard>

        <DashboardCard title="My Tasks">
          {taskList.map((task) => (
            <div key={task.id} className={`grommer-task ${task.completed ? 'completed' : ''}`}>
              <input
                id={`task-${task.id}`}
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
              />
              <label htmlFor={`task-${task.id}`}>{task.label}</label>
            </div>
          ))}
        </DashboardCard>
      </div>
    </SidebarLayout>
  )
}

export default GrommerAttendantView
