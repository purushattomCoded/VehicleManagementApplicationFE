


import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  return (
    <div className="home-bg">
      <div className="home-content wide-dashboard">
        <h1 className="gradient-text">Vehicle Information Manager</h1>
        <p className="subtitle">Effortlessly update and access your vehicle details with our simple, modern application</p>
        <div className="dashboard-action-row">
          <div className="action-card update" onClick={() => navigate('/create')}>
            <div className="action-icon"><i className="fas fa-edit"></i></div>
            <h2 className="action-title">Update Vehicle Info</h2>
            <p className="action-description">Add new vehicles or modify existing details</p>
            <button className="action-button">Update Now</button>
          </div>
          <div className="action-card view" onClick={() => navigate('/view')}>
            <div className="action-icon"><i className="fas fa-eye"></i></div>
            <h2 className="action-title">View Vehicle Info</h2>
            <p className="action-description">Access all your vehicle details in one place</p>
            <button className="action-button">View Now</button>
          </div>
          <div className="action-card view" onClick={() => navigate('/range')}>
            <div className="action-icon"><i className="fas fa-calendar-alt"></i></div>
            <h2 className="action-title">Vehicle Info By Date Range</h2>
            <p className="action-description">Get vehicle information for a specific date range</p>
            <button className="action-button">View Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
