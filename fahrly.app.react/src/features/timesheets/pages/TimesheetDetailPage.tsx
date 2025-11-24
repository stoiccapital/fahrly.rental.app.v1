import { useParams, useNavigate, Link } from 'react-router-dom'
import { TimesheetEntry } from '../types'
import { getTimesheetById, updateTimesheet } from '../mockTimesheets'
import Badge from '../../../shared/ui/Badge'
import Button from '../../../shared/ui/Button'
import './timesheet-detail.css'

export default function TimesheetDetailPage() {
  const { entryId } = useParams<{ entryId: string }>()
  const navigate = useNavigate()
  const entry = entryId ? getTimesheetById(entryId) : null

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}.${month}.${year}`
  }

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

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

  const handleApprove = () => {
    if (entry) {
      const updated: TimesheetEntry = {
        ...entry,
        status: 'Genehmigt',
        updatedAt: new Date().toISOString(),
      }
      updateTimesheet(updated)
      navigate('/hr/timesheets')
    }
  }

  const handleReject = () => {
    if (entry) {
      const updated: TimesheetEntry = {
        ...entry,
        status: 'Abgelehnt',
        updatedAt: new Date().toISOString(),
      }
      updateTimesheet(updated)
      navigate('/hr/timesheets')
    }
  }

  if (!entry) {
    return (
      <div className="timesheet-detail">
        <Link to="/hr/timesheets" className="timesheet-detail__back">
          ← Zurück
        </Link>
        <p>Stundenzettel nicht gefunden.</p>
      </div>
    )
  }

  return (
    <div className="timesheet-detail">
      <Link to="/hr/timesheets" className="timesheet-detail__back">
        ← Zurück
      </Link>

      <div className="timesheet-detail__card">
        <div className="timesheet-detail__header">
          <h1 className="timesheet-detail__title">Stundenzettel Details</h1>
          <Badge variant={getStatusVariant(entry.status)}>{entry.status}</Badge>
        </div>

        <div className="timesheet-detail__content">
          <div className="timesheet-detail__field">
            <span className="timesheet-detail__label">Mitarbeiter:</span>
            <span className="timesheet-detail__value">{entry.employeeName}</span>
          </div>

          <div className="timesheet-detail__field">
            <span className="timesheet-detail__label">Datum:</span>
            <span className="timesheet-detail__value">{formatDate(entry.date)}</span>
          </div>

          <div className="timesheet-detail__row">
            <div className="timesheet-detail__field">
              <span className="timesheet-detail__label">Startzeit:</span>
              <span className="timesheet-detail__value">{entry.startTime}</span>
            </div>

            <div className="timesheet-detail__field">
              <span className="timesheet-detail__label">Endzeit:</span>
              <span className="timesheet-detail__value">{entry.endTime}</span>
            </div>
          </div>

          <div className="timesheet-detail__row">
            <div className="timesheet-detail__field">
              <span className="timesheet-detail__label">Pause:</span>
              <span className="timesheet-detail__value">
                {entry.breakMinutes || 0} Minuten
              </span>
            </div>

            <div className="timesheet-detail__field">
              <span className="timesheet-detail__label">Stunden:</span>
              <span className="timesheet-detail__value">{entry.hours.toFixed(2)} h</span>
            </div>
          </div>

          {entry.vehicleId && (
            <div className="timesheet-detail__field">
              <span className="timesheet-detail__label">Fahrzeug:</span>
              <span className="timesheet-detail__value">{entry.vehicleId}</span>
            </div>
          )}

          {entry.notes && (
            <div className="timesheet-detail__field">
              <span className="timesheet-detail__label">Notizen:</span>
              <span className="timesheet-detail__value">{entry.notes}</span>
            </div>
          )}

          <div className="timesheet-detail__history">
            <div className="timesheet-detail__history-item">
              <span className="timesheet-detail__history-label">Erstellt:</span>
              <span className="timesheet-detail__history-value">
                {formatDateTime(entry.createdAt)}
              </span>
            </div>
            <div className="timesheet-detail__history-item">
              <span className="timesheet-detail__history-label">Aktualisiert:</span>
              <span className="timesheet-detail__history-value">
                {formatDateTime(entry.updatedAt)}
              </span>
            </div>
          </div>
        </div>

        {entry.status === 'Eingereicht' && (
          <div className="timesheet-detail__actions">
            <Button variant="secondary" onClick={handleReject}>
              Ablehnen
            </Button>
            <Button onClick={handleApprove}>Genehmigen</Button>
          </div>
        )}
      </div>
    </div>
  )
}

