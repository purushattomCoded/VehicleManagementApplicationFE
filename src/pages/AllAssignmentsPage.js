import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const AllAssignmentsPage = () => {
  const navigate = useNavigate();

  return (
    <div className="form-container">
      <div className="form-header">
        <h2 className="form-title">All Driver Assignments</h2>
        <button className="back-button" onClick={() => navigate('/DriverAssignment')}>
          <i className="fas fa-arrow-left"></i> Back
        </button>
      </div>
      
      <div className="vehicle-container" style={{ marginTop: '30px' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 40px',
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '15px',
          color: 'white',
          boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            padding: '20px',
            marginBottom: '25px',
            backdropFilter: 'blur(10px)'
          }}>
            <i className="fas fa-tools" style={{ 
              fontSize: '3rem',
              color: 'white'
            }}></i>
          </div>
          <h3 style={{
            fontSize: '1.8rem',
            fontWeight: 'bold',
            marginBottom: '15px',
            margin: 0
          }}>
            Feature Under Development
          </h3>
          <p style={{
            fontSize: '1rem',
            margin: 0,
            opacity: '0.8',
            marginBottom: '10px'
          }}>
            Engineer is working hard to bring you this feature. Stay tuned for updates!
          </p>
          <p style={{
            fontSize: '0.9rem',
            margin: 0,
            opacity: '0.7',
            fontStyle: 'italic'
          }}>
            Happy Transporting! 🚛
          </p>
        </div>
      </div>
    </div>
  );
};

export default AllAssignmentsPage;