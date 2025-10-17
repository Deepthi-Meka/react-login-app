import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const validateForm = () => {
    // Relaxed validation: only require non-empty email and password
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (validateForm()) {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Accept any non-empty email and password (no format/length checks)
        if (formData.email.trim() !== '' && formData.password.trim() !== '') {
          console.log('Login successful!');
          setIsLoggedIn(true);
        } else {
          setErrors({ submit: 'Please enter email and password' });
        }
      } catch (error) {
        console.error('Submission error:', error);
        setErrors({ submit: 'Failed to submit form. Please try again.' });
      }
    }
    
    setIsSubmitting(false);
  };

  if (isLoggedIn) {
    return (
      <div className="welcome-container">
        <h2>Welcome to Project 1</h2>
        <p>You have successfully logged in.</p>
        <button 
          className="button"
          onClick={() => {
            setIsLoggedIn(false);
            setFormData({ email: '', password: '' });
            setErrors({});
          }}
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <h2>Login</h2>
      {/* Removed strict requirements block as requested */}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email address"
            className={`input-field ${errors.email ? 'error' : ''}`}
            disabled={isSubmitting}
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className={`input-field ${errors.password ? 'error' : ''}`}
            disabled={isSubmitting}
          />
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        {errors.submit && <div className="error-message">{errors.submit}</div>}

        <button 
          type="submit" 
          className="button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Logging in...' : 'Log In'}
        </button>
      </form>

      <div className="form-links">
        <a onClick={() => navigate('/forgot-password')} style={{cursor: 'pointer'}}>Forgot Password?</a>
        <span> | </span>
        <a onClick={() => navigate('/signup')} style={{cursor: 'pointer'}}>Sign Up</a>
      </div>
    </div>
  );
}

export default LoginForm;