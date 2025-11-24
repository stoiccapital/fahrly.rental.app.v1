import { Candidate } from '../types'
import EmptyState from '../../../shared/ui/EmptyState'
import './candidate-notes-tab.css'

interface CandidateNotesTabProps {
  candidate: Candidate
}

export default function CandidateNotesTab({ candidate }: CandidateNotesTabProps) {
  if (!candidate.notes || candidate.notes.trim() === '') {
    return (
      <div className="candidate-notes">
        <EmptyState title="Noch keine Notizen" />
      </div>
    )
  }

  return (
    <div className="candidate-notes">
      <div className="candidate-notes__content">
        <pre className="candidate-notes__text">{candidate.notes}</pre>
      </div>
    </div>
  )
}

