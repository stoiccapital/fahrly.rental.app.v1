import { MaintenanceJob } from '../types'
import EmptyState from '../../../shared/ui/EmptyState'
import './maintenance-notes-tab.css'

interface MaintenanceNotesTabProps {
  job: MaintenanceJob
}

export default function MaintenanceNotesTab({ job }: MaintenanceNotesTabProps) {
  if (!job.notes || job.notes.trim() === '') {
    return (
      <EmptyState
        title="Noch keine Notizen"
        hint="Notizen werden hier angezeigt, sobald sie hinzugefügt wurden."
      />
    )
  }

  return (
    <div className="maintenance-notes-tab">
      <div className="maintenance-notes-tab__content">
        <p className="maintenance-notes-tab__text">{job.notes}</p>
      </div>
    </div>
  )
}

