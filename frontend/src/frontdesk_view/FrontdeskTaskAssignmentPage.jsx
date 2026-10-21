import { useState } from 'react'
import DashboardCard from '../dashboard/DashboardCard.jsx'
import DashboardTable from '../dashboard/DashboardTable.jsx'
import { CustomSelect } from '../components/PetFormFields.jsx'
import { getServiceInfo } from '../utils/serviceTypes.js'
import { Pencil } from 'lucide-react'

const dateOffset = (days) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const STAFF = [
  { id: 'attendant-1', name: 'Alex Rivera' },
  { id: 'attendant-2', name: 'Jamie Santos' },
  { id: 'attendant-3', name: 'Morgan Lee' },
]

const TASKS = [
  { id: 'booking-past-1', date: dateOffset(-2), time: '08:30 AM', service: 'Pet Hotel', serviceType: 'hotel', pet: 'Pudding', customer: 'Taylor Cruz', completed: true },
  { id: 'booking-past-2', date: dateOffset(-6), time: '02:00 PM', service: 'Daycare', serviceType: 'daycare', pet: 'Milo', customer: 'Jordan Reyes', completed: true },
  { id: 'booking-past-3', date: dateOffset(-12), time: '10:00 AM', service: 'Pet Grooming', serviceType: 'grooming', pet: 'Pepper', customer: 'Sam Dela Cruz', completed: true },
  { id: 'booking-1', date: dateOffset(0), time: '09:00 AM', service: 'Pet Hotel', serviceType: 'hotel', pet: 'Mochi', customer: 'Taylor Cruz' },
  { id: 'booking-2', date: dateOffset(0), time: '10:30 AM', service: 'Daycare', serviceType: 'daycare', pet: 'Biscuit', customer: 'Jordan Reyes' },
  { id: 'booking-3', date: dateOffset(1), time: '11:00 AM', service: 'Pet Hotel', serviceType: 'hotel', pet: 'Luna', customer: 'Sam Dela Cruz' },
  { id: 'booking-4', date: dateOffset(1), time: '01:30 PM', service: 'Daycare', serviceType: 'daycare', pet: 'Ollie', customer: 'Casey Tan' },
  { id: 'booking-5', date: dateOffset(2), time: '03:00 PM', service: 'Pet Grooming', serviceType: 'grooming', pet: 'Coco', customer: 'Avery Garcia' },
]

const formatDate = (date) => new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})
const DATE_FILTERS = ['Upcoming', 'Past 7 days', 'Past 30 days', 'All Dates']

