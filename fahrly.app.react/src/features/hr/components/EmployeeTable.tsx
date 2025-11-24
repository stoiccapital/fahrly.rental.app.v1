import { Employee } from '../types'
import Badge from '../../../shared/ui/Badge'
import EmployeeRowActions from './EmployeeRowActions'
import './employee-table.css'

interface EmployeeTableProps {
  employees: Employee[]
  onRowClick: (employeeId: string) => void
  onDelete: (employeeId: string) => void
  onEdit: (employee: Employee) => void
}

export default function EmployeeTable({
  employees,
  onRowClick,
  onDelete,
  onEdit,
}: EmployeeTableProps) {
  const getStatusVariant = (status: Employee['status']) => {
    switch (status) {
      case 'Aktiv':
        return 'success'
      case 'Probezeit':
        return 'warning'
      case 'Inaktiv':
        return 'danger'
      default:
        return 'neutral'
    }
  }

  const getComplianceStatus = (employee: Employee) => {
    // Check for missing documents
    if (employee.documentsMissing && employee.documentsMissing.length > 0) {
      return {
        type: 'warning',
        text: `⚠️ Dokument fehlt: ${employee.documentsMissing[0]}`,
      }
    }

    // Check license expiry
    if (employee.licenseExpiry) {
      const expiryDate = new Date(employee.licenseExpiry)
      const today = new Date()
      const daysUntilExpiry = Math.ceil(
        (expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (daysUntilExpiry <= 45) {
        return {
          type: 'warning',
          text: `⚠️ Führerschein läuft ab: ${employee.licenseExpiry} !`,
          isPast: daysUntilExpiry < 0,
        }
      }
    }

    return {
      type: 'success',
      text: '✔️ Vollständig',
    }
  }

  return (
    <div className="employee-table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Rolle</th>
            <th>Abteilung</th>
            <th>Status</th>
            <th>Kontakt</th>
            <th>Compliance</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => {
            const compliance = getComplianceStatus(employee)
            return (
              <tr
                key={employee.id}
                className="employee-table__row"
                onClick={() => onRowClick(employee.id)}
              >
                <td>
                  <div className="employee-table__name">
                    {employee.firstName} {employee.lastName}
                  </div>
                  {employee.assignedVehicle && (
                    <div className="employee-table__vehicle">
                      Fahrzeug: {employee.assignedVehicle}
                    </div>
                  )}
                </td>
                <td>{employee.role}</td>
                <td>{employee.department || '—'}</td>
                <td>
                  <Badge variant={getStatusVariant(employee.status)}>
                    {employee.status}
                  </Badge>
                </td>
                <td>
                  {employee.phone ? (
                    <>
                      <div>{employee.phone}</div>
                      {employee.email && (
                        <div className="employee-table__muted">{employee.email}</div>
                      )}
                    </>
                  ) : employee.email ? (
                    <div>{employee.email}</div>
                  ) : (
                    '—'
                  )}
                </td>
                <td>
                  <span
                    className={`employee-table__compliance ${
                      compliance.type === 'warning'
                        ? 'employee-table__compliance--warning' +
                          (compliance.isPast ? ' employee-table__compliance--past' : '')
                        : ''
                    }`}
                  >
                    {compliance.text}
                  </span>
                </td>
                <td onClick={(e) => e.stopPropagation()}>
                  <EmployeeRowActions
                    employee={employee}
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

