import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { MaintenanceJob, MaintenanceStatus, MaintenanceType } from '../types'
import {
  getMaintenanceJobs,
  addMaintenanceJob,
  deleteMaintenanceJob,
  updateMaintenanceJob,
} from '../mockMaintenance'
import MaintenanceTable from '../components/MaintenanceTable'
import MaintenanceModal from '../components/MaintenanceModal'
import Button from '../../../shared/ui/Button'
import './maintenance-page.css'

export default function MaintenancePage() {
  const [jobs, setJobs] = useState<MaintenanceJob[]>(getMaintenanceJobs())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingJob, setEditingJob] = useState<MaintenanceJob | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<MaintenanceStatus | 'Alle'>('Alle')
  const [typeFilter, setTypeFilter] = useState<MaintenanceType | 'Alle'>('Alle')
  const navigate = useNavigate()

  const filteredJobs = useMemo(() => {
    let filtered = jobs

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter((job) => {
        const vehicleName = job.vehicleName?.toLowerCase() || ''
        const type = job.type?.toLowerCase() || ''
        const notes = job.notes?.toLowerCase() || ''

        return (
          vehicleName.includes(query) ||
          type.includes(query) ||
          notes.includes(query)
        )
      })
    }

    // Status filter
    if (statusFilter !== 'Alle') {
      filtered = filtered.filter((job) => {
        // Check effective status (overdue jobs become Kritisch)
        if (statusFilter === 'Kritisch') {
          if (job.status === 'Abgeschlossen') return false
          if (job.dueDate) {
            const dueDate = new Date(job.dueDate)
            const today = new Date()
            today.setHours(0, 0, 0, 0)
            dueDate.setHours(0, 0, 0, 0)
            if (dueDate < today) return true
          }
          return job.status === 'Kritisch'
        }
        return job.status === statusFilter
      })
    }

    // Type filter
    if (typeFilter !== 'Alle') {
      filtered = filtered.filter((job) => job.type === typeFilter)
    }

    return filtered
  }, [jobs, searchQuery, statusFilter, typeFilter])

  const handleAddClick = () => {
    setEditingJob(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (job: MaintenanceJob) => {
    setEditingJob(job)
    setIsModalOpen(true)
  }

  const handleSave = (job: MaintenanceJob, mode: 'add' | 'edit') => {
    if (mode === 'add') {
      addMaintenanceJob(job)
    } else {
      updateMaintenanceJob(job)
    }
    setJobs(getMaintenanceJobs())
    setIsModalOpen(false)
    setEditingJob(null)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingJob(null)
  }

  const handleDeleteJob = (id: string) => {
    if (window.confirm('Möchten Sie diese Wartung wirklich löschen?')) {
      deleteMaintenanceJob(id)
      setJobs(getMaintenanceJobs())
    }
  }

  const handleRowClick = (jobId: string) => {
    navigate(`/fleet/maintenance/${jobId}`)
  }

  return (
    <div className="maintenance-page">
      <div className="maintenance-page__header">
        <h1 className="maintenance-page__title">Wartung</h1>
        <Button onClick={handleAddClick}>Wartung hinzufügen</Button>
      </div>

      <div className="maintenance-page__filters">
        <input
          type="text"
          placeholder="Nach Fahrzeug, Art oder Notizen suchen..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="maintenance-page__search-input"
        />

        <div className="maintenance-page__filter-group">
          <label className="maintenance-page__filter-label">Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as MaintenanceStatus | 'Alle')}
            className="maintenance-page__filter-select"
          >
            <option value="Alle">Alle</option>
            <option value="Offen">Offen</option>
            <option value="In Arbeit">In Arbeit</option>
            <option value="Abgeschlossen">Abgeschlossen</option>
            <option value="Kritisch">Kritisch</option>
          </select>
        </div>

        <div className="maintenance-page__filter-group">
          <label className="maintenance-page__filter-label">Art:</label>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as MaintenanceType | 'Alle')}
            className="maintenance-page__filter-select"
          >
            <option value="Alle">Alle</option>
            <option value="Inspektion">Inspektion</option>
            <option value="Ölwechsel">Ölwechsel</option>
            <option value="Reparatur">Reparatur</option>
            <option value="Reifenwechsel">Reifenwechsel</option>
            <option value="TÜV">TÜV</option>
            <option value="Sonstiges">Sonstiges</option>
          </select>
        </div>
      </div>

      <MaintenanceTable
        jobs={filteredJobs}
        onRowClick={handleRowClick}
        onDelete={handleDeleteJob}
        onEdit={handleEditClick}
      />

      <MaintenanceModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        job={editingJob}
      />
    </div>
  )
}

