
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import HomePage from './pages/HomePage';
import CreateVehicle from './pages/CreateVehicle';
import CreateVehiclePage from './pages/CreateVehiclePage';
import UpdateVehiclePage from './pages/UpdateVehiclePage';
import ViewVehicleByNumberPage from './pages/ViewVehicleByNumberPage';
import AllVehicles from './pages/AllVehicles';
import CreatePage from './pages/CreatePage';
import ViewPage from './pages/ViewPage';
import RangePage from './pages/RangePage';
import VehicleManagement from './pages/VehicleManagement';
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
