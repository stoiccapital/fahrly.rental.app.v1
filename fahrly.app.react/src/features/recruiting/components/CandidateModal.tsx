import { useState, useEffect } from 'react'
import { Candidate, HiringStage, CandidateSource } from '../types'
import Modal from '../../../shared/ui/Modal'
import Button from '../../../shared/ui/Button'
import './candidate-modal.css'

interface CandidateModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (candidate: Candidate, mode: 'add' | 'edit') => void
  candidate?: Candidate | null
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

const sources: CandidateSource[] = [
  'Indeed',
  'Facebook',
  'Website',
  'Referral',
  'Sonstiges',
]

const emptyFormData = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  stage: 'Eingang' as HiringStage,
  appliedAt: '',
  expectedSalary: '',
  source: '' as '' | CandidateSource,
  notes: '',
  interviewAt: '',
}

export default function CandidateModal({
  isOpen,
  onClose,
  onSave,
  candidate,
  jobId,
}: CandidateModalProps) {
  const mode = candidate ? 'edit' : 'add'

  const [formData, setFormData] = useState(emptyFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isOpen) {
      if (candidate) {
        setFormData({
          firstName: candidate.firstName || '',
          lastName: candidate.lastName || '',
          phone: candidate.phone || '',
          email: candidate.email || '',
          stage: candidate.stage || 'Eingang',
          appliedAt: candidate.appliedAt || '',
          expectedSalary: candidate.expectedSalary || '',
          source: candidate.source || '',
          notes: candidate.notes || '',
          interviewAt: candidate.interviewAt || '',
        })
      } else {
        const today = new Date().toISOString().split('T')[0]
        setFormData({
          ...emptyFormData,
          appliedAt: today,
        })
      }
      setErrors({})
    }
  }, [candidate, isOpen])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Pflichtfeld'
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Pflichtfeld'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    const today = new Date().toISOString().split('T')[0]
    const candidateData: Candidate = {
      id: mode === 'edit' && candidate ? candidate.id : crypto.randomUUID(),
      jobId,
      firstName: formData.firstName.trim(),
      lastName: formData.lastName.trim(),
      phone: formData.phone.trim() || undefined,
      email: formData.email.trim() || undefined,
      stage: formData.stage,
      appliedAt: formData.appliedAt || today,
      expectedSalary: formData.expectedSalary.trim() || undefined,
      source: formData.source || undefined,
      notes: formData.notes.trim() || undefined,
      interviewAt: formData.interviewAt || undefined,
      attachments: mode === 'edit' && candidate ? candidate.attachments : undefined,
    }

    onSave(candidateData, mode)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'add' ? 'Kandidat hinzufügen' : 'Kandidat bearbeiten'}
    >
      <form onSubmit={handleSubmit} className="candidate-modal-form">
        <div className="candidate-modal-form__field">
          <label htmlFor="firstName" className="candidate-modal-form__label">
            Vorname <span className="candidate-modal-form__required">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={handleChange}
            className={`candidate-modal-form__input ${errors.firstName ? 'candidate-modal-form__input--error' : ''}`}
          />
          {errors.firstName && (
            <span className="candidate-modal-form__error">{errors.firstName}</span>
          )}
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="lastName" className="candidate-modal-form__label">
            Nachname <span className="candidate-modal-form__required">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={handleChange}
            className={`candidate-modal-form__input ${errors.lastName ? 'candidate-modal-form__input--error' : ''}`}
          />
          {errors.lastName && (
            <span className="candidate-modal-form__error">{errors.lastName}</span>
          )}
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="phone" className="candidate-modal-form__label">
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            className="candidate-modal-form__input"
          />
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="email" className="candidate-modal-form__label">
            E-Mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="candidate-modal-form__input"
          />
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="stage" className="candidate-modal-form__label">
            Stage
          </label>
          <select
            id="stage"
            name="stage"
            value={formData.stage}
            onChange={handleChange}
            className="candidate-modal-form__input"
          >
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="appliedAt" className="candidate-modal-form__label">
            Bewerbungsdatum
          </label>
          <input
            id="appliedAt"
            name="appliedAt"
            type="date"
            value={formData.appliedAt}
            onChange={handleChange}
            className="candidate-modal-form__input"
          />
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="expectedSalary" className="candidate-modal-form__label">
            Erwartetes Gehalt
          </label>
          <input
            id="expectedSalary"
            name="expectedSalary"
            type="text"
            value={formData.expectedSalary}
            onChange={handleChange}
            placeholder="z.B. 20 €/h"
            className="candidate-modal-form__input"
          />
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="source" className="candidate-modal-form__label">
            Quelle
          </label>
          <select
            id="source"
            name="source"
            value={formData.source}
            onChange={handleChange}
            className="candidate-modal-form__input"
          >
            <option value="">—</option>
            {sources.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="interviewAt" className="candidate-modal-form__label">
            Interview Termin
          </label>
          <input
            id="interviewAt"
            name="interviewAt"
            type="date"
            value={formData.interviewAt}
            onChange={handleChange}
            className="candidate-modal-form__input"
          />
        </div>

        <div className="candidate-modal-form__field">
          <label htmlFor="notes" className="candidate-modal-form__label">
            Notizen
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            className="candidate-modal-form__input candidate-modal-form__input--textarea"
          />
        </div>

        <div className="candidate-modal-form__actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Abbrechen
          </Button>
          <Button type="submit">
            {mode === 'add' ? 'Speichern' : 'Änderungen speichern'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

