import { Candidate, HiringStage } from '../types'
import CandidateCard from './CandidateCard'
import './pipeline-column.css'

interface PipelineColumnProps {
  stage: HiringStage
  candidates: Candidate[]
  jobId: string
}

export default function PipelineColumn({ stage, candidates, jobId }: PipelineColumnProps) {
  const stageCandidates = candidates.filter((c) => c.stage === stage)

  return (
    <div className="pipeline-column">
      <div className="pipeline-column__header">
        <h3 className="pipeline-column__title">{stage}</h3>
        <span className="pipeline-column__count">{stageCandidates.length}</span>
      </div>
      <div className="pipeline-column__content">
        {stageCandidates.length === 0 ? (
          <div className="pipeline-column__empty">Keine Kandidaten</div>
        ) : (
          stageCandidates.map((candidate) => (
            <CandidateCard
              key={candidate.id}
              candidate={candidate}
              jobId={jobId}
            />
          ))
        )}
      </div>
    </div>
  )
}