const FrontdeskTaskAssignmentPage = () => {
  const [assignments, setAssignments] = useState({
    'booking-1': 'attendant-1',
    'booking-3': 'attendant-2',
    'booking-past-1': 'attendant-3',
    'booking-past-2': 'attendant-1',
    'booking-past-3': 'attendant-2',
  })
  const [dateFilter, setDateFilter] = useState('All Dates')
  const [editingTaskId, setEditingTaskId] = useState(null)
  const [draftStaffId, setDraftStaffId] = useState('')

  const today = dateOffset(0)
  const cutoff7 = dateOffset(-7)
  const cutoff30 = dateOffset(-30)
  const visibleTasks = TASKS.filter((task) => {
    if (dateFilter === 'Upcoming') return task.date >= today
    if (dateFilter === 'Past 7 days') return task.date < today && task.date >= cutoff7
    if (dateFilter === 'Past 30 days') return task.date < today && task.date >= cutoff30
    return true
  }).sort((a, b) => {
    const dateOrder = b.date.localeCompare(a.date)
    if (dateOrder !== 0) return dateOrder
    const timeToMinutes = (time) => {
      const [clock, period] = time.split(' ')
      const [hours, minutes] = clock.split(':').map(Number)
      return ((hours % 12) + (period === 'PM' ? 12 : 0)) * 60 + minutes
    }
    return timeToMinutes(b.time) - timeToMinutes(a.time)
  })

  const assignStaff = (taskId, staffId) => {
    setAssignments((current) => ({ ...current, [taskId]: staffId }))
  }

  const getStaffName = (staffId) => STAFF.find((member) => member.id === staffId)?.name || ''
  const startEditing = (taskId) => {
    setEditingTaskId(taskId)
    setDraftStaffId(assignments[taskId] || '')
  }
  const saveEditing = (taskId) => {
    assignStaff(taskId, draftStaffId)
    setEditingTaskId(null)
  }

  return (
    <>
      <style>{`
        .task-assignment-intro { color: var(--text-muted); margin: 0 0 1rem; line-height: 1.6; }
        .task-assignment-controls { display: flex; justify-content: flex-end; margin-bottom: 1rem; }
        .task-assignment-filter { width: min(100%, 230px); }
        .task-assignment-select-wrap { width: 220px; max-width: 100%; }
        .task-assignment-assign-wrap { width: 158px; }
        .task-assignment-assign-wrap .custom-select__trigger { border-radius: 9px; padding: .45rem .65rem .45rem .75rem; font-size: .85rem; }
        .task-assignment-service { display: inline-flex; align-items: center; border-radius: 999px; padding: .3rem .7rem; font-size: .78rem; font-weight: 700; white-space: nowrap; }
        .task-assignment-status { display: inline-flex; align-items: center; border-radius: 999px; padding: .3rem .65rem; font-size: .75rem; font-weight: 700; white-space: nowrap; }
        .task-assignment-status--completed { color: #2e7d32; background: #e6f6e8; }
        .task-assignment-status--upcoming { color: #9a6a00; background: #fff4d6; }
        .task-assignment-person { display: flex; align-items: center; gap: .4rem; width: 100%; min-width: 0; }
        .task-assignment-person > span { min-width: 0; max-width: 130px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .task-assignment-person--editing { width: 280px; min-width: 280px; }
        .task-assignment-person .task-assignment-select-wrap { width: 160px; }
        .task-assignment-edit-actions { display: flex; align-items: center; gap: .35rem; }
        .task-assignment-action { border: 0; border-radius: 999px; padding: .45rem .65rem; font: inherit; font-size: .75rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
        .task-assignment-action--edit { display: inline-flex; align-items: center; justify-content: center; flex: 0 0 34px; width: 34px; height: 34px; margin-left: auto; padding: 0; color: var(--teal); background: #e8f3f3; }
        .task-assignment-action--save { color: #fff; background: var(--teal); }
        .task-assignment-action--cancel { color: var(--text); background: var(--cream); }
        .task-assignment-completed { color: var(--text-muted); font-size: .85rem; font-weight: 600; }
        @media (max-width: 640px) {
          .task-assignment-controls { justify-content: stretch; }
          .task-assignment-filter { width: 100%; }
          .task-assignment-assign-wrap { width: 158px; }
          .task-assignment-person { width: 100%; min-width: 0; }
          .task-assignment-person--editing { width: 260px; min-width: 260px; }
          .task-assignment-person > span { max-width: 120px; }
          .task-assignment-person .task-assignment-select-wrap { width: 140px; }
        }
      `}</style>

      <DashboardCard title="Staff Task Assignments">
        <p className="task-assignment-intro">Assign staff to bookings and review assignments from previous days.</p>
        <div className="task-assignment-controls">
          <div className="task-assignment-filter">
            <CustomSelect
              value={dateFilter}
              options={DATE_FILTERS}
              onChange={setDateFilter}
              placeholder="Select date range"
              hidePlaceholderOption
            />
          </div>
        </div>
        <DashboardTable
          columns={['Appointment', 'Service', 'Pet', 'Customer', 'Status', 'Assigned Staff']}
          data={visibleTasks}
          renderRow={(task) => (
            <>
              <td>{formatDate(task.date)} · {task.time}</td>
              <td>
                {(() => {
                  const service = getServiceInfo(task.serviceType, task.service)
                  return (
                    <span
                      className="task-assignment-service"
                      style={{ color: service.color, backgroundColor: `${service.color}20` }}
                    >
                      {service.label}
                    </span>
                  )
                })()}
              </td>
              <td>{task.pet}</td>
              <td>{task.customer}</td>
              <td>
                <span className={`task-assignment-status ${task.completed ? 'task-assignment-status--completed' : 'task-assignment-status--upcoming'}`}>
                  {task.completed ? 'Completed' : 'Upcoming'}
                </span>
              </td>
              <td>
                {task.completed ? (
                  <span className="task-assignment-completed">
                    {getStaffName(assignments[task.id]) || 'Unassigned'}
                  </span>
                ) : editingTaskId === task.id ? (
                  <div className="task-assignment-person task-assignment-person--editing">
                    <div className="task-assignment-select-wrap">
                      <CustomSelect
                        value={getStaffName(draftStaffId)}
                        options={STAFF.map((member) => member.name)}
                        onChange={(name) => setDraftStaffId(STAFF.find((member) => member.name === name)?.id || '')}
                        placeholder="Unassign"
                      />
                    </div>
                    <div className="task-assignment-edit-actions">
                      <button className="task-assignment-action task-assignment-action--save" type="button" onClick={() => saveEditing(task.id)}>Save</button>
                      <button className="task-assignment-action task-assignment-action--cancel" type="button" onClick={() => setEditingTaskId(null)}>Cancel</button>
                    </div>
                  </div>
                ) : assignments[task.id] ? (
                  <div className="task-assignment-person">
                    <span>{getStaffName(assignments[task.id])}</span>
                    <button
                      className="task-assignment-action task-assignment-action--edit"
                      type="button"
                      onClick={() => startEditing(task.id)}
                      aria-label={`Edit assignment for ${task.pet}`}
                      title="Edit assignment"
                    >
                      <Pencil size={15} aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <div className="task-assignment-select-wrap task-assignment-assign-wrap">
                    <CustomSelect
                      value=""
                      options={STAFF.map((member) => member.name)}
                      onChange={(name) => assignStaff(task.id, STAFF.find((member) => member.name === name)?.id || '')}
                      placeholder="Assign staff"
                      hidePlaceholderOption
                    />
                  </div>
                )}
              </td>
            </>
          )}
        />
      </DashboardCard>
    </>
  )
}

export default FrontdeskTaskAssignmentPage
