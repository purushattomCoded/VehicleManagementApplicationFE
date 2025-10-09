import React, { useState } from 'react';
import { triggerpoint } from '../config';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CreateVehicle.css';

const CreateVehicle = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    vehicleName: '',
    vehicleNumber: '',
    vehicleOwnerName: '',
    engineNumber: '',
    chasisNumber: '',
    rcNumber: '',
    financerCompany: '',
    loanAmount: '',
    emiAmount: '',
    emiDate: '',
    insuranceCompanyName: '',
    insuranceActiveTillDate: ''
  });

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? 
      (e.target.value === '' ? '' : Number(e.target.value)) : 
      e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
  await axios.post(`${triggerpoint}/vehicle/create-vehicle`, form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create vehicle');
    }
    setLoading(false);
  };

  return (
    <div className="create-vehicle-page">
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">Create New Vehicle</h2>
          <button className="back-button" onClick={() => navigate('/')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Vehicle Name</label>
              <input
                type="text"
                name="vehicleName"
                className="form-control"
                value={form.vehicleName}
                onChange={handleChange}
                required
                placeholder="e.g., Tata LPT"
              />
            </div>

            <div className="form-group">
              <label>Vehicle Number</label>
              <input
                type="text"
                name="vehicleNumber"
                className="form-control"
                value={form.vehicleNumber}
                onChange={handleChange}
                required
                placeholder="e.g., WB01AB1116"
              />
            </div>

            <div className="form-group">
              <label>Owner Name</label>
              <input
                type="text"
                name="vehicleOwnerName"
                className="form-control"
                value={form.vehicleOwnerName}
                onChange={handleChange}
                required
                placeholder="e.g., John Doe"
              />
            </div>

            <div className="form-group">
              <label>Engine Number</label>
              <input
                type="text"
                name="engineNumber"
                className="form-control"
                value={form.engineNumber}
                onChange={handleChange}
                required
                placeholder="e.g., ENG123456789"
              />
            </div>

            <div className="form-group">
              <label>Chasis Number</label>
              <input
                type="text"
                name="chasisNumber"
                className="form-control"
                value={form.chasisNumber}
                onChange={handleChange}
                required
                placeholder="e.g., CHS987654321"
              />
            </div>

            <div className="form-group">
              <label>RC Number</label>
              <input
                type="text"
                name="rcNumber"
                className="form-control"
                value={form.rcNumber}
                onChange={handleChange}
                required
                placeholder="e.g., RC2025XYZ123"
              />
            </div>

            <div className="form-group">
              <label>Financer Company</label>
              <input
                type="text"
                name="financerCompany"
                className="form-control"
                value={form.financerCompany}
                onChange={handleChange}
                required
                placeholder="e.g., HDFC Bank"
              />
            </div>

            <div className="form-group">
              <label>Loan Amount</label>
              <input
                type="number"
                name="loanAmount"
                className="form-control"
                value={form.loanAmount}
                onChange={handleChange}
                required
                placeholder="e.g., 1500000"
              />
            </div>

            <div className="form-group">
              <label>EMI Amount</label>
              <input
                type="number"
                name="emiAmount"
                className="form-control"
                value={form.emiAmount}
                onChange={handleChange}
                required
                placeholder="e.g., 25000"
              />
            </div>

            <div className="form-group">
              <label>EMI Date</label>
              <input
                type="date"
                name="emiDate"
                className="form-control"
                value={form.emiDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Insurance Company</label>
              <input
                type="text"
                name="insuranceCompanyName"
                className="form-control"
                value={form.insuranceCompanyName}
                onChange={handleChange}
                required
                placeholder="e.g., ICICI Lombard"
              />
            </div>

            <div className="form-group">
              <label>Insurance Valid Till</label>
              <input
                type="date"
                name="insuranceActiveTillDate"
                className="form-control"
                value={form.insuranceActiveTillDate}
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
          
          {error && <div className="form-error">{error}</div>}
        </form>
      </div>
    </div>
  );
};

    insuranceCompanyName: '',
    insuranceActiveTillDate: ''
  });

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? 
      (e.target.value === '' ? '' : Number(e.target.value)) : 
      e.target.value;
    setForm({ ...form, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
  await axios.post(`${triggerpoint}/vehicle/create-vehicle`, form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create vehicle');
    }
    setLoading(false);
  };

  return (
    <div className="vehicle-form-bg">
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">Create New Vehicle</h2>
          <button className="back-button" onClick={() => navigate('/')}>
            <i className="fas fa-arrow-left"></i> Back to Home
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Vehicle Name</label>
              <input
                type="text"
                name="vehicleName"
                className="form-control"
                value={form.vehicleName}
                onChange={handleChange}
                required
                placeholder="e.g., Tata LPT"
              />
            </div>

            <div className="form-group">
              <label>Vehicle Number</label>
              <input
                type="text"
                name="vehicleNumber"
                className="form-control"
                value={form.vehicleNumber}
                onChange={handleChange}
                required
                placeholder="e.g., WB01AB1116"
              />
            </div>

            <div className="form-group">
              <label>Owner Name</label>
              <input
                type="text"
                name="vehicleOwnerName"
                className="form-control"
                value={form.vehicleOwnerName}
                onChange={handleChange}
                required
                placeholder="e.g., John Doe"
              />
            </div>

            <div className="form-group">
              <label>Engine Number</label>
              <input
                type="text"
                name="engineNumber"
                className="form-control"
                value={form.engineNumber}
                onChange={handleChange}
                required
                placeholder="e.g., ENG123456789"
              />
            </div>

            <div className="form-group">
              <label>Chasis Number</label>
              <input
                type="text"
                name="chasisNumber"
                className="form-control"
                value={form.chasisNumber}
                onChange={handleChange}
                required
                placeholder="e.g., CHS987654321"
              />
            </div>

            <div className="form-group">
              <label>RC Number</label>
              <input
                type="text"
                name="rcNumber"
                className="form-control"
                value={form.rcNumber}
                onChange={handleChange}
                required
                placeholder="e.g., RC2025XYZ123"
              />
            </div>

            <div className="form-group">
              <label>Financer Company</label>
              <input
                type="text"
                name="financerCompany"
                className="form-control"
                value={form.financerCompany}
                onChange={handleChange}
                required
                placeholder="e.g., HDFC Bank"
              />
            </div>

            <div className="form-group">
              <label>Loan Amount</label>
              <input
                type="number"
                name="loanAmount"
                className="form-control"
                value={form.loanAmount}
                onChange={handleChange}
                required
                placeholder="e.g., 1500000"
              />
            </div>

            <div className="form-group">
              <label>EMI Amount</label>
              <input
                type="number"
                name="emiAmount"
                className="form-control"
                value={form.emiAmount}
                onChange={handleChange}
                required
                placeholder="e.g., 25000"
              />
            </div>

            <div className="form-group">
              <label>EMI Date</label>
              <input
                type="date"
                name="emiDate"
                className="form-control"
                value={form.emiDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Insurance Company</label>
              <input
                type="text"
                name="insuranceCompanyName"
                className="form-control"
                value={form.insuranceCompanyName}
                onChange={handleChange}
                required
                placeholder="e.g., ICICI Lombard"
              />
            </div>

            <div className="form-group">
              <label>Insurance Valid Till</label>
              <input
                type="date"
                name="insuranceActiveTillDate"
                className="form-control"
                value={form.insuranceActiveTillDate}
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
          
          {error && <div className="form-error">{error}</div>}
        </form>
      </div>
    </div>
  );
};

export default CreateVehicle;