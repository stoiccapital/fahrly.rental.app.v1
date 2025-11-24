import { TimesheetEntry } from '../types'
import './timesheet-row-actions.css'

interface TimesheetRowActionsProps {
  entry: TimesheetEntry
  onEdit: (entry: TimesheetEntry) => void
  onDelete: (id: string) => void
  onSubmit: (id: string) => void
}

export default function TimesheetRowActions({
  entry,
  onEdit,
  onDelete,
  onSubmit,
}: TimesheetRowActionsProps) {
  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation()
    onEdit(entry)
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm('Möchten Sie diesen Eintrag wirklich löschen?')) {
      onDelete(entry.id)
    }
  }

  const handleSubmit = (e: React.MouseEvent) => {
    e.stopPropagation()
    onSubmit(entry.id)
  }

  return (
    <div className="timesheet-row-actions">
      <button
        className="timesheet-row-actions__button"
        onClick={handleEdit}
        aria-label="Bearbeiten"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      </button>
      {entry.status === 'Offen' && (
        <button
          className="timesheet-row-actions__button"
          onClick={handleSubmit}
          aria-label="Einreichen"
          title="Einreichen"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      )}
      <button
        className="timesheet-row-actions__button timesheet-row-actions__button--danger"
        onClick={handleDelete}
        aria-label="Löschen"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h18" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  )
}

