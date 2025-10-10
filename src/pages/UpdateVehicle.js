import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/VehicleForm.css';
import { triggerpoint } from '../config';
import vehicleService from '../services/vehicleService';

const UpdateVehicle = () => {
  const navigate = useNavigate();
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const inputRef = useRef();
  const dropdownRef = useRef();
  useEffect(() => {
    fetch(`${triggerpoint}/vehicle/get-list-of-vehicleNumbers`)
      .then(res => res.json())
      .then(data => setVehicleOptions(data));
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
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', marginBottom: '16px'}}>
        <input
          ref={inputRef}
          name="vehicleNumber"
          className="vehicle-form-input"
          placeholder="Type or select Vehicle Number"
          value={filter || vehicleNumber}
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
                setVehicleNumber(v);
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
