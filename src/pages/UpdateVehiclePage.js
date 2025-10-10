import React, { useState } from 'react';
import { triggerpoint } from '../config';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const UpdateVehiclePage = () => {
  const navigate = useNavigate();
  const [vehicleNumber, setVehicleNumber] = useState('WB01AB1116'); // Default vehicle number as specified
  const [formData, setFormData] = useState({
    vehicleOwnerName: '',
    vehicleName: '',
    vehicleNumber: '',
    engineNumber: '',
    chassisNumber: '',
    rcNumber: '',
    financerCompany: '',
    loanAmount: '',
    emiAmount: '',
    emiDate: '',
    insuranceCompanyName: '',
    insuranceActiveTillDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.put(`${triggerpoint}/vehicle/update-vehicle-by-number/${vehicleNumber}`, formData);
      showNotification('Vehicle updated successfully!', 'success');
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      console.error('Error updating vehicle:', error);
      showNotification('Error updating vehicle. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2 className="form-title">Update Vehicle Information</h2>
        <button className="back-button" onClick={() => navigate('/VehicleManagement')}>
          <i className="fas fa-arrow-left"></i> Back
        </button>
      </div>
      
      <div className="form-group">
        <label htmlFor="updateVehicleNumber">Vehicle Number to Update</label>
        <input
          type="text"
          id="updateVehicleNumber"
          className="form-control"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value)}
          placeholder="Enter vehicle number to update"
        />
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="vehicleOwnerName">Vehicle Owner</label>
            <input
              type="text"
              id="vehicleOwnerName"
              name="vehicleOwnerName"
              className="form-control"
              value={formData.vehicleOwnerName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="vehicleName">Vehicle Name</label>
            <input
              type="text"
              id="vehicleName"
              name="vehicleName"
              className="form-control"
              value={formData.vehicleName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="vehicleNumber">Vehicle Number</label>
            <input
              type="text"
              id="vehicleNumber"
              name="vehicleNumber"
              className="form-control"
              value={formData.vehicleNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="engineNumber">Engine Number</label>
            <input
              type="text"
              id="engineNumber"
              name="engineNumber"
              className="form-control"
              value={formData.engineNumber}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="chassisNumber">Chassis Number</label>
            <input
              type="text"
              id="chassisNumber"
              name="chassisNumber"
              className="form-control"
              value={formData.chassisNumber}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="rcNumber">RC Number</label>
            <input
              type="text"
              id="rcNumber"
              name="rcNumber"
              className="form-control"
              value={formData.rcNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="financerCompany">Financer Company</label>
            <input
              type="text"
              id="financerCompany"
              name="financerCompany"
              className="form-control"
              value={formData.financerCompany}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="loanAmount">Loan Amount (₹)</label>
            <input
              type="number"
              id="loanAmount"
              name="loanAmount"
              className="form-control"
              value={formData.loanAmount}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="emiAmount">EMI Amount (₹)</label>
            <input
              type="number"
              id="emiAmount"
              name="emiAmount"
              className="form-control"
              value={formData.emiAmount}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="emiDate">EMI Date</label>
            <input
              type="date"
              id="emiDate"
              name="emiDate"
              className="form-control"
              value={formData.emiDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="insuranceCompanyName">Insurance Company</label>
            <input
              type="text"
              id="insuranceCompanyName"
              name="insuranceCompanyName"
              className="form-control"
              value={formData.insuranceCompanyName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="insuranceActiveTillDate">Insurance Valid Till</label>
            <input
              type="date"
              id="insuranceActiveTillDate"
              name="insuranceActiveTillDate"
              className="form-control"
              value={formData.insuranceActiveTillDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Updating...' : 'Update Vehicle'}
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
  );
};

export default UpdateVehiclePage;