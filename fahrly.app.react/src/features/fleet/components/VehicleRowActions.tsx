import { Vehicle } from '../types'
import Button from '../../../shared/ui/Button'
import './vehicle-row-actions.css'

interface VehicleRowActionsProps {
  vehicle: Vehicle
  onDelete: (vehicleId: string) => void
  onEdit: (vehicle: Vehicle) => void
}

export default function VehicleRowActions({
  vehicle,
  onDelete,
  onEdit,
}: VehicleRowActionsProps) {
  const handleDelete = () => {
    if (confirm('Möchten Sie dieses Fahrzeug wirklich löschen?')) {
      onDelete(vehicle.id)
    }
  }

  const handleEdit = () => {
    onEdit(vehicle)
  }

  const handleDeleteClick = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    handleDelete()
  }

  const handleEditClick = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    handleEdit()
  }

  return (
    <div className="vehicle-row-actions" onClick={(e) => e.stopPropagation()}>
      <Button
        variant="ghost"
        onClick={handleEditClick}
        className="vehicle-row-actions__btn"
      >
        Bearbeiten
      </Button>
      <Button
        variant="ghost"
        onClick={handleDeleteClick}
        className="vehicle-row-actions__btn"
      >
        Löschen
      </Button>
    </div>
  )
}

