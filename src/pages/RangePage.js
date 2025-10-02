
import React from 'react';
import VehicleRangeInfo from '../components/VehicleRangeInfo';
import './Page.css';
import { useNavigate } from 'react-router-dom';

const RangePage = () => {
  const navigate = useNavigate();
  return (
    <div className="page-bg">
      <div className="page-content">
        <VehicleRangeInfo navigate={navigate} />
      </div>
    </div>
  );
};

export default RangePage;
