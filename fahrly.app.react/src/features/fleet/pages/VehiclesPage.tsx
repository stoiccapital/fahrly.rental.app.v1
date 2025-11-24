import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Vehicle } from '../types'
import { getVehicles, addVehicle, deleteVehicle, updateVehicle } from '../mockVehicles'
import VehicleTable from '../components/VehicleTable'
import AddVehicleModal from '../components/AddVehicleModal'
import Button from '../../../shared/ui/Button'
import './vehicles-page.css'

export default function VehiclesPage() {
  const [vehicles, setVehiclesState] = useState<Vehicle[]>(getVehicles())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    setVehiclesState(getVehicles())
  }, [])

  const handleAddClick = () => {
    setEditingVehicle(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (vehicle: Vehicle) => {
    setEditingVehicle(vehicle)
    setIsModalOpen(true)
  }

  const handleSave = (vehicle: Vehicle, mode: 'add' | 'edit') => {
    if (mode === 'add') {
      addVehicle(vehicle)
    } else {
      updateVehicle(vehicle)
    }
    setVehiclesState(getVehicles())
    setIsModalOpen(false)
    setEditingVehicle(null)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingVehicle(null)
  }

  const handleDeleteVehicle = (id: string) => {
    deleteVehicle(id)
    setVehiclesState(getVehicles())
  }

  const handleRowClick = (vehicleId: string) => {
    navigate(`/fleet/vehicles/${vehicleId}`)
  }

  return (
    <div className="vehicles-page">
      <div className="vehicles-page__header">
        <h1 className="vehicles-page__title">Fahrzeuge</h1>
        <Button onClick={handleAddClick}>Fahrzeug hinzufügen</Button>
      </div>

      <VehicleTable
        vehicles={vehicles}
        onRowClick={handleRowClick}
        onDelete={handleDeleteVehicle}
        onEdit={handleEditClick}
      />

      <AddVehicleModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        vehicle={editingVehicle}
      />
    </div>
  )
}

