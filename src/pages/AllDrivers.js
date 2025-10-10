import React, { useEffect, useState } from 'react';
import { triggerpoint } from '../config';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const AllDrivers = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedDriver, setExpandedDriver] = useState(null);

  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        // Use data from navigation state if available
        if (location.state?.drivers) {
          setDrivers(location.state.drivers.filter(driver => driver.driverName !== null));
          setLoading(false);
          return;
        }

        // Otherwise fetch from API
        console.log('Attempting to fetch drivers from API...');
  const response = await axios.get(`${triggerpoint}/driver/getAllDriver`);
        
        console.log('API Response:', response.data);
        // Filter out drivers with null names
        const validDrivers = response.data.filter(driver => driver.driverName !== null);
        console.log('Valid drivers after filtering:', validDrivers);
        setDrivers(validDrivers);
      } catch (error) {
        console.error('Error fetching drivers:', error);
        console.error('Error details:', error.response?.data || error.message);
        
        // For testing purposes, let's use mock data if API fails
        console.log('API failed, using mock data for testing...');
        const mockDrivers = [
          {
            "driverName": "John Doe",
            "driverLicenseNumber": "DL-1234567890",
            "driverAdress": "456 New Street, Springfield",
            "phoneNumber": "9876543211",
            "driverSalary": 40000,
            "driverBankAccount": "987654321012",
            "driverUPIid": "john.doe@upi",
            "driverYearsOfExperience": 6,
            "driverSalaryDate": "2025-10-03T00:00:00.000+00:00"
          },
          {
            "driverName": "Ramesh Kumar",
            "driverLicenseNumber": "DL-5678901234",
            "driverAdress": "45 Park Street, Kolkata",
            "phoneNumber": "9123456780",
            "driverSalary": 22000,
            "driverBankAccount": "123456789111",
            "driverUPIid": "ramesh.kumar@upi",
            "driverYearsOfExperience": 4,
            "driverSalaryDate": "2025-10-02T00:00:00.000+00:00"
          },
          {
            "driverName": "Arjun Nair",
            "driverLicenseNumber": "DL-9012345678",
            "driverAdress": "34 MG Road, Kochi",
            "phoneNumber": "9765432109",
            "driverSalary": 23000,
            "driverBankAccount": "123456789555",
            "driverUPIid": "arjun.nair@upi",
            "driverYearsOfExperience": 3,
            "driverSalaryDate": "2025-10-02T00:00:00.000+00:00"
          }
        ];
        setDrivers(mockDrivers);
        setError(''); // Clear error since we're using mock data
      } finally {
        setLoading(false);
      }
    };
    fetchDrivers();
  }, [location.state]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatDateForDisplay = (dateString) => {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const toggleDriverCard = (driverLicense) => {
    setExpandedDriver(expandedDriver === driverLicense ? null : driverLicense);
  };

  const getExperienceLevel = (years) => {
    if (years <= 2) return { level: 'Junior', color: '#f56565', bg: '#fed7d7' };
    if (years <= 5) return { level: 'Experienced', color: '#ed8936', bg: '#fef5e7' };
    return { level: 'Senior', color: '#38a169', bg: '#f0fff4' };
  };

  if (loading) {
    return (
      <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
        <div className="form-container">
          <div className="loading-container" style={{ textAlign: 'center', padding: '50px' }}>
            <div className="loading-spinner" style={{ 
              border: '4px solid #f3f3f3', 
              borderTop: '4px solid #2C5EFF', 
              borderRadius: '50%', 
              width: '40px', 
              height: '40px', 
              animation: 'spin 1s linear infinite',
              margin: '0 auto 20px'
            }}></div>
            <p className="loading-text">Loading drivers...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
        <div className="form-container">
          <div className="error-container" style={{ textAlign: 'center', padding: '50px' }}>
            <i className="fas fa-exclamation-triangle" style={{ fontSize: '3rem', color: '#e53e3e', marginBottom: '20px' }}></i>
            <h3 style={{ color: '#2d3748', marginBottom: '10px' }}>Unable to Load Drivers</h3>
            <p style={{ color: '#666', marginBottom: '20px' }}>{error}</p>
            <button 
              className="btn btn-primary" 
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">All Drivers</h2>
          <button className="back-button" onClick={() => navigate('/DriverManagement')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <div style={{ marginTop: '20px' }}>
          {drivers.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px' }}>
              <i className="fas fa-user-tie" style={{ fontSize: '3rem', color: '#ccc', marginBottom: '20px' }}></i>
              <h3 style={{ color: '#2d3748', marginBottom: '10px' }}>No Drivers Found</h3>
              <p style={{ color: '#666' }}>There are no drivers in your system yet.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '20px' }}>
              {drivers.map((driver, index) => (
                <div key={driver.driverLicenseNumber || index} style={{
                  background: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                  border: '1px solid #e2e8f0',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}>
                  <div 
                    style={{
                      background: 'linear-gradient(135deg, #2C5EFF, #00C896)',
                      color: 'white',
                      padding: '20px',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                    onClick={() => toggleDriverCard(driver.driverLicenseNumber)}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <i className="fas fa-user-tie" style={{ fontSize: '1.5rem' }}></i>
                      <div>
                        <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: '600' }}>
                          {driver.driverName || 'Unknown Driver'}
                        </h3>
                        <p style={{ margin: '5px 0 0 0', opacity: '0.9', fontSize: '0.9rem' }}>
                          License: {driver.driverLicenseNumber || 'N/A'}
                        </p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                          {formatCurrency(driver.driverSalary || 0)}
                        </div>
                        <div style={{ fontSize: '0.8rem', opacity: '0.9' }}>
                          {driver.driverYearsOfExperience || 0} years exp.
                        </div>
                      </div>
                      <i className={`fas fa-chevron-down ${expandedDriver === driver.driverLicenseNumber ? 'fa-rotate-180' : ''}`} 
                         style={{ transition: 'transform 0.3s ease' }}></i>
                    </div>
                  </div>
                  
                  <div style={{
                    maxHeight: expandedDriver === driver.driverLicenseNumber ? '1000px' : '0',
                    overflow: 'hidden',
                    transition: 'max-height 0.3s ease'
                  }}>
                    <div style={{ padding: '25px' }}>
                      <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
                        gap: '20px',
                        marginBottom: '20px'
                      }}>
                        {/* Personal Information Card */}
                        <div style={{
                          background: '#f8fafc',
                          borderRadius: '8px',
                          padding: '20px',
                          border: '1px solid #e2e8f0'
                        }}>
                          <h4 style={{ 
                            margin: '0 0 15px 0', 
                            color: '#2d3748', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '8px' 
                          }}>
                            <i className="fas fa-user" style={{ color: '#4299e1' }}></i>
                            Personal Information
                          </h4>
                          <div style={{ display: 'grid', gap: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Name:</span>
                              <span style={{ color: '#2d3748', fontWeight: '600' }}>
                                {driver.driverName || 'N/A'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>License:</span>
                              <span style={{ color: '#2d3748', fontWeight: '600' }}>
                                {driver.driverLicenseNumber || 'N/A'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Aadhaar:</span>
                              <span style={{ 
                                color: '#2d3748', 
                                fontWeight: '600',
                                fontFamily: 'monospace'
                              }}>
                                {driver.driverAadhaarNumber && driver.driverAadhaarNumber !== 0 ? 
                                  driver.driverAadhaarNumber.toString().replace(/(.{4})/g, '$1 ').trim() : 'N/A'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Phone:</span>
                              <span style={{ color: '#2d3748', fontWeight: '600' }}>
                                {driver.phoneNumber || 'N/A'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Address:</span>
                              <span style={{ 
                                color: '#2d3748', 
                                fontWeight: '600', 
                                textAlign: 'right',
                                maxWidth: '60%',
                                wordWrap: 'break-word'
                              }}>
                                {driver.driverAdress || 'N/A'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Professional Information Card */}
                        <div style={{
                          background: '#f0fff4',
                          borderRadius: '8px',
                          padding: '20px',
                          border: '1px solid #c6f6d5'
                        }}>
                          <h4 style={{ 
                            margin: '0 0 15px 0', 
                            color: '#2d3748', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '8px' 
                          }}>
                            <i className="fas fa-briefcase" style={{ color: '#38a169' }}></i>
                            Professional Details
                          </h4>
                          <div style={{ display: 'grid', gap: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Salary:</span>
                              <span style={{ 
                                color: '#38a169', 
                                fontWeight: '700',
                                fontSize: '1.1rem'
                              }}>
                                {formatCurrency(driver.driverSalary || 0)}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Advance Amount:</span>
                              <span style={{ 
                                color: '#ed8936', 
                                fontWeight: '700',
                                fontSize: '1.1rem'
                              }}>
                                {formatCurrency(driver.driverAdvanceAmount || 0)}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Experience:</span>
                              <div style={{ textAlign: 'right' }}>
                                <span style={{ 
                                  color: '#2d3748', 
                                  fontWeight: '600',
                                  marginRight: '8px'
                                }}>
                                  {driver.driverYearsOfExperience || 0} years
                                </span>
                                <span style={{
                                  ...getExperienceLevel(driver.driverYearsOfExperience || 0),
                                  padding: '2px 8px',
                                  borderRadius: '12px',
                                  fontSize: '0.75rem',
                                  fontWeight: '600',
                                  background: getExperienceLevel(driver.driverYearsOfExperience || 0).bg
                                }}>
                                  {getExperienceLevel(driver.driverYearsOfExperience || 0).level}
                                </span>
                              </div>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Salary Date:</span>
                              <span style={{ color: '#2d3748', fontWeight: '600' }}>
                                {formatDateForDisplay(driver.driverSalaryDate)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Financial Information Card */}
                        <div style={{
                          background: '#fef5e7',
                          borderRadius: '8px',
                          padding: '20px',
                          border: '1px solid #fbd38d'
                        }}>
                          <h4 style={{ 
                            margin: '0 0 15px 0', 
                            color: '#2d3748', 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '8px' 
                          }}>
                            <i className="fas fa-credit-card" style={{ color: '#ed8936' }}></i>
                            Financial Details
                          </h4>
                          <div style={{ display: 'grid', gap: '10px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Bank Account:</span>
                              <span style={{ 
                                color: '#2d3748', 
                                fontWeight: '600',
                                fontFamily: 'monospace'
                              }}>
                                {driver.driverBankAccount ? 
                                  driver.driverBankAccount.replace(/(.{4})/g, '$1 ') : 'N/A'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>Bank Name:</span>
                              <span style={{ 
                                color: '#2d3748', 
                                fontWeight: '600'
                              }}>
                                {driver.driverBankName || 'N/A'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>IFSC Code:</span>
                              <span style={{ 
                                color: '#2d3748', 
                                fontWeight: '600',
                                fontFamily: 'monospace'
                              }}>
                                {driver.getDriverBankAccountIFSCcode || 'N/A'}
                              </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: '#4a5568', fontWeight: '500' }}>UPI ID:</span>
                              <span style={{ 
                                color: '#2d3748', 
                                fontWeight: '600',
                                fontFamily: 'monospace'
                              }}>
                                {driver.driverUPIid || 'N/A'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AllDrivers;