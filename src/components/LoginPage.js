import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validatePhoneNumber = (phone) => {
    // Must start with +254
    const phoneRegex = /^\+254\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Validate phone number format
    if (!phoneNumber) {
      setError('Phone number is required');
      setIsLoading(false);
      return;
    }

    if (!validatePhoneNumber(phoneNumber)) {
      setError('Phone number must start with +254 and be 13 digits long');
      setIsLoading(false);
      return;
    }

    // Simulate async login process
    try {
      // Add a small delay to simulate API call
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Attempt login
      const result = login(phoneNumber);
      
      if (result.success) {
        navigate('/main');
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center' 
    }}>
      <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
        <h1 style={{ 
          textAlign: 'center', 
          marginBottom: '30px', 
          color: '#333',
          fontSize: '28px'
        }}>
          Welcome Back
        </h1>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label htmlFor="phoneNumber" style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '500' 
            }}>
              Phone Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              className="input"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+254712345678"
              disabled={isLoading}
            />
            <small style={{ 
              display: 'block', 
              marginTop: '5px', 
              color: '#666',
              fontSize: '12px'
            }}>
              Demo: Use +254712345678 to login
            </small>
          </div>

          {error && (
            <div className="error" style={{ marginBottom: '20px' }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
