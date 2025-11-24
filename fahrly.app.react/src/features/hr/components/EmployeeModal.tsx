import { useState, useEffect } from 'react'
import { Employee } from '../types'
import Modal from '../../../shared/ui/Modal'
import Button from '../../../shared/ui/Button'
import './employee-modal.css'

interface EmployeeModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (employee: Employee, mode: 'add' | 'edit') => void
  employee?: Employee | null
}

export default function EmployeeModal({
  isOpen,
  onClose,
  onSave,
  employee,
}: EmployeeModalProps) {
  const isEditMode = !!employee

  const [formData, setFormData] = useState<Partial<Employee>>({
    firstName: '',
    lastName: '',
    role: 'Fahrer',
    department: '',
    status: 'Aktiv',
    phone: '',
    email: '',
    startDate: '',
    salaryType: 'Stundenlohn',
    hourlyRate: undefined,
    monthlySalary: undefined,
    assignedVehicle: '',
    documentsMissing: [],
    licenseExpiry: '',
    idExpiry: '',
    notes: '',
  })

  useEffect(() => {
    if (employee) {
      setFormData({
        firstName: employee.firstName || '',
        lastName: employee.lastName || '',
        role: employee.role || 'Fahrer',
        department: employee.department || '',
        status: employee.status || 'Aktiv',
        phone: employee.phone || '',
        email: employee.email || '',
        startDate: employee.startDate || '',
        salaryType: employee.salaryType || 'Stundenlohn',
        hourlyRate: employee.hourlyRate,
        monthlySalary: employee.monthlySalary,
        assignedVehicle: employee.assignedVehicle || '',
        documentsMissing: employee.documentsMissing || [],
        licenseExpiry: employee.licenseExpiry || '',
        idExpiry: employee.idExpiry || '',
        notes: employee.notes || '',
      })
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        role: 'Fahrer',
        department: '',
        status: 'Aktiv',
        phone: '',
        email: '',
        startDate: '',
        salaryType: 'Stundenlohn',
        hourlyRate: undefined,
        monthlySalary: undefined,
        assignedVehicle: '',
        documentsMissing: [],
        licenseExpiry: '',
        idExpiry: '',
        notes: '',
      })
    }
  }, [employee, isOpen])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleDocumentsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const documents = value
      .split(',')
      .map((doc) => doc.trim())
      .filter((doc) => doc.length > 0)
    setFormData((prev) => ({ ...prev, documentsMissing: documents }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.firstName || !formData.lastName || !formData.role || !formData.status) {
      return
    }

    const employeeData: Employee = {
      id: employee?.id || crypto.randomUUID(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      role: formData.role as Employee['role'],
      department: formData.department || undefined,
      status: formData.status as Employee['status'],
      phone: formData.phone || undefined,
      email: formData.email || undefined,
      startDate: formData.startDate || undefined,
      salaryType: formData.salaryType as 'Stundenlohn' | 'Gehalt' | undefined,
      hourlyRate: formData.hourlyRate ? Number(formData.hourlyRate) : undefined,
      monthlySalary: formData.monthlySalary ? Number(formData.monthlySalary) : undefined,
      assignedVehicle: formData.assignedVehicle || undefined,
      documentsMissing: formData.documentsMissing && formData.documentsMissing.length > 0
        ? formData.documentsMissing
        : undefined,
      licenseExpiry: formData.licenseExpiry || undefined,
      idExpiry: formData.idExpiry || undefined,
      notes: formData.notes || undefined,
    }

    onSave(employeeData, isEditMode ? 'edit' : 'add')
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Mitarbeiter bearbeiten' : 'Mitarbeiter hinzufügen'}
    >
      <form className="employee-modal__form" onSubmit={handleSubmit}>
        <div className="employee-modal__field">
          <label className="employee-modal__label">
            Vorname <span className="employee-modal__required">*</span>
          </label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className="employee-modal__input"
            required
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">
            Nachname <span className="employee-modal__required">*</span>
          </label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className="employee-modal__input"
            required
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">
            Rolle <span className="employee-modal__required">*</span>
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="employee-modal__input"
            required
          >
            <option value="Fahrer">Fahrer</option>
            <option value="Dispatcher">Dispatcher</option>
            <option value="Admin">Admin</option>
            <option value="Backoffice">Backoffice</option>
          </select>
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Abteilung</label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="employee-modal__input"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">
            Status <span className="employee-modal__required">*</span>
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="employee-modal__input"
            required
          >
            <option value="Aktiv">Aktiv</option>
            <option value="Inaktiv">Inaktiv</option>
            <option value="Probezeit">Probezeit</option>
          </select>
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Telefon</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="employee-modal__input"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">E-Mail</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="employee-modal__input"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Eintrittsdatum</label>
          <input
            type="date"
            name="startDate"
            value={formData.startDate}
            onChange={handleChange}
            className="employee-modal__input"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Gehaltstyp</label>
          <select
            name="salaryType"
            value={formData.salaryType}
            onChange={handleChange}
            className="employee-modal__input"
          >
            <option value="Stundenlohn">Stundenlohn</option>
            <option value="Gehalt">Gehalt</option>
          </select>
        </div>

        {formData.salaryType === 'Stundenlohn' ? (
          <div className="employee-modal__field">
            <label className="employee-modal__label">Stundenlohn (€/h)</label>
            <input
              type="number"
              name="hourlyRate"
              value={formData.hourlyRate || ''}
              onChange={handleChange}
              className="employee-modal__input"
              step="0.01"
              min="0"
            />
          </div>
        ) : (
          <div className="employee-modal__field">
            <label className="employee-modal__label">Gehalt (€/Monat)</label>
            <input
              type="number"
              name="monthlySalary"
              value={formData.monthlySalary || ''}
              onChange={handleChange}
              className="employee-modal__input"
              step="0.01"
              min="0"
            />
          </div>
        )}

        <div className="employee-modal__field">
          <label className="employee-modal__label">Zugewiesenes Fahrzeug</label>
          <input
            type="text"
            name="assignedVehicle"
            value={formData.assignedVehicle}
            onChange={handleChange}
            className="employee-modal__input"
            placeholder="z.B. VW Caddy (B-AB 1234)"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Fehlende Dokumente</label>
          <input
            type="text"
            name="documentsMissing"
            value={
              formData.documentsMissing && formData.documentsMissing.length > 0
                ? formData.documentsMissing.join(', ')
                : ''
            }
            onChange={handleDocumentsChange}
            className="employee-modal__input"
            placeholder="Komma-getrennt, z.B. Führerschein, Arbeitsvertrag"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Führerschein Ablauf</label>
          <input
            type="date"
            name="licenseExpiry"
            value={formData.licenseExpiry}
            onChange={handleChange}
            className="employee-modal__input"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Aufenthaltstitel Ablauf</label>
          <input
            type="date"
            name="idExpiry"
            value={formData.idExpiry}
            onChange={handleChange}
            className="employee-modal__input"
          />
        </div>

        <div className="employee-modal__field">
          <label className="employee-modal__label">Notizen</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="employee-modal__input employee-modal__input--textarea"
            rows={4}
          />
        </div>

        <div className="employee-modal__actions">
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

