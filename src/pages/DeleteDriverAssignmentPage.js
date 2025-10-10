import React, { useState, useEffect } from 'react';
import { triggerpoint } from '../config';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

// Custom CSS for dropdown positioning
const dropdownStyle = `
  .form-container {
    position: relative;
    overflow: auto;
  }
  
  .dropdown-select {
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    background-image: url("data:image/svg+xml;charset=US-ASCII,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 5'><path fill='%23666' d='M2 0L0 2h4zm0 5L0 3h4z'/></svg>");
    background-repeat: no-repeat;
    background-position: right 8px center;
    background-size: 12px;
    padding-right: 30px;
    position: relative;
  }
  
  .dropdown-select:focus {
    outline: none;
    border-color: #4299e1;
    box-shadow: 0 0 0 2px rgba(66, 153, 225, 0.2);
  }
  
  .dropdown-container {
    position: relative;
  }
`;

// Inject the CSS
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.type = 'text/css';
  styleElement.innerHTML = dropdownStyle;
  document.head.appendChild(styleElement);
}

const DeleteDriverAssignmentPage = () => {
  const navigate = useNavigate();
  const [driverOptions, setDriverOptions] = useState([]);
  const [vehicleNumbers, setVehicleNumbers] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [selectedVehicleNumber, setSelectedVehicleNumber] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingDrivers, setLoadingDrivers] = useState(true);
  const [loadingVehicles, setLoadingVehicles] = useState(true);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [assignmentData, setAssignmentData] = useState(null);
  const [loadingAssignment, setLoadingAssignment] = useState(false);

  useEffect(() => {
    fetchDriverOptions();
    fetchVehicleNumbers();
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

  const formatDriverDisplay = (driverString) => {
    if (!driverString) return '';
    const parts = driverString.split('_');
    if (parts.length === 2) {
      return `${parts[0]} (License: ${parts[1]})`;
    }
    return driverString;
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
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const fetchAssignmentData = async () => {
    if (!selectedDriver || !selectedVehicleNumber || !selectedDate) {
      setAssignmentData(null);
      return;
    }

    try {
      setLoadingAssignment(true);
      // First try to get the assignment data to show details before deletion
      const response = await axios.get(`${triggerpoint}/driverAssignment/get-assignment-by-driver-vehicle-date?driverName_driverLicense=${selectedDriver}&vehicleNumber=${selectedVehicleNumber}&date=${selectedDate}`);
      setAssignmentData(response.data);
    } catch (error) {
      if (error.response?.status === 404) {
        setAssignmentData(null);
        showNotification('No assignment found for the selected criteria', 'info');
      } else {
        setAssignmentData(null);
      }
    } finally {
      setLoadingAssignment(false);
    }
  };

  // Fetch assignment data when any dropdown changes
  useEffect(() => {
    if (selectedDriver && selectedVehicleNumber && selectedDate) {
      fetchAssignmentData();
    } else {
      setAssignmentData(null);
    }
  }, [selectedDriver, selectedVehicleNumber, selectedDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedDriver) {
      showNotification('Please select a driver', 'error');
      return;
    }

    if (!selectedVehicleNumber) {
      showNotification('Please select a vehicle number', 'error');
      return;
    }

    if (!selectedDate) {
      showNotification('Please select a date', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.delete(`${triggerpoint}/driverAssignment/delete-driverAssignment-by-driverName-driverLicense-vehicleNumber?driverName_driverLicense=${selectedDriver}&vehicleNumber=${selectedVehicleNumber}&date=${selectedDate}`);
      showNotification('Driver assignment deleted successfully!', 'success');
      
      // Reset form
      setSelectedDriver('');
      setSelectedVehicleNumber('');
      setSelectedDate('');
      
      // Navigate back after a delay
      setTimeout(() => {
        navigate('/DriverAssignment');
      }, 2000);
    } catch (error) {
      if (error.response?.status === 404) {
        showNotification('Assignment not found for the specified criteria', 'error');
      } else if (error.response?.status === 400) {
        showNotification('Invalid request - please check the selected values', 'error');
      } else {
        showNotification('Error deleting assignment. Please try again.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  // Set today's date as default
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    setSelectedDate(today);
  }, []);

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '10px 20px'}}>
      <div className="form-container" style={{
        maxHeight: '95vh', 
        overflow: 'auto',
        marginTop: '10px',
        maxWidth: '1200px',
        margin: '10px auto',
        position: 'relative'
      }}>
        <div className="form-header">
          <h2 className="form-title" style={{fontSize: '1.8rem', marginBottom: '10px'}}>Delete Driver Assignment</h2>
          <button className="back-button" onClick={() => navigate('/DriverAssignment')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <div className="warning-message" style={{
          background: '#fee2e2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}>
          <i className="fas fa-exclamation-triangle" style={{color: '#dc2626', fontSize: '1.1rem'}}></i>
          <span style={{color: '#dc2626', fontWeight: '500', fontSize: '14px'}}>
            Warning: This action will permanently delete the driver assignment and cannot be undone.
          </span>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '15px',
            marginBottom: '20px'
          }}>
            <div className="form-group dropdown-container">
              <label htmlFor="driverSelect" style={{fontSize: '14px', fontWeight: '600', marginBottom: '8px', display: 'block'}}>Select Driver (Name & License)</label>
              {loadingDrivers ? (
                <div style={{ padding: '8px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
                  <i className="fas fa-spinner fa-spin"></i> Loading drivers...
                </div>
              ) : (
                <select
                  id="driverSelect"
                  name="driverSelect"
                  className="form-control dropdown-select"
                  value={selectedDriver}
                  onChange={(e) => setSelectedDriver(e.target.value)}
                  required
                  disabled={loadingDrivers}
                  style={{
                    fontSize: '14px', 
                    padding: '8px',
                    direction: 'ltr',
                    textAlign: 'left'
                  }}
                >
                  <option value="">Select Driver</option>
                  {driverOptions.map((driverOption) => (
                    <option key={driverOption} value={driverOption}>
                      {formatDriverDisplay(driverOption)}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="form-group dropdown-container">
              <label htmlFor="vehicleNumber" style={{fontSize: '14px', fontWeight: '600', marginBottom: '8px', display: 'block'}}>Select Vehicle Number</label>
              {loadingVehicles ? (
                <div style={{ padding: '8px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
                  <i className="fas fa-spinner fa-spin"></i> Loading vehicles...
                </div>
              ) : (
                <select
                  id="vehicleNumber"
                  name="vehicleNumber"
                  className="form-control dropdown-select"
                  value={selectedVehicleNumber}
                  onChange={(e) => setSelectedVehicleNumber(e.target.value)}
                  required
                  disabled={loadingVehicles}
                  style={{
                    fontSize: '14px', 
                    padding: '8px',
                    direction: 'ltr',
                    textAlign: 'left'
                  }}
                >
                  <option value="">Select Vehicle Number</option>
                  {vehicleNumbers.map((vehicleNumber) => (
                    <option key={vehicleNumber} value={vehicleNumber}>
                      {vehicleNumber}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="assignmentDate" style={{fontSize: '14px', fontWeight: '600', marginBottom: '8px', display: 'block'}}>Assignment Date</label>
              <input
                type="date"
                id="assignmentDate"
                name="assignmentDate"
                className="form-control"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                required
                style={{fontSize: '14px', padding: '8px'}}
              />
            </div>
          </div>


          
          <div className="form-actions" style={{marginTop: '15px'}}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/DriverAssignment')} style={{fontSize: '14px', padding: '8px 16px'}}>
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-danger" 
              disabled={loading || !selectedDriver || !selectedVehicleNumber || !selectedDate || loadingDrivers || loadingVehicles}
              style={{
                background: '#dc2626',
                borderColor: '#dc2626',
                fontSize: '14px',
                padding: '8px 16px'
              }}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Deleting...
                </>
              ) : (
                <>
                  <i className="fas fa-trash-alt"></i> Delete Assignment
                </>
              )}
            </button>
          </div>
        </form>

        {/* Assignment Data Display Section */}
        {(selectedDriver || selectedVehicleNumber || selectedDate) && (
          <div style={{
            marginTop: '30px',
            padding: '20px',
            background: '#f8fafc',
            borderRadius: '12px',
            border: '1px solid #e2e8f0'
          }}>
            <h3 style={{
              margin: '0 0 20px 0',
              color: '#2d3748',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <i className="fas fa-info-circle" style={{color: '#4299e1'}}></i>
              Assignment Preview
            </h3>

            {loadingAssignment ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#666' }}>
                <i className="fas fa-spinner fa-spin"></i> Loading assignment details...
              </div>
            ) : assignmentData ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '20px'
              }}>
                {/* Driver Information */}
                <div style={{
                  background: '#f0f9ff',
                  borderRadius: '8px',
                  padding: '15px',
                  border: '1px solid #bfdbfe'
                }}>
                  <h4 style={{
                    margin: '0 0 12px 0',
                    color: '#1e40af',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <i className="fas fa-user-tie"></i>
                    Driver Details
                  </h4>
                  <div style={{ display: 'grid', gap: '8px', fontSize: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Name:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.driverResponseDTO?.driverName || 'N/A'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>License:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.driverResponseDTO?.driverLicenseNumber || 'N/A'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Phone:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.driverResponseDTO?.phoneNumber || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vehicle Information */}
                <div style={{
                  background: '#f0fff4',
                  borderRadius: '8px',
                  padding: '15px',
                  border: '1px solid #c6f6d5'
                }}>
                  <h4 style={{
                    margin: '0 0 12px 0',
                    color: '#065f46',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <i className="fas fa-car"></i>
                    Vehicle Details
                  </h4>
                  <div style={{ display: 'grid', gap: '8px', fontSize: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Number:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.vehicleDTO?.vehicleNumber || 'N/A'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Name:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.vehicleDTO?.vehicleName || 'N/A'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Owner:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.vehicleDTO?.vehicleOwnerName || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Assignment Information */}
                <div style={{
                  background: '#fef5e7',
                  borderRadius: '8px',
                  padding: '15px',
                  border: '1px solid #fbd38d'
                }}>
                  <h4 style={{
                    margin: '0 0 12px 0',
                    color: '#92400e',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <i className="fas fa-clipboard-list"></i>
                    Assignment Details
                  </h4>
                  <div style={{ display: 'grid', gap: '8px', fontSize: '14px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Date:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.assignmentDate ? formatDateForDisplay(assignmentData.assignmentDate) : 'N/A'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Trip Start:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.tripStartPlace || 'N/A'}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#4a5568', fontWeight: '500' }}>Trip End:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>
                        {assignmentData.tripEndPlace || 'N/A'}
                      </span>
                    </div>
                    {assignmentData.totalAmount && (
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: '#4a5568', fontWeight: '500' }}>Amount:</span>
                        <span style={{ color: '#059669', fontWeight: '700' }}>
                          {formatCurrency(assignmentData.totalAmount)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (selectedDriver && selectedVehicleNumber && selectedDate) ? (
              <div style={{
                padding: '20px',
                textAlign: 'center',
                color: '#6b7280',
                background: '#fef2f2',
                borderRadius: '8px',
                border: '1px solid #fecaca'
              }}>
                <i className="fas fa-exclamation-circle" style={{fontSize: '2rem', marginBottom: '10px', color: '#ef4444'}}></i>
                <p style={{margin: '0', fontWeight: '500'}}>
                  No assignment found for the selected driver, vehicle, and date.
                </p>
              </div>
            ) : (
              <div style={{
                padding: '20px',
                textAlign: 'center',
                color: '#6b7280',
                fontStyle: 'italic'
              }}>
                Select driver, vehicle, and date to preview assignment details
              </div>
            )}
          </div>
        )}

        {notification.show && (
          <div className={`notification ${notification.type} show`}>
            <i className={`notification-icon fas ${notification.type === 'success' ? 'fa-check-circle' : notification.type === 'info' ? 'fa-info-circle' : 'fa-exclamation-circle'}`}></i>
            <span className="notification-message">{notification.message}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeleteDriverAssignmentPage;