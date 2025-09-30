import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [showReports, setShowReports] = useState(false);
  const [showVehicleManagement, setShowVehicleManagement] = useState(false);

  const handleVehicleManagement = () => {
    setShowVehicleManagement(true);
  };

  const handleViewReport = (path) => {
    navigate(path);
  };

  // Vehicle Management Actions
  const handleCreateVehicle = () => {
    navigate('/create-vehicle');
  };

  const handleUpdateVehicle = () => {
    navigate('/update-vehicle');
  };

  const handleViewVehicleByNumber = () => {
    navigate('/view-vehicle-by-number');
  };

  const handleViewAllVehicles = async () => {
    try {
      const response = await axios.get('http://localhost:5211/vehicle/get-list-of-vehicles');
      navigate('/all-vehicles', { state: { vehicles: response.data } });
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      navigate('/all-vehicles');
    }
  };

  const goBack = () => {
    if (showVehicleManagement) {
      setShowVehicleManagement(false);
    } else if (showReports) {
      setShowReports(false);
    }
  };

  return (
    <div className="landing-page">
      {!showReports && !showVehicleManagement ? (
        <>
          <h1 className="hero-title">Vehicle Information Manager</h1>
          <p className="hero-subtitle">
            Effortlessly update and access your vehicle details with our simple, modern interface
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
            
            <div className="action-card secondary" onClick={() => setShowReports(true)}>
              <div className="action-icon">
                <i className="fas fa-chart-bar"></i>
              </div>
              <h2 className="action-title">Manage Vehicle Report</h2>
              <p className="action-description">Access all your vehicle reports and analytics</p>
              <button className="action-button">View Reports</button>
            </div>
          </div>
        </>
      ) : showVehicleManagement ? (
        <>
          <h1 className="hero-title">Vehicle Management</h1>
          <p className="hero-subtitle">
            Create and manage your vehicle information with our comprehensive tools
          </p>
          
          <div className="management-cards">
            <div className="management-card" onClick={handleCreateVehicle}>
              <div className="management-icon">
                <i className="fas fa-plus-circle"></i>
              </div>
              <h3 className="management-title">Create Vehicle</h3>
              <p className="management-description">Add a new vehicle to your fleet with complete details</p>
              <button className="management-button">Create Now</button>
            </div>
            
            <div className="management-card" onClick={handleUpdateVehicle}>
              <div className="management-icon">
                <i className="fas fa-edit"></i>
              </div>
              <h3 className="management-title">Update Vehicle Info</h3>
              <p className="management-description">Modify existing vehicle details and information</p>
              <button className="management-button">Update Now</button>
            </div>
            
            <div className="management-card" onClick={handleViewVehicleByNumber}>
              <div className="management-icon">
                <i className="fas fa-search"></i>
              </div>
              <h3 className="management-title">View Vehicle By Number</h3>
              <p className="management-description">Get vehicle details using vehicle number</p>
              <button className="management-button">Search Now</button>
            </div>
            
            <div className="management-card" onClick={handleViewAllVehicles}>
              <div className="management-icon">
                <i className="fas fa-list"></i>
              </div>
              <h3 className="management-title">View All Vehicles</h3>
              <p className="management-description">Browse through all vehicles in your fleet</p>
              <button className="management-button">View All</button>
            </div>
          </div>
          
          <button 
            className="back-button" 
            onClick={goBack}
          >
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </>
      ) : (
        <>
          <h1 className="hero-title">Vehicle Reports</h1>
          <p className="hero-subtitle">
            Access detailed information about your vehicles through our comprehensive reporting tools
          </p>
          
          <div className="report-cards">
            <div className="report-card" onClick={() => handleViewReport('/create')}>
              <div className="report-icon">
                <i className="fas fa-edit"></i>
              </div>
              <h3 className="report-title">Update Vehicle Info</h3>
              <p className="report-description">Add new vehicles or modify existing details</p>
              <button className="report-button">Update Now</button>
            </div>
            
            <div className="report-card" onClick={() => handleViewReport('/view')}>
              <div className="report-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3 className="report-title">View Vehicle Info</h3>
              <p className="report-description">Access all your vehicle details in one place</p>
              <button className="report-button">View Now</button>
            </div>
            
            <div className="report-card" onClick={() => handleViewReport('/range')}>
              <div className="report-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <h3 className="report-title">Vehicle Info By Date Range</h3>
              <p className="report-description">Get vehicle information for a specific date range</p>
              <button className="report-button">View Range</button>
            </div>
          </div>
          
          <button 
            className="back-button"
            onClick={goBack}
          >
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </>
      )}
    </div>
  );
};

export default HomePage;