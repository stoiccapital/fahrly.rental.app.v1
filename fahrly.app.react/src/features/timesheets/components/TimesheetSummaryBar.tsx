import { TimesheetEntry } from '../types'
import './timesheet-summary-bar.css'

interface TimesheetSummaryBarProps {
  entries: TimesheetEntry[]
}

export default function TimesheetSummaryBar({ entries }: TimesheetSummaryBarProps) {
  const totalHours = entries.reduce((sum, entry) => sum + entry.hours, 0)

  const hoursByStatus = entries.reduce(
    (acc, entry) => {
      acc[entry.status] = (acc[entry.status] || 0) + entry.hours
      return acc
    },
    {} as Record<TimesheetEntry['status'], number>
  )

  const countByStatus = entries.reduce(
    (acc, entry) => {
      acc[entry.status] = (acc[entry.status] || 0) + 1
      return acc
    },
    {} as Record<TimesheetEntry['status'], number>
  )

  return (
    <div className="timesheet-summary-bar">
      <div className="timesheet-summary-bar__item">
        <span className="timesheet-summary-bar__label">Gesamtstunden:</span>
        <span className="timesheet-summary-bar__value">{totalHours.toFixed(2)} h</span>
      </div>
      <div className="timesheet-summary-bar__stats">
        <div className="timesheet-summary-bar__stat">
          <span className="timesheet-summary-bar__stat-label">Offen</span>
          <span className="timesheet-summary-bar__stat-value">
            {countByStatus.Offen || 0} ({hoursByStatus.Offen?.toFixed(2) || '0.00'} h)
          </span>
        </div>
        <div className="timesheet-summary-bar__stat">
          <span className="timesheet-summary-bar__stat-label">Eingereicht</span>
          <span className="timesheet-summary-bar__stat-value">
            {countByStatus.Eingereicht || 0} ({hoursByStatus.Eingereicht?.toFixed(2) || '0.00'} h)
          </span>
        </div>
        <div className="timesheet-summary-bar__stat">
          <span className="timesheet-summary-bar__stat-label">Genehmigt</span>
          <span className="timesheet-summary-bar__stat-value">
            {countByStatus.Genehmigt || 0} ({hoursByStatus.Genehmigt?.toFixed(2) || '0.00'} h)
          </span>
        </div>
        <div className="timesheet-summary-bar__stat">
          <span className="timesheet-summary-bar__stat-label">Abgelehnt</span>
          <span className="timesheet-summary-bar__stat-value">
            {countByStatus.Abgelehnt || 0} ({hoursByStatus.Abgelehnt?.toFixed(2) || '0.00'} h)
          </span>
        </div>
      </div>
    </div>
  )
}

