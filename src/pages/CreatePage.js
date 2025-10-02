
import React from 'react';
import VehicleForm from '../components/VehicleForm';
import './Page.css';
import { useNavigate } from 'react-router-dom';

const CreatePage = () => {
  const navigate = useNavigate();
  return (
    <div className="page-bg">
      <div className="page-content">
        <VehicleForm navigate={navigate} />
      </div>
    </div>
  );
};

export default CreatePage;
