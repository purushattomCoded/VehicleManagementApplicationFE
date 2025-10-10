import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { triggerpoint } from '../config';
import './HomePage.css';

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
        style={{width: '100%', paddingRight: '50px', minWidth: '400px'}}
      />
      <button
        type="button"
        onClick={() => setDropdownOpen(o => !o)}
        style={{
          position: 'absolute',
          right: '10px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontSize: '16px',
          color: '#666'
        }}
      >
        <i className={`fas fa-chevron-${dropdownOpen ? 'up' : 'down'}`}></i>
      </button>
      
      {dropdownOpen && (
        <div 
          ref={dropdownRef}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'white',
            border: '1px solid #ddd',
            borderTop: 'none',
            maxHeight: '200px',
            overflowY: 'auto',
            zIndex: 1000,
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
            minWidth: '400px'
          }}
        >
          {filteredOptions.map((driver, index) => (
            <div
              key={index}
              onClick={() => {
                onChange(driver);
                setFilter('');
                setDropdownOpen(false);
              }}
              style={{
                padding: '10px',
                cursor: 'pointer',
                borderBottom: '1px solid #eee'
              }}
              onMouseEnter={e => e.target.style.backgroundColor = '#f5f5f5'}
              onMouseLeave={e => e.target.style.backgroundColor = 'white'}
            >
              {driver}
            </div>
          ))}
          {filteredOptions.length === 0 && (
            <div style={{ padding: '10px', color: '#666', textAlign: 'center' }}>
              No drivers found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const ViewDriverAssignmentByDateRangePage = () => {
  const navigate = useNavigate();
  const [driverNameLicense, setDriverNameLicense] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [assignmentData, setAssignmentData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedDriver, setExpandedDriver] = useState(null);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const contentRef = useRef();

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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const generatePDF = async () => {
    if (!assignmentData) {
      showNotification('No data available to export', 'error');
      return;
    }

    setIsGeneratingPDF(true);
    try {
      // Temporarily expand driver details for PDF
      const wasExpanded = expandedDriver;
      setExpandedDriver('driver-details');
      
      // Wait for DOM to update
      await new Promise(resolve => setTimeout(resolve, 500));

      const element = contentRef.current;
      if (!element) {
        showNotification('Content not found for PDF generation', 'error');
        return;
      }

      // Configure html2canvas options for better quality
      const canvas = await html2canvas(element, {
        scale: 2, // Higher resolution
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: element.scrollWidth,
        height: element.scrollHeight,
        scrollX: 0,
        scrollY: 0
      });

      const imgData = canvas.toDataURL('image/png');
      
      // Calculate PDF dimensions
      const imgWidth = 210; // A4 width in mm
      const pageHeight = 295; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      const pdf = new jsPDF('p', 'mm', 'a4');
      let position = 0;

      // Add first page
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      // Add additional pages if needed
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      // Generate filename with driver name and date range
      const driverName = assignmentData.driverResponseDTO?.driverName || 'Driver';
      const currentDate = new Date().toISOString().split('T')[0];
      const filename = `${driverName.replace(/\s+/g, '_')}_Assignment_Details_${startDate}_to_${endDate}_${currentDate}.pdf`;

      pdf.save(filename);
      showNotification('PDF downloaded successfully!', 'success');

      // Restore original expanded state
      setExpandedDriver(wasExpanded);

    } catch (error) {
      console.error('Error generating PDF:', error);
      showNotification('Error generating PDF. Please try again.', 'error');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleDeleteAssignment = async (assignment) => {
    try {
      // Construct parameters from assignment data
      const driverNameAndLicense = `${assignmentData.driverResponseDTO?.driverName}_${assignmentData.driverResponseDTO?.driverLicenseNumber}`;
      const vehicleNumber = assignment.vehicleNumber;
      const assignmentDate = assignment.driverAssignmentDate;

      // Make API call to delete assignment
      const response = await axios.delete(
        `${triggerpoint}/driverAssignment/delete-driverAssignment-by-driverName-driverLicense-vehicleNumber?driverName_driverLicense=${driverNameAndLicense}&vehicleNumber=${vehicleNumber}&date=${assignmentDate}`
      );

      if (response.status === 200) {
        showNotification('Assignment deleted successfully!', 'success');
        
        // Update the assignment data by removing the deleted assignment
        setAssignmentData(prevData => ({
          ...prevData,
          driverAssignmentWithoutDriverDTOList: prevData.driverAssignmentWithoutDriverDTOList.filter(
            (item, index) => item !== assignment
          )
        }));
      }
    } catch (error) {
      console.error('Error deleting assignment:', error);
      const errorMessage = error.response?.data?.message || 'Failed to delete assignment. Please try again.';
      showNotification(errorMessage, 'error');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!driverNameLicense) {
      showNotification('Please select a driver', 'error');
      return;
    }
    if (!startDate) {
      showNotification('Please select start date', 'error');
      return;
    }
    if (!endDate) {
      showNotification('Please select end date', 'error');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      showNotification('End date must be after start date', 'error');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${triggerpoint}/driverAssignment/get-driverAssignmentDetails-by-driver-and-byDateRange?driverName_driverLicense=${encodeURIComponent(driverNameLicense)}&selectStartDate=${startDate}&selectEndDate=${endDate}`);
      setAssignmentData(response.data);
      showNotification('Driver assignment details retrieved successfully!', 'success');
    } catch (error) {
      console.error('Error fetching driver assignment details:', error);
      showNotification('Error fetching driver assignment details. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container" style={{ maxWidth: '1100px', width: '90%' }}>
        <div className="form-header">
          <h2 className="form-title">Show Driver Assignment By Date Range</h2>
          <button className="back-button" onClick={() => navigate('/DriverAssignment')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group" style={{gridColumn: '1 / -1', maxWidth: '450px'}}>
              <label htmlFor="driverSelect">Select Driver</label>
              <DriverDropdown 
                value={driverNameLicense} 
                onChange={setDriverNameLicense} 
              />
            </div>
            <div className="form-group">
              <label htmlFor="startDate">Select Start Date</label>
              <input
                type="date"
                id="startDate"
                className="form-control"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="endDate">Select End Date</label>
              <input
                type="date"
                id="endDate"
                className="form-control"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/DriverAssignment')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Loading...' : 'Get Assignment Details'}
            </button>
          </div>
        </form>

        {assignmentData && (
          <div className="vehicle-container" style={{ marginTop: '30px' }}>
            <div className="vehicle-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 className="vehicle-title">Driver Assignment Details</h2>
                <p style={{ color: '#666', marginTop: '10px' }}>
                  Found {assignmentData.driverAssignmentWithoutDriverDTOList?.length || 0} assignment{(assignmentData.driverAssignmentWithoutDriverDTOList?.length || 0) > 1 ? 's' : ''} for {assignmentData.driverResponseDTO?.driverName} 
                  from {new Date(startDate).toLocaleDateString()} to {new Date(endDate).toLocaleDateString()}
                </p>
              </div>
              <button 
                onClick={generatePDF}
                disabled={isGeneratingPDF}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 20px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: isGeneratingPDF ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                  transition: 'all 0.3s ease',
                  opacity: isGeneratingPDF ? 0.7 : 1
                }}
                onMouseEnter={(e) => {
                  if (!isGeneratingPDF) {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isGeneratingPDF) {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
                  }
                }}
              >
                <i className={`fas ${isGeneratingPDF ? 'fa-spinner fa-spin' : 'fa-download'}`}></i>
                {isGeneratingPDF ? 'Generating PDF...' : 'Download PDF'}
              </button>
            </div>
            
            <div ref={contentRef}>
            <div className="vehicle-info-summary">
              <div className="info-badge">
                <i className="fas fa-user-tie"></i>
                <span>{assignmentData.driverResponseDTO?.driverName || 'N/A'}</span>
              </div>
              <div className="info-badge">
                <i className="fas fa-id-card"></i>
                <span>{assignmentData.driverResponseDTO?.driverLicenseNumber || 'N/A'}</span>
              </div>
              <div className="info-badge">
                <i className="fas fa-calendar-check"></i>
                <span>{assignmentData.driverAssignmentWithoutDriverDTOList?.length || 0} Assignment{(assignmentData.driverAssignmentWithoutDriverDTOList?.length || 0) > 1 ? 's' : ''}</span>
              </div>
            </div>
            
            {/* Expandable Driver Information Card */}
            <div style={{ marginBottom: '30px' }}>
              <div style={{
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
                  onClick={() => setExpandedDriver(expandedDriver ? null : 'driver-details')}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <i className="fas fa-user-tie" style={{ fontSize: '1.5rem' }}></i>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.3rem', fontWeight: '600' }}>
                        {assignmentData.driverResponseDTO?.driverName || 'Unknown Driver'}
                      </h3>
                      <p style={{ margin: '5px 0 0 0', opacity: '0.9', fontSize: '0.9rem' }}>
                        License: {assignmentData.driverResponseDTO?.driverLicenseNumber || 'N/A'}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                        {formatCurrency(assignmentData.driverResponseDTO?.driverSalary || 0)}
                      </div>
                      <div style={{ fontSize: '0.8rem', opacity: '0.9' }}>
                        {assignmentData.driverResponseDTO?.driverYearsOfExperience || 0} years exp.
                      </div>
                    </div>
                    <i className={`fas fa-chevron-down ${expandedDriver === 'driver-details' ? 'fa-rotate-180' : ''}`} 
                       style={{ transition: 'transform 0.3s ease' }}></i>
                  </div>
                </div>
                
                <div style={{
                  maxHeight: expandedDriver === 'driver-details' ? '1000px' : '0',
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
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#4a5568', fontWeight: '500' }}>Aadhaar Number:</span>
                            <span style={{ 
                              color: '#2d3748', 
                              fontWeight: '600',
                              fontFamily: 'monospace'
                            }}>
                              {assignmentData.driverResponseDTO?.driverAadhaarNumber && assignmentData.driverResponseDTO?.driverAadhaarNumber !== 0 ? 
                                assignmentData.driverResponseDTO.driverAadhaarNumber.toString().replace(/(.{4})/g, '$1 ').trim() : 'N/A'}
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
                              {assignmentData.driverResponseDTO?.driverAdress || 'N/A'}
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
                              {formatCurrency(assignmentData.driverResponseDTO?.driverSalary || 0)}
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
                                {assignmentData.driverResponseDTO?.driverYearsOfExperience || 0} years
                              </span>
                              <span style={{
                                color: (() => {
                                  const years = assignmentData.driverResponseDTO?.driverYearsOfExperience || 0;
                                  if (years <= 2) return '#f56565';
                                  if (years <= 5) return '#ed8936';
                                  return '#38a169';
                                })(),
                                padding: '2px 8px',
                                borderRadius: '12px',
                                fontSize: '0.75rem',
                                fontWeight: '600',
                                background: (() => {
                                  const years = assignmentData.driverResponseDTO?.driverYearsOfExperience || 0;
                                  if (years <= 2) return '#fed7d7';
                                  if (years <= 5) return '#fef5e7';
                                  return '#f0fff4';
                                })()
                              }}>
                                {(() => {
                                  const years = assignmentData.driverResponseDTO?.driverYearsOfExperience || 0;
                                  if (years <= 2) return 'Junior';
                                  if (years <= 5) return 'Experienced';
                                  return 'Senior';
                                })()}
                              </span>
                            </div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#4a5568', fontWeight: '500' }}>Advance Amount:</span>
                            <span style={{ 
                              color: '#ed8936', 
                              fontWeight: '700',
                              fontSize: '1.1rem'
                            }}>
                              {assignmentData.driverResponseDTO?.driverAdvanceAmount ? 
                                `₹${assignmentData.driverResponseDTO.driverAdvanceAmount.toLocaleString('en-IN')}` : '₹0'}
                            </span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#4a5568', fontWeight: '500' }}>Salary Date:</span>
                            <span style={{ color: '#2d3748', fontWeight: '600' }}>
                              {formatDateForDisplay(assignmentData.driverResponseDTO?.driverSalaryDate)}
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
                              {assignmentData.driverResponseDTO?.driverBankAccount ? 
                                assignmentData.driverResponseDTO.driverBankAccount.replace(/(.{4})/g, '$1 ') : 'N/A'}
                            </span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#4a5568', fontWeight: '500' }}>Bank Name:</span>
                            <span style={{ 
                              color: '#2d3748', 
                              fontWeight: '600'
                            }}>
                              {assignmentData.driverResponseDTO?.driverBankName || 'N/A'}
                            </span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#4a5568', fontWeight: '500' }}>IFSC Code:</span>
                            <span style={{ 
                              color: '#2d3748', 
                              fontWeight: '600',
                              fontFamily: 'monospace'
                            }}>
                              {assignmentData.driverResponseDTO?.getDriverBankAccountIFSCcode || 'N/A'}
                            </span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: '#4a5568', fontWeight: '500' }}>UPI ID:</span>
                            <span style={{ 
                              color: '#2d3748', 
                              fontWeight: '600',
                              fontFamily: 'monospace'
                            }}>
                              {assignmentData.driverResponseDTO?.driverUPIid || 'N/A'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Assignment Statistics Card */}
            <div className="vehicle-info-card" style={{ marginBottom: '30px' }}>
              <div className="card-header">
                <h3><i className="fas fa-chart-line"></i> Assignment Statistics</h3>
              </div>
              <div className="card-content">
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                  gap: '20px' 
                }}>
                  <div className="info-row">
                    <span className="info-label">Total Assignments:</span>
                    <span className="info-value" style={{fontWeight: '700', color: '#38a169'}}>
                      {assignmentData.driverAssignmentWithoutDriverDTOList?.length || 0}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Total Earnings:</span>
                    <span className="info-value" style={{fontWeight: '700', color: '#38a169'}}>
                      {formatCurrency(
                        assignmentData.driverAssignmentWithoutDriverDTOList?.reduce((total, assignment) => 
                          total + (assignment.givenAmountToDriver || 0), 0
                        ) || 0
                      )}
                    </span>
                  </div>
                  <div className="info-row">
                    <span className="info-label">Average per Assignment:</span>
                    <span className="info-value" style={{fontWeight: '700', color: '#ed8936'}}>
                      {assignmentData.driverAssignmentWithoutDriverDTOList?.length > 0 ? 
                        formatCurrency(
                          (assignmentData.driverAssignmentWithoutDriverDTOList.reduce((total, assignment) => 
                            total + (assignment.givenAmountToDriver || 0), 0
                          )) / assignmentData.driverAssignmentWithoutDriverDTOList.length
                        ) : 
                        formatCurrency(0)
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {assignmentData.driverAssignmentWithoutDriverDTOList && assignmentData.driverAssignmentWithoutDriverDTOList.length > 0 && (
              <div>
                <h3 style={{ 
                  color: '#2d3748', 
                  marginBottom: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <i className="fas fa-route"></i>
                  Assignment History ({assignmentData.driverAssignmentWithoutDriverDTOList.length} trips)
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {assignmentData.driverAssignmentWithoutDriverDTOList
                    .sort((a, b) => new Date(b.driverAssignmentDate) - new Date(a.driverAssignmentDate))
                    .map((assignment, index) => (
                    <div key={index} style={{
                      background: 'white',
                      borderRadius: '12px',
                      padding: '25px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                      border: '1px solid #e2e8f0'
                    }}>
                      <div style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        marginBottom: '15px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <i className="fas fa-calendar-day" style={{ color: '#4299e1' }}></i>
                            <span style={{ fontWeight: '600', color: '#2d3748' }}>
                              {formatDateForDisplay(assignment.driverAssignmentDate)}
                            </span>
                          </div>
                          {assignment.vehicleNumber && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <i className="fas fa-truck" style={{ color: '#ed8936' }}></i>
                              <span style={{ 
                                fontWeight: '600', 
                                color: '#2d3748',
                                background: '#fef5e7',
                                padding: '4px 10px',
                                borderRadius: '12px',
                                fontSize: '0.9rem',
                                border: '1px solid #fbd38d'
                              }}>
                                {assignment.vehicleNumber}
                              </span>
                            </div>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                          <div style={{ 
                            background: '#f0fff4',
                            color: '#38a169',
                            padding: '8px 15px',
                            borderRadius: '20px',
                            fontWeight: '700',
                            fontSize: '1.1em',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            border: '1px solid #c6f6d5'
                          }}>
                            <div style={{ fontSize: '0.75rem', opacity: '0.8', marginBottom: '2px' }}>
                              Given Money To Driver
                            </div>
                            <div>
                              {formatCurrency(assignment.givenAmountToDriver)}
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeleteAssignment(assignment)}
                            style={{
                              background: 'linear-gradient(135deg, #ff6b6b, #d63031)',
                              color: 'white',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '10px 15px',
                              fontSize: '14px',
                              fontWeight: '600',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              boxShadow: '0 3px 10px rgba(214, 48, 49, 0.3)',
                              transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.transform = 'translateY(-2px)';
                              e.target.style.boxShadow = '0 5px 15px rgba(214, 48, 49, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.transform = 'translateY(0)';
                              e.target.style.boxShadow = '0 3px 10px rgba(214, 48, 49, 0.3)';
                            }}
                          >
                            <i className="fas fa-trash-alt"></i>
                            Delete
                          </button>
                        </div>
                      </div>
                      
                      <div style={{ 
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                        gap: '20px',
                        marginBottom: '20px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <i className="fas fa-play" style={{ color: '#4299e1', fontSize: '0.9rem' }}></i>
                          <div>
                            <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '2px' }}>Start Location</div>
                            <div style={{ fontWeight: '600', color: '#2d3748' }}>
                              {assignment.startLocation || 'N/A'}
                            </div>
                          </div>
                        </div>
                        
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <i className="fas fa-flag-checkered" style={{ color: '#ed8936', fontSize: '0.9rem' }}></i>
                          <div>
                            <div style={{ fontSize: '0.8rem', color: '#666', marginBottom: '2px' }}>End Location</div>
                            <div style={{ fontWeight: '600', color: '#2d3748' }}>
                              {assignment.endLocation || 'N/A'}
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center',
                        padding: '10px',
                        background: '#f7fafc',
                        borderRadius: '6px',
                        marginBottom: '10px'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <span style={{ color: '#4299e1', fontWeight: '600' }}>{assignment.startLocation}</span>
                          <i className="fas fa-arrow-right" style={{ color: '#a0aec0' }}></i>
                          <span style={{ color: '#ed8936', fontWeight: '600' }}>{assignment.endLocation}</span>
                        </div>
                      </div>
                      
                      {assignment.feedback && (
                        <div style={{ 
                          background: '#fef5e7',
                          border: '1px solid #fbd38d',
                          borderRadius: '6px',
                          padding: '10px'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                            <i className="fas fa-comment" style={{ color: '#ed8936' }}></i>
                            <span style={{ fontWeight: '600', color: '#2d3748', fontSize: '0.9rem' }}>Feedback:</span>
                          </div>
                          <div style={{ color: '#744210', fontStyle: 'italic' }}>
                            "{assignment.feedback}"
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>
        )}

        {assignmentData && (!assignmentData.driverAssignmentWithoutDriverDTOList || assignmentData.driverAssignmentWithoutDriverDTOList.length === 0) && (
          <div className="vehicle-container" style={{ marginTop: '30px', textAlign: 'center' }}>
            <div style={{ padding: '40px', color: '#666' }}>
              <i className="fas fa-calendar-times" style={{ fontSize: '3rem', marginBottom: '20px', color: '#ccc' }}></i>
              <h3>No Assignment Details Found</h3>
              <p>No assignment details found for the selected driver in the specified date range.</p>
            </div>
          </div>
        )}

        {/* Notification */}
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

export default ViewDriverAssignmentByDateRangePage;