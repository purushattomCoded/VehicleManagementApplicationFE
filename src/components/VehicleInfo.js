// Version V.1.2 snapshot of VehicleInfo.js

import React, { useState } from 'react';
import { getVehicleInfoByDate } from '../services/vehicleService';
import './VehicleInfo.css';
import { triggerpoint } from '../config';

const VehicleInfo = ({ navigate }) => {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const inputRef = React.useRef();
  const dropdownRef = React.useRef();
  const [date, setDate] = useState('');
  const [info, setInfo] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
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
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await getVehicleInfoByDate(vehicleNumber, date);
      setInfo(res.data);
    } catch (err) {
      setError('Failed to fetch vehicle info');
      setInfo(null);
    }
    setLoading(false);
  };

  return (
    <div className="vehicle-form-bg">
      <div className="vehicle-form-card">
        <div className="form-header">
          <h2 className="form-title">View Vehicle Info</h2>
          {navigate && (
            <button type="button" className="back-button" onClick={() => navigate('/Reports')}>
              <i className="fas fa-arrow-left"></i> Back
            </button>
          )}
        </div>
        <form onSubmit={handleSubmit}>
          <div className="vehicle-form-section">
            <label className="vehicle-form-label">Vehicle Number</label>
            <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'}}>
              <input
                ref={inputRef}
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
          </div>
          <div className="vehicle-form-section">
            <label className="vehicle-form-label">Date</label>
            <input className="vehicle-form-date" type="date" value={date} onChange={e => setDate(e.target.value)} required />
          </div>
          <button type="submit" className="vehicle-form-submit-btn" disabled={loading}>Get Vehicle Info</button>
        </form>
        {error && <div className="vehicle-form-error">{error}</div>}
        {loading && (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading vehicle information...</p>
          </div>
        )}
        {info && !loading && (
          <div className="vehicle-container" style={{ marginTop: 30 }}>
            <div className="vehicle-header">
              <h2 className="vehicle-title">Vehicle Information</h2>
            </div>
            <div className="vehicle-info-summary">
              <div className="info-badge">
                <i className="fas fa-car"></i>
                <span>{info.vehicleName}</span>
              </div>
              <div className="info-badge date-range-badge">
                <i className="fas fa-calendar-alt"></i>
                <span>{info.date}</span>
              </div>
            </div>
            <div className="expense-sections">
              <div className="expense-section">
                <h3 className="section-title">
                  <i className="fas fa-gas-pump"></i>
                  Recharges
                </h3>
                <div className="expense-list">
                  {info.rechargeDTOList.map((rec, idx) => (
                    <div className="expense-item" key={idx}>
                      <span className="expense-name">{rec.rechargeEntityName}</span>
                      <span className="expense-amount">₹{rec.rechargeAmount.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="expense-item total-row">
                    <span className="expense-name">Total</span>
                    <span className="expense-amount">₹{info.totalRechargeCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="expense-section">
                <h3 className="section-title">
                  <i className="fas fa-tools"></i>
                  Maintenance
                </h3>
                <div className="expense-list">
                  {info.partsDTOList.map((part, idx) => (
                    <div className="expense-item" key={idx}>
                      <span className="expense-name">{part.sparePartName}</span>
                      <span className="expense-amount">₹{part.cost.toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="expense-item total-row">
                    <span className="expense-name">Total</span>
                    <span className="expense-amount">₹{info.totalMaintanceCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="summary-cards">
              <div className="summary-card">
                <div className="summary-card-icon">
                  <i className="fas fa-gas-pump"></i>
                </div>
                <h3 className="summary-card-title">Total Recharge Cost</h3>
                <p className="summary-card-value">₹{info.totalRechargeCost.toLocaleString()}</p>
              </div>
              <div className="summary-card">
                <div className="summary-card-icon">
                  <i className="fas fa-tools"></i>
                </div>
                <h3 className="summary-card-title">Total Maintenance Cost</h3>
                <p className="summary-card-value">₹{info.totalMaintanceCost.toLocaleString()}</p>
              </div>
              <div className="summary-card">
                <div className="summary-card-icon">
                  <i className="fas fa-calculator"></i>
                </div>
                <h3 className="summary-card-title">Total Expenses</h3>
                <p className="summary-card-value">₹{(info.totalRechargeCost + info.totalMaintanceCost).toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default VehicleInfo;
