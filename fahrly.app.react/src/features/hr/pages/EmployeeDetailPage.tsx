import { useParams, useNavigate } from 'react-router-dom'
import { Employee } from '../types'
import { getEmployeeById } from '../mockEmployees'
import EmployeeOverviewTab from '../components/EmployeeOverviewTab'
import EmployeeDocumentsTab from '../components/EmployeeDocumentsTab'
import EmployeeTimesheetsTab from '../components/EmployeeTimesheetsTab'
import EmployeeSalaryTab from '../components/EmployeeSalaryTab'
import EmployeeComplianceTab from '../components/EmployeeComplianceTab'
import EmployeeNotesTab from '../components/EmployeeNotesTab'
import Tabs from '../../../shared/ui/Tabs'
import Badge from '../../../shared/ui/Badge'
import './employee-detail.css'

function getStatusVariant(status: Employee['status']) {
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

export default function EmployeeDetailPage() {
  const { employeeId } = useParams<{ employeeId: string }>()
  const navigate = useNavigate()
  const employee = employeeId ? getEmployeeById(employeeId) : undefined

  if (!employee) {
    return (
      <div className="employee-detail">
        <button
          className="employee-detail__back"
          onClick={() => navigate('/hr/employees')}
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
        <div className="employee-detail__error">
          <h1>Mitarbeiter nicht gefunden</h1>
          <p>Der angeforderte Mitarbeiter existiert nicht.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="employee-detail">
      <button
        className="employee-detail__back"
        onClick={() => navigate('/hr/employees')}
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

      <div className="employee-detail__header">
        <div className="employee-detail__header-top">
          <h1 className="employee-detail__title">
            {employee.firstName} {employee.lastName}
          </h1>
          <Badge variant={getStatusVariant(employee.status)}>
            {employee.status}
          </Badge>
        </div>

        <div className="employee-detail__header-info">
          <div className="employee-detail__info-item">
            <span className="employee-detail__info-label">Rolle:</span>
            <span className="employee-detail__info-value">{employee.role}</span>
          </div>
          <div className="employee-detail__info-item">
            <span className="employee-detail__info-label">Kontakt:</span>
            <span className="employee-detail__info-value">
              {employee.phone || employee.email || '—'}
            </span>
          </div>
          {employee.assignedVehicle && (
            <div className="employee-detail__info-item">
              <span className="employee-detail__info-label">Zugewiesenes Fahrzeug:</span>
              <span className="employee-detail__info-value">
                {employee.assignedVehicle}
              </span>
            </div>
          )}
          {employee.startDate && (
            <div className="employee-detail__info-item">
              <span className="employee-detail__info-label">Eintrittsdatum:</span>
              <span className="employee-detail__info-value">{employee.startDate}</span>
            </div>
          )}
          <div className="employee-detail__info-item">
            <span className="employee-detail__info-label">Gehalt:</span>
            <span className="employee-detail__info-value">
              {employee.salaryType === 'Stundenlohn' && employee.hourlyRate
                ? `${employee.hourlyRate} €/h`
                : employee.salaryType === 'Gehalt' && employee.monthlySalary
                ? `${employee.monthlySalary} €/Monat`
                : '—'}
            </span>
          </div>
        </div>
      </div>

      <Tabs
        defaultTab="overview"
        tabs={[
          {
            id: 'overview',
            label: 'Übersicht',
            content: <EmployeeOverviewTab employee={employee} />,
          },
          {
            id: 'documents',
            label: 'Dokumente',
            content: <EmployeeDocumentsTab />,
          },
          {
            id: 'timesheets',
            label: 'Zeiterfassung',
            content: <EmployeeTimesheetsTab />,
          },
          {
            id: 'salary',
            label: 'Gehalt',
            content: <EmployeeSalaryTab />,
          },
          {
            id: 'compliance',
            label: 'Compliance',
            content: <EmployeeComplianceTab />,
          },
          {
            id: 'notes',
            label: 'Notizen',
            content: <EmployeeNotesTab />,
          },
        ]}
      />
    </div>
  )
}

