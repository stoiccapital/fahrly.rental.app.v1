import './vehicle-placeholder-tab.css'

export default function VehicleCostsTab() {
  return (
    <div className="vehicle-placeholder-tab">
      <h3 className="vehicle-placeholder-tab__title">Kosten</h3>
      <p className="vehicle-placeholder-tab__message">Noch keine Daten</p>
      <p className="vehicle-placeholder-tab__hint">
        Hier werden alle Kosten und Ausgaben für dieses Fahrzeug erfasst.
      </p>
    </div>
  )
}

