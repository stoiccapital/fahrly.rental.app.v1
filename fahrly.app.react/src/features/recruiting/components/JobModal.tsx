import { useState, useEffect } from 'react'
import { JobPosition, JobStatus } from '../types'
import Modal from '../../../shared/ui/Modal'
import Button from '../../../shared/ui/Button'
import './job-modal.css'

interface JobModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (job: JobPosition, mode: 'add' | 'edit') => void
  job?: JobPosition | null
}

const emptyFormData = {
  title: '',
  location: '',
  status: 'Offen' as JobStatus,
  description: '',
  contractType: '' as '' | 'Vollzeit' | 'Teilzeit' | 'Minijob' | 'Freelance',
  salaryRange: '',
}

export default function JobModal({
  isOpen,
  onClose,
  onSave,
  job,
}: JobModalProps) {
  const mode = job ? 'edit' : 'add'

  const [formData, setFormData] = useState(emptyFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isOpen) {
      if (job) {
        setFormData({
          title: job.title || '',
          location: job.location || '',
          status: job.status || 'Offen',
          description: job.description || '',
          contractType: job.contractType || '',
          salaryRange: job.salaryRange || '',
        })
      } else {
        setFormData(emptyFormData)
      }
      setErrors({})
    }
  }, [job, isOpen])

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

    if (!formData.title.trim()) {
      newErrors.title = 'Pflichtfeld'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    const jobData: JobPosition = {
      id: mode === 'edit' && job ? job.id : crypto.randomUUID(),
      title: formData.title.trim(),
      location: formData.location.trim() || undefined,
      status: formData.status,
      description: formData.description.trim() || undefined,
      contractType: formData.contractType || undefined,
      salaryRange: formData.salaryRange.trim() || undefined,
      createdAt: mode === 'edit' && job ? job.createdAt : new Date().toISOString().split('T')[0],
    }

    onSave(jobData, mode)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'add' ? 'Neue Stelle erstellen' : 'Stelle bearbeiten'}
    >
      <form onSubmit={handleSubmit} className="job-modal-form">
        <div className="job-modal-form__field">
          <label htmlFor="title" className="job-modal-form__label">
            Titel <span className="job-modal-form__required">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            className={`job-modal-form__input ${errors.title ? 'job-modal-form__input--error' : ''}`}
          />
          {errors.title && (
            <span className="job-modal-form__error">{errors.title}</span>
          )}
        </div>

        <div className="job-modal-form__field">
          <label htmlFor="location" className="job-modal-form__label">
            Standort
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={formData.location}
            onChange={handleChange}
            className="job-modal-form__input"
          />
        </div>

        <div className="job-modal-form__field">
          <label htmlFor="status" className="job-modal-form__label">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="job-modal-form__input"
          >
            <option value="Offen">Offen</option>
            <option value="Geschlossen">Geschlossen</option>
          </select>
        </div>

        <div className="job-modal-form__field">
          <label htmlFor="contractType" className="job-modal-form__label">
            Vertragsart
          </label>
          <select
            id="contractType"
            name="contractType"
            value={formData.contractType}
            onChange={handleChange}
            className="job-modal-form__input"
          >
            <option value="">—</option>
            <option value="Vollzeit">Vollzeit</option>
            <option value="Teilzeit">Teilzeit</option>
            <option value="Minijob">Minijob</option>
            <option value="Freelance">Freelance</option>
          </select>
        </div>

        <div className="job-modal-form__field">
          <label htmlFor="salaryRange" className="job-modal-form__label">
            Gehaltsrange
          </label>
          <input
            id="salaryRange"
            name="salaryRange"
            type="text"
            value={formData.salaryRange}
            onChange={handleChange}
            placeholder="z.B. 18–22 €/h"
            className="job-modal-form__input"
          />
        </div>

        <div className="job-modal-form__field">
          <label htmlFor="description" className="job-modal-form__label">
            Beschreibung
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="job-modal-form__input job-modal-form__input--textarea"
          />
        </div>

        <div className="job-modal-form__actions">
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

