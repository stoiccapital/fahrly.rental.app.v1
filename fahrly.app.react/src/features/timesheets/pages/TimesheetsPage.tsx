import { useState, useMemo } from 'react'
import { TimesheetEntry } from '../types'
import {
  getTimesheets,
  addTimesheet,
  deleteTimesheet,
  updateTimesheet,
} from '../mockTimesheets'
import TimesheetTable from '../components/TimesheetTable'
import TimesheetModal from '../components/TimesheetModal'
import TimesheetSummaryBar from '../components/TimesheetSummaryBar'
import Button from '../../../shared/ui/Button'
import './timesheets-page.css'

type DateRangeFilter = 'this-month' | 'last-month' | 'custom'
type StatusFilter = 'all' | TimesheetEntry['status']

export default function TimesheetsPage() {
  const [entries, setEntries] = useState<TimesheetEntry[]>(getTimesheets())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEntry, setEditingEntry] = useState<TimesheetEntry | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [dateRangeFilter, setDateRangeFilter] = useState<DateRangeFilter>('this-month')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [customDateFrom, setCustomDateFrom] = useState('')
  const [customDateTo, setCustomDateTo] = useState('')

  const getDateRange = (): { from: Date; to: Date } => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    if (dateRangeFilter === 'this-month') {
      return {
        from: new Date(currentYear, currentMonth, 1),
        to: new Date(currentYear, currentMonth + 1, 0, 23, 59, 59),
      }
    } else if (dateRangeFilter === 'last-month') {
      return {
        from: new Date(currentYear, currentMonth - 1, 1),
        to: new Date(currentYear, currentMonth, 0, 23, 59, 59),
      }
    } else {
      // custom
      const from = customDateFrom ? new Date(customDateFrom) : new Date(0)
      const to = customDateTo
        ? new Date(customDateTo + 'T23:59:59')
        : new Date(9999, 11, 31)
      return { from, to }
    }
  }

  const filteredEntries = useMemo(() => {
    let filtered = [...entries]

    // Date range filter
    const { from, to } = getDateRange()
    filtered = filtered.filter((entry) => {
      const entryDate = new Date(entry.date)
      return entryDate >= from && entryDate <= to
    })

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((entry) => entry.status === statusFilter)
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (entry) =>
          entry.employeeName.toLowerCase().includes(query) ||
          entry.notes?.toLowerCase().includes(query) ||
          entry.vehicleId?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [entries, searchQuery, dateRangeFilter, statusFilter, customDateFrom, customDateTo])

  const handleAddClick = () => {
    setEditingEntry(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (entry: TimesheetEntry) => {
    setEditingEntry(entry)
    setIsModalOpen(true)
  }

  const handleSave = (entry: TimesheetEntry, mode: 'add' | 'edit') => {
    if (mode === 'add') {
      addTimesheet(entry)
    } else {
      updateTimesheet(entry)
    }
    setEntries(getTimesheets())
    setIsModalOpen(false)
    setEditingEntry(null)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingEntry(null)
  }

  const handleDeleteEntry = (id: string) => {
    deleteTimesheet(id)
    setEntries(getTimesheets())
  }

  const handleSubmitEntry = (id: string) => {
    const entry = entries.find((e) => e.id === id)
    if (entry && entry.status === 'Offen') {
      const updated: TimesheetEntry = {
        ...entry,
        status: 'Eingereicht',
        updatedAt: new Date().toISOString(),
      }
      updateTimesheet(updated)
      setEntries(getTimesheets())
    }
  }

  return (
    <div className="timesheets-page">
      <div className="timesheets-page__header">
        <h1 className="timesheets-page__title">Stundenzettel</h1>
        <Button onClick={handleAddClick}>Eintrag hinzufügen</Button>
      </div>

      <div className="timesheets-page__filters">
        <div className="timesheets-page__filter-group">
          <label className="timesheets-page__filter-label">Zeitraum:</label>
          <select
            value={dateRangeFilter}
            onChange={(e) => setDateRangeFilter(e.target.value as DateRangeFilter)}
            className="timesheets-page__filter-select"
          >
            <option value="this-month">Dieser Monat</option>
            <option value="last-month">Letzter Monat</option>
            <option value="custom">Benutzerdefiniert</option>
          </select>
          {dateRangeFilter === 'custom' && (
            <>
              <input
                type="date"
                value={customDateFrom}
                onChange={(e) => setCustomDateFrom(e.target.value)}
                className="timesheets-page__filter-input"
                placeholder="Von"
              />
              <input
                type="date"
                value={customDateTo}
                onChange={(e) => setCustomDateTo(e.target.value)}
                className="timesheets-page__filter-input"
                placeholder="Bis"
              />
            </>
          )}
        </div>

        <div className="timesheets-page__filter-group">
          <label className="timesheets-page__filter-label">Status:</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="timesheets-page__filter-select"
          >
            <option value="all">Alle</option>
            <option value="Offen">Offen</option>
            <option value="Eingereicht">Eingereicht</option>
            <option value="Genehmigt">Genehmigt</option>
            <option value="Abgelehnt">Abgelehnt</option>
          </select>
        </div>

        <div className="timesheets-page__filter-group">
          <input
            type="text"
            placeholder="Nach Name, Notizen oder Fahrzeug suchen..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="timesheets-page__search-input"
          />
        </div>
      </div>

      <TimesheetSummaryBar entries={filteredEntries} />

      <TimesheetTable
        entries={filteredEntries}
        onEdit={handleEditClick}
        onDelete={handleDeleteEntry}
        onSubmit={handleSubmitEntry}
      />

      <TimesheetModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        entry={editingEntry}
      />
    </div>
  )
}

