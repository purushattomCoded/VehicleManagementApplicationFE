
import React, { useState } from 'react';
import { createDailyVehicleInfo } from '../services/vehicleService';
import './VehicleForm.css';

const VehicleForm = ({ onCreated }) => {
  const [form, setForm] = useState({
    vehicleName: '',
    vehicleNumber: '',
    date: '',
    partsformaintanance: [{ sparePartName: '', cost: '' }],
    rechargeDTOS: [{ rechargeEntityName: '', rechargeAmount: '' }],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleArrayChange = (arrayName, idx, field, value) => {
    const updated = form[arrayName].map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    setForm({ ...form, [arrayName]: updated });
  };

  const handleAddRow = (arrayName, emptyObj) => {
    setForm({ ...form, [arrayName]: [...form[arrayName], emptyObj] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload = {
        vehicleDTO: {
          vehicleName: form.vehicleName,
          vehicleNumber: form.vehicleNumber,
        },
        date: form.date,
        partsformaintanance: form.partsformaintanance,
        rechargeDTOS: form.rechargeDTOS,
      };
      await createDailyVehicleInfo(payload);
      onCreated && onCreated();
    } catch (err) {
      setError('Failed to create vehicle info');
    }
    setLoading(false);
  };

  return (
    <div className="vehicle-form-bg">
      <form className="vehicle-form-card" onSubmit={handleSubmit}>
        <h2>Create Daily Vehicle Info</h2>
        <div className="vehicle-form-section">
          <label className="vehicle-form-label">Vehicle Name</label>
          <input className="vehicle-form-input" name="vehicleName" placeholder="Vehicle Name" value={form.vehicleName} onChange={handleChange} required />
        </div>
        <div className="vehicle-form-section">
          <label className="vehicle-form-label">Vehicle Number</label>
          <input className="vehicle-form-input" name="vehicleNumber" placeholder="Vehicle Number" value={form.vehicleNumber} onChange={handleChange} required />
        </div>
        <div className="vehicle-form-section">
          <label className="vehicle-form-label">Date</label>
          <input className="vehicle-form-date" name="date" type="date" value={form.date} onChange={handleChange} required />
        </div>
        <div className="vehicle-form-section">
          <label className="vehicle-form-label">Parts for Maintenance</label>
          {form.partsformaintanance.map((part, idx) => (
            <div className="vehicle-form-row" key={idx}>
              <input className="vehicle-form-input" placeholder="Spare Part Name" value={part.sparePartName} onChange={e => handleArrayChange('partsformaintanance', idx, 'sparePartName', e.target.value)} required />
              <input className="vehicle-form-input" placeholder="Cost" type="number" value={part.cost} onChange={e => handleArrayChange('partsformaintanance', idx, 'cost', e.target.value)} required />
            </div>
          ))}
          <button type="button" className="vehicle-form-add-btn" onClick={() => handleAddRow('partsformaintanance', { sparePartName: '', cost: '' })}>Add Part</button>
        </div>
        <div className="vehicle-form-section">
          <label className="vehicle-form-label">Recharges</label>
          {form.rechargeDTOS.map((rec, idx) => (
            <div className="vehicle-form-row" key={idx}>
              <input className="vehicle-form-input" placeholder="Recharge Entity Name" value={rec.rechargeEntityName} onChange={e => handleArrayChange('rechargeDTOS', idx, 'rechargeEntityName', e.target.value)} required />
              <input className="vehicle-form-input" placeholder="Recharge Amount" type="number" value={rec.rechargeAmount} onChange={e => handleArrayChange('rechargeDTOS', idx, 'rechargeAmount', e.target.value)} required />
            </div>
          ))}
          <button type="button" className="vehicle-form-add-btn" onClick={() => handleAddRow('rechargeDTOS', { rechargeEntityName: '', rechargeAmount: '' })}>Add Recharge</button>
        </div>
        <button type="submit" className="vehicle-form-submit-btn" disabled={loading}>Submit</button>
        {error && <div className="vehicle-form-error">{error}</div>}
      </form>
    </div>
  );
};

export default VehicleForm;
