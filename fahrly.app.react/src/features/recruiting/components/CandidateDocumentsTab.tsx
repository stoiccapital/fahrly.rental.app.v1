import EmptyState from '../../../shared/ui/EmptyState'
import './candidate-documents-tab.css'

export default function CandidateDocumentsTab() {
  return (
    <div className="candidate-documents">
      <EmptyState title="Noch keine Dokumente" />
    </div>
  )
}

