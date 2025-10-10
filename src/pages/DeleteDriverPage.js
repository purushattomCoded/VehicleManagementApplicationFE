import React, { useState, useEffect } from 'react';
import { triggerpoint } from '../config';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const DeleteDriverPage = () => {
  const navigate = useNavigate();
  const [driverOptions, setDriverOptions] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingDrivers, setLoadingDrivers] = useState(true);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  useEffect(() => {
    fetchDriverOptions();
  }, []);

  const fetchDriverOptions = async () => {
    try {
      setLoadingDrivers(true);
      const response = await axios.get(`${triggerpoint}/driver/getAlldriverNameAndLicenseNumberByUnderscoreSeparateString`);
      setDriverOptions(response.data);
    } catch (error) {
      showNotification('Error fetching driver list', 'error');
    } finally {
      setLoadingDrivers(false);
    }
  };

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const formatDriverDisplay = (driverString) => {
    if (!driverString) return '';
    const parts = driverString.split('_');
    if (parts.length === 2) {
      return `${parts[0]} (License: ${parts[1]})`;
    }
    return driverString;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedDriver) {
      showNotification('Please select a driver', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.delete(`${triggerpoint}/driver/delete-driver-by-driverName-driverLicense?driverName_driverLicense=${selectedDriver}`);
      showNotification('Driver deleted successfully!', 'success');
      
      // Reset form
      setSelectedDriver('');
      
      // Refresh driver options list
      await fetchDriverOptions();
      
      // Navigate back after a delay
      setTimeout(() => {
        navigate('/DriverManagement');
      }, 2000);
    } catch (error) {
      if (error.response?.status === 404) {
        showNotification('Driver not found', 'error');
      } else if (error.response?.status === 400) {
        showNotification('Cannot delete driver - they may be assigned to a vehicle', 'error');
      } else {
        showNotification('Error deleting driver. Please try again.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">Delete Driver</h2>
          <button className="back-button" onClick={() => navigate('/DriverManagement')}>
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
            Warning: This action will permanently delete the driver and cannot be undone.
          </span>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="driverSelect">Select Driver (Name & License)</label>
              {loadingDrivers ? (
                <div style={{ padding: '10px', textAlign: 'center', color: '#666' }}>
                  <i className="fas fa-spinner fa-spin"></i> Loading drivers...
                </div>
              ) : (
                <select
                  id="driverSelect"
                  name="driverSelect"
                  className="form-control"
                  value={selectedDriver}
                  onChange={(e) => setSelectedDriver(e.target.value)}
                  required
                  disabled={loadingDrivers}
                >
                  <option value="">Select Driver</option>
                  {driverOptions.map((driverOption) => (
                    <option key={driverOption} value={driverOption}>
                      {formatDriverDisplay(driverOption)}
                    </option>
                  ))}
                </select>
              )}
              {driverOptions.length === 0 && !loadingDrivers && (
                <div style={{ padding: '10px', textAlign: 'center', color: '#666', fontStyle: 'italic' }}>
                  No drivers available to delete
                </div>
              )}
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/DriverManagement')}>
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-danger" 
              disabled={loading || !selectedDriver || loadingDrivers}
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
                  <i className="fas fa-trash-alt"></i> Delete Driver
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

export default DeleteDriverPage;