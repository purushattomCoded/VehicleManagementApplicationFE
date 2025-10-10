import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();

  const handleVehicleManagement = () => {
    navigate('/VehicleManagement');
  };

  const handleDriverManagement = () => {
    navigate('/DriverManagement');
  };

  const handleDriverAssignment = () => {
    navigate('/DriverAssignment');
  };

  return (
    <div className="landing-page">
      <h1 className="hero-title">Intelligent Transport Management System</h1>
      <p className="hero-subtitle">
        Power your transport operations with real-time data driven intelligence and a modern, simple interface.
      </p>
      
      <div className="action-buttons">
        <div className="action-card primary" onClick={handleVehicleManagement}>
          <div className="action-icon">
            <i className="fas fa-car"></i>
          </div>
          <h2 className="action-title">Vehicle Management</h2>
          <p className="action-description">Create and manage your vehicle information</p>
          <button className="action-button">Manage Now</button>
        </div>
        
        <div className="action-card secondary" onClick={() => navigate('/Reports')}>
          <div className="action-icon">
            <i className="fas fa-chart-bar"></i>
          </div>
          <h2 className="action-title">Manage Vehicle Report</h2>
          <p className="action-description">Access all your vehicle reports and analytics</p>
          <button className="action-button">View Reports</button>
        </div>

        <div className="action-card primary" onClick={handleDriverManagement}>
          <div className="action-icon">
            <i className="fas fa-user-tie"></i>
          </div>
          <h2 className="action-title">Driver Management</h2>
          <p className="action-description">Create and manage your driver information</p>
          <button className="action-button">Manage Now</button>
        </div>

        <div className="action-card primary" onClick={handleDriverAssignment}>
          <div className="action-icon">
            <i className="fas fa-route"></i>
          </div>
          <h2 className="action-title">Driver Assignment</h2>
          <p className="action-description">Assign drivers to vehicles and manage trips</p>
          <button className="action-button">Assign Now</button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;