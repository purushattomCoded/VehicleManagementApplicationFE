
import React from 'react';
import VehicleInfo from '../components/VehicleInfo';
import './Page.css';
import { useNavigate } from 'react-router-dom';

const ViewPage = () => {
  const navigate = useNavigate();
  return (
    <div className="page-bg">
      <div className="page-content">
        <VehicleInfo navigate={navigate} />
      </div>
    </div>
  );
};

export default ViewPage;
