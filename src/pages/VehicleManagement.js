import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';
import { triggerpoint } from '../config';

const VehicleManagement = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're on a sub-route
  const isOnSubRoute = location.pathname !== '/VehicleManagement';

  const handleCreateVehicle = () => {
    navigate('/VehicleManagement/create-vehicle');
  };

  const handleUpdateVehicle = () => {
    navigate('/VehicleManagement/update-vehicle');
  };

  const handleViewVehicleByNumber = () => {
    navigate('/VehicleManagement/view-vehicle-by-number');
  };

  const handleViewAllVehicles = async () => {
    try {
      const response = await axios.get(`${triggerpoint}/vehicle/get-list-of-vehicles`);
      navigate('/VehicleManagement/all-vehicles', { state: { vehicles: response.data } });
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      navigate('/VehicleManagement/all-vehicles');
    }
  };

  const handleDeleteVehicle = () => {
    navigate('/VehicleManagement/delete-vehicle');
  };

  // If on sub-route, show only the nested content
  if (isOnSubRoute) {
    return <Outlet />;
  }

  // If on main route, show the cards
  return (
    <div className="landing-page">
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
        
        <div className="management-card" onClick={handleDeleteVehicle}>
          <div className="management-icon">
            <i className="fas fa-trash-alt"></i>
          </div>
          <h3 className="management-title">Delete Vehicle</h3>
          <p className="management-description">Remove a vehicle from your fleet permanently</p>
          <button className="management-button">Delete Vehicle</button>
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

export default VehicleManagement;
