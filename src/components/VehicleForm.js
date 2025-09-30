
import React, { useState } from 'react';
import { createDailyVehicleInfo } from '../services/vehicleService';
import './VehicleForm.css';

const VehicleForm = ({ onCreated }) => {
  const [form, setForm] = useState({
    vehicleNumber: '',
    date: '',
    partsformaintanance: [{ sparePartName: '', cost: '' }],
    rechargeDTOS: [{ rechargeEntityName: '', rechargeAmount: '' }],
  });

  const handleDeleteRow = (arrayName, idx) => {
    if (form[arrayName].length > 1) {
      const updated = form[arrayName].filter((_, i) => i !== idx);
      setForm({ ...form, [arrayName]: updated });
    }
  };

  const canDeleteRow = (arrayName, idx) => {
    if (arrayName === 'partsformaintanance') {
      return form[arrayName].length > 1 && 
             form[arrayName][idx].sparePartName !== '' && 
             form[arrayName][idx].cost !== '';
    } else if (arrayName === 'rechargeDTOS') {
      return form[arrayName].length > 1 && 
             form[arrayName][idx].rechargeEntityName !== '' && 
             form[arrayName][idx].rechargeAmount !== '';
    }
    return false;
  };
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
              <button
                type="button"
                className="vehicle-form-delete-btn"
                onClick={() => handleDeleteRow('partsformaintanance', idx)}
                disabled={!canDeleteRow('partsformaintanance', idx)}
              >
                <i className="fas fa-trash"></i>
              </button>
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
              <button
                type="button"
                className="vehicle-form-delete-btn"
                onClick={() => handleDeleteRow('rechargeDTOS', idx)}
                disabled={!canDeleteRow('rechargeDTOS', idx)}
              >
                <i className="fas fa-trash"></i>
              </button>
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
