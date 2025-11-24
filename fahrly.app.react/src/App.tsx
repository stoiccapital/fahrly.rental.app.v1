import { Routes, Route } from 'react-router-dom'
import FahrlyNavbar from './FahrlyNavbar'
import HRHome from './features/hr/pages/HRHome'
import EmployeesPage from './features/hr/pages/EmployeesPage'
import EmployeeDetailPage from './features/hr/pages/EmployeeDetailPage'
import FleetHome from './features/fleet/pages/FleetHome'
import VehiclesPage from './features/fleet/pages/VehiclesPage'
import VehicleDetailPage from './features/fleet/pages/VehicleDetailPage'
import MaintenancePage from './features/fleet-maintenance/pages/MaintenancePage'
import MaintenanceDetailPage from './features/fleet-maintenance/pages/MaintenanceDetailPage'
import TimesheetsPage from './features/timesheets/pages/TimesheetsPage'
import EmployeeTimesheetsPage from './features/timesheets/pages/EmployeeTimesheetsPage'
import TimesheetDetailPage from './features/timesheets/pages/TimesheetDetailPage'
import RecruitingHomePage from './features/recruiting/pages/RecruitingHomePage'
import JobPipelinePage from './features/recruiting/pages/JobPipelinePage'
import CandidateDetailPage from './features/recruiting/pages/CandidateDetailPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <FahrlyNavbar />
      <main className="app__main">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <h1>Welcome to Fahrly</h1>
                <p>Your navbar is ready!</p>
              </>
            }
          />
          <Route path="/hr" element={<HRHome />} />
          <Route path="/hr/employees" element={<EmployeesPage />} />
          <Route path="/hr/employees/:employeeId" element={<EmployeeDetailPage />} />
          <Route path="/hr/timesheets" element={<TimesheetsPage />} />
          <Route path="/hr/timesheets/entry/:entryId" element={<TimesheetDetailPage />} />
          <Route path="/hr/timesheets/:employeeId" element={<EmployeeTimesheetsPage />} />
          <Route path="/hr/recruiting" element={<RecruitingHomePage />} />
          <Route path="/hr/recruiting/:jobId" element={<JobPipelinePage />} />
          <Route path="/hr/recruiting/:jobId/candidates/:cid" element={<CandidateDetailPage />} />
          <Route path="/fleet" element={<FleetHome />} />
          <Route path="/fleet/vehicles" element={<VehiclesPage />} />
          <Route path="/fleet/vehicles/:vehicleId" element={<VehicleDetailPage />} />
          <Route path="/fleet/maintenance" element={<MaintenancePage />} />
          <Route path="/fleet/maintenance/:maintenanceId" element={<MaintenanceDetailPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

