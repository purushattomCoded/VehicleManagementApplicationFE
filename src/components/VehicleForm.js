import React, { useState, useEffect } from 'react';
import { triggerpoint } from '../config';
import { createDailyVehicleInfo } from '../services/vehicleService';
import './VehicleForm.css';

// Add VehicleNumberDropdown component above VehicleForm
function VehicleNumberDropdown({ value, onChange }) {
  const [vehicleOptions, setVehicleOptions] = React.useState([]);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const [filter, setFilter] = React.useState('');
  const inputRef = React.useRef();
  const dropdownRef = React.useRef();

  React.useEffect(() => {
    fetch(`${triggerpoint}/vehicle/get-list-of-vehicleNumbers`)
      .then(res => res.json())
      .then(data => setVehicleOptions(data));
  }, []);

  React.useEffect(() => {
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

  return (
    <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'}}>
      <input
        ref={inputRef}
        className="vehicle-form-input"
        placeholder="Type or select Vehicle Number"
        value={filter || value}
        onChange={e => {
          setFilter(e.target.value);
          setDropdownOpen(true);
        }}
        onFocus={() => setDropdownOpen(true)}
        required
        style={{flex: 1, minWidth: '220px', maxWidth: '350px'}}
      />
      <button
        type="button"
        className="vehicle-form-submit-btn"
        style={{marginLeft: '8px', borderRadius: '50px', padding: '14px 32px', fontSize: '1.2rem', fontWeight: 700, marginTop: 0}}
        onClick={() => setDropdownOpen(o => !o)}
      >
        Show List
      </button>
      {dropdownOpen && (
        <div ref={dropdownRef} style={{position: 'absolute', zIndex: 10, background: '#fff', border: '1px solid #ccc', minWidth: '220px', maxWidth: '320px', width: '100%', maxHeight: '350px', overflowY: 'auto', top: '40px'}}>
          {vehicleOptions.filter(v => v.toLowerCase().includes((filter || '').toLowerCase())).map((v, idx) => (
            <div key={idx} style={{padding: '8px', cursor: 'pointer'}} onMouseDown={() => {
              onChange(v);
              setFilter('');
              setDropdownOpen(false);
            }}>{v}</div>
          ))}
          {vehicleOptions.filter(v => v.toLowerCase().includes((filter || '').toLowerCase())).length === 0 && (
            <div style={{padding: '8px', color: '#888'}}>No matches</div>
          )}
        </div>
      )}
    </div>
  );
}


const VehicleForm = ({ onCreated, navigate }) => {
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
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  const showNotification = (message, type) => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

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
        vehicleNumber: form.vehicleNumber,
        date: form.date,
        partsformaintanance: form.partsformaintanance,
        rechargeDTOS: form.rechargeDTOS,
      };
      await createDailyVehicleInfo(payload);
      showNotification('Vehicle Expense Is Submitted', 'success');
      onCreated && onCreated();
      
      // Reset form after successful submission
      setForm({
        vehicleNumber: '',
        date: '',
        partsformaintanance: [{ sparePartName: '', cost: '' }],
        rechargeDTOS: [{ rechargeEntityName: '', rechargeAmount: '' }],
      });
    } catch (err) {
      setError('Failed to create vehicle info');
      showNotification('Failed to submit vehicle expense', 'error');
    }
    setLoading(false);
  };

  return (
    <div className="vehicle-form-bg">
      <form className="vehicle-form-card" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2 className="form-title">Create Daily Expense Info for Vehicle</h2>
          {navigate && (
            <button type="button" className="back-button" onClick={() => navigate('/Reports')}>
              <i className="fas fa-arrow-left"></i> Back
            </button>
          )}
        </div>
        <div className="vehicle-form-section">
          <label className="vehicle-form-label">Vehicle Number</label>
          <VehicleNumberDropdown value={form.vehicleNumber} onChange={val => setForm(f => ({ ...f, vehicleNumber: val }))} />
        </div>
        <div className="vehicle-form-section">
          <label className="vehicle-form-label">Select the Date</label>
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
        <button type="submit" className="vehicle-form-submit-btn" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
        {error && <div className="vehicle-form-error">{error}</div>}
        
        {/* Notification Popup */}
        {notification.show && (
          <div className={`notification ${notification.type} show`} style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: notification.type === 'success' ? '#4CAF50' : '#f44336',
            color: 'white',
            padding: '15px 25px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '16px',
            fontWeight: '500',
            animation: 'slideIn 0.3s ease-out',
            maxWidth: '400px'
          }}>
            <i className={`fas ${notification.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
            <span>{notification.message}</span>
          </div>
        )}
      </form>
      
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default VehicleForm;
