import React from 'react';
import { triggerpoint } from '../config';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const DriverAssignment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're on a sub-route
  const isOnSubRoute = location.pathname !== '/DriverAssignment';

  const handleCreateAssignment = () => {
    navigate('/DriverAssignment/create-assignment');
  };

  const handleUpdateAssignment = () => {
    navigate('/DriverAssignment/update-assignment');
  };

  const handleViewAssignmentByDriver = () => {
    navigate('/DriverAssignment/view-assignment-by-driver');
  };

  const handleViewAllAssignments = async () => {
    try {
      const response = await axios.get(`${triggerpoint}/driverAssignment/get-all-assignments`);
      navigate('/DriverAssignment/all-assignments', { state: { assignments: response.data } });
    } catch (error) {
      console.error('Error fetching assignments:', error);
      navigate('/DriverAssignment/all-assignments');
    }
  };

  const handleViewDriverAssignmentByDateRange = () => {
    navigate('/DriverAssignment/ViewDriverAssignmentByDateRange');
  };

  const handleShowVehicleDrivers = () => {
    navigate('/DriverAssignment/ShowVehicleDrivers');
  };

  // If on sub-route, show only the nested content
  if (isOnSubRoute) {
    return <Outlet />;
  }

  // If on main route, show the cards
  return (
    <div className="landing-page">
      <h1 className="hero-title">Driver Assignment</h1>
      <p className="hero-subtitle">
        Assign drivers to vehicles and manage trip assignments efficiently
      </p>
      
      <div className="management-cards">
        <div className="management-card" onClick={handleCreateAssignment}>
          <div className="management-icon">
            <i className="fas fa-plus-circle"></i>
          </div>
          <h3 className="management-title">Create Assignment</h3>
          <p className="management-description">Assign a driver to a vehicle for a specific trip</p>
          <button className="management-button">Create Now</button>
        </div>
        
        <div className="management-card" onClick={handleUpdateAssignment}>
          <div className="management-icon">
            <i className="fas fa-edit"></i>
          </div>
          <h3 className="management-title">Update Assignment</h3>
          <p className="management-description">Modify existing driver assignment details</p>
          <button className="management-button">Update Now</button>
        </div>
        
        <div className="management-card" onClick={handleViewAssignmentByDriver}>
          <div className="management-icon">
            <i className="fas fa-search"></i>
          </div>
          <h3 className="management-title">View Assignment By Driver</h3>
          <p className="management-description">Search assignments by driver selection</p>
          <button className="management-button">Search Now</button>
        </div>
        
        <div className="management-card" onClick={handleViewAllAssignments}>
          <div className="management-icon">
            <i className="fas fa-list"></i>
          </div>
          <h3 className="management-title">View All Assignments</h3>
          <p className="management-description">Browse through all driver assignments</p>
          <button className="management-button">View All</button>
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

export default DriverAssignment;