import { Vehicle } from '../types'
import Badge from '../../../shared/ui/Badge'
import VehicleRowActions from './VehicleRowActions'
import './vehicle-table.css'

interface VehicleTableProps {
  vehicles: Vehicle[]
  onRowClick: (vehicleId: string) => void
  onDelete: (vehicleId: string) => void
  onEdit: (vehicle: Vehicle) => void
}

export default function VehicleTable({
  vehicles,
  onRowClick,
  onDelete,
  onEdit,
}: VehicleTableProps) {
  const formatKm = (km: number) => {
    return `${km.toLocaleString('de-DE')} km`
  }

  const getComplianceWarning = (vehicle: Vehicle) => {
    if (!vehicle.insuranceExpiry) return null

    const expiryDate = new Date(vehicle.insuranceExpiry)
    const today = new Date()
    const daysUntilExpiry = Math.ceil(
      (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    )

    if (daysUntilExpiry <= 45) {
      return {
        type: 'insurance',
        text: `Versicherung Ablauf ${vehicle.insuranceExpiry} !`,
        isPast: daysUntilExpiry < 0,
      }
    }

    return null
  }

  const getStatusVariant = (status: Vehicle['status']) => {
    switch (status) {
      case 'Aktiv':
        return 'success'
      case 'In Wartung':
        return 'warning'
      case 'Außer Betrieb':
        return 'danger'
      default:
        return 'neutral'
    }
  }

  return (
    <div className="vehicle-table-wrapper">
      <table className="vehicle-table">
        <thead>
          <tr>
            <th>Fahrzeug</th>
            <th>Kategorie</th>
            <th>Fahrer</th>
            <th>Status</th>
            <th>KM</th>
            <th>Compliance</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((vehicle) => {
            const complianceWarning = getComplianceWarning(vehicle)
            return (
              <tr
                key={vehicle.id}
                className="vehicle-table__row"
                onClick={() => onRowClick(vehicle.id)}
              >
                <td>
                  <div className="vehicle-table__name">{vehicle.name}</div>
                  <div className="vehicle-table__plate">{vehicle.plate}</div>
                </td>
                <td>{vehicle.category}</td>
                <td>{vehicle.driver}</td>
                <td>
                  <Badge variant={getStatusVariant(vehicle.status)}>
                    {vehicle.status}
                  </Badge>
                </td>
                <td>{formatKm(vehicle.km)}</td>
                <td>
                  {complianceWarning ? (
                    <span
                      className={`vehicle-table__compliance-warning ${
                        complianceWarning.isPast
                          ? 'vehicle-table__compliance-warning--past'
                          : ''
                      }`}
                    >
                      {complianceWarning.text}
                    </span>
                  ) : vehicle.tuvExpiry ? (
                    `TÜV Ablauf ${vehicle.tuvExpiry}`
                  ) : (
                    <span className="vehicle-table__muted">TÜV Ablauf —</span>
                  )}
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <VehicleRowActions
                    vehicle={vehicle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

