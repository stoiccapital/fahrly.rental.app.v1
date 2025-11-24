import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { JobPosition, Candidate } from '../types'
import { mockJobs, mockCandidates } from '../mockRecruiting'
import PipelineBoard from '../components/PipelineBoard'
import CandidateModal from '../components/CandidateModal'
import Badge from '../../../shared/ui/Badge'
import Button from '../../../shared/ui/Button'
import './job-pipeline.css'

export default function JobPipelinePage() {
  const { jobId } = useParams<{ jobId: string }>()
  const [jobs] = useState<JobPosition[]>(mockJobs)
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates)
  const [isCandidateModalOpen, setIsCandidateModalOpen] = useState(false)
  const [editingCandidate, setEditingCandidate] = useState<Candidate | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const job = jobs.find((j) => j.id === jobId)

  const jobCandidates = useMemo(() => {
    let filtered = candidates.filter((c) => c.jobId === jobId)
    
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (c) =>
          c.firstName.toLowerCase().includes(query) ||
          c.lastName.toLowerCase().includes(query) ||
          c.phone?.toLowerCase().includes(query) ||
          c.email?.toLowerCase().includes(query)
      )
    }
    
    return filtered
  }, [candidates, jobId, searchQuery])

  const handleCreateCandidate = () => {
    setEditingCandidate(null)
    setIsCandidateModalOpen(true)
  }

  const handleSaveCandidate = (candidate: Candidate, mode: 'add' | 'edit') => {
    if (mode === 'add') {
      setCandidates((prev) => [...prev, candidate])
    } else {
      setCandidates((prev) => prev.map((c) => (c.id === candidate.id ? candidate : c)))
    }
    setIsCandidateModalOpen(false)
    setEditingCandidate(null)
  }

  if (!job) {
    return (
      <div className="job-pipeline">
        <div className="job-pipeline__error">
          <h1>Stelle nicht gefunden</h1>
          <p>Die angeforderte Stelle existiert nicht.</p>
          <Link to="/hr/recruiting">
            <Button>Zurück zur Übersicht</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="job-pipeline">
      <Link to="/hr/recruiting" className="job-pipeline__back">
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

      <div className="job-pipeline__header">
        <div className="job-pipeline__header-info">
          <h1 className="job-pipeline__title">{job.title}</h1>
          {job.location && (
            <p className="job-pipeline__location">{job.location}</p>
          )}
          <Badge variant={job.status === 'Offen' ? 'success' : 'neutral'}>
            {job.status}
          </Badge>
        </div>
        <Button onClick={handleCreateCandidate}>Kandidat hinzufügen</Button>
      </div>

      <div className="job-pipeline__search">
        <input
          type="text"
          placeholder="Kandidaten suchen (Name, Telefon, E-Mail)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="job-pipeline__search-input"
        />
      </div>

      <PipelineBoard candidates={jobCandidates} jobId={jobId!} />

      <CandidateModal
        isOpen={isCandidateModalOpen}
        onClose={() => {
          setIsCandidateModalOpen(false)
          setEditingCandidate(null)
        }}
        onSave={handleSaveCandidate}
        candidate={editingCandidate}
        jobId={jobId!}
      />
    </div>
  )
}

