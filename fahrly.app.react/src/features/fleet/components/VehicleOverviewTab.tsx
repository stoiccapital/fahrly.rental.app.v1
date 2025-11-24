import { Vehicle } from '../types'
import './vehicle-overview-tab.css'

interface VehicleOverviewTabProps {
  vehicle: Vehicle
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

export default function VehicleOverviewTab({ vehicle }: VehicleOverviewTabProps) {
  const insuranceWarning = isInsuranceNearExpiry(vehicle.insuranceExpiry)

  return (
    <div className="vehicle-overview-tab">
      <section className="vehicle-overview-tab__section">
        <h3 className="vehicle-overview-tab__section-title">Basis-Informationen</h3>
        <div className="vehicle-overview-tab__grid">
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">VIN</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.vin || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Baujahr</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.year || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Farbe</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.color || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Kraftstoff</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.fuel || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Fahrer</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.driver || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Besitzart</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.ownership || '—'}
            </span>
          </div>
        </div>
      </section>

      <section className="vehicle-overview-tab__section">
        <h3 className="vehicle-overview-tab__section-title">Compliance</h3>
        <div className="vehicle-overview-tab__stack">
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Versicherung Ablauf</span>
            <span
              className={`vehicle-overview-tab__value ${
                insuranceWarning ? 'vehicle-overview-tab__value--warning' : ''
              }`}
            >
              {vehicle.insuranceExpiry
                ? `${vehicle.insuranceExpiry}${insuranceWarning ? ' !' : ''}`
                : '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Versicherung Anbieter</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.insuranceProvider || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">Versicherung Policenummer</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.insurancePolicy || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item">
            <span className="vehicle-overview-tab__label">TÜV Ablauf</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.tuvExpiry || '—'}
            </span>
          </div>
          <div className="vehicle-overview-tab__item vehicle-overview-tab__item--notes">
            <span className="vehicle-overview-tab__label">Notizen</span>
            <span className="vehicle-overview-tab__value">
              {vehicle.notes || '—'}
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}

