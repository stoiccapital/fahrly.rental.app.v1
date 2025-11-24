import { MaintenanceJob } from '../types'
import Badge from '../../../shared/ui/Badge'
import './maintenance-overview-tab.css'

interface MaintenanceOverviewTabProps {
  job: MaintenanceJob
}

export default function MaintenanceOverviewTab({ job }: MaintenanceOverviewTabProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return '—'
    return new Date(dateString).toLocaleDateString('de-DE')
  }

  const formatCost = (cost?: number) => {
    if (cost === undefined || cost === null) return '—'
    return `${cost.toLocaleString('de-DE')} €`
  }

  const formatKm = (km?: number) => {
    if (km === undefined || km === null) return '—'
    return `${km.toLocaleString('de-DE')} km`
  }

  return (
    <div className="maintenance-overview-tab">
      <section className="maintenance-overview-tab__section">
        <h3 className="maintenance-overview-tab__section-title">Basis-Informationen</h3>
        <div className="maintenance-overview-tab__grid">
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Fahrzeug</span>
            <span className="maintenance-overview-tab__value">{job.vehicleName}</span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Art</span>
            <span className="maintenance-overview-tab__value">{job.type}</span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Status</span>
            <span className="maintenance-overview-tab__value">
              <Badge
                variant={
                  job.status === 'Abgeschlossen'
                    ? 'success'
                    : job.status === 'In Arbeit'
                    ? 'warning'
                    : job.status === 'Kritisch'
                    ? 'danger'
                    : 'neutral'
                }
              >
                {job.status}
              </Badge>
            </span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Priorität</span>
            <span className="maintenance-overview-tab__value">
              <Badge
                variant={
                  job.priority === 'Kritisch'
                    ? 'danger'
                    : job.priority === 'Hoch'
                    ? 'warning'
                    : 'neutral'
                }
              >
                {job.priority}
              </Badge>
            </span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Erstellungsdatum</span>
            <span className="maintenance-overview-tab__value">
              {formatDate(job.createdAt)}
            </span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Fälligkeitsdatum</span>
            <span className="maintenance-overview-tab__value">
              {formatDate(job.dueDate)}
            </span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Abschlussdatum</span>
            <span className="maintenance-overview-tab__value">
              {formatDate(job.completedAt)}
            </span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">KM bei Wartung</span>
            <span className="maintenance-overview-tab__value">{formatKm(job.kmAtService)}</span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Anbieter/Werkstatt</span>
            <span className="maintenance-overview-tab__value">
              {job.provider || '—'}
            </span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Rechnungsnummer</span>
            <span className="maintenance-overview-tab__value">
              {job.invoiceNumber || '—'}
            </span>
          </div>
        </div>
      </section>

      <section className="maintenance-overview-tab__section">
        <h3 className="maintenance-overview-tab__section-title">Kosten</h3>
        <div className="maintenance-overview-tab__stack">
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Geschätzte Kosten</span>
            <span className="maintenance-overview-tab__value">
              {formatCost(job.estimatedCost)}
            </span>
          </div>
          <div className="maintenance-overview-tab__item">
            <span className="maintenance-overview-tab__label">Tatsächliche Kosten</span>
            <span className="maintenance-overview-tab__value">
              {formatCost(job.actualCost)}
            </span>
          </div>
        </div>
      </section>

      <section className="maintenance-overview-tab__section">
        <h3 className="maintenance-overview-tab__section-title">Kurzbeschreibung / Notizen</h3>
        <div className="maintenance-overview-tab__stack">
          <div className="maintenance-overview-tab__item maintenance-overview-tab__item--notes">
            <span className="maintenance-overview-tab__label">Notizen</span>
            <span className="maintenance-overview-tab__value">
              {job.notes || '—'}
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}

