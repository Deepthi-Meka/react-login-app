import React, { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your login logic here
    console.log('Login attempted with:', formData);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Our App</h1>
      </header>
      
      <main className="main-content">
        <div className="form-container">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Username"
                className="input-field"
                required
              />
            </div>

            <div className="form-group">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Password"
                className="input-field"
                required
              />
            </div>

            <button type="submit" className="button">
              Log In
            </button>
          </form>

          <div className="form-links">
            <a href="#forgot-password">Forgot Password?</a>
            <span> | </span>
            <a href="#signup">Sign Up</a>
          </div>
        </div>
      </main>

      <footer>
        <p>&copy; 2025 Your App Name. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;