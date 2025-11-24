import { useState } from 'react'
import { JobPosition, Candidate } from '../types'
import { mockJobs, mockCandidates } from '../mockRecruiting'
import JobCardGrid from '../components/JobCardGrid'
import JobModal from '../components/JobModal'
import Button from '../../../shared/ui/Button'
import './recruiting-home.css'

export default function RecruitingHomePage() {
  const [jobs, setJobs] = useState<JobPosition[]>(mockJobs)
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates)
  const [isJobModalOpen, setIsJobModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState<JobPosition | null>(null)

  const handleCreateJob = () => {
    setEditingJob(null)
    setIsJobModalOpen(true)
  }

  const handleEditJob = (job: JobPosition) => {
    setEditingJob(job)
    setIsJobModalOpen(true)
  }

  const handleSaveJob = (job: JobPosition, mode: 'add' | 'edit') => {
    if (mode === 'add') {
      setJobs((prev) => [...prev, job])
    } else {
      setJobs((prev) => prev.map((j) => (j.id === job.id ? job : j)))
    }
    setIsJobModalOpen(false)
    setEditingJob(null)
  }

  const handleDeleteJob = (jobId: string) => {
    setJobs((prev) => prev.filter((j) => j.id !== jobId))
    setCandidates((prev) => prev.filter((c) => c.jobId !== jobId))
  }

  return (
    <div className="recruiting-home">
      <div className="recruiting-home__header">
        <h1 className="recruiting-home__title">Recruiting</h1>
        <Button onClick={handleCreateJob}>Neue Stelle erstellen</Button>
      </div>

      <JobCardGrid
        jobs={jobs}
        candidates={candidates}
        onEditJob={handleEditJob}
        onDeleteJob={handleDeleteJob}
      />

      <JobModal
        isOpen={isJobModalOpen}
        onClose={() => {
          setIsJobModalOpen(false)
          setEditingJob(null)
        }}
        onSave={handleSaveJob}
        job={editingJob}
      />
    </div>
  )
}

