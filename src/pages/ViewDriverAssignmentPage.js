import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

// Driver Dropdown Component
function DriverDropdown({ value, onChange }) {
  const [driverOptions, setDriverOptions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const inputRef = useRef();
  const dropdownRef = useRef();

  useEffect(() => {
    fetch('http://localhost:5211/driver/getAlldriverNameAndLicenseNumberByUnderscoreSeparateString')
      .then(res => res.json())
      .then(data => setDriverOptions(data))
      .catch(error => console.error('Error fetching drivers:', error));
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClick = (e) => {
      if (
        inputRef.current && !inputRef.current.contains(e.target) &&
        dropdownRef.current && !dropdownRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [dropdownOpen]);

  const filteredOptions = driverOptions.filter(driver => 
    driver.toLowerCase().includes((filter || '').toLowerCase())
  );

  return (
    <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'}}>
      <input
        ref={inputRef}
        className="form-control"
        placeholder="Type or select Driver (Name_License)"
        value={filter || value}
        onChange={e => {
          setFilter(e.target.value);
          setDropdownOpen(true);
        }}
        onFocus={() => setDropdownOpen(true)}
        required
        style={{flex: 1, minWidth: '300px', maxWidth: '400px'}}
      />
      <button
        type="button"
        className="btn btn-primary"
        style={{marginLeft: '8px', borderRadius: '50px', padding: '12px 24px', fontSize: '1rem', fontWeight: 600}}
        onClick={() => setDropdownOpen(o => !o)}
      >
        Select Driver
      </button>
      {dropdownOpen && (
        <div ref={dropdownRef} style={{
          position: 'absolute', 
          zIndex: 10, 
          background: '#fff', 
          border: '1px solid #ccc', 
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          minWidth: '300px', 
          maxWidth: '400px', 
          width: '100%', 
          maxHeight: '300px', 
          overflowY: 'auto', 
          top: '50px'
        }}>
          {filteredOptions.map((driver, idx) => (
            <div 
              key={idx} 
              style={{
                padding: '12px 16px', 
                cursor: 'pointer',
                borderBottom: idx < filteredOptions.length - 1 ? '1px solid #eee' : 'none'
              }} 
              onMouseDown={() => {
                onChange(driver);
                setFilter('');
                setDropdownOpen(false);
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#fff'}
            >
              {driver}
            </div>
          ))}
          {filteredOptions.length === 0 && (
            <div style={{padding: '12px 16px', color: '#888', textAlign: 'center'}}>
              No drivers found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const ViewDriverAssignmentPage = () => {
  const navigate = useNavigate();
  const [driverNameLicense, setDriverNameLicense] = useState('');
  const [assignmentData, setAssignmentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const formatDateForDisplay = (dateString) => {
    if (!dateString) return 'Not specified';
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
    if (!driverNameLicense) {
      showNotification('Please select a driver', 'error');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.get(`http://localhost:5211/driverAssignment/get-driverAssignment-by-driver?driverName_driverLicense=${encodeURIComponent(driverNameLicense)}`);
      setAssignmentData(response.data);
      showNotification('Driver assignment information retrieved successfully!', 'success');
    } catch (error) {
      console.error('Error fetching driver assignment:', error);
      showNotification('Error fetching driver assignment information. Please try again.', 'error');
      setAssignmentData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">View Driver Assignment</h2>
          <button className="back-button" onClick={() => navigate('/DriverManagement')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group" style={{gridColumn: '1 / -1'}}>
              <label htmlFor="driverSelect">Select Driver</label>
              <DriverDropdown 
                value={driverNameLicense} 
                onChange={setDriverNameLicense} 
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/DriverManagement')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Searching...' : 'Get Assignment Info'}
            </button>
          </div>
        </form>

        {assignmentData && assignmentData.length > 0 && (
          <div className="vehicle-container" style={{ marginTop: '30px' }}>
            <div className="vehicle-header">
              <h2 className="vehicle-title">Driver Assignment Information</h2>
              <p style={{ color: '#666', marginTop: '10px' }}>
                Found {assignmentData.length} assignment{assignmentData.length > 1 ? 's' : ''} for {assignmentData[0]?.driverName}
              </p>
            </div>
            
            <div className="vehicle-info-summary">
              <div className="info-badge">
                <i className="fas fa-user-tie"></i>
                <span>{assignmentData[0]?.driverName || 'N/A'}</span>
              </div>
              <div className="info-badge">
                <i className="fas fa-id-card"></i>
                <span>{assignmentData[0]?.driverLicenseNumber || 'N/A'}</span>
              </div>
              <div className="info-badge">
                <i className="fas fa-clipboard-list"></i>
                <span>{assignmentData.length} Assignment{assignmentData.length > 1 ? 's' : ''}</span>
              </div>
            </div>
            
            <div style={{ display: 'grid', gap: '20px', marginTop: '30px' }}>
              {assignmentData.map((assignment, index) => (
                <div key={index} className="vehicle-info-card" style={{ 
                  border: '2px solid #e0e6ed', 
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
                }}>
                  <div className="card-header" style={{ 
                    background: 'linear-gradient(135deg, #2C5EFF, #00C896)',
                    color: 'white',
                    borderRadius: '10px 10px 0 0',
                    padding: '15px 20px'
                  }}>
                    <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <i className="fas fa-car"></i> 
                      Assignment #{index + 1} - Vehicle {assignment.vehicleNumber}
                    </h3>
                  </div>
                  <div className="card-content" style={{ padding: '20px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '15px' }}>
                      <div className="info-row">
                        <span className="info-label" style={{ fontWeight: '600', color: '#4a5568' }}>
                          <i className="fas fa-car" style={{ marginRight: '8px', color: '#2C5EFF' }}></i>
                          Vehicle Number:
                        </span>
                        <span className="info-value" style={{ 
                          fontWeight: '700', 
                          color: '#2d3748',
                          background: '#e2e8f0',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          fontSize: '1.1em'
                        }}>
                          {assignment.vehicleNumber}
                        </span>
                      </div>
                      
                      <div className="info-row">
                        <span className="info-label" style={{ fontWeight: '600', color: '#4a5568' }}>
                          <i className="fas fa-user-tie" style={{ marginRight: '8px', color: '#00C896' }}></i>
                          Driver Name:
                        </span>
                        <span className="info-value" style={{ fontWeight: '600', color: '#2d3748' }}>
                          {assignment.driverName}
                        </span>
                      </div>
                      
                      <div className="info-row">
                        <span className="info-label" style={{ fontWeight: '600', color: '#4a5568' }}>
                          <i className="fas fa-id-card" style={{ marginRight: '8px', color: '#f56565' }}></i>
                          License Number:
                        </span>
                        <span className="info-value" style={{ fontWeight: '600', color: '#2d3748' }}>
                          {assignment.driverLicenseNumber}
                        </span>
                      </div>
                      
                      <div className="info-row">
                        <span className="info-label" style={{ fontWeight: '600', color: '#4a5568' }}>
                          <i className="fas fa-calendar-alt" style={{ marginRight: '8px', color: '#38b2ac' }}></i>
                          Assignment Date:
                        </span>
                        <span className="info-value" style={{ 
                          fontWeight: '600', 
                          color: '#38b2ac',
                          background: '#e6fffa',
                          padding: '4px 8px',
                          borderRadius: '6px'
                        }}>
                          {formatDateForDisplay(assignment.driverAssignmentDate)}
                        </span>
                      </div>
                      
                      <div className="info-row">
                        <span className="info-label" style={{ fontWeight: '600', color: '#4a5568' }}>
                          <i className="fas fa-money-bill-wave" style={{ marginRight: '8px', color: '#38a169' }}></i>
                          Amount Given:
                        </span>
                        <span className="info-value" style={{ 
                          fontWeight: '700', 
                          color: '#38a169',
                          background: '#f0fff4',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          fontSize: '1.1em'
                        }}>
                          ₹{assignment.givenAmountToDriver?.toLocaleString('en-IN') || '0'}
                        </span>
                      </div>
                      
                      <div className="info-row">
                        <span className="info-label" style={{ fontWeight: '600', color: '#4a5568' }}>
                          <i className="fas fa-map-marker-alt" style={{ marginRight: '8px', color: '#4299e1' }}></i>
                          Start Location:
                        </span>
                        <span className="info-value" style={{ 
                          fontWeight: '600', 
                          color: '#4299e1',
                          background: '#ebf8ff',
                          padding: '4px 8px',
                          borderRadius: '6px'
                        }}>
                          {assignment.driverAssignmentStartLocation}
                        </span>
                      </div>
                      
                      <div className="info-row">
                        <span className="info-label" style={{ fontWeight: '600', color: '#4a5568' }}>
                          <i className="fas fa-flag-checkered" style={{ marginRight: '8px', color: '#ed8936' }}></i>
                          End Location:
                        </span>
                        <span className="info-value" style={{ 
                          fontWeight: '600', 
                          color: '#ed8936',
                          background: '#fef5e7',
                          padding: '4px 8px',
                          borderRadius: '6px'
                        }}>
                          {assignment.driverAssignmentEndLocation}
                        </span>
                      </div>
                    </div>
                    
                    <div style={{ 
                      marginTop: '15px', 
                      padding: '15px', 
                      background: '#f7fafc', 
                      borderRadius: '8px',
                      border: '1px solid #e2e8f0'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                        <i className="fas fa-route" style={{ color: '#4299e1' }}></i>
                        <span style={{ fontWeight: '600', color: '#2d3748' }}>Trip Summary:</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <i className="fas fa-play" style={{ color: '#4299e1', fontSize: '0.8rem' }}></i>
                          <span style={{ color: '#4a5568', fontSize: '0.9rem' }}>{assignment.driverAssignmentStartLocation}</span>
                        </div>
                        <div style={{ color: '#a0aec0', fontSize: '1.2rem' }}>→</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <i className="fas fa-stop" style={{ color: '#ed8936', fontSize: '0.8rem' }}></i>
                          <span style={{ color: '#4a5568', fontSize: '0.9rem' }}>{assignment.driverAssignmentEndLocation}</span>
                        </div>
                        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <i className="fas fa-wallet" style={{ color: '#38a169', fontSize: '0.8rem' }}></i>
                          <span style={{ 
                            color: '#38a169', 
                            fontWeight: '700',
                            background: '#f0fff4',
                            padding: '2px 6px',
                            borderRadius: '4px'
                          }}>
                            ₹{assignment.givenAmountToDriver?.toLocaleString('en-IN') || '0'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {assignmentData && assignmentData.length === 0 && (
          <div className="vehicle-container" style={{ marginTop: '30px', textAlign: 'center' }}>
            <div style={{ padding: '40px', color: '#666' }}>
              <i className="fas fa-search" style={{ fontSize: '3rem', marginBottom: '20px', color: '#ccc' }}></i>
              <h3>No Assignments Found</h3>
              <p>No vehicle assignments found for the selected driver.</p>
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
    </div>
  );
};

export default ViewDriverAssignmentPage;