// frontend/src/pages/Register.js
import React, { useState, useContext } from 'react'; // Add useContext to imports
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Register = ({ showMessage }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AppContext); // This will now work
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      showMessage('Passwords do not match!', 'error');
      return;
    }

    setLoading(true);
    
    try {
      await register(formData.name, formData.email, formData.password);
      showMessage('Registration successful!', 'success');
      navigate('/');
    } catch (error) {
      showMessage(error.response?.data?.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Register</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>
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
        <div className="form-group">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="form-input"
            required
          />
        </div>
        
        <div className="form-actions">
          <button
            type="submit"
            disabled={loading}
            className="form-button primary"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
          
          <div className="text-center">
            <span className="text-muted">Already have an account? </span>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="form-link"
            >
              Login
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Register;