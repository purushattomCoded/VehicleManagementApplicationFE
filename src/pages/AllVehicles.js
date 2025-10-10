import React, { useEffect, useState } from 'react';
import { triggerpoint } from '../config';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const AllVehicles = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedVehicle, setExpandedVehicle] = useState(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        // Use data from navigation state if available
        if (location.state?.vehicles) {
          setVehicles(location.state.vehicles);
          setLoading(false);
          return;
        }

        // Otherwise fetch from API
  const response = await axios.get(`${triggerpoint}/vehicle/get-list-of-vehicles`);
        setVehicles(response.data);
      } catch (error) {
        console.error('Error fetching vehicles:', error);
        setError('Failed to fetch vehicles.');
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, [location.state]);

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

  const toggleVehicleCard = (vehicleNumber) => {
    setExpandedVehicle(expandedVehicle === vehicleNumber ? null : vehicleNumber);
  };

  if (loading) {
    return (
      <div className="vehicle-container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Loading vehicles...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="vehicle-container">
        <div className="error-container">
          <i className="fas fa-exclamation-triangle error-icon"></i>
          <h3 className="error-title">Unable to Load Vehicles</h3>
          <p className="error-message">{error}</p>
          <button className="error-button" onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="vehicle-container">
      <div className="vehicle-header">
        <h2 className="vehicle-title">All Vehicles</h2>
        <button className="back-button" onClick={() => navigate('/VehicleManagement')}>
          <i className="fas fa-arrow-left"></i> Back
        </button>
      </div>
      
      <div className="vehicle-list-container">
        {vehicles.length === 0 ? (
          <div className="error-container">
            <i className="fas fa-car error-icon"></i>
            <h3 className="error-title">No Vehicles Found</h3>
            <p className="error-message">There are no vehicles in your fleet yet.</p>
          </div>
        ) : (
          vehicles.map((vehicle) => (
            <div key={vehicle.vehicleNumber} className="vehicle-card">
              <div 
                className="vehicle-card-header" 
                onClick={() => toggleVehicleCard(vehicle.vehicleNumber)}
              >
                <div className="vehicle-card-title">
                  <i className="fas fa-car"></i>
                  {vehicle.vehicleName} - {vehicle.vehicleNumber}
                </div>
                <i className={`fas fa-chevron-down ${expandedVehicle === vehicle.vehicleNumber ? 'expanded' : ''}`}></i>
              </div>
              
              <div className={`vehicle-card-content ${expandedVehicle === vehicle.vehicleNumber ? 'show' : ''}`}>
                <div className="vehicle-details-grid">
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Vehicle Owner</div>
                    <div className="vehicle-detail-value">{vehicle.vehicleOwnerName}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Engine Number</div>
                    <div className="vehicle-detail-value">{vehicle.engineNumber}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Chassis Number</div>
                    <div className="vehicle-detail-value">{vehicle.chassisNumber || 'N/A'}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">RC Number</div>
                    <div className="vehicle-detail-value">{vehicle.rcNumber}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Financer Company</div>
                    <div className="vehicle-detail-value">{vehicle.financerCompany}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Loan Amount</div>
                    <div className="vehicle-detail-value">{formatCurrency(vehicle.loanAmount)}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">EMI Amount</div>
                    <div className="vehicle-detail-value">{formatCurrency(vehicle.emiAmount)}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">EMI Date</div>
                    <div className="vehicle-detail-value">{formatDateForDisplay(vehicle.emiDate)}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Insurance Company</div>
                    <div className="vehicle-detail-value">{vehicle.insuranceCompanyName}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Insurance Valid Till</div>
                    <div className="vehicle-detail-value">{formatDateForDisplay(vehicle.insuranceActiveTillDate)}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Bengal Permit Valid Till</div>
                    <div className="vehicle-detail-value">{vehicle.bengalPermitValidTillDate ? formatDateForDisplay(vehicle.bengalPermitValidTillDate) : 'N/A'}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">All India Permit Valid Till</div>
                    <div className="vehicle-detail-value">{vehicle.allIndiaPermitValidTillDate ? formatDateForDisplay(vehicle.allIndiaPermitValidTillDate) : 'N/A'}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Temporary Permit Valid Till</div>
                    <div className="vehicle-detail-value">{vehicle.temporayPermitValidTillDate ? formatDateForDisplay(vehicle.temporayPermitValidTillDate) : 'N/A'}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Road Tax Paid Till</div>
                    <div className="vehicle-detail-value">{vehicle.roadTaxPaidTillDate ? formatDateForDisplay(vehicle.roadTaxPaidTillDate) : 'N/A'}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Pollution Certificate Valid Till</div>
                    <div className="vehicle-detail-value">{vehicle.pollutionCertificateValidTillDate ? formatDateForDisplay(vehicle.pollutionCertificateValidTillDate) : 'N/A'}</div>
                  </div>
                  <div className="vehicle-detail-item">
                    <div className="vehicle-detail-label">Fitness Certificate Valid Till</div>
                    <div className="vehicle-detail-value">{vehicle.fitnessCertificateValidTillDate ? formatDateForDisplay(vehicle.fitnessCertificateValidTillDate) : 'N/A'}</div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllVehicles;
