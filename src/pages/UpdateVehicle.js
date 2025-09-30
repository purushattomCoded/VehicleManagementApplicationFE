import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/VehicleForm.css';
import vehicleService from '../services/vehicleService';

const UpdateVehicle = () => {
  const navigate = useNavigate();
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [form, setForm] = useState({ model: '', owner: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await vehicleService.getVehicleByNumber(vehicleNumber);
      setForm({ model: data.model, owner: data.owner, type: data.type });
    } catch {
      setError('Vehicle not found.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await vehicleService.updateVehicle(vehicleNumber, form);
      navigate(-1);
    } catch {
      setError('Failed to update vehicle.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vehicle-form-container">
      <h2>Update Vehicle Info</h2>
      <input name="vehicleNumber" placeholder="Vehicle Number" value={vehicleNumber} onChange={e => setVehicleNumber(e.target.value)} />
      <button onClick={handleSearch} disabled={loading}>Search</button>
      {form.model && (
        <form className="vehicle-form" onSubmit={handleUpdate}>
          <input name="model" placeholder="Model" value={form.model} onChange={handleChange} required />
          <input name="owner" placeholder="Owner" value={form.owner} onChange={handleChange} required />
          <input name="type" placeholder="Type" value={form.type} onChange={handleChange} required />
          <button type="submit" disabled={loading}>{loading ? 'Updating...' : 'Update Vehicle'}</button>
        </form>
      )}
      {error && <div className="error-message">{error}</div>}
      <button className="back-button" onClick={() => navigate(-1)}>
        <i className="fas fa-arrow-left"></i> Back
      </button>
    </div>
  );
};

export default UpdateVehicle;
