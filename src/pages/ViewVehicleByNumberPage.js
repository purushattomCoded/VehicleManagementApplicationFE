import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { triggerpoint } from '../config';

// Vehicle Number Dropdown Component
function VehicleNumberDropdown({ value, onChange }) {
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);
  const inputRef = useRef();
  const dropdownRef = useRef();

  const loadVehicleNumbers = async () => {
    if (dataLoaded) return;
    
    setLoading(true);
    try {
      const response = await fetch(`${triggerpoint}/vehicle/get-list-of-vehicleNumbers`);
      const data = await response.json();
      setVehicleOptions(data.sort()); // Sort vehicle numbers alphabetically
      setDataLoaded(true);
    } catch (err) {
      console.error('Error fetching vehicle numbers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = vehicleOptions.filter(option =>
    option.toLowerCase().includes(value.toLowerCase())
  ).sort(); // Sort filtered results

  const handleSelect = (option) => {
    onChange(option);
    setDropdownOpen(false);
  };

  const handleInputChange = (e) => {
    onChange(e.target.value);
    if (e.target.value && !dataLoaded) {
      loadVehicleNumbers();
    }
    setDropdownOpen(true);
  };

  const handleSelectButtonClick = async () => {
    await loadVehicleNumbers();
    setDropdownOpen(true);
    inputRef.current?.focus();
  };

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'stretch' }}>
        <input
          ref={inputRef}
          type="text"
          className="form-control"
          value={value}
          onChange={handleInputChange}
          placeholder="Type vehicle number or click 'Select Vehicle' to browse..."
          autoComplete="off"
          required
          style={{ flex: 1 }}
        />
        <button
          type="button"
          onClick={handleSelectButtonClick}
          disabled={loading}
          style={{
            background: 'linear-gradient(135deg, #4CAF50, #45a049)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '0 20px',
            fontSize: '14px',
            fontWeight: '600',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 2px 8px rgba(76, 175, 80, 0.3)',
            transition: 'all 0.3s ease',
            opacity: loading ? 0.7 : 1,
            minWidth: '140px',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.target.style.transform = 'translateY(-1px)';
              e.target.style.boxShadow = '0 4px 12px rgba(76, 175, 80, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 2px 8px rgba(76, 175, 80, 0.3)';
            }
          }}
        >
          <i className={`fas ${loading ? 'fa-spinner fa-spin' : 'fa-car'}`}></i>
          {loading ? 'Loading...' : 'Select Vehicle'}
        </button>
      </div>
      
      {dropdownOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          maxHeight: '200px',
          overflowY: 'auto',
          backgroundColor: 'white',
          border: '1px solid #ddd',
          borderRadius: '4px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          zIndex: 1000,
          marginTop: '5px'
        }}>
          {loading ? (
            <div style={{ 
              padding: '20px', 
              textAlign: 'center', 
              color: '#666',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}>
              <i className="fas fa-spinner fa-spin"></i>
              Loading vehicle numbers...
            </div>
          ) : filteredOptions.length > 0 ? (
            <>
              <div style={{
                padding: '8px 12px',
                backgroundColor: '#f8f9fa',
                borderBottom: '1px solid #dee2e6',
                fontSize: '12px',
                color: '#6c757d',
                fontWeight: '600'
              }}>
                {filteredOptions.length} vehicle{filteredOptions.length > 1 ? 's' : ''} found
              </div>
              {filteredOptions.map((option, index) => (
                <div
                  key={index}
                  onClick={() => handleSelect(option)}
                  style={{
                    padding: '12px',
                    cursor: 'pointer',
                    borderBottom: index < filteredOptions.length - 1 ? '1px solid #eee' : 'none',
                    backgroundColor: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f5f7fa'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                >
                  <i className="fas fa-truck" style={{ color: '#4CAF50', fontSize: '14px' }}></i>
                  <span style={{ fontWeight: '500' }}>{option}</span>
                </div>
              ))}
            </>
          ) : (
            <div style={{ 
              padding: '20px', 
              color: '#666', 
              fontStyle: 'italic',
              textAlign: 'center'
            }}>
              <i className="fas fa-search" style={{ marginRight: '8px' }}></i>
              No vehicle numbers found matching "{value}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}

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
            <VehicleNumberDropdown
              value={vehicleNumber}
              onChange={setVehicleNumber}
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
              <div className="info-value">{vehicleData.chassisNumber || 'N/A'}</div>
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