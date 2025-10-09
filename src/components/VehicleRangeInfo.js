// Version V.1.4 snapshot of VehicleRangeInfo.js

import React, { useState } from 'react';
import { getVehicleInfoByDateRange } from '../services/vehicleService';
import './VehicleRangeInfo.css';
import { triggerpoint } from '../config';

const VehicleRangeInfo = ({ navigate }) => {
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [vehicleOptions, setVehicleOptions] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [filter, setFilter] = useState('');
  const inputRef = React.useRef();
  const dropdownRef = React.useRef();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [infoList, setInfoList] = useState([]);
  const [totalRecharge, setTotalRecharge] = useState(0);
  const [totalMaintenance, setTotalMaintenance] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [expandedDate, setExpandedDate] = useState(null);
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
      const res = await getVehicleInfoByDateRange(vehicleNumber, startDate, endDate);
      setInfoList(res.data);
      let rechargeSum = 0;
      let maintenanceSum = 0;
      res.data.forEach(day => {
        rechargeSum += day.totalRechargeCost;
        maintenanceSum += day.totalMaintanceCost;
      });
      setTotalRecharge(rechargeSum);
      setTotalMaintenance(maintenanceSum);
    } catch (err) {
      setError('Failed to fetch vehicle info');
      setInfoList([]);
      setTotalRecharge(0);
      setTotalMaintenance(0);
    }
    setLoading(false);
  };

  // Format date for table display
  const formatDateForTable = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="range-bg">
      <div className="range-card">
        <div className="range-header">
          <h2 className="range-title">Vehicle Information by Date Range</h2>
          {navigate && (
            <button type="button" className="back-button" onClick={() => navigate('/Reports')}>
              <i className="fas fa-arrow-left"></i> Back
            </button>
          )}
        </div>
        <form className="vehicle-range-form" onSubmit={handleSubmit}>
          <div className="vehicle-form-section">
            <label className="vehicle-form-label">Vehicle Number</label>
            <div style={{position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'}}>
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
                style={{marginRight: '8px'}}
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
                <div ref={dropdownRef} className="vehicle-dropdown-list" style={{position: 'absolute', zIndex: 10, minWidth: '220px', maxWidth: '320px', width: '100%', maxHeight: '350px', overflowY: 'auto', top: '40px', left: '50%', transform: 'translateX(-50%)'}}>
                  {vehicleOptions.filter(v => v.toLowerCase().includes((filter || '').toLowerCase())).map((v, idx) => (
                    <div key={idx} className="vehicle-dropdown-item" onMouseDown={() => {
                      setVehicleNumber(v);
                      setFilter('');
                      setDropdownOpen(false);
                    }}>{v}</div>
                  ))}
                  {vehicleOptions.filter(v => v.toLowerCase().includes((filter || '').toLowerCase())).length === 0 && (
                    <div className="vehicle-dropdown-item" style={{color: '#888'}}>No matches</div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="vehicle-form-section">
            <label className="vehicle-form-label">Start Date</label>
            <input className="vehicle-form-date" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} required />
          </div>
          <div className="vehicle-form-section">
            <label className="vehicle-form-label">End Date</label>
            <input className="vehicle-form-date" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} required />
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
        {infoList.length > 0 && !loading && (
          <>
            <div className="range-info-summary">
              <div className="info-badge">
                <i className="fas fa-car"></i>
                <span>{vehicleNumber}</span>
              </div>
              <div className="info-badge date-range-badge">
                <i className="fas fa-calendar-alt"></i>
                <span>{startDate && endDate ? `${formatDateForTable(startDate)} - ${formatDateForTable(endDate)}` : ''}</span>
              </div>
            </div>
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th width="50"></th>
                    <th>Date</th>
                    <th>Total Recharge Cost</th>
                    <th>Total Maintenance Cost</th>
                    <th>Total Expenses</th>
                  </tr>
                </thead>
                <tbody>
                  {infoList.map((day, idx) => (
                    <React.Fragment key={day.date}>
                      <tr>
                        <td>
                          <button
                            className={`expand-btn${expandedDate === day.date ? ' expanded' : ''}`}
                            onClick={() => setExpandedDate(expandedDate === day.date ? null : day.date)}
                            type="button"
                          >
                            <i className="fas fa-chevron-down"></i>
                          </button>
                        </td>
                        <td>{formatDateForTable(day.date)}</td>
                        <td className="amount">₹{day.totalRechargeCost.toLocaleString()}</td>
                        <td className="amount">₹{day.totalMaintanceCost.toLocaleString()}</td>
                        <td className="amount">₹{(day.totalRechargeCost + day.totalMaintanceCost).toLocaleString()}</td>
                      </tr>
                      <tr className={`expandable-row${expandedDate === day.date ? ' show' : ''}`}>
                        <td colSpan="5">
                          <div className="expandable-content">
                            <div className="vehicle-container" style={{ marginTop: 0 }}>
                              <div className="vehicle-header">
                                <h2 className="vehicle-title">Vehicle Information</h2>
                              </div>
                              <div className="vehicle-info-summary">
                                <div className="info-badge">
                                  <i className="fas fa-car"></i>
                                  <span>{day.vehicleName}</span>
                                </div>
                                <div className="info-badge date-range-badge">
                                  <i className="fas fa-calendar-alt"></i>
                                  <span>{day.date}</span>
                                </div>
                              </div>
                              <div className="expense-sections">
                                <div className="expense-section">
                                  <h3 className="section-title">
                                    <i className="fas fa-gas-pump"></i>
                                    Recharges
                                  </h3>
                                  <div className="expense-list">
                                    {day.rechargeDTOList.map((rec, i) => (
                                      <div key={i} className="expense-item">
                                        <span className="expense-name">{rec.rechargeEntityName}</span>
                                        <span className="expense-amount">₹{rec.rechargeAmount.toLocaleString()}</span>
                                      </div>
                                    ))}
                                    <div className="expense-item total-row">
                                      <span className="expense-name">Total</span>
                                      <span className="expense-amount">₹{day.totalRechargeCost.toLocaleString()}</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="expense-section">
                                  <h3 className="section-title">
                                    <i className="fas fa-tools"></i>
                                    Maintenance
                                  </h3>
                                  <div className="expense-list">
                                    {day.partsDTOList.map((part, i) => (
                                      <div key={i} className="expense-item">
                                        <span className="expense-name">{part.sparePartName}</span>
                                        <span className="expense-amount">₹{part.cost.toLocaleString()}</span>
                                      </div>
                                    ))}
                                    <div className="expense-item total-row">
                                      <span className="expense-name">Total</span>
                                      <span className="expense-amount">₹{day.totalMaintanceCost.toLocaleString()}</span>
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
                                  <p className="summary-card-value">₹{day.totalRechargeCost.toLocaleString()}</p>
                                </div>
                                <div className="summary-card">
                                  <div className="summary-card-icon">
                                    <i className="fas fa-tools"></i>
                                  </div>
                                  <h3 className="summary-card-title">Total Maintenance Cost</h3>
                                  <p className="summary-card-value">₹{day.totalMaintanceCost.toLocaleString()}</p>
                                </div>
                                <div className="summary-card">
                                  <div className="summary-card-icon">
                                    <i className="fas fa-calculator"></i>
                                  </div>
                                  <h3 className="summary-card-title">Total Expenses</h3>
                                  <p className="summary-card-value">₹{(day.totalRechargeCost + day.totalMaintanceCost).toLocaleString()}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="summary-cards">
              <div className="summary-card">
                <div className="summary-card-icon">
                  <i className="fas fa-gas-pump"></i>
                </div>
                <h3 className="summary-card-title">Total Recharge Cost</h3>
                <p className="summary-card-value">₹{totalRecharge.toLocaleString()}</p>
              </div>
              <div className="summary-card">
                <div className="summary-card-icon">
                  <i className="fas fa-tools"></i>
                </div>
                <h3 className="summary-card-title">Total Maintenance Cost</h3>
                <p className="summary-card-value">₹{totalMaintenance.toLocaleString()}</p>
              </div>
              <div className="summary-card">
                <div className="summary-card-icon">
                  <i className="fas fa-calculator"></i>
                </div>
                <h3 className="summary-card-title">Total Expenses</h3>
                <p className="summary-card-value">₹{(totalRecharge + totalMaintenance).toLocaleString()}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VehicleRangeInfo;
