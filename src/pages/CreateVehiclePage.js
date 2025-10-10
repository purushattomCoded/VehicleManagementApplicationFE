import React, { useState } from 'react';
import { triggerpoint } from '../config';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './HomePage.css';

const CreateVehiclePage = () => {
  console.log('CreateVehiclePage is rendering - CHECK BROWSER CONSOLE');
  const navigate = useNavigate();
    const [formData, setFormData] = useState({
      vehicleOwnerName: '',
      vehicleName: '',
      vehicleNumber: '',
      engineNumber: '',
      chassisNumber: '',
      rcNumber: '',
      financerCompany: '',
      loanAmount: '',
      emiAmount: '',
      emiDate: '',
      insuranceCompanyName: '',
      insuranceActiveTillDate: '',
      bengalPermitValidTillDate: '',
      allIndiaPermitValidTillDate: '',
      temporayPermitValidTillDate: '',
      roadTaxPaidTillDate: '',
      pollutionCertificateValidTillDate: '',
      fitnessCertificateValidTillDate: '',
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
        loanAmount: parseInt(formData.loanAmount),
        emiAmount: parseInt(formData.emiAmount)
      };
  const response = await axios.post(`${triggerpoint}/vehicle/create-vehicle`, submitData);
      showNotification('Vehicle created successfully!', 'success');
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error) {
      console.error('Error creating vehicle:', error);
      showNotification('Error creating vehicle. Please try again.', 'error');
    } finally {
      <div style={{minHeight: '100vh', background: '#f5f7fa', padding: '40px'}}>
        <h2 style={{color: 'darkblue'}}>Create New Vehicle</h2>
        {error && <div style={{color: 'red', marginBottom: '20px'}}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <input type="text" name="vehicleOwnerName" placeholder="Owner Name" value={formData.vehicleOwnerName} onChange={e => setFormData(f => ({...f, vehicleOwnerName: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="text" name="vehicleName" placeholder="Vehicle Name" value={formData.vehicleName} onChange={e => setFormData(f => ({...f, vehicleName: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="text" name="vehicleNumber" placeholder="Vehicle Number" value={formData.vehicleNumber} onChange={e => setFormData(f => ({...f, vehicleNumber: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="text" name="engineNumber" placeholder="Engine Number" value={formData.engineNumber} onChange={e => setFormData(f => ({...f, engineNumber: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="text" name="chasisNumber" placeholder="Chassis Number" value={formData.chasisNumber} onChange={e => setFormData(f => ({...f, chasisNumber: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="text" name="rcNumber" placeholder="RC Number" value={formData.rcNumber} onChange={e => setFormData(f => ({...f, rcNumber: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="text" name="financerCompany" placeholder="Financer Company" value={formData.financerCompany} onChange={e => setFormData(f => ({...f, financerCompany: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="number" name="loanAmount" placeholder="Loan Amount" value={formData.loanAmount} onChange={e => setFormData(f => ({...f, loanAmount: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="number" name="emiAmount" placeholder="EMI Amount" value={formData.emiAmount} onChange={e => setFormData(f => ({...f, emiAmount: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="date" name="emiDate" placeholder="EMI Date" value={formData.emiDate} onChange={e => setFormData(f => ({...f, emiDate: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="text" name="insuranceCompanyName" placeholder="Insurance Company" value={formData.insuranceCompanyName} onChange={e => setFormData(f => ({...f, insuranceCompanyName: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <input type="date" name="insuranceActiveTillDate" placeholder="Insurance Valid Till" value={formData.insuranceActiveTillDate} onChange={e => setFormData(f => ({...f, insuranceActiveTillDate: e.target.value}))} required style={{marginBottom: '10px', width: '100%', padding: '8px'}} />
          <button type="submit" disabled={loading} style={{padding: '10px 20px', fontSize: '16px', background: 'darkblue', color: 'white', border: 'none', borderRadius: '5px'}}>Create Vehicle</button>
        </form>
      </div>
    }
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
      <div className="form-header">
        <h2 className="form-title">Create New Vehicle</h2>
        <button className="back-button" onClick={() => navigate('/VehicleManagement')}>
          <i className="fas fa-arrow-left"></i> Back
        </button>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="vehicleOwnerName">Vehicle Owner</label>
            <input
              type="text"
              id="vehicleOwnerName"
              name="vehicleOwnerName"
              className="form-control"
              value={formData.vehicleOwnerName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="vehicleName">Vehicle Name</label>
            <input
              type="text"
              id="vehicleName"
              name="vehicleName"
              className="form-control"
              value={formData.vehicleName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="vehicleNumber">Vehicle Number</label>
            <input
              type="text"
              id="vehicleNumber"
              name="vehicleNumber"
              className="form-control"
              value={formData.vehicleNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="engineNumber">Engine Number</label>
            <input
              type="text"
              id="engineNumber"
              name="engineNumber"
              className="form-control"
              value={formData.engineNumber}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="chassisNumber">Chassis Number</label>
            <input
              type="text"
              id="chassisNumber"
              name="chassisNumber"
              className="form-control"
              value={formData.chassisNumber}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="rcNumber">RC Number</label>
            <input
              type="text"
              id="rcNumber"
              name="rcNumber"
              className="form-control"
              value={formData.rcNumber}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="financerCompany">Financer Company</label>
            <input
              type="text"
              id="financerCompany"
              name="financerCompany"
              className="form-control"
              value={formData.financerCompany}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="loanAmount">Loan Amount (₹)</label>
            <input
              type="number"
              id="loanAmount"
              name="loanAmount"
              className="form-control"
              value={formData.loanAmount}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="emiAmount">EMI Amount (₹)</label>
            <input
              type="number"
              id="emiAmount"
              name="emiAmount"
              className="form-control"
              value={formData.emiAmount}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="emiDate">EMI Date</label>
            <input
              type="date"
              id="emiDate"
              name="emiDate"
              className="form-control"
              value={formData.emiDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="insuranceCompanyName">Insurance Company</label>
            <input
              type="text"
              id="insuranceCompanyName"
              name="insuranceCompanyName"
              className="form-control"
              value={formData.insuranceCompanyName}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="insuranceActiveTillDate">Insurance Valid Till</label>
            <input
              type="date"
              id="insuranceActiveTillDate"
              name="insuranceActiveTillDate"
              className="form-control"
              value={formData.insuranceActiveTillDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="bengalPermitValidTillDate">Bengal Permit Valid Till</label>
            <input
              type="date"
              id="bengalPermitValidTillDate"
              name="bengalPermitValidTillDate"
              className="form-control"
              value={formData.bengalPermitValidTillDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="allIndiaPermitValidTillDate">All India Permit Valid Till</label>
            <input
              type="date"
              id="allIndiaPermitValidTillDate"
              name="allIndiaPermitValidTillDate"
              className="form-control"
              value={formData.allIndiaPermitValidTillDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="temporayPermitValidTillDate">Temporary Permit Valid Till</label>
            <input
              type="date"
              id="temporayPermitValidTillDate"
              name="temporayPermitValidTillDate"
              className="form-control"
              value={formData.temporayPermitValidTillDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="roadTaxPaidTillDate">Road Tax Paid Till</label>
            <input
              type="date"
              id="roadTaxPaidTillDate"
              name="roadTaxPaidTillDate"
              className="form-control"
              value={formData.roadTaxPaidTillDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="pollutionCertificateValidTillDate">Pollution Certificate Valid Till</label>
            <input
              type="date"
              id="pollutionCertificateValidTillDate"
              name="pollutionCertificateValidTillDate"
              className="form-control"
              value={formData.pollutionCertificateValidTillDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="fitnessCertificateValidTillDate">Fitness Certificate Valid Till</label>
            <input
              type="date"
              id="fitnessCertificateValidTillDate"
              name="fitnessCertificateValidTillDate"
              className="form-control"
              value={formData.fitnessCertificateValidTillDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Vehicle'}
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

export default CreateVehiclePage;