import { Vehicle } from '../types'
import Button from '../../../shared/ui/Button'
import './telematics-connect-card.css'

interface TelematicsConnectCardProps {
  vehicle: Vehicle
}

export default function TelematicsConnectCard({
  vehicle,
}: TelematicsConnectCardProps) {
  const handleConnect = () => {
    // TODO: Implement telematics connection
    console.log('Connect telematics for vehicle:', vehicle.id)
  }

  return (
    <div className="telematics-connect-card">
      <div className="telematics-connect-card__header">
        <h2 className="telematics-connect-card__title">Telematik verbinden</h2>
        <p className="telematics-connect-card__subtitle">
          Verbinden Sie Ihr Fahrzeug mit einem Telematik-System für automatische
          Datenerfassung und Echtzeit-Tracking.
        </p>
      </div>

      <div className="telematics-connect-card__benefits">
        <div className="telematics-connect-card__benefit">
          <span className="telematics-connect-card__benefit-icon">✓</span>
          <span>Automatische KM – Keine manuelle Eingabe</span>
        </div>
        <div className="telematics-connect-card__benefit">
          <span className="telematics-connect-card__benefit-icon">✓</span>
          <span>Kraftstoff-Tracking – Echtzeit-Verbrauch</span>
        </div>
        <div className="telematics-connect-card__benefit">
          <span className="telematics-connect-card__benefit-icon">✓</span>
          <span>Gesundheitswarnungen – Proaktive Wartung</span>
        </div>
      </div>

      <div className="telematics-connect-card__provider">
        <div className="telematics-connect-card__provider-info">
          <span className="telematics-connect-card__provider-label">Provider:</span>
          <span className="telematics-connect-card__provider-name">Samsara</span>
        </div>
        <Button onClick={handleConnect}>Verbinden</Button>
      </div>
    </div>
  )
}

