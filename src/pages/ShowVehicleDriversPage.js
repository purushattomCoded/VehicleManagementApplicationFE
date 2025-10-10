import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { triggerpoint } from '../config';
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
    <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', zIndex: 1000}}>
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
        style={{width: '100%', paddingRight: '50px', minWidth: '400px', borderRadius: '8px 8px 0 0'}}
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
            zIndex: 9999,
            boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
            minWidth: '400px',
            borderRadius: '0 0 8px 8px'
          }}
        >
          {filteredOptions.map((vehicle, index) => (
            <div
              key={index}
              onClick={() => {
                onChange(vehicle);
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
              {vehicle}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const ShowVehicleDriversPage = () => {
  const navigate = useNavigate();
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [assignmentData, setAssignmentData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isVehicleInfoExpanded, setIsVehicleInfoExpanded] = useState(true);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const printRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedVehicle || !startDate || !endDate) {
      setError('Please fill in all fields');
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      setError('Start date cannot be later than end date');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get(
        `${triggerpoint}/driverAssignment/get-driverAssignmentDetails-by-vehicle-and-byDateRange?vehicleNumber=${selectedVehicle}&selectStartDate=${startDate}&selectEndDate=${endDate}`
      );
      setAssignmentData(response.data);
    } catch (error) {
      console.error('Error fetching assignment data:', error);
      setError('Failed to fetch assignment data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const generatePDF = async () => {
    if (!assignmentData || !printRef.current) {
      alert('No data available to generate PDF');
      return;
    }

    setIsGeneratingPDF(true);
    try {
      // Temporarily expand vehicle info for PDF if it's collapsed
      const wasExpanded = isVehicleInfoExpanded;
      if (!wasExpanded) {
        setIsVehicleInfoExpanded(true);
        // Wait for DOM to update
        await new Promise(resolve => setTimeout(resolve, 500));
      }

      const element = printRef.current;
      if (!element) {
        alert('Content not found for PDF generation');
        return;
      }

      // Configure html2canvas options for better quality (same as ViewDriverAssignmentByDateRange)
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
      
      // Calculate PDF dimensions (same as ViewDriverAssignmentByDateRange)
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

      // Generate filename
      const vehicleNumber = assignmentData.vehicleDTO.vehicleNumber.replace(/[^a-zA-Z0-9]/g, '_');
      const currentDate = new Date().toISOString().split('T')[0];
      const filename = `Vehicle_${vehicleNumber}_Driver_Details_${startDate}_to_${endDate}_${currentDate}.pdf`;

      pdf.save(filename);
      alert(`PDF "${filename}" has been generated successfully!`);

      // Restore original expanded state
      if (!wasExpanded) {
        setTimeout(() => setIsVehicleInfoExpanded(false), 500);
      }

    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };



  return (
    <div className="landing-page" style={{ borderRadius: '20px', overflow: 'hidden' }}>
      <h1 className="hero-title">Show Vehicle Drivers Details</h1>
      <p className="hero-subtitle">
        View driver assignment details for a specific vehicle within date range
      </p>
      
      <div className="management-cards" style={{ 
        marginBottom: '30px', 
        position: 'relative', 
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%'
      }}>
        <div className="management-card" style={{ 
          width: '100%', 
          maxWidth: '900px', 
          position: 'relative', 
          overflow: 'visible',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <form onSubmit={handleSubmit} style={{ 
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '25px',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              maxWidth: '850px'
            }}>
              <div style={{ 
                display: 'flex', 
                gap: '20px', 
                width: '100%', 
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                maxWidth: '800px'
              }}>
                <div style={{ flex: '1', minWidth: '250px', position: 'relative', zIndex: 1001 }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 'bold',
                    color: '#2d3748'
                  }}>
                    Select Vehicle:
                  </label>
                  <VehicleDropdown 
                    value={selectedVehicle} 
                    onChange={setSelectedVehicle} 
                  />
                </div>
                
                <div style={{ flex: '0 0 200px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 'bold',
                    color: '#2d3748'
                  }}>
                    Start Date:
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>
                
                <div style={{ flex: '0 0 200px' }}>
                  <label style={{ 
                    display: 'block', 
                    marginBottom: '8px', 
                    fontWeight: 'bold',
                    color: '#2d3748'
                  }}>
                    End Date:
                  </label>
                  <input
                    type="date"
                    className="form-control"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </div>
              </div>
              
              {error && (
                <div style={{ 
                  color: '#e53e3e', 
                  padding: '10px', 
                  backgroundColor: '#fed7d7', 
                  borderRadius: '5px',
                  width: '100%',
                  textAlign: 'center'
                }}>
                  {error}
                </div>
              )}
              
              <button 
                type="submit" 
                className="management-button"
                disabled={loading}
                style={{ 
                  minWidth: '200px',
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Searching...' : 'Search Vehicle Details'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {assignmentData && (
        <div 
          ref={printRef} 
          style={{ 
            width: '100%', 
            maxWidth: '1200px', 
            margin: '0 auto',
            fontFamily: 'Arial, sans-serif',
            color: '#000000',
            backgroundColor: '#ffffff',
            padding: '20px',
            boxSizing: 'border-box',
            borderRadius: '20px',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
          }}
        >
          {/* Vehicle Information Card */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '0',
            borderRadius: '20px',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.1), 0 5px 15px rgba(0, 0, 0, 0.05)',
            marginBottom: '30px',
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
            overflow: 'hidden',
            position: 'relative'
          }}>
            {/* Header Section */}
            <div 
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                padding: '25px',
                borderBottom: isVehicleInfoExpanded ? '1px solid rgba(255, 255, 255, 0.2)' : 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onClick={() => setIsVehicleInfoExpanded(!isVehicleInfoExpanded)}
            >
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  flex: '1'
                }}>
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    padding: '12px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <i className="fas fa-truck" style={{ fontSize: '24px', color: '#ffffff' }}></i>
                  </div>
                  
                  <div style={{ flex: '1' }}>
                    <h2 style={{ 
                      color: '#ffffff', 
                      margin: '0',
                      fontSize: '28px',
                      fontWeight: '600',
                      textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                      lineHeight: '1.2'
                    }}>
                      Vehicle Information
                    </h2>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.9)',
                      margin: '5px 0 0 0',
                      fontSize: '16px',
                      fontWeight: '300'
                    }}>
                      Complete vehicle details and specifications
                    </p>
                  </div>
                  
                  {/* Vehicle Number with Logo */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    padding: '12px 20px',
                    borderRadius: '15px',
                    backdropFilter: 'blur(5px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}>
                    <div style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.3)',
                      padding: '8px',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <i className="fas fa-id-card" style={{ 
                        fontSize: '20px', 
                        color: '#ffffff',
                        textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                      }}></i>
                    </div>
                    <span style={{
                      color: '#ffffff',
                      fontSize: '28px',
                      fontWeight: '700',
                      textShadow: '0 2px 4px rgba(0,0,0,0.4)',
                      letterSpacing: '1px',
                      fontFamily: 'monospace'
                    }}>
                      {assignmentData.vehicleDTO.vehicleNumber}
                    </span>
                  </div>
                </div>
                
                {/* Expand/Collapse Button */}
                <div style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  padding: '10px',
                  borderRadius: '10px',
                  marginLeft: '15px',
                  transition: 'transform 0.3s ease'
                }}>
                  <i 
                    className={`fas fa-chevron-${isVehicleInfoExpanded ? 'up' : 'down'}`}
                    style={{ 
                      fontSize: '18px', 
                      color: '#ffffff',
                      transition: 'transform 0.3s ease',
                      transform: isVehicleInfoExpanded ? 'rotate(0deg)' : 'rotate(180deg)'
                    }}
                  ></i>
                </div>
              </div>
            </div>

            {/* Content Section */}
            {isVehicleInfoExpanded && (
            <div style={{
              backgroundColor: '#ffffff',
              padding: '30px',
              margin: '0',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
                gap: '25px' 
              }}>
                {/* Basic Information */}
                <div style={{
                  padding: '20px',
                  backgroundColor: '#f8fafc',
                  borderRadius: '15px',
                  border: '1px solid #e2e8f0',
                  position: 'relative'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '15px',
                    gap: '10px'
                  }}>
                    <div style={{
                      backgroundColor: '#4299e1',
                      color: 'white',
                      padding: '8px',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}>
                      <i className="fas fa-info-circle"></i>
                    </div>
                    <h4 style={{ margin: '0', color: '#2d3748', fontSize: '16px', fontWeight: '600' }}>
                      Basic Details
                    </h4>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Vehicle Name:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.vehicleName}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Vehicle Number:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600', backgroundColor: '#e6f3ff', padding: '4px 8px', borderRadius: '6px' }}>{assignmentData.vehicleDTO.vehicleNumber}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #e2e8f0' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Owner Name:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.vehicleOwnerName}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>RC Number:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.rcNumber}</span>
                    </div>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div style={{
                  padding: '20px',
                  backgroundColor: '#f0fff4',
                  borderRadius: '15px',
                  border: '1px solid #c6f6d5',
                  position: 'relative'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '15px',
                    gap: '10px'
                  }}>
                    <div style={{
                      backgroundColor: '#38a169',
                      color: 'white',
                      padding: '8px',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}>
                      <i className="fas fa-cogs"></i>
                    </div>
                    <h4 style={{ margin: '0', color: '#2d3748', fontSize: '16px', fontWeight: '600' }}>
                      Technical Details
                    </h4>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #c6f6d5' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Engine Number:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.engineNumber}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #c6f6d5' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Chassis Number:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.chassisNumber || 'N/A'}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #c6f6d5' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Financer Company:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.financerCompany}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Insurance Company:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.insuranceCompanyName}</span>
                    </div>
                  </div>
                </div>

                {/* Financial Information */}
                <div style={{
                  padding: '20px',
                  backgroundColor: '#fffaf0',
                  borderRadius: '15px',
                  border: '1px solid #fed7aa',
                  position: 'relative'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '15px',
                    gap: '10px'
                  }}>
                    <div style={{
                      backgroundColor: '#ed8936',
                      color: 'white',
                      padding: '8px',
                      borderRadius: '8px',
                      fontSize: '14px'
                    }}>
                      <i className="fas fa-rupee-sign"></i>
                    </div>
                    <h4 style={{ margin: '0', color: '#2d3748', fontSize: '16px', fontWeight: '600' }}>
                      Financial Details
                    </h4>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #fed7aa' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Loan Amount:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600', backgroundColor: '#fef5e7', padding: '4px 8px', borderRadius: '6px' }}>₹{assignmentData.vehicleDTO.loanAmount?.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #fed7aa' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>EMI Amount:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600', backgroundColor: '#fef5e7', padding: '4px 8px', borderRadius: '6px' }}>₹{assignmentData.vehicleDTO.emiAmount?.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #fed7aa' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>EMI Date:</span>
                      <span style={{ color: '#2d3748', fontWeight: '600' }}>{assignmentData.vehicleDTO.emiDate}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
                      <span style={{ color: '#718096', fontWeight: '500' }}>Insurance Valid Till:</span>
                      <span style={{ 
                        color: new Date(assignmentData.vehicleDTO.insuranceActiveTillDate) > new Date() ? '#38a169' : '#e53e3e', 
                        fontWeight: '600',
                        backgroundColor: new Date(assignmentData.vehicleDTO.insuranceActiveTillDate) > new Date() ? '#f0fff4' : '#fed7d7',
                        padding: '4px 8px',
                        borderRadius: '6px'
                      }}>
                        {new Date(assignmentData.vehicleDTO.insuranceActiveTillDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            )}

            {/* Decorative Elements */}
            <div style={{
              position: 'absolute',
              top: '-50px',
              right: '-50px',
              width: '100px',
              height: '100px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              zIndex: '1'
            }}></div>
            <div style={{
              position: 'absolute',
              bottom: '-30px',
              left: '-30px',
              width: '60px',
              height: '60px',
              background: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '50%',
              zIndex: '1'
            }}></div>
          </div>

          {/* Statistics Card */}
          <div style={{
            backgroundColor: '#e6f3ff',
            padding: '25px',
            borderRadius: '20px',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
            marginBottom: '30px',
            pageBreakInside: 'avoid',
            breakInside: 'avoid',
            border: '1px solid rgba(66, 153, 225, 0.2)'
          }}>
            <h3 style={{ 
              color: '#2d3748', 
              marginBottom: '15px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <i className="fas fa-chart-bar"></i>
              Assignment Summary
            </h3>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div>
                <p style={{ margin: '5px 0', fontSize: '16px' }}>
                  <strong>Total Assignments:</strong> {assignmentData.driverAssignmentWithoutVehicleDTOList?.length || 0}
                </p>
              </div>
              <div>
                <p style={{ margin: '5px 0', fontSize: '16px' }}>
                  <strong>Date Range:</strong> {startDate} to {endDate}
                </p>
              </div>
              <div>
                <p style={{ margin: '5px 0', fontSize: '16px' }}>
                  <strong>Total Amount Given:</strong> ₹{assignmentData.driverAssignmentWithoutVehicleDTOList?.reduce((sum, assignment) => sum + (assignment.givenAmountToDriver || 0), 0).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Driver Assignment History */}
          {assignmentData.driverAssignmentWithoutVehicleDTOList && assignmentData.driverAssignmentWithoutVehicleDTOList.length > 0 && (
            <div style={{ marginTop: '40px' }}>
              <h3 style={{ 
                color: '#2d3748', 
                marginBottom: '25px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <i className="fas fa-route"></i>
                Driver Assignment History ({assignmentData.driverAssignmentWithoutVehicleDTOList.length} trips)
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                {assignmentData.driverAssignmentWithoutVehicleDTOList.map((assignment, index) => (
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
                            {new Date(assignment.driverAssignmentDate).toLocaleDateString('en-US', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <i className="fas fa-user" style={{ color: '#ed8936' }}></i>
                          <span style={{ 
                            fontWeight: '600', 
                            color: '#2d3748',
                            background: '#fef5e7',
                            padding: '4px 10px',
                            borderRadius: '12px',
                            fontSize: '0.9rem',
                            border: '1px solid #fbd38d'
                          }}>
                            {assignment.driverName} ({assignment.driverLicense})
                          </span>
                        </div>
                      </div>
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
                          ₹{assignment.givenAmountToDriver?.toLocaleString()}
                        </div>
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

          {assignmentData.driverAssignmentWithoutVehicleDTOList && assignmentData.driverAssignmentWithoutVehicleDTOList.length === 0 && (
            <div style={{
              backgroundColor: '#fff3cd',
              color: '#856404',
              padding: '25px',
              borderRadius: '18px',
              textAlign: 'center',
              marginTop: '20px',
              boxShadow: '0 4px 12px rgba(255, 193, 7, 0.2)',
              border: '1px solid rgba(255, 193, 7, 0.3)'
            }}>
              <i className="fas fa-info-circle" style={{ marginRight: '10px' }}></i>
              No driver assignments found for the selected vehicle and date range.
            </div>
          )}
        </div>
      )}

      {assignmentData && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px', 
          marginTop: '30px',
          marginBottom: '30px'
        }}>
          <button 
            onClick={generatePDF}
            className="management-button"
            disabled={isGeneratingPDF}
            style={{
              backgroundColor: isGeneratingPDF ? '#a0a0a0' : '#e53e3e',
              minWidth: '200px',
              cursor: isGeneratingPDF ? 'not-allowed' : 'pointer',
              opacity: isGeneratingPDF ? 0.7 : 1,
              transition: 'all 0.3s ease'
            }}
          >
            <i className={`fas ${isGeneratingPDF ? 'fa-spinner fa-spin' : 'fa-file-pdf'}`} style={{ marginRight: '8px' }}></i>
            {isGeneratingPDF ? 'Generating PDF...' : 'Export to PDF'}
          </button>
        </div>
      )}
      
      <button 
        className="back-button" 
        onClick={() => navigate('/DriverAssignment')}
      >
        <i className="fas fa-arrow-left"></i> Back to Driver Assignment
      </button>
    </div>
  );
};

export default ShowVehicleDriversPage;