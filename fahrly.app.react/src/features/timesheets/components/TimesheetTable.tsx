import { useNavigate } from 'react-router-dom'
import { TimesheetEntry } from '../types'
import Badge from '../../../shared/ui/Badge'
import TimesheetRowActions from './TimesheetRowActions'
import './timesheet-table.css'

interface TimesheetTableProps {
  entries: TimesheetEntry[]
  onEdit: (entry: TimesheetEntry) => void
  onDelete: (id: string) => void
  onSubmit: (id: string) => void
  showEmployeeColumn?: boolean
}

export default function TimesheetTable({
  entries,
  onEdit,
  onDelete,
  onSubmit,
  showEmployeeColumn = true,
}: TimesheetTableProps) {
  const navigate = useNavigate()

  const getStatusVariant = (status: TimesheetEntry['status']) => {
    switch (status) {
      case 'Genehmigt':
        return 'success'
      case 'Eingereicht':
        return 'warning'
      case 'Abgelehnt':
        return 'danger'
      case 'Offen':
      default:
        return 'neutral'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  }

  const handleRowClick = (entryId: string) => {
    navigate(`/hr/timesheets/entry/${entryId}`)
  }

  return (
    <div className="timesheet-table-wrapper">
      <table className="timesheet-table">
        <thead>
          <tr>
            {showEmployeeColumn && <th>Mitarbeiter</th>}
            <th>Datum</th>
            <th>Start</th>
            <th>Ende</th>
            <th>Pause</th>
            <th>Stunden</th>
            <th>Status</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr
              key={entry.id}
              className="timesheet-table__row"
              onClick={() => handleRowClick(entry.id)}
            >
              {showEmployeeColumn && (
                <td className="timesheet-table__cell">
                  {entry.employeeName}
                </td>
              )}
              <td className="timesheet-table__cell">{formatDate(entry.date)}</td>
              <td className="timesheet-table__cell">{entry.startTime}</td>
              <td className="timesheet-table__cell">{entry.endTime}</td>
              <td className="timesheet-table__cell">
                {entry.breakMinutes || 0} min
              </td>
              <td className="timesheet-table__cell">{entry.hours.toFixed(2)}</td>
              <td className="timesheet-table__cell">
                <Badge variant={getStatusVariant(entry.status)}>
                  {entry.status}
                </Badge>
              </td>
              <td
                className="timesheet-table__cell"
                onClick={(e) => e.stopPropagation()}
              >
                <TimesheetRowActions
                  entry={entry}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onSubmit={onSubmit}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

