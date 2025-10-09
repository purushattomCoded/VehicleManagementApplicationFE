import React, { useState, useRef, useEffect } from 'react';
import { triggerpoint } from '../config';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

// Vehicle Dropdown Component
function VehicleDropdown({ value, onChange }) {
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const inputRef = useRef();
  const dropdownRef = useRef();

  useEffect(() => {
    fetch(`${triggerpoint}/vehicle/get-list-of-vehicleNumbers`)
      .then(res => res.json())
      .then(data => setVehicleOptions(data))
      .catch(error => console.error('Error fetching vehicles:', error));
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

  const filteredOptions = vehicleOptions.filter(vehicle => 
    vehicle.toLowerCase().includes((filter || '').toLowerCase())
  );

  return (
    <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'}}>
      <input
        ref={inputRef}
        className="form-control"
        placeholder="Type or select Vehicle Number"
        value={filter || value}
        onChange={e => {
          setFilter(e.target.value);
          setDropdownOpen(true);
        }}
        onFocus={() => setDropdownOpen(true)}
        required
        style={{flex: 1, minWidth: '250px', maxWidth: '350px'}}
      />
      <button
        type="button"
        className="btn btn-primary"
        style={{marginLeft: '8px', borderRadius: '50px', padding: '12px 24px', fontSize: '1rem', fontWeight: 600}}
        onClick={() => setDropdownOpen(o => !o)}
      >
        Select Vehicle
      </button>
      {dropdownOpen && (
        <div ref={dropdownRef} style={{
          position: 'absolute', 
          zIndex: 10, 
          background: '#fff', 
          border: '1px solid #ccc', 
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          minWidth: '250px', 
          maxWidth: '350px', 
          width: '100%', 
          maxHeight: '300px', 
          overflowY: 'auto', 
          top: '50px'
        }}>
          {filteredOptions.map((vehicle, idx) => (
            <div 
              key={idx} 
              style={{
                padding: '12px 16px', 
                cursor: 'pointer',
                borderBottom: idx < filteredOptions.length - 1 ? '1px solid #eee' : 'none'
              }} 
              onMouseDown={() => {
                onChange(vehicle);
                setFilter('');
                setDropdownOpen(false);
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f9fa'}
              onMouseLeave={(e) => e.target.style.backgroundColor = '#fff'}
            >
              {vehicle}
            </div>
          ))}
          {filteredOptions.length === 0 && (
            <div style={{padding: '12px 16px', color: '#888', textAlign: 'center'}}>
              No vehicles found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Driver Dropdown Component
function DriverDropdown({ value, onChange }) {
  const [driverOptions, setDriverOptions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const inputRef = useRef();
  const dropdownRef = useRef();

  useEffect(() => {
    fetch(`${triggerpoint}/driver/getAlldriverNameAndLicenseNumberByUnderscoreSeparateString`)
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

const CreateDriverAssignmentPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    vehicleNumber: '',
    driverName_driverLicense: '',
    driverAssignmentDate: '',
    givenAmountToDriver: '',
    driverAssignmentStartLocation: '',
    driverAssignmentEndLocation: '',
    feedback: ''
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
      // Format data for API call
      const submitData = {
        ...formData,
        givenAmountToDriver: parseInt(formData.givenAmountToDriver)
      };

  const response = await axios.post(`${triggerpoint}/driverAssignment/driverAssignment-create`, submitData);
      showNotification('Driver assignment created successfully!', 'success');
      setTimeout(() => {
        navigate('/DriverAssignment');
      }, 1500);
    } catch (error) {
      console.error('Error creating driver assignment:', error);
      showNotification('Error creating driver assignment. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">Create Driver Assignment</h2>
          <button className="back-button" onClick={() => navigate('/DriverAssignment')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group" style={{gridColumn: '1 / -1'}}>
              <label htmlFor="vehicleSelect">Select Vehicle</label>
              <VehicleDropdown 
                value={formData.vehicleNumber} 
                onChange={(value) => setFormData({...formData, vehicleNumber: value})} 
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group" style={{gridColumn: '1 / -1'}}>
              <label htmlFor="driverSelect">Select Driver</label>
              <DriverDropdown 
                value={formData.driverName_driverLicense} 
                onChange={(value) => setFormData({...formData, driverName_driverLicense: value})} 
              />
            </div>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="driverAssignmentDate">Assignment Date</label>
              <input
                type="date"
                id="driverAssignmentDate"
                name="driverAssignmentDate"
                className="form-control"
                value={formData.driverAssignmentDate}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="givenAmountToDriver">Amount Given to Driver (₹)</label>
              <input
                type="number"
                id="givenAmountToDriver"
                name="givenAmountToDriver"
                className="form-control"
                value={formData.givenAmountToDriver}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="driverAssignmentStartLocation">Start Location</label>
              <input
                type="text"
                id="driverAssignmentStartLocation"
                name="driverAssignmentStartLocation"
                className="form-control"
                value={formData.driverAssignmentStartLocation}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="driverAssignmentEndLocation">End Location</label>
              <input
                type="text"
                id="driverAssignmentEndLocation"
                name="driverAssignmentEndLocation"
                className="form-control"
                value={formData.driverAssignmentEndLocation}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group" style={{gridColumn: '1 / -1'}}>
              <label htmlFor="feedback">Feedback</label>
              <textarea
                id="feedback"
                name="feedback"
                className="form-control"
                value={formData.feedback}
                onChange={handleChange}
                rows="3"
                placeholder="Enter feedback about the assignment..."
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/DriverAssignment')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Assignment'}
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

export default CreateDriverAssignmentPage;