import { Candidate, JobPosition } from '../types'
import './candidate-overview-tab.css'

interface CandidateOverviewTabProps {
  candidate: Candidate
  job: JobPosition | undefined
}

export default function CandidateOverviewTab({ candidate, job }: CandidateOverviewTabProps) {
  return (
    <div className="candidate-overview">
      <section className="candidate-overview__section">
        <h3 className="candidate-overview__section-title">Basis-Informationen</h3>
        <div className="candidate-overview__grid">
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Name</span>
            <span className="candidate-overview__value">
              {candidate.firstName} {candidate.lastName}
            </span>
          </div>
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Stelle</span>
            <span className="candidate-overview__value">{job?.title || '—'}</span>
          </div>
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Stage</span>
            <span className="candidate-overview__value">{candidate.stage}</span>
          </div>
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Bewerbungsdatum</span>
            <span className="candidate-overview__value">{candidate.appliedAt || '—'}</span>
          </div>
        </div>
      </section>

      <section className="candidate-overview__section">
        <h3 className="candidate-overview__section-title">Kontakt</h3>
        <div className="candidate-overview__grid">
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Telefon</span>
            <span className="candidate-overview__value">{candidate.phone || '—'}</span>
          </div>
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">E-Mail</span>
            <span className="candidate-overview__value">{candidate.email || '—'}</span>
          </div>
        </div>
      </section>

      <section className="candidate-overview__section">
        <h3 className="candidate-overview__section-title">Erwartung</h3>
        <div className="candidate-overview__grid">
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Erwartetes Gehalt</span>
            <span className="candidate-overview__value">{candidate.expectedSalary || '—'}</span>
          </div>
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Quelle</span>
            <span className="candidate-overview__value">{candidate.source || '—'}</span>
          </div>
          <div className="candidate-overview__item">
            <span className="candidate-overview__label">Interview Termin</span>
            <span className="candidate-overview__value">{candidate.interviewAt || '—'}</span>
          </div>
        </div>
      </section>
    </div>
  )
}

