import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Candidate, HiringStage, JobPosition } from '../types'
import { mockJobs, mockCandidates } from '../mockRecruiting'
import Badge from '../../../shared/ui/Badge'
import Button from '../../../shared/ui/Button'
import Tabs from '../../../shared/ui/Tabs'
import CandidateOverviewTab from '../components/CandidateOverviewTab'
import CandidateDocumentsTab from '../components/CandidateDocumentsTab'
import CandidateInterviewTab from '../components/CandidateInterviewTab'
import CandidateHistoryTab from '../components/CandidateHistoryTab'
import CandidateNotesTab from '../components/CandidateNotesTab'
import './candidate-detail.css'

const stageFlow: HiringStage[] = ['Eingang', 'Screening', 'Interview', 'Angebot', 'Eingestellt']

export default function CandidateDetailPage() {
  const { jobId, cid } = useParams<{ jobId: string; cid: string }>()
  const [jobs] = useState<JobPosition[]>(mockJobs)
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates)

  const candidate = candidates.find((c) => c.id === cid)
  const job = jobs.find((j) => j.id === jobId)

  const updateCandidate = (updates: Partial<Candidate>) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === cid ? { ...c, ...updates } : c))
    )
  }

  const handleNextStage = () => {
    if (!candidate) return
    const currentIndex = stageFlow.indexOf(candidate.stage)
    if (currentIndex >= 0 && currentIndex < stageFlow.length - 1) {
      updateCandidate({ stage: stageFlow[currentIndex + 1] })
    }
  }

  const handleReject = () => {
    updateCandidate({ stage: 'Abgelehnt' })
  }

  const handleHire = () => {
    updateCandidate({ stage: 'Eingestellt' })
  }

  const canAdvance = candidate && stageFlow.includes(candidate.stage) && candidate.stage !== 'Eingestellt'
  const isFinal = candidate && (candidate.stage === 'Eingestellt' || candidate.stage === 'Abgelehnt')

  if (!candidate) {
    return (
      <div className="candidate-detail">
        <div className="candidate-detail__error">
          <h1>Kandidat nicht gefunden</h1>
          <p>Der angeforderte Kandidat existiert nicht.</p>
          <Link to={`/hr/recruiting/${jobId}`}>
            <Button>Zurück zur Pipeline</Button>
          </Link>
        </div>
      </div>
    )
  }

  const tabs = [
    {
      id: 'overview',
      label: 'Übersicht',
      content: <CandidateOverviewTab candidate={candidate} job={job} />,
    },
    {
      id: 'documents',
      label: 'Dokumente',
      content: <CandidateDocumentsTab />,
    },
    {
      id: 'interview',
      label: 'Interview',
      content: <CandidateInterviewTab />,
    },
    {
      id: 'history',
      label: 'Historie',
      content: <CandidateHistoryTab />,
    },
    {
      id: 'notes',
      label: 'Notizen',
      content: <CandidateNotesTab candidate={candidate} />,
    },
  ]

  const stageVariantMap: Record<string, 'success' | 'warning' | 'danger' | 'neutral'> = {
    Eingang: 'neutral',
    Screening: 'neutral',
    Interview: 'warning',
    Angebot: 'warning',
    Eingestellt: 'success',
    Abgelehnt: 'danger',
  }

  return (
    <div className="candidate-detail">
      <Link to={`/hr/recruiting/${jobId}`} className="candidate-detail__back">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 12 L6 8 L10 4" />
        </svg>
        Zurück
      </Link>

      <div className="candidate-detail__header">
        <div className="candidate-detail__header-info">
          <div className="candidate-detail__header-top">
            <h1 className="candidate-detail__title">
              {candidate.firstName} {candidate.lastName}
            </h1>
            <Badge variant={stageVariantMap[candidate.stage] || 'neutral'}>
              {candidate.stage}
            </Badge>
          </div>
          <div className="candidate-detail__header-meta">
            <div className="candidate-detail__meta-item">
              <span className="candidate-detail__meta-label">Bewerbungsdatum</span>
              <span className="candidate-detail__meta-value">{candidate.appliedAt || '—'}</span>
            </div>
            {candidate.phone && (
              <div className="candidate-detail__meta-item">
                <span className="candidate-detail__meta-label">Telefon</span>
                <span className="candidate-detail__meta-value">{candidate.phone}</span>
              </div>
            )}
            {candidate.email && (
              <div className="candidate-detail__meta-item">
                <span className="candidate-detail__meta-label">E-Mail</span>
                <span className="candidate-detail__meta-value">{candidate.email}</span>
              </div>
            )}
            {candidate.expectedSalary && (
              <div className="candidate-detail__meta-item">
                <span className="candidate-detail__meta-label">Erwartetes Gehalt</span>
                <span className="candidate-detail__meta-value">{candidate.expectedSalary}</span>
              </div>
            )}
            {candidate.source && (
              <div className="candidate-detail__meta-item">
                <span className="candidate-detail__meta-label">Quelle</span>
                <span className="candidate-detail__meta-value">{candidate.source}</span>
              </div>
            )}
          </div>
        </div>
        <div className="candidate-detail__actions">
          <Button
            onClick={handleNextStage}
            disabled={!canAdvance || isFinal}
            variant="primary"
          >
            Nächster Schritt
          </Button>
          <Button
            onClick={handleReject}
            disabled={isFinal}
            variant="secondary"
          >
            Ablehnen
          </Button>
          <Button
            onClick={handleHire}
            disabled={isFinal}
            variant="primary"
          >
            Einstellen
          </Button>
        </div>
      </div>

      <Tabs tabs={tabs} defaultTab="overview" />
    </div>
  )
}

