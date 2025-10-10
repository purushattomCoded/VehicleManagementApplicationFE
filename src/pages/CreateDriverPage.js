import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { triggerpoint } from '../config';
import './HomePage.css';

const CreateDriverPage = () => {
  console.log('🔧 CreateDriverPage loaded - triggerpoint:', triggerpoint);
  const navigate = useNavigate();

  // Test API connectivity on page load
  React.useEffect(() => {
    const testConnection = async () => {
      try {
        console.log('🔍 Testing API connectivity...');
        const response = await axios.get(`${triggerpoint}/driver/getAllDriver`);
        console.log('✅ API connection test successful:', response.status);
      } catch (error) {
        console.error('❌ API connection test failed:', error.message);
      }
    };
    testConnection();
  }, []);

  const [formData, setFormData] = useState({
    driverName: '',
    driverLicenseNumber: '',
    driverAadhaarNumber: '',
    driverAdress: '',
    phoneNumber: '',
    driverSalary: '',
    driverAdvanceAmount: '',
    driverBankAccount: '',
    driverBankName: '',
    getDriverBankAccountIFSCcode: '',
    driverUPIid: '',
    driverYearsOfExperience: '',
    driverSalaryDate: ''
  });
  const [error, setError] = useState('');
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
      // Format data for API call
      const submitData = {
        ...formData,
        driverSalary: parseInt(formData.driverSalary),
        driverAdvanceAmount: parseInt(formData.driverAdvanceAmount),
        driverAadhaarNumber: parseInt(formData.driverAadhaarNumber),
        driverYearsOfExperience: parseInt(formData.driverYearsOfExperience)
      };

      console.log('🚀 Submitting to:', `${triggerpoint}/driver/create-driver`);
      console.log('📦 Data being sent:', submitData);
      
      const response = await axios.post(`${triggerpoint}/driver/create-driver`, submitData);
      
      console.log('✅ Success response:', response.data);
      showNotification('Driver created successfully!', 'success');
      setTimeout(() => {
        navigate('/DriverManagement');
      }, 1500);
    } catch (error) {
      console.error('❌ Error creating driver:', error);
      console.error('📋 Error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        headers: error.response?.headers
      });
      showNotification(`Error creating driver: ${error.response?.data?.message || error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">Create New Driver</h2>
          <button className="back-button" onClick={() => navigate('/DriverManagement')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="driverName">Driver Name</label>
              <input
                type="text"
                id="driverName"
                name="driverName"
                className="form-control"
                value={formData.driverName}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverLicenseNumber">Driver License Number</label>
              <input
                type="text"
                id="driverLicenseNumber"
                name="driverLicenseNumber"
                className="form-control"
                value={formData.driverLicenseNumber}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverAadhaarNumber">Aadhaar Number</label>
              <input
                type="number"
                id="driverAadhaarNumber"
                name="driverAadhaarNumber"
                className="form-control"
                value={formData.driverAadhaarNumber}
                onChange={handleChange}
                placeholder="Enter 12-digit Aadhaar number"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                className="form-control"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="driverAdress">Driver Address</label>
              <input
                type="text"
                id="driverAdress"
                name="driverAdress"
                className="form-control"
                value={formData.driverAdress}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverSalary">Driver Salary (₹)</label>
              <input
                type="number"
                id="driverSalary"
                name="driverSalary"
                className="form-control"
                value={formData.driverSalary}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverAdvanceAmount">Advance Amount (₹)</label>
              <input
                type="number"
                id="driverAdvanceAmount"
                name="driverAdvanceAmount"
                className="form-control"
                value={formData.driverAdvanceAmount}
                onChange={handleChange}
                placeholder="Enter advance amount"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverYearsOfExperience">Years of Experience</label>
              <input
                type="number"
                id="driverYearsOfExperience"
                name="driverYearsOfExperience"
                className="form-control"
                value={formData.driverYearsOfExperience}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="driverBankAccount">Bank Account Number</label>
              <input
                type="text"
                id="driverBankAccount"
                name="driverBankAccount"
                className="form-control"
                value={formData.driverBankAccount}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverBankName">Bank Name</label>
              <input
                type="text"
                id="driverBankName"
                name="driverBankName"
                className="form-control"
                value={formData.driverBankName}
                onChange={handleChange}
                placeholder="e.g., State Bank of India"
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="getDriverBankAccountIFSCcode">Bank IFSC Code</label>
              <input
                type="text"
                id="getDriverBankAccountIFSCcode"
                name="getDriverBankAccountIFSCcode"
                className="form-control"
                value={formData.getDriverBankAccountIFSCcode}
                onChange={handleChange}
                placeholder="e.g., SBIN0001234"
                required
              />
            </div>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="driverUPIid">UPI ID</label>
              <input
                type="text"
                id="driverUPIid"
                name="driverUPIid"
                className="form-control"
                value={formData.driverUPIid}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverSalaryDate">Salary Date</label>
              <input
                type="date"
                id="driverSalaryDate"
                name="driverSalaryDate"
                className="form-control"
                value={formData.driverSalaryDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/DriverManagement')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Driver'}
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

export default CreateDriverPage;