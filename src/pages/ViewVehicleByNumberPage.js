import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { triggerpoint } from '../config';

const ViewVehicleByNumberPage = () => {
  const navigate = useNavigate();
  const [vehicleNumber, setVehicleNumber] = useState('KA01AB1234'); // Default as specified
  const [vehicleData, setVehicleData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDateForDisplay = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.get(`${triggerpoint}/vehicle/get-vehicle-by-number?vehicleNumber=${vehicleNumber}`);
      setVehicleData(response.data);
      showNotification('Vehicle information retrieved successfully!', 'success');
    } catch (error) {
      console.error('Error fetching vehicle:', error);
      showNotification('Error fetching vehicle information. Please try again.', 'error');
      setVehicleData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2 className="form-title">View Vehicle By Number</h2>
        <button className="back-button" onClick={() => navigate('/VehicleManagement')}>
          <i className="fas fa-arrow-left"></i> Back
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="searchVehicleNumber">Vehicle Number</label>
            <input
              type="text"
              id="searchVehicleNumber"
              className="form-control"
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value)}
              required
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Searching...' : 'Get Vehicle Info'}
          </button>
        </div>
      </form>

      {vehicleData && (
        <div className="vehicle-container" style={{ marginTop: '30px' }}>
          <div className="vehicle-header">
            <h2 className="vehicle-title">Vehicle Information</h2>
          </div>
          
          <div className="vehicle-info-summary">
            <div className="info-badge">
              <i className="fas fa-car"></i>
              <span>{vehicleData.vehicleName}</span>
            </div>
            <div className="info-badge date-range-badge">
              <i className="fas fa-id-card"></i>
              <span>{vehicleData.vehicleNumber}</span>
            </div>
          </div>
          
          <div className="vehicle-info-grid">
            <div className="info-item">
              <div className="info-label">Vehicle Name</div>
              <div className="info-value">{vehicleData.vehicleName}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Vehicle Number</div>
              <div className="info-value">{vehicleData.vehicleNumber}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Vehicle Owner</div>
              <div className="info-value">{vehicleData.vehicleOwnerName}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Engine Number</div>
              <div className="info-value">{vehicleData.engineNumber}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Chassis Number</div>
              <div className="info-value">{vehicleData.chasisNumber}</div>
            </div>
            <div className="info-item">
              <div className="info-label">RC Number</div>
              <div className="info-value">{vehicleData.rcNumber}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Financer Company</div>
              <div className="info-value">{vehicleData.financerCompany}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Loan Amount</div>
              <div className="info-value">{formatCurrency(vehicleData.loanAmount)}</div>
            </div>
            <div className="info-item">
              <div className="info-label">EMI Amount</div>
              <div className="info-value">{formatCurrency(vehicleData.emiAmount)}</div>
            </div>
            <div className="info-item">
              <div className="info-label">EMI Date</div>
              <div className="info-value">{formatDateForDisplay(vehicleData.emiDate)}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Insurance Company</div>
              <div className="info-value">{vehicleData.insuranceCompanyName}</div>
            </div>
            <div className="info-item">
              <div className="info-label">Insurance Valid Till</div>
              <div className="info-value">{formatDateForDisplay(vehicleData.insuranceActiveTillDate)}</div>
            </div>
          </div>
        </div>
      )}

      {notification.show && (
        <div className={`notification ${notification.type} show`}>
          <i className={`notification-icon fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
          <span className="notification-message">{notification.message}</span>
        </div>
      )}
    </div>
  );
};

export default ViewVehicleByNumberPage;