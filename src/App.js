
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import CreateVehicle from './pages/CreateVehicle';
import CreateVehiclePage from './pages/CreateVehiclePage';
import CreateDriverPage from './pages/CreateDriverPage';
import CreateDriverAssignmentPage from './pages/CreateDriverAssignmentPage';
import UpdateDriverAssignmentPage from './pages/UpdateDriverAssignmentPage';
import ViewDriverAssignmentPage from './pages/ViewDriverAssignmentPage';
import ViewDriverAssignmentByDateRangePage from './pages/ViewDriverAssignmentByDateRangePage';
import DeleteVehiclePage from './pages/DeleteVehiclePage';
import DeleteDriverPage from './pages/DeleteDriverPage';
import DeleteDriverAssignmentPage from './pages/DeleteDriverAssignmentPage';
import ShowVehicleDriversPage from './pages/ShowVehicleDriversPage';
import DriverAllTimeAttendancePage from './pages/DriverAllTimeAttendancePage';
import AllDrivers from './pages/AllDrivers';
import UpdateVehiclePage from './pages/UpdateVehiclePage';
import ViewVehicleByNumberPage from './pages/ViewVehicleByNumberPage';
import AllVehicles from './pages/AllVehicles';
import CreatePage from './pages/CreatePage';
import ViewPage from './pages/ViewPage';
import RangePage from './pages/RangePage';
import VehicleManagement from './pages/VehicleManagement';
import AllAssignmentsPage from './pages/AllAssignmentsPage';
import UpdateDriverPage from './pages/UpdateDriverPage';
import DriverManagement from './pages/DriverManagement';
import DriverAssignment from './pages/DriverAssignment';
import Reports from './pages/Reports';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/VehicleManagement" element={<VehicleManagement />}>
          <Route path="create-vehicle" element={<CreateVehiclePage />} />
          <Route path="update-vehicle" element={<UpdateVehiclePage />} />
          <Route path="view-vehicle-by-number" element={<ViewVehicleByNumberPage />} />
          <Route path="all-vehicles" element={<AllVehicles />} />
          <Route path="delete-vehicle" element={<DeleteVehiclePage />} />
        </Route>
        <Route path="/DriverManagement" element={<DriverManagement />}>
          <Route path="create-driver" element={<CreateDriverPage />} />
          <Route path="all-drivers" element={<AllDrivers />} />
          <Route path="driverAllTimeAtandance" element={<DriverAllTimeAttendancePage />} />
          <Route path="ViewDriverAssignmentByDateRange" element={<ViewDriverAssignmentByDateRangePage />} />
          <Route path="delete-driver" element={<DeleteDriverPage />} />
          <Route path="update-driver" element={<UpdateDriverPage />} />
          {/* Other driver management sub-routes will be added here as needed */}
        </Route>
        <Route path="/DriverAssignment" element={<DriverAssignment />}>
          <Route path="create-assignment" element={<CreateDriverAssignmentPage />} />
          <Route path="update-assignment" element={<UpdateDriverAssignmentPage />} />
          <Route path="view-driver-assignment" element={<ViewDriverAssignmentPage />} />
          <Route path="ViewDriverAssignmentByDateRange" element={<ViewDriverAssignmentByDateRangePage />} />
          <Route path="ShowVehicleDrivers" element={<ShowVehicleDriversPage />} />
          <Route path="delete-assignment" element={<DeleteDriverAssignmentPage />} />
          <Route path="all-assignments" element={<AllAssignmentsPage />} />
          {/* Other driver assignment sub-routes will be added here as needed */}
        </Route>
        <Route path="/Reports" element={<Reports />}>
          <Route path="create" element={<CreatePage />} />
          <Route path="view" element={<ViewPage />} />
          <Route path="range" element={<RangePage />} />
        </Route>
        <Route path="*" element={<div style={{padding: '20px', fontSize: '18px'}}>Route not found: {window.location.pathname}</div>} />
      </Routes>
    </div>
  );
}

export default App;
