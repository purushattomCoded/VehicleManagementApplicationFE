import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import './HomePage.css';

const Reports = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're on a sub-route
  const isOnSubRoute = location.pathname !== '/Reports';

  const handleViewReport = (path) => {
    navigate(path);
  };

  // If on sub-route, show only the nested content
  if (isOnSubRoute) {
    return <Outlet />;
  }

  // If on main route, show the cards
  return (
    <div className="landing-page">
      <h1 className="hero-title">Vehicle Reports</h1>
      <p className="hero-subtitle">
        Access detailed information about your vehicles through our comprehensive reporting tools
      </p>
      
      <div className="report-cards">
        <div className="report-card" onClick={() => handleViewReport('/Reports/create')}>
          <div className="report-icon">
            <i className="fas fa-edit"></i>
          </div>
          <h3 className="report-title">Update Vehicle Info</h3>
          <p className="report-description">Add new vehicles or modify existing details</p>
          <button className="report-button">Update Now</button>
        </div>
        
        <div className="report-card" onClick={() => handleViewReport('/Reports/view')}>
          <div className="report-icon">
            <i className="fas fa-eye"></i>
          </div>
          <h3 className="report-title">View Vehicle Info</h3>
          <p className="report-description">Access all your vehicle details in one place</p>
          <button className="report-button">View Now</button>
        </div>
        
        <div className="report-card" onClick={() => handleViewReport('/Reports/range')}>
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
        onClick={() => navigate('/')}
      >
        <i className="fas fa-arrow-left"></i> Back
      </button>
    </div>
  );
};

export default Reports;