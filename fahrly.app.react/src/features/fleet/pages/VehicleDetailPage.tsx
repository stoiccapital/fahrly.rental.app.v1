import { useParams, useNavigate } from 'react-router-dom'
import { Vehicle } from '../types'
import { getVehicleById } from '../mockVehicles'
import TelematicsConnectCard from '../components/TelematicsConnectCard'
import VehicleOverviewTab from '../components/VehicleOverviewTab'
import VehicleDocumentsTab from '../components/VehicleDocumentsTab'
import VehicleMaintenanceTab from '../components/VehicleMaintenanceTab'
import VehicleDamagesTab from '../components/VehicleDamagesTab'
import VehicleCostsTab from '../components/VehicleCostsTab'
import Tabs from '../../../shared/ui/Tabs'
import Badge from '../../../shared/ui/Badge'
import './vehicle-detail.css'

function getStatusVariant(status: Vehicle['status']) {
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

function isInsuranceNearExpiry(expiry?: string): boolean {
  if (!expiry) return false
  const expiryDate = new Date(expiry)
  const today = new Date()
  const daysUntilExpiry = Math.ceil(
    (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  )
  return daysUntilExpiry <= 45
}

export default function VehicleDetailPage() {
  const { vehicleId } = useParams<{ vehicleId: string }>()
  const navigate = useNavigate()
  const vehicle = vehicleId ? getVehicleById(vehicleId) : undefined

  if (!vehicle) {
    return (
      <div className="vehicle-detail">
        <button
          className="vehicle-detail__back"
          onClick={() => navigate('/fleet/vehicles')}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
          <span>Zurück</span>
        </button>
        <div className="vehicle-detail__error">
          <h1>Fahrzeug nicht gefunden</h1>
          <p>Das angeforderte Fahrzeug existiert nicht.</p>
        </div>
      </div>
    )
  }

  const insuranceWarning = isInsuranceNearExpiry(vehicle.insuranceExpiry)

  return (
    <div className="vehicle-detail">
      <button
        className="vehicle-detail__back"
        onClick={() => navigate('/fleet/vehicles')}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M15 18l-6-6 6-6" />
        </svg>
        <span>Zurück</span>
      </button>
      <div className="vehicle-detail__header">
        <div className="vehicle-detail__header-top">
          <h1 className="vehicle-detail__title">{vehicle.name}</h1>
          <Badge variant={getStatusVariant(vehicle.status)}>
            {vehicle.status}
          </Badge>
        </div>

        <div className="vehicle-detail__header-info">
          <div className="vehicle-detail__info-item">
            <span className="vehicle-detail__info-label">Kennzeichen:</span>
            <span className="vehicle-detail__info-value">{vehicle.plate}</span>
          </div>
          <div className="vehicle-detail__info-item">
            <span className="vehicle-detail__info-label">Kategorie:</span>
            <span className="vehicle-detail__info-value">{vehicle.category}</span>
          </div>
          <div className="vehicle-detail__info-item">
            <span className="vehicle-detail__info-label">Fahrer:</span>
            <span className="vehicle-detail__info-value">{vehicle.driver}</span>
          </div>
          <div className="vehicle-detail__info-item">
            <span className="vehicle-detail__info-label">Kilometerstand:</span>
            <span className="vehicle-detail__info-value">
              {vehicle.km.toLocaleString('de-DE')} km
            </span>
          </div>
          <div className="vehicle-detail__info-item">
            <span className="vehicle-detail__info-label">Nächste Wartung:</span>
            <span className="vehicle-detail__info-value">
              {vehicle.nextMaintenance || '—'}
            </span>
          </div>
          <div className="vehicle-detail__info-item">
            <span className="vehicle-detail__info-label">Versicherung:</span>
            <span
              className={`vehicle-detail__info-value ${
                insuranceWarning ? 'vehicle-detail__info-value--warning' : ''
              }`}
            >
              {vehicle.insuranceExpiry
                ? `${vehicle.insuranceExpiry}${insuranceWarning ? ' !' : ''}`
                : '—'}
            </span>
          </div>
          <div className="vehicle-detail__info-item">
            <span className="vehicle-detail__info-label">TÜV:</span>
            <span className="vehicle-detail__info-value">
              {vehicle.tuvExpiry || '—'}
            </span>
          </div>
        </div>
      </div>

      <TelematicsConnectCard vehicle={vehicle} />

      <Tabs
        defaultTab="overview"
        tabs={[
          {
            id: 'overview',
            label: 'Übersicht',
            content: <VehicleOverviewTab vehicle={vehicle} />,
          },
          {
            id: 'documents',
            label: 'Dokumente',
            content: <VehicleDocumentsTab />,
          },
          {
            id: 'maintenance',
            label: 'Wartung',
            content: <VehicleMaintenanceTab />,
          },
          {
            id: 'damages',
            label: 'Schäden',
            content: <VehicleDamagesTab />,
          },
          {
            id: 'costs',
            label: 'Kosten',
            content: <VehicleCostsTab />,
          },
        ]}
      />
    </div>
  )
}

