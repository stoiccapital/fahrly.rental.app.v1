import { Link } from 'react-router-dom'
import { Candidate } from '../types'
import Badge from '../../../shared/ui/Badge'
import './candidate-card.css'

interface CandidateCardProps {
  candidate: Candidate
  jobId: string
}

const stageVariantMap: Record<string, 'success' | 'warning' | 'danger' | 'neutral'> = {
  Eingang: 'neutral',
  Screening: 'neutral',
  Interview: 'warning',
  Angebot: 'warning',
  Eingestellt: 'success',
  Abgelehnt: 'danger',
}

export default function CandidateCard({ candidate, jobId }: CandidateCardProps) {
  const fullName = `${candidate.firstName} ${candidate.lastName}`
  const contact = candidate.phone || candidate.email || '—'

  return (
    <Link
      to={`/hr/recruiting/${jobId}/candidates/${candidate.id}`}
      className="candidate-card"
    >
      <div className="candidate-card__header">
        <h4 className="candidate-card__name">{fullName}</h4>
        <Badge variant={stageVariantMap[candidate.stage] || 'neutral'}>
          {candidate.stage}
        </Badge>
      </div>
      <div className="candidate-card__info">
        <p className="candidate-card__contact">{contact}</p>
        {candidate.expectedSalary && (
          <p className="candidate-card__salary">{candidate.expectedSalary}</p>
        )}
      </div>
    </Link>
  )
}

