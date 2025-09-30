import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/VehicleInfo.css';
import vehicleService from '../services/vehicleService';

const ViewVehicle = () => {
  const navigate = useNavigate();
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await vehicleService.getVehicleByNumber(vehicleNumber);
      setVehicle(data);
    } catch {
      setError('Vehicle not found.');
      setVehicle(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vehicle-info-container">
      <h2>View Vehicle By Number</h2>
      <input name="vehicleNumber" placeholder="Vehicle Number" value={vehicleNumber} onChange={e => setVehicleNumber(e.target.value)} />
      <button onClick={handleSearch} disabled={loading}>Search</button>
      {vehicle && (
        <div className="vehicle-info">
          <p><strong>Model:</strong> {vehicle.model}</p>
          <p><strong>Owner:</strong> {vehicle.owner}</p>
          <p><strong>Type:</strong> {vehicle.type}</p>
        </div>
      )}
      {error && <div className="error-message">{error}</div>}
      <button className="back-button" onClick={() => navigate(-1)}>
        <i className="fas fa-arrow-left"></i> Back
      </button>
    </div>
  );
};

export default ViewVehicle;
