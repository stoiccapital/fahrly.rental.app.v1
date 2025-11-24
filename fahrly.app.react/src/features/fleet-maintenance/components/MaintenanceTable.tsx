import { MaintenanceJob } from '../types'
import Badge from '../../../shared/ui/Badge'
import MaintenanceRowActions from './MaintenanceRowActions'
import './maintenance-table.css'

interface MaintenanceTableProps {
  jobs: MaintenanceJob[]
  onRowClick: (jobId: string) => void
  onDelete: (jobId: string) => void
  onEdit: (job: MaintenanceJob) => void
}

export default function MaintenanceTable({
  jobs,
  onRowClick,
  onDelete,
  onEdit,
}: MaintenanceTableProps) {
  const getStatusVariant = (status: MaintenanceJob['status']) => {
    switch (status) {
      case 'Abgeschlossen':
        return 'success'
      case 'In Arbeit':
        return 'warning'
      case 'Kritisch':
        return 'danger'
      case 'Offen':
      default:
        return 'neutral'
    }
  }

  const getPriorityVariant = (priority: MaintenanceJob['priority']) => {
    switch (priority) {
      case 'Kritisch':
        return 'danger'
      case 'Hoch':
        return 'warning'
      case 'Mittel':
        return 'neutral'
      case 'Niedrig':
      default:
        return 'neutral'
    }
  }

  const getEffectiveStatus = (job: MaintenanceJob): MaintenanceJob['status'] => {
    if (job.status === 'Abgeschlossen') {
      return job.status
    }

    if (job.dueDate) {
      const dueDate = new Date(job.dueDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      dueDate.setHours(0, 0, 0, 0)

      if (dueDate < today) {
        return 'Kritisch'
      }
    }

    return job.status
  }

  const getEffectivePriority = (job: MaintenanceJob): MaintenanceJob['priority'] => {
    const effectiveStatus = getEffectiveStatus(job)
    if (effectiveStatus === 'Kritisch') {
      return 'Kritisch'
    }

    if (job.dueDate) {
      const dueDate = new Date(job.dueDate)
      const today = new Date()
      const daysUntilDue = Math.ceil(
        (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (daysUntilDue <= 14 && daysUntilDue >= 0 && job.priority !== 'Kritisch') {
        return 'Hoch'
      }
    }

    return job.priority
  }

  const formatDate = (dateString?: string) => {
    if (!dateString) return '—'
    const date = new Date(dateString)
    return date.toLocaleDateString('de-DE')
  }

  const formatCost = (cost?: number) => {
    if (cost === undefined || cost === null) return '—'
    return `${cost.toLocaleString('de-DE')} €`
  }

  return (
    <div className="maintenance-table-wrapper">
      <table className="maintenance-table">
        <thead>
          <tr>
            <th>Fahrzeug</th>
            <th>Art</th>
            <th>Status</th>
            <th>Priorität</th>
            <th>Fälligkeitsdatum</th>
            <th>Kosten</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => {
            const effectiveStatus = getEffectiveStatus(job)
            const effectivePriority = getEffectivePriority(job)
            const isOverdue = job.dueDate && new Date(job.dueDate) < new Date() && job.status !== 'Abgeschlossen'

            return (
              <tr
                key={job.id}
                className={`maintenance-table__row ${
                  isOverdue ? 'maintenance-table__row--overdue' : ''
                }`}
                onClick={() => onRowClick(job.id)}
              >
                <td>{job.vehicleName}</td>
                <td>{job.type}</td>
                <td>
                  <Badge variant={getStatusVariant(effectiveStatus)}>
                    {effectiveStatus}
                  </Badge>
                </td>
                <td>
                  <Badge variant={getPriorityVariant(effectivePriority)}>
                    {effectivePriority}
                  </Badge>
                </td>
                <td>
                  <span
                    className={
                      isOverdue
                        ? 'maintenance-table__date--overdue'
                        : ''
                    }
                  >
                    {formatDate(job.dueDate)}
                  </span>
                </td>
                <td>
                  {job.status === 'Abgeschlossen' && job.actualCost !== undefined
                    ? formatCost(job.actualCost)
                    : '—'}
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <MaintenanceRowActions
                    job={job}
                    onDelete={onDelete}
                    onEdit={onEdit}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

