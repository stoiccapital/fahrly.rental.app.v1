import './vehicle-placeholder-tab.css'

export default function VehicleDamagesTab() {
  return (
    <div className="vehicle-placeholder-tab">
      <h3 className="vehicle-placeholder-tab__title">Schäden</h3>
      <p className="vehicle-placeholder-tab__message">Noch keine Daten</p>
      <p className="vehicle-placeholder-tab__hint">
        Hier werden Schäden und Reparaturen dokumentiert.
      </p>
    </div>
  )
}

