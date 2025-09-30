
import React from 'react';
import VehicleInfo from '../components/VehicleInfo';
import './Page.css';
import { useNavigate } from 'react-router-dom';

const ViewPage = () => {
  const navigate = useNavigate();
  return (
    <div className="page-bg">
      <button className="page-back-btn" onClick={() => navigate('/')}>
        <i className="fas fa-arrow-left"></i>
        Back to Home
      </button>
      <div className="page-content">
        <VehicleInfo />
      </div>
    </div>
  );
};

export default ViewPage;
