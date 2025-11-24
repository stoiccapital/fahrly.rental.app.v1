import { Link } from 'react-router-dom'
import { JobPosition, Candidate, HiringStage } from '../types'
import Badge from '../../../shared/ui/Badge'
import './job-card.css'

interface JobCardProps {
  job: JobPosition
  candidates: Candidate[]
  onEdit: (job: JobPosition) => void
  onDelete: (jobId: string) => void
}

const stageOrder: HiringStage[] = ['Eingang', 'Screening', 'Interview', 'Angebot']

export default function JobCard({ job, candidates, onEdit, onDelete }: JobCardProps) {
  const jobCandidates = candidates.filter((c) => c.jobId === job.id)

  const getStageCount = (stage: HiringStage) => {
    return jobCandidates.filter((c) => c.stage === stage).length
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (window.confirm('Möchten Sie diese Stelle wirklich löschen? Alle zugehörigen Kandidaten werden ebenfalls gelöscht.')) {
      onDelete(job.id)
    }
  }

  const handleEdit = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onEdit(job)
  }

  return (
    <div className="job-card">
      <div className="job-card__header">
        <div className="job-card__title-row">
          <h3 className="job-card__title">{job.title}</h3>
          <Badge variant={job.status === 'Offen' ? 'success' : 'neutral'}>
            {job.status}
          </Badge>
        </div>
        {job.location && (
          <p className="job-card__location">{job.location}</p>
        )}
        {job.salaryRange && (
          <p className="job-card__salary">{job.salaryRange}</p>
        )}
      </div>

      <div className="job-card__stats">
        {stageOrder.map((stage) => {
          const count = getStageCount(stage)
          return (
            <div key={stage} className="job-card__stat">
              <span className="job-card__stat-label">{stage}</span>
              <span className="job-card__stat-value">{count}</span>
            </div>
          )
        })}
      </div>

      <div className="job-card__actions">
        <button
          className="job-card__action job-card__action--edit"
          onClick={handleEdit}
        >
          Bearbeiten
        </button>
        <button
          className="job-card__action job-card__action--delete"
          onClick={handleDelete}
        >
          Löschen
        </button>
        <Link
          to={`/hr/recruiting/${job.id}`}
          className="job-card__action job-card__action--primary"
        >
          Pipeline öffnen
        </Link>
      </div>
    </div>
  )
}

