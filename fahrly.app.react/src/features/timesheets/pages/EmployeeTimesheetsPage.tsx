import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { TimesheetEntry } from '../types'
import {
  getTimesheetsByEmployeeId,
  addTimesheet,
  deleteTimesheet,
  updateTimesheet,
} from '../mockTimesheets'
import { getEmployeeById } from '../../hr/mockEmployees'
import TimesheetTable from '../components/TimesheetTable'
import TimesheetModal from '../components/TimesheetModal'
import TimesheetSummaryBar from '../components/TimesheetSummaryBar'
import Button from '../../../shared/ui/Button'
import './employee-timesheets.css'

export default function EmployeeTimesheetsPage() {
  const { employeeId } = useParams<{ employeeId: string }>()
  const employee = employeeId ? getEmployeeById(employeeId) : null
  const employeeName = employee
    ? `${employee.firstName} ${employee.lastName}`
    : 'Unbekannter Mitarbeiter'

  const [entries, setEntries] = useState<TimesheetEntry[]>(
    employeeId ? getTimesheetsByEmployeeId(employeeId) : []
  )
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<TimesheetEntry | null>(null)

  const handleAddClick = () => {
    setEditingEntry(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (entry: TimesheetEntry) => {
    setEditingEntry(entry)
    setIsModalOpen(true)
  }

  const handleSave = (entry: TimesheetEntry, mode: 'add' | 'edit') => {
    if (mode === 'add') {
      addTimesheet(entry)
    } else {
      updateTimesheet(entry)
    }
    setEntries(employeeId ? getTimesheetsByEmployeeId(employeeId) : [])
    setIsModalOpen(false)
    setEditingEntry(null)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingEntry(null)
  }

  const handleDeleteEntry = (id: string) => {
    deleteTimesheet(id)
    setEntries(employeeId ? getTimesheetsByEmployeeId(employeeId) : [])
  }

  const handleSubmitEntry = (id: string) => {
    const entry = entries.find((e) => e.id === id)
    if (entry && entry.status === 'Offen') {
      const updated: TimesheetEntry = {
        ...entry,
        status: 'Eingereicht',
        updatedAt: new Date().toISOString(),
      }
      updateTimesheet(updated)
      setEntries(employeeId ? getTimesheetsByEmployeeId(employeeId) : [])
    }
  }

  if (!employeeId || !employee) {
    return (
      <div className="employee-timesheets">
        <Link to="/hr/timesheets" className="employee-timesheets__back">
          ← Zurück
        </Link>
        <p>Mitarbeiter nicht gefunden.</p>
      </div>
    )
  }

  return (
    <div className="employee-timesheets">
      <Link to="/hr/timesheets" className="employee-timesheets__back">
        ← Zurück
      </Link>

      <div className="employee-timesheets__header">
        <h1 className="employee-timesheets__title">
          {employeeName} — Stundenzettel
        </h1>
        <Button onClick={handleAddClick}>Eintrag hinzufügen</Button>
      </div>

      <TimesheetSummaryBar entries={entries} />

      <TimesheetTable
        entries={entries}
        onEdit={handleEditClick}
        onDelete={handleDeleteEntry}
        onSubmit={handleSubmitEntry}
        showEmployeeColumn={false}
      />

      <TimesheetModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        entry={editingEntry}
        defaultEmployeeId={employeeId}
      />
    </div>
  )
}

