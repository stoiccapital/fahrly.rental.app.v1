import { JobPosition, Candidate } from '../types'
import JobCard from './JobCard'

interface JobCardGridProps {
  jobs: JobPosition[]
  candidates: Candidate[]
  onEditJob: (job: JobPosition) => void
  onDeleteJob: (jobId: string) => void
}

export default function JobCardGrid({
  jobs,
  candidates,
  onEditJob,
  onDeleteJob,
}: JobCardGridProps) {
  if (jobs.length === 0) {
    return (
      <div className="job-card-grid job-card-grid--empty">
        <p>Noch keine Stellen erstellt.</p>
      </div>
    )
  }

  return (
    <div className="job-card-grid">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          candidates={candidates}
          onEdit={onEditJob}
          onDelete={onDeleteJob}
        />
      ))}
    </div>
  )
}

