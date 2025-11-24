import { useParams, useNavigate } from 'react-router-dom'
import { MaintenanceJob } from '../types'
import { getMaintenanceJobById } from '../mockMaintenance'
import MaintenanceOverviewTab from '../components/MaintenanceOverviewTab'
import MaintenanceDocumentsTab from '../components/MaintenanceDocumentsTab'
import MaintenanceCostsTab from '../components/MaintenanceCostsTab'
import MaintenanceHistoryTab from '../components/MaintenanceHistoryTab'
import MaintenanceNotesTab from '../components/MaintenanceNotesTab'
import Tabs from '../../../shared/ui/Tabs'
import Badge from '../../../shared/ui/Badge'
import './maintenance-detail.css'

function getStatusVariant(status: MaintenanceJob['status']) {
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

function getPriorityVariant(priority: MaintenanceJob['priority']) {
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

export default function MaintenanceDetailPage() {
  const { maintenanceId } = useParams<{ maintenanceId: string }>()
  const navigate = useNavigate()
  const job = maintenanceId ? getMaintenanceJobById(maintenanceId) : undefined

  if (!job) {
    return (
      <div className="maintenance-detail">
        <button
          className="maintenance-detail__back"
          onClick={() => navigate('/fleet/maintenance')}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <span>Zurück</span>
        </button>
        <div className="maintenance-detail__error">
          <h1>Wartung nicht gefunden</h1>
          <p>Die angeforderte Wartung existiert nicht.</p>
        </div>
      </div>
    )
  }

  const isOverdue =
    job.dueDate &&
    new Date(job.dueDate) < new Date() &&
    job.status !== 'Abgeschlossen'

  const formatDate = (dateString?: string) => {
    if (!dateString) return '—'
    return new Date(dateString).toLocaleDateString('de-DE')
  }

  const formatCost = (cost?: number) => {
    if (cost === undefined || cost === null) return '—'
    return `${cost.toLocaleString('de-DE')} €`
  }

  return (
    <div className="maintenance-detail">
      <button
        className="maintenance-detail__back"
        onClick={() => navigate('/fleet/maintenance')}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        <span>Zurück</span>
      </button>

      {isOverdue && (
        <div className="maintenance-detail__alert">
          <span className="maintenance-detail__alert-icon">⚠️</span>
          <span className="maintenance-detail__alert-text">Überfällig!</span>
        </div>
      )}

      <div className="maintenance-detail__header">
        <div className="maintenance-detail__header-top">
          <h1 className="maintenance-detail__title">{job.type}</h1>
          <div className="maintenance-detail__badges">
            <Badge variant={getPriorityVariant(job.priority)}>
              {job.priority}
            </Badge>
            <Badge variant={getStatusVariant(job.status)}>
              {job.status}
            </Badge>
          </div>
        </div>

        <div className="maintenance-detail__header-info">
          <div className="maintenance-detail__info-item">
            <span className="maintenance-detail__info-label">Fahrzeug:</span>
            <span className="maintenance-detail__info-value">{job.vehicleName}</span>
          </div>
          <div className="maintenance-detail__info-item">
            <span className="maintenance-detail__info-label">Fällig am:</span>
            <span className="maintenance-detail__info-value">{formatDate(job.dueDate)}</span>
          </div>
          <div className="maintenance-detail__info-item">
            <span className="maintenance-detail__info-label">Erledigt am:</span>
            <span className="maintenance-detail__info-value">
              {formatDate(job.completedAt)}
            </span>
          </div>
          <div className="maintenance-detail__info-item">
            <span className="maintenance-detail__info-label">Geschätzte Kosten:</span>
            <span className="maintenance-detail__info-value">
              {formatCost(job.estimatedCost)}
            </span>
          </div>
          <div className="maintenance-detail__info-item">
            <span className="maintenance-detail__info-label">Tatsächliche Kosten:</span>
            <span className="maintenance-detail__info-value">
              {formatCost(job.actualCost)}
            </span>
          </div>
        </div>
      </div>

      <Tabs
        defaultTab="overview"
        tabs={[
          {
            id: 'overview',
            label: 'Übersicht',
            content: <MaintenanceOverviewTab job={job} />,
          },
          {
            id: 'documents',
            label: 'Dokumente',
            content: <MaintenanceDocumentsTab />,
          },
          {
            id: 'costs',
            label: 'Kosten',
            content: <MaintenanceCostsTab />,
          },
          {
            id: 'history',
            label: 'Historie',
            content: <MaintenanceHistoryTab />,
          },
          {
            id: 'notes',
            label: 'Notizen',
            content: <MaintenanceNotesTab job={job} />,
          },
        ]}
      />
    </div>
  )
}

