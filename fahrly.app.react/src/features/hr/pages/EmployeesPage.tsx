import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Employee } from '../types'
import { getEmployees, addEmployee, deleteEmployee, updateEmployee } from '../mockEmployees'
import EmployeeTable from '../components/EmployeeTable'
import EmployeeModal from '../components/EmployeeModal'
import Button from '../../../shared/ui/Button'
import './employees-page.css'

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>(getEmployees())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const filteredEmployees = useMemo(() => {
    if (!searchQuery.trim()) {
      return employees
    }

    const query = searchQuery.toLowerCase()
    return employees.filter((employee) => {
      const fullName = `${employee.firstName} ${employee.lastName}`.toLowerCase()
      const phone = employee.phone?.toLowerCase() || ''
      const email = employee.email?.toLowerCase() || ''

      return (
        fullName.includes(query) ||
        phone.includes(query) ||
        email.includes(query)
      )
    })
  }, [employees, searchQuery])

  const handleAddClick = () => {
    setEditingEmployee(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (employee: Employee) => {
    setEditingEmployee(employee)
    setIsModalOpen(true)
  }

  const handleSave = (employee: Employee, mode: 'add' | 'edit') => {
    if (mode === 'add') {
      addEmployee(employee)
    } else {
      updateEmployee(employee)
    }
    setEmployees(getEmployees())
    setIsModalOpen(false)
    setEditingEmployee(null)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingEmployee(null)
  }

  const handleDeleteEmployee = (id: string) => {
    if (confirm('Möchten Sie diesen Mitarbeiter wirklich löschen?')) {
      deleteEmployee(id)
      setEmployees(getEmployees())
    }
  }

  const handleRowClick = (employeeId: string) => {
    navigate(`/hr/employees/${employeeId}`)
  }

  return (
    <div className="employees-page">
      <div className="employees-page__header">
        <h1 className="employees-page__title">Mitarbeiter</h1>
        <Button onClick={handleAddClick}>Mitarbeiter hinzufügen</Button>
      </div>

      <div className="employees-page__search">
        <input
          type="text"
          placeholder="Nach Name, Telefon oder E-Mail suchen..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="employees-page__search-input"
        />
      </div>

      <EmployeeTable
        employees={filteredEmployees}
        onRowClick={handleRowClick}
        onDelete={handleDeleteEmployee}
        onEdit={handleEditClick}
      />

      <EmployeeModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        employee={editingEmployee}
      />
    </div>
  )
}

