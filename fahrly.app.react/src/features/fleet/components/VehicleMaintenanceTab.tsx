import './vehicle-placeholder-tab.css'

export default function VehicleMaintenanceTab() {
  return (
    <div className="vehicle-placeholder-tab">
      <h3 className="vehicle-placeholder-tab__title">Wartung</h3>
      <p className="vehicle-placeholder-tab__message">Noch keine Daten</p>
      <p className="vehicle-placeholder-tab__hint">
        Hier werden Wartungsarbeiten und Service-Historie angezeigt.
      </p>
    </div>
  )
}

