import { Employee } from '../types'
import Badge from '../../../shared/ui/Badge'
import './employee-overview-tab.css'

interface EmployeeOverviewTabProps {
  employee: Employee
}

export default function EmployeeOverviewTab({ employee }: EmployeeOverviewTabProps) {
  return (
    <div className="employee-overview-tab">
      <section className="employee-overview-tab__section">
        <h3 className="employee-overview-tab__section-title">Basis-Informationen</h3>
        <div className="employee-overview-tab__grid">
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Name</span>
            <span className="employee-overview-tab__value">
              {employee.firstName} {employee.lastName}
            </span>
          </div>
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Rolle</span>
            <span className="employee-overview-tab__value">{employee.role}</span>
          </div>
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Abteilung</span>
            <span className="employee-overview-tab__value">
              {employee.department || '—'}
            </span>
          </div>
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Status</span>
            <span className="employee-overview-tab__value">
              <Badge
                variant={
                  employee.status === 'Aktiv'
                    ? 'success'
                    : employee.status === 'Probezeit'
                    ? 'warning'
                    : 'danger'
                }
              >
                {employee.status}
              </Badge>
            </span>
          </div>
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Eintrittsdatum</span>
            <span className="employee-overview-tab__value">
              {employee.startDate || '—'}
            </span>
          </div>
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Zugewiesenes Fahrzeug</span>
            <span className="employee-overview-tab__value">
              {employee.assignedVehicle || '—'}
            </span>
          </div>
        </div>
      </section>

      <section className="employee-overview-tab__section">
        <h3 className="employee-overview-tab__section-title">Kontakt</h3>
        <div className="employee-overview-tab__stack">
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Telefon</span>
            <span className="employee-overview-tab__value">
              {employee.phone || '—'}
            </span>
          </div>
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">E-Mail</span>
            <span className="employee-overview-tab__value">
              {employee.email || '—'}
            </span>
          </div>
        </div>
      </section>

      <section className="employee-overview-tab__section">
        <h3 className="employee-overview-tab__section-title">Gehalt</h3>
        <div className="employee-overview-tab__stack">
          <div className="employee-overview-tab__item">
            <span className="employee-overview-tab__label">Gehaltstyp</span>
            <span className="employee-overview-tab__value">
              {employee.salaryType || '—'}
            </span>
          </div>
          {employee.salaryType === 'Stundenlohn' && employee.hourlyRate && (
            <div className="employee-overview-tab__item">
              <span className="employee-overview-tab__label">Stundenlohn</span>
              <span className="employee-overview-tab__value">
                {employee.hourlyRate} €/h
              </span>
            </div>
          )}
          {employee.salaryType === 'Gehalt' && employee.monthlySalary && (
            <div className="employee-overview-tab__item">
              <span className="employee-overview-tab__label">Monatsgehalt</span>
              <span className="employee-overview-tab__value">
                {employee.monthlySalary} €/Monat
              </span>
            </div>
          )}
        </div>
      </section>

      {((employee.documentsMissing && employee.documentsMissing.length > 0) ||
        (employee.licenseExpiry &&
          (() => {
            const expiryDate = new Date(employee.licenseExpiry)
            const today = new Date()
            const daysUntilExpiry = Math.ceil(
              (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
            )
            return daysUntilExpiry <= 45
          })())) && (
        <section className="employee-overview-tab__section">
          <h3 className="employee-overview-tab__section-title">Compliance-Hinweise</h3>
          <div className="employee-overview-tab__stack">
            {employee.documentsMissing && employee.documentsMissing.length > 0 && (
              <div className="employee-overview-tab__item">
                <span className="employee-overview-tab__label">Fehlende Dokumente</span>
                <span className="employee-overview-tab__value employee-overview-tab__value--warning">
                  ⚠️ {employee.documentsMissing.join(', ')}
                </span>
              </div>
            )}
            {employee.licenseExpiry &&
              (() => {
                const expiryDate = new Date(employee.licenseExpiry)
                const today = new Date()
                const daysUntilExpiry = Math.ceil(
                  (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
                )
                if (daysUntilExpiry <= 45) {
                  return (
                    <div className="employee-overview-tab__item">
                      <span className="employee-overview-tab__label">
                        Führerschein Ablauf
                      </span>
                      <span
                        className={`employee-overview-tab__value ${
                          daysUntilExpiry < 0
                            ? 'employee-overview-tab__value--danger'
                            : 'employee-overview-tab__value--warning'
                        }`}
                      >
                        ⚠️ {employee.licenseExpiry}
                        {daysUntilExpiry < 0 ? ' (Abgelaufen!)' : ' !'}
                      </span>
                    </div>
                  )
                }
                return null
              })()}
          </div>
        </section>
      )}
    </div>
  )
}

