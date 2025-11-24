import { useState, useEffect } from 'react'
import { Vehicle, VehicleStatus } from '../types'
import Modal from '../../../shared/ui/Modal'
import Button from '../../../shared/ui/Button'
import './add-vehicle-modal.css'

interface AddVehicleModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (vehicle: Vehicle, mode: 'add' | 'edit') => void
  vehicle?: Vehicle | null
}

const emptyFormData = {
  name: '',
  plate: '',
  category: '',
  driver: '',
  status: 'Aktiv' as VehicleStatus,
  km: '',
  insuranceExpiry: '',
  tuvExpiry: '',
}

export default function AddVehicleModal({
  isOpen,
  onClose,
  onSave,
  vehicle,
}: AddVehicleModalProps) {
  const mode = vehicle ? 'edit' : 'add'

  const [formData, setFormData] = useState(emptyFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isOpen) {
      if (vehicle) {
        setFormData({
          name: vehicle.name || '',
          plate: vehicle.plate || '',
          category: vehicle.category || '',
          driver: vehicle.driver || '',
          status: vehicle.status || 'Aktiv',
          km: vehicle.km?.toString() || '',
          insuranceExpiry: vehicle.insuranceExpiry || '',
          tuvExpiry: vehicle.tuvExpiry || '',
        })
      } else {
        setFormData(emptyFormData)
      }
      setErrors({})
    }
  }, [vehicle, isOpen])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) newErrors.name = 'Pflichtfeld'
    if (!formData.plate.trim()) newErrors.plate = 'Pflichtfeld'
    if (!formData.category.trim()) newErrors.category = 'Pflichtfeld'
    if (!formData.status) newErrors.status = 'Pflichtfeld'
    if (!formData.km || isNaN(Number(formData.km))) {
      newErrors.km = 'Ungültiger Wert'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    const vehicleData: Vehicle = {
      id: mode === 'edit' && vehicle ? vehicle.id : crypto.randomUUID(),
      name: formData.name.trim(),
      plate: formData.plate.trim(),
      category: formData.category.trim(),
      driver: formData.driver.trim() || '—',
      status: formData.status,
      km: Number(formData.km),
      insuranceExpiry: formData.insuranceExpiry || undefined,
      tuvExpiry: formData.tuvExpiry || undefined,
      vin: mode === 'edit' && vehicle ? vehicle.vin : undefined,
      year: mode === 'edit' && vehicle ? vehicle.year : undefined,
      color: mode === 'edit' && vehicle ? vehicle.color : undefined,
      fuel: mode === 'edit' && vehicle ? vehicle.fuel : undefined,
      ownership: mode === 'edit' && vehicle ? vehicle.ownership : undefined,
      insuranceProvider:
        mode === 'edit' && vehicle ? vehicle.insuranceProvider : undefined,
      insurancePolicy:
        mode === 'edit' && vehicle ? vehicle.insurancePolicy : undefined,
      notes: mode === 'edit' && vehicle ? vehicle.notes : undefined,
      nextMaintenance:
        mode === 'edit' && vehicle ? vehicle.nextMaintenance : undefined,
      telematicsProvider:
        mode === 'edit' && vehicle
          ? vehicle.telematicsProvider || 'None'
          : 'None',
    }

    onSave(vehicleData, mode)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'add' ? 'Fahrzeug hinzufügen' : 'Fahrzeug bearbeiten'}
    >
      <form onSubmit={handleSubmit} className="add-vehicle-form">
        <div className="add-vehicle-form__field">
          <label htmlFor="name" className="add-vehicle-form__label">
            Name <span className="add-vehicle-form__required">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className={`add-vehicle-form__input ${errors.name ? 'add-vehicle-form__input--error' : ''}`}
          />
          {errors.name && (
            <span className="add-vehicle-form__error">{errors.name}</span>
          )}
        </div>

        <div className="add-vehicle-form__field">
          <label htmlFor="plate" className="add-vehicle-form__label">
            Kennzeichen <span className="add-vehicle-form__required">*</span>
          </label>
          <input
            id="plate"
            name="plate"
            type="text"
            value={formData.plate}
            onChange={handleChange}
            className={`add-vehicle-form__input ${errors.plate ? 'add-vehicle-form__input--error' : ''}`}
          />
          {errors.plate && (
            <span className="add-vehicle-form__error">{errors.plate}</span>
          )}
        </div>

        <div className="add-vehicle-form__field">
          <label htmlFor="category" className="add-vehicle-form__label">
            Kategorie <span className="add-vehicle-form__required">*</span>
          </label>
          <input
            id="category"
            name="category"
            type="text"
            value={formData.category}
            onChange={handleChange}
            className={`add-vehicle-form__input ${errors.category ? 'add-vehicle-form__input--error' : ''}`}
          />
          {errors.category && (
            <span className="add-vehicle-form__error">{errors.category}</span>
          )}
        </div>

        <div className="add-vehicle-form__field">
          <label htmlFor="driver" className="add-vehicle-form__label">
            Fahrer
          </label>
          <input
            id="driver"
            name="driver"
            type="text"
            value={formData.driver}
            onChange={handleChange}
            className="add-vehicle-form__input"
          />
        </div>

        <div className="add-vehicle-form__field">
          <label htmlFor="status" className="add-vehicle-form__label">
            Status <span className="add-vehicle-form__required">*</span>
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`add-vehicle-form__input ${errors.status ? 'add-vehicle-form__input--error' : ''}`}
          >
            <option value="Aktiv">Aktiv</option>
            <option value="Außer Betrieb">Außer Betrieb</option>
            <option value="In Wartung">In Wartung</option>
          </select>
          {errors.status && (
            <span className="add-vehicle-form__error">{errors.status}</span>
          )}
        </div>

        <div className="add-vehicle-form__field">
          <label htmlFor="km" className="add-vehicle-form__label">
            Kilometerstand <span className="add-vehicle-form__required">*</span>
          </label>
          <input
            id="km"
            name="km"
            type="number"
            value={formData.km}
            onChange={handleChange}
            className={`add-vehicle-form__input ${errors.km ? 'add-vehicle-form__input--error' : ''}`}
          />
          {errors.km && (
            <span className="add-vehicle-form__error">{errors.km}</span>
          )}
        </div>

        <div className="add-vehicle-form__field">
          <label htmlFor="insuranceExpiry" className="add-vehicle-form__label">
            Versicherung Ablauf
          </label>
          <input
            id="insuranceExpiry"
            name="insuranceExpiry"
            type="date"
            value={formData.insuranceExpiry}
            onChange={handleChange}
            className="add-vehicle-form__input"
          />
        </div>

        <div className="add-vehicle-form__field">
          <label htmlFor="tuvExpiry" className="add-vehicle-form__label">
            TÜV Ablauf
          </label>
          <input
            id="tuvExpiry"
            name="tuvExpiry"
            type="date"
            value={formData.tuvExpiry}
            onChange={handleChange}
            className="add-vehicle-form__input"
          />
        </div>

        <div className="add-vehicle-form__actions">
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

