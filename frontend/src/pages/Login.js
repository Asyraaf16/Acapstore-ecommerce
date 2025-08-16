// frontend/src/pages/Login.js
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';


const Login = ({ showMessage }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AppContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await login(formData.email, formData.password);
      showMessage('Login successful!', 'success');
      navigate('/');
    } catch (error) {
      showMessage(error.response?.data?.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Login</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>
        <p className="form-helper">Admin: admin@ecommerce.com / admin123</p>
        
        <div className="form-actions">
          <button
            type="submit"
            disabled={loading}
            className="form-button primary"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
          
          <div className="text-center">
            <span className="text-muted">Don't have an account? </span>
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="form-link"
            >
              Register
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;