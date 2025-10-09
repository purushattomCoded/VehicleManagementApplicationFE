import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';
import { triggerpoint } from '../config';

const DriverManagement = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're on a sub-route
  const isOnSubRoute = location.pathname !== '/DriverManagement';

  const handleCreateDriver = () => {
    navigate('/DriverManagement/create-driver');
  };

  const handleUpdateDriver = () => {
    navigate('/DriverManagement/update-driver');
  };

  const handleViewDriverAssignment = () => {
    navigate('/DriverManagement/view-driver-assignment');
  };

  const handleViewAllDrivers = async () => {
    try {
      const response = await axios.get(`${triggerpoint}/driver/getAllDriver`);
      navigate('/DriverManagement/all-drivers', { state: { drivers: response.data } });
    } catch (error) {
      console.error('Error fetching drivers:', error);
      navigate('/DriverManagement/all-drivers');
    }
  };

  const handleDriverAllTimeAttendance = () => {
    navigate('/DriverManagement/driverAllTimeAtandance');
  };

  const handleViewDriverAssignmentByDateRange = () => {
    navigate('/DriverManagement/ViewDriverAssignmentByDateRange');
  };

  const handleShowVehicleDrivers = () => {
    navigate('/DriverManagement/ShowVehicleDrivers');
  };

  // If on sub-route, show only the nested content
  if (isOnSubRoute) {
    return <Outlet />;
  }

  // If on main route, show the cards
  return (
    <div className="landing-page">
      <h1 className="hero-title">Driver Management</h1>
      <p className="hero-subtitle">
        Create and manage your driver information with our comprehensive tools
      </p>
      
      <div className="management-cards">
        <div className="management-card" onClick={handleCreateDriver}>
          <div className="management-icon">
            <i className="fas fa-plus-circle"></i>
          </div>
          <h3 className="management-title">Create Driver</h3>
          <p className="management-description">Add a new driver to your system with complete details</p>
          <button className="management-button">Create Now</button>
        </div>
        
        <div className="management-card" onClick={handleUpdateDriver}>
          <div className="management-icon">
            <i className="fas fa-edit"></i>
          </div>
          <h3 className="management-title">Update Driver Info</h3>
          <p className="management-description">Modify existing driver details and information</p>
          <button className="management-button">Update Now</button>
        </div>
        
        <div className="management-card" onClick={handleViewDriverAssignment}>
          <div className="management-icon">
            <i className="fas fa-search"></i>
          </div>
          <h3 className="management-title">View Driver Assignment</h3>
          <p className="management-description">Get driver assignment details by driver selection</p>
          <button className="management-button">Search Now</button>
        </div>
        
        <div className="management-card" onClick={handleViewAllDrivers}>
          <div className="management-icon">
            <i className="fas fa-list"></i>
          </div>
          <h3 className="management-title">View All Drivers</h3>
          <p className="management-description">Browse through all drivers in your system</p>
          <button className="management-button">View All</button>
        </div>

        <div className="management-card" onClick={handleDriverAllTimeAttendance}>
          <div className="management-icon">
            <i className="fas fa-calendar-check"></i>
          </div>
          <h3 className="management-title">All time Driver Attendance</h3>
          <p className="management-description">View comprehensive driver working details and attendance</p>
          <button className="management-button">View Attendance</button>
        </div>

        <div className="management-card" onClick={handleViewDriverAssignmentByDateRange}>
          <div className="management-icon">
            <i className="fas fa-calendar-alt"></i>
          </div>
          <h3 className="management-title">Show Driver Assignment By Date Range</h3>
          <p className="management-description">View driver assignments within specific date range</p>
          <button className="management-button">Search By Date</button>
        </div>

        <div className="management-card" onClick={handleShowVehicleDrivers}>
          <div className="management-icon">
            <i className="fas fa-truck-moving"></i>
          </div>
          <h3 className="management-title">Show Vehicle Drivers Details</h3>
          <p className="management-description">View driver assignment details for specific vehicle by date range</p>
          <button className="management-button">View Details</button>
        </div>
      </div>
      
      <button 
        className="back-button" 
        onClick={() => navigate('/')}
      >
        <i className="fas fa-arrow-left"></i> Back
      </button>
    </div>
  );
};

export default DriverManagement;