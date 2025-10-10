import React, { useState, useEffect } from 'react';
import { triggerpoint } from '../config';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const DeleteVehiclePage = () => {
  const navigate = useNavigate();
  const [vehicleNumbers, setVehicleNumbers] = useState([]);
  const [selectedVehicleNumber, setSelectedVehicleNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingVehicles, setLoadingVehicles] = useState(true);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    fetchVehicleNumbers();
  }, []);

  const fetchVehicleNumbers = async () => {
    try {
      setLoadingVehicles(true);
      const response = await axios.get(`${triggerpoint}/vehicle/get-list-of-vehicleNumbers`);
      setVehicleNumbers(response.data);
    } catch (error) {
      showNotification('Error fetching vehicle numbers', 'error');
    } finally {
      setLoadingVehicles(false);
    }
  };

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedVehicleNumber) {
      showNotification('Please select a vehicle number', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.delete(`${triggerpoint}/vehicle/delete-vehicle-by-number?vehicleNumber=${selectedVehicleNumber}`);
      showNotification('Vehicle deleted successfully!', 'success');
      
      // Reset form
      setSelectedVehicleNumber('');
      
      // Refresh vehicle numbers list
      await fetchVehicleNumbers();
      
      // Navigate back after a delay
      setTimeout(() => {
        navigate('/VehicleManagement');
      }, 2000);
    } catch (error) {
      if (error.response?.status === 404) {
        showNotification('Vehicle not found', 'error');
      } else if (error.response?.status === 400) {
        showNotification('Cannot delete vehicle - it may be assigned to a driver', 'error');
      } else {
        showNotification('Error deleting vehicle. Please try again.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">Delete Vehicle</h2>
          <button className="back-button" onClick={() => navigate('/VehicleManagement')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <div className="warning-message" style={{
          background: '#fee2e2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          padding: '15px',
          marginBottom: '25px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <i className="fas fa-exclamation-triangle" style={{color: '#dc2626', fontSize: '1.2rem'}}></i>
          <span style={{color: '#dc2626', fontWeight: '500'}}>
            Warning: This action will permanently delete the vehicle and cannot be undone.
          </span>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="vehicleNumber">Select Vehicle Number</label>
              {loadingVehicles ? (
                <div style={{ padding: '10px', textAlign: 'center', color: '#666' }}>
                  <i className="fas fa-spinner fa-spin"></i> Loading vehicles...
                </div>
              ) : (
                <select
                  id="vehicleNumber"
                  name="vehicleNumber"
                  className="form-control"
                  value={selectedVehicleNumber}
                  onChange={(e) => setSelectedVehicleNumber(e.target.value)}
                  required
                  disabled={loadingVehicles}
                >
                  <option value="">Select Vehicle Number</option>
                  {vehicleNumbers.map((vehicleNumber) => (
                    <option key={vehicleNumber} value={vehicleNumber}>
                      {vehicleNumber}
                    </option>
                  ))}
                </select>
              )}
              {vehicleNumbers.length === 0 && !loadingVehicles && (
                <div style={{ padding: '10px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                  No vehicles available to delete
                </div>
              )}
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/VehicleManagement')}>
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-danger" 
              disabled={loading || !selectedVehicleNumber || loadingVehicles}
              style={{
                background: '#dc2626',
                borderColor: '#dc2626'
              }}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Deleting...
                </>
              ) : (
                <>
                  <i className="fas fa-trash-alt"></i> Delete Vehicle
                </>
              )}
            </button>
          </div>
        </form>

        {notification.show && (
          <div className={`notification ${notification.type} show`}>
            <i className={`notification-icon fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
            <span className="notification-message">{notification.message}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeleteVehiclePage;