import './empty-state.css'

interface EmptyStateProps {
  title: string
  hint?: string
}

export default function EmptyState({ title, hint }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <h3 className="empty-state__title">{title}</h3>
      {hint && <p className="empty-state__hint">{hint}</p>}
    </div>
  )
}

