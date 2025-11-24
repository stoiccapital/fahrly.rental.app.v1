import { Candidate, HiringStage } from '../types'
import PipelineColumn from './PipelineColumn'
import './pipeline-board.css'

interface PipelineBoardProps {
  candidates: Candidate[]
  jobId: string
}

const stages: HiringStage[] = [
  'Eingang',
  'Screening',
  'Interview',
  'Angebot',
  'Eingestellt',
  'Abgelehnt',
]

export default function PipelineBoard({ candidates, jobId }: PipelineBoardProps) {
  return (
    <div className="pipeline-board">
      {stages.map((stage) => (
        <PipelineColumn
          key={stage}
          stage={stage}
          candidates={candidates}
          jobId={jobId}
        />
      ))}
    </div>
  )
}

