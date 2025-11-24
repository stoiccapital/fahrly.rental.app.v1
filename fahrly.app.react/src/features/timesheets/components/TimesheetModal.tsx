import { useState, useEffect } from 'react'
import { TimesheetEntry } from '../types'
import { getEmployees } from '../../hr/mockEmployees'
import Modal from '../../../shared/ui/Modal'
import Button from '../../../shared/ui/Button'
import './timesheet-modal.css'

interface TimesheetModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (entry: TimesheetEntry, mode: 'add' | 'edit') => void
  entry?: TimesheetEntry | null
  defaultEmployeeId?: string
}

export default function TimesheetModal({
  isOpen,
  onClose,
  onSave,
  entry,
  defaultEmployeeId,
}: TimesheetModalProps) {
  const isEditMode = !!entry
  const employees = getEmployees()

  const [formData, setFormData] = useState({
    employeeId: '',
    employeeName: '',
    date: '',
    startTime: '',
    endTime: '',
    breakMinutes: 30,
    vehicleId: '',
    notes: '',
    status: 'Offen' as TimesheetEntry['status'],
  })

  useEffect(() => {
    if (entry) {
      setFormData({
        employeeId: entry.employeeId,
        employeeName: entry.employeeName,
        date: entry.date,
        startTime: entry.startTime,
        endTime: entry.endTime,
        breakMinutes: entry.breakMinutes || 30,
        vehicleId: entry.vehicleId || '',
        notes: entry.notes || '',
        status: entry.status,
      })
    } else if (defaultEmployeeId) {
      const defaultEmployee = employees.find((e) => e.id === defaultEmployeeId)
      if (defaultEmployee) {
        setFormData((prev) => ({
          ...prev,
          employeeId: defaultEmployee.id,
          employeeName: `${defaultEmployee.firstName} ${defaultEmployee.lastName}`,
        }))
      }
    } else {
      setFormData({
        employeeId: '',
        employeeName: '',
        date: '',
        startTime: '',
        endTime: '',
        breakMinutes: 30,
        vehicleId: '',
        notes: '',
        status: 'Offen',
      })
    }
  }, [entry, isOpen, defaultEmployeeId, employees])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleEmployeeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedEmployee = employees.find((emp) => emp.id === e.target.value)
    if (selectedEmployee) {
      setFormData((prev) => ({
        ...prev,
        employeeId: selectedEmployee.id,
        employeeName: `${selectedEmployee.firstName} ${selectedEmployee.lastName}`,
      }))
    }
  }

  const calculateHours = (start: string, end: string, breakMins: number): number => {
    if (!start || !end) return 0

    const [startHour, startMin] = start.split(':').map(Number)
    const [endHour, endMin] = end.split(':').map(Number)

    const startMinutes = startHour * 60 + startMin
    const endMinutes = endHour * 60 + endMin

    const totalMinutes = endMinutes - startMinutes - breakMins
    const hours = Math.max(0, totalMinutes / 60)
    return Math.round(hours * 100) / 100
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.employeeId || !formData.date || !formData.startTime || !formData.endTime) {
      return
    }

    const hours = calculateHours(formData.startTime, formData.endTime, formData.breakMinutes || 0)

    const entryData: TimesheetEntry = {
      id: entry?.id || crypto.randomUUID(),
      employeeId: formData.employeeId,
      employeeName: formData.employeeName,
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      breakMinutes: formData.breakMinutes || 0,
      hours,
      vehicleId: formData.vehicleId || undefined,
      notes: formData.notes || undefined,
      status: formData.status,
      createdAt: entry?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    onSave(entryData, isEditMode ? 'edit' : 'add')
  }

  const computedHours = formData.startTime && formData.endTime
    ? calculateHours(formData.startTime, formData.endTime, formData.breakMinutes || 0)
    : 0

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Stundenzettel bearbeiten' : 'Stundenzettel hinzufügen'}
    >
      <form className="timesheet-modal__form" onSubmit={handleSubmit}>
        <div className="timesheet-modal__field">
          <label className="timesheet-modal__label">
            Mitarbeiter <span className="timesheet-modal__required">*</span>
          </label>
          <select
            name="employeeId"
            value={formData.employeeId}
            onChange={handleEmployeeChange}
            className="timesheet-modal__input"
            required
            disabled={!!defaultEmployeeId}
          >
            <option value="">Bitte wählen...</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.firstName} {emp.lastName}
              </option>
            ))}
          </select>
        </div>

        <div className="timesheet-modal__field">
          <label className="timesheet-modal__label">
            Datum <span className="timesheet-modal__required">*</span>
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="timesheet-modal__input"
            required
          />
        </div>

        <div className="timesheet-modal__row">
          <div className="timesheet-modal__field">
            <label className="timesheet-modal__label">
              Startzeit <span className="timesheet-modal__required">*</span>
            </label>
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              className="timesheet-modal__input"
              required
            />
          </div>

          <div className="timesheet-modal__field">
            <label className="timesheet-modal__label">
              Endzeit <span className="timesheet-modal__required">*</span>
            </label>
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              className="timesheet-modal__input"
              required
            />
          </div>
        </div>

        <div className="timesheet-modal__field">
          <label className="timesheet-modal__label">Pause (Minuten)</label>
          <input
            type="number"
            name="breakMinutes"
            value={formData.breakMinutes}
            onChange={handleChange}
            className="timesheet-modal__input"
            min="0"
            step="1"
          />
        </div>

        {formData.startTime && formData.endTime && (
          <div className="timesheet-modal__field">
            <label className="timesheet-modal__label">Berechnete Stunden</label>
            <div className="timesheet-modal__hours-display">{computedHours.toFixed(2)} h</div>
          </div>
        )}

        <div className="timesheet-modal__field">
          <label className="timesheet-modal__label">Fahrzeug</label>
          <input
            type="text"
            name="vehicleId"
            value={formData.vehicleId}
            onChange={handleChange}
            className="timesheet-modal__input"
            placeholder="z.B. VW Caddy (B-AB 1234)"
          />
        </div>

        <div className="timesheet-modal__field">
          <label className="timesheet-modal__label">Notizen</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="timesheet-modal__input timesheet-modal__input--textarea"
            rows={4}
          />
        </div>

        <div className="timesheet-modal__field">
          <label className="timesheet-modal__label">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="timesheet-modal__input"
          >
            <option value="Offen">Offen</option>
            <option value="Eingereicht">Eingereicht</option>
            <option value="Genehmigt">Genehmigt</option>
            <option value="Abgelehnt">Abgelehnt</option>
          </select>
        </div>

        <div className="timesheet-modal__actions">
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

