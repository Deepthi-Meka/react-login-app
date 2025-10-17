import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ForgotPassword() {
  const [formData, setFormData] = useState({
    email: '',
    phoneNumber: '',
    securityQuestion: '',
    securityAnswer: ''
  });
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      // Verify email and phone
      if (formData.email && formData.phoneNumber) {
        setStep(2);
        setMessage('');
      } else {
        setMessage('Please fill in all fields');
      }
    } else if (step === 2) {
      // Verify security question
      if (formData.securityAnswer) {
        setMessage('Password reset link has been sent to your email.');
        setTimeout(() => {
          navigate('/');
        }, 3000);
      } else {
        setMessage('Please answer the security question');
      }
    }
  };

  return (
    <div className="form-container">
      <h2>Reset Password</h2>
      {message && (
        <div className={message.includes('sent') ? 'success-message' : 'error-message'}>
          {message}
        </div>
      )}
      
      {step === 1 ? (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="input-field"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="input-field"
              required
            />
          </div>
          <button type="submit" className="button">
            Next
          </button>
          <button 
            type="button" 
            className="button secondary-button"
            onClick={() => navigate('/')}
          >
            Back to Login
          </button>
        </form>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <select
              name="securityQuestion"
              value={formData.securityQuestion}
              onChange={handleChange}
              className="input-field"
              required
            >
              <option value="">Select a security question</option>
              <option value="pet">What was your first pet's name?</option>
              <option value="school">What was your first school's name?</option>
              <option value="city">In which city were you born?</option>
            </select>
          </div>
          <div className="form-group">
            <input
              type="text"
              name="securityAnswer"
              value={formData.securityAnswer}
              onChange={handleChange}
              placeholder="Your answer"
              className="input-field"
              required
            />
          </div>
          <button type="submit" className="button">
            Reset Password
          </button>
          <button 
            type="button" 
            className="button secondary-button"
            onClick={() => setStep(1)}
          >
            Back
          </button>
        </form>
      )}
    </div>
  );
}

export default ForgotPassword;