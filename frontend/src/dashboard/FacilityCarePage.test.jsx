import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import FacilityCarePage from './FacilityCarePage.jsx'
import { listCareCompletions, listCareTasks, setCareCompletion } from '../services/facilityService.js'

jest.mock('../services/facilityService.js', () => ({
  listCareTasks: jest.fn(),
  createCareTask: jest.fn(),
  updateCareTask: jest.fn(),
  deleteCareTask: jest.fn(),
  listCareCompletions: jest.fn(),
  setCareCompletion: jest.fn(),
}))

jest.mock('../utils/auditLog.js', () => ({
  logAuditEvent: jest.fn(),
}))

const TASK = {
  task_id: 'task-1',
  type: 'sanitation',
  title: 'Clean kennel area',
  area: 'Kennels',
  assignee: 'Pet Attendant',
  time: '08:00',
  frequency: 'daily',
}

describe('FacilityCarePage task completion', () => {
  let completions

  beforeEach(() => {
    jest.clearAllMocks()
    completions = []
    listCareTasks.mockResolvedValue({ success: true, data: [TASK] })
    listCareCompletions.mockImplementation(async () => ({ success: true, data: completions }))
    setCareCompletion.mockImplementation(async ({ task_id, date, done }) => {
      completions = done ? [{ task_id, date, by: 'Pet Attendant', at: new Date().toISOString() }] : []
      return { success: true }
    })
  })

  it('updates the done-today count after confirming task completion', async () => {
    render(<FacilityCarePage role="pet_attendant" userName="QA Attendant" token="staff-token" />)

    expect(await screen.findByText('0/1')).toBeInTheDocument()
    const today = screen.getByText('TODAY').closest('.fc-day')
    fireEvent.click(within(today).getByRole('button', { name: /Mark done/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Mark Done' }))

    expect(await screen.findByText('1/1')).toBeInTheDocument()
    await waitFor(() => expect(setCareCompletion).toHaveBeenCalledWith(expect.objectContaining({
      token: 'staff-token',
      task_id: 'task-1',
      done: true,
    })))
  })

  it('does not let an older completion fetch undo a newer task update', async () => {
    let resolveInitialFetch
    listCareCompletions.mockImplementationOnce(() => new Promise((resolve) => {
      resolveInitialFetch = resolve
    }))
    render(<FacilityCarePage role="pet_attendant" userName="QA Attendant" token="staff-token" />)

    const today = await screen.findByText('TODAY')
    fireEvent.click(within(today.closest('.fc-day')).getByRole('button', { name: /Mark done/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Mark Done' }))

    expect(await screen.findByText('1/1')).toBeInTheDocument()
    expect(listCareCompletions).toHaveBeenCalledTimes(1)
    await act(async () => {
      resolveInitialFetch({ success: true, data: [] })
    })
    expect(screen.getByText('1/1')).toBeInTheDocument()
  })

  it('restores the count and shows an error when the completion save fails', async () => {
    setCareCompletion.mockRejectedValueOnce(new Error('Permission denied'))
    render(<FacilityCarePage role="pet_attendant" userName="QA Attendant" token="staff-token" />)

    expect(await screen.findByText('0/1')).toBeInTheDocument()
    const today = screen.getByText('TODAY').closest('.fc-day')
    fireEvent.click(within(today).getByRole('button', { name: /Mark done/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Mark Done' }))

    expect(await screen.findByRole('alert')).toHaveTextContent('Permission denied')
    expect(screen.getByText('0/1')).toBeInTheDocument()
  })
})
