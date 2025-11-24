import { useState, useEffect } from 'react'
import { MaintenanceJob, MaintenanceType, MaintenanceStatus, MaintenancePriority } from '../types'
import Modal from '../../../shared/ui/Modal'
import Button from '../../../shared/ui/Button'
import './maintenance-modal.css'

interface MaintenanceModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (job: MaintenanceJob, mode: 'add' | 'edit') => void
  job?: MaintenanceJob | null
}

export default function MaintenanceModal({
  isOpen,
  onClose,
  onSave,
  job,
}: MaintenanceModalProps) {
  const isEditMode = !!job

  const [formData, setFormData] = useState<Partial<MaintenanceJob>>({
    vehicleName: '',
    type: 'Inspektion',
    priority: 'Mittel',
    status: 'Offen',
    dueDate: '',
    kmAtService: undefined,
    estimatedCost: undefined,
    actualCost: undefined,
    provider: '',
    invoiceNumber: '',
    notes: '',
  })

  useEffect(() => {
    if (job) {
      setFormData({
        vehicleName: job.vehicleName || '',
        type: job.type || 'Inspektion',
        priority: job.priority || 'Mittel',
        status: job.status || 'Offen',
        dueDate: job.dueDate || '',
        kmAtService: job.kmAtService,
        estimatedCost: job.estimatedCost,
        actualCost: job.actualCost,
        provider: job.provider || '',
        invoiceNumber: job.invoiceNumber || '',
        notes: job.notes || '',
      })
    } else {
      setFormData({
        vehicleName: '',
        type: 'Inspektion',
        priority: 'Mittel',
        status: 'Offen',
        dueDate: '',
        kmAtService: undefined,
        estimatedCost: undefined,
        actualCost: undefined,
        provider: '',
        invoiceNumber: '',
        notes: '',
      })
    }
  }, [job, isOpen])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value === '' ? undefined : Number(value),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.vehicleName || !formData.type || !formData.priority || !formData.status) {
      return
    }

    const today = new Date().toISOString().split('T')[0]

    const jobData: MaintenanceJob = {
      id: job?.id || crypto.randomUUID(),
      vehicleId: job?.vehicleId || '',
      vehicleName: formData.vehicleName,
      type: formData.type as MaintenanceType,
      priority: formData.priority as MaintenancePriority,
      status: formData.status as MaintenanceStatus,
      dueDate: formData.dueDate || undefined,
      createdAt: job?.createdAt || today,
      completedAt: formData.status === 'Abgeschlossen' ? (job?.completedAt || today) : undefined,
      kmAtService: formData.kmAtService,
      estimatedCost: formData.estimatedCost,
      actualCost: formData.status === 'Abgeschlossen' ? formData.actualCost : undefined,
      provider: formData.provider || undefined,
      invoiceNumber: formData.invoiceNumber || undefined,
      notes: formData.notes || undefined,
    }

    onSave(jobData, isEditMode ? 'edit' : 'add')
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Wartung bearbeiten' : 'Wartung hinzufügen'}
    >
      <form className="maintenance-modal__form" onSubmit={handleSubmit}>
        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">
            Fahrzeug <span className="maintenance-modal__required">*</span>
          </label>
          <input
            type="text"
            name="vehicleName"
            value={formData.vehicleName}
            onChange={handleChange}
            className="maintenance-modal__input"
            required
          />
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">
            Art <span className="maintenance-modal__required">*</span>
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="maintenance-modal__input"
            required
          >
            <option value="Inspektion">Inspektion</option>
            <option value="Ölwechsel">Ölwechsel</option>
            <option value="Reparatur">Reparatur</option>
            <option value="Reifenwechsel">Reifenwechsel</option>
            <option value="TÜV">TÜV</option>
            <option value="Sonstiges">Sonstiges</option>
          </select>
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">
            Priorität <span className="maintenance-modal__required">*</span>
          </label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="maintenance-modal__input"
            required
          >
            <option value="Niedrig">Niedrig</option>
            <option value="Mittel">Mittel</option>
            <option value="Hoch">Hoch</option>
            <option value="Kritisch">Kritisch</option>
          </select>
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">
            Status <span className="maintenance-modal__required">*</span>
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="maintenance-modal__input"
            required
          >
            <option value="Offen">Offen</option>
            <option value="In Arbeit">In Arbeit</option>
            <option value="Abgeschlossen">Abgeschlossen</option>
            <option value="Kritisch">Kritisch</option>
          </select>
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">Fälligkeitsdatum</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="maintenance-modal__input"
          />
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">KM bei Wartung</label>
          <input
            type="number"
            name="kmAtService"
            value={formData.kmAtService || ''}
            onChange={handleNumberChange}
            className="maintenance-modal__input"
            min="0"
          />
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">Geschätzte Kosten (€)</label>
          <input
            type="number"
            name="estimatedCost"
            value={formData.estimatedCost || ''}
            onChange={handleNumberChange}
            className="maintenance-modal__input"
            step="0.01"
            min="0"
          />
        </div>

        {formData.status === 'Abgeschlossen' && (
          <div className="maintenance-modal__field">
            <label className="maintenance-modal__label">Tatsächliche Kosten (€)</label>
            <input
              type="number"
              name="actualCost"
              value={formData.actualCost || ''}
              onChange={handleNumberChange}
              className="maintenance-modal__input"
              step="0.01"
              min="0"
            />
          </div>
        )}

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">Werkstatt/Anbieter</label>
          <input
            type="text"
            name="provider"
            value={formData.provider}
            onChange={handleChange}
            className="maintenance-modal__input"
          />
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">Rechnungsnummer</label>
          <input
            type="text"
            name="invoiceNumber"
            value={formData.invoiceNumber}
            onChange={handleChange}
            className="maintenance-modal__input"
          />
        </div>

        <div className="maintenance-modal__field">
          <label className="maintenance-modal__label">Beschreibung/Notizen</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="maintenance-modal__input maintenance-modal__input--textarea"
            rows={4}
          />
        </div>

        <div className="maintenance-modal__actions">
          <Button type="button" variant="secondary" onClick={onClose}>
            Abbrechen
          </Button>
          <Button type="submit">
            {isEditMode ? 'Änderungen speichern' : 'Speichern'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

