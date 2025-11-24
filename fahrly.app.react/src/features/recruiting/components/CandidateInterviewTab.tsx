import EmptyState from '../../../shared/ui/EmptyState'
import './candidate-interview-tab.css'

export default function CandidateInterviewTab() {
  return (
    <div className="candidate-interview">
      <EmptyState title="Noch keine Interviews" />
    </div>
  )
}

