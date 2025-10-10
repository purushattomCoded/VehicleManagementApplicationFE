import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const UpdateDriverAssignmentPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)', padding: '20px'}}>
      <div className="form-container">
        <div className="form-header">
          <h2 className="form-title">Update Driver Assignment</h2>
          <button className="back-button" onClick={() => navigate('/DriverAssignment')}>
            <i className="fas fa-arrow-left"></i> Back
          </button>
        </div>
        
        <div className="vehicle-container" style={{ 
          marginTop: '30px', 
          textAlign: 'center',
          padding: '60px 40px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '20px',
          color: 'white',
          boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
        }}>
          <div style={{ marginBottom: '30px' }}>
            <i className="fas fa-tools" style={{ 
              fontSize: '4rem', 
              marginBottom: '20px', 
              color: '#fff',
              opacity: '0.9'
            }}></i>
          </div>
          
          <h2 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '700',
            marginBottom: '20px',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            Feature Under Development
          </h2>
          
          <p style={{ 
            fontSize: '1.2rem', 
            fontWeight: '500',
            marginBottom: '10px',
            opacity: '0.95'
          }}>
            This feature is under development, Wait until Feature get developed
          </p>
          
          <p style={{ 
            fontSize: '1.4rem', 
            fontWeight: '600',
            marginTop: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}>
            Happy Transporting 
            <span style={{ fontSize: '1.6rem' }}>😊</span>
          </p>
          
          <div style={{ 
            marginTop: '40px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '15px',
            backdropFilter: 'blur(10px)'
          }}>
            <p style={{ 
              fontSize: '1rem',
              margin: 0,
              opacity: '0.8'
            }}>
              Engineer is working hard to bring you this feature. Stay tuned for updates!
            </p>
            <p style={{
              fontSize: '0.9rem',
              margin: 0,
              opacity: '0.7',
              fontStyle: 'italic',
              marginTop: '10px'
            }}>
              Happy Transporting! 🚛
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateDriverAssignmentPage;