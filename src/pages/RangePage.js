
import React from 'react';
import VehicleRangeInfo from '../components/VehicleRangeInfo';
import './Page.css';
import { useNavigate } from 'react-router-dom';

const RangePage = () => {
  const navigate = useNavigate();
  return (
    <div className="page-bg">
      <button className="page-back-btn" onClick={() => navigate('/')}>
        <i className="fas fa-arrow-left"></i>
        Back to Home
      </button>
      <div className="page-content">
        <VehicleRangeInfo />
      </div>
    </div>
  );
};

export default RangePage;
