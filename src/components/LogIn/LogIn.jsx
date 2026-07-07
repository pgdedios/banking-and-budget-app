import React, { useState } from 'react';
import './Login.css';
import azureLogo from '../../assets/images/blue-logo-azure-bank.svg'

function LogIn({ onLogin }) {

  // State for input fields and error handling
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Temporary demo credentials
  const DEMO_USERNAME = 'demo_user';
  const DEMO_PASSWORD = 'demo123';

  const handleSignIn = () => {
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setError('');
      onLogin(username);
    } else {
      setError('Invalid credentials. Please use the demo credentials provided below.');
    }
  };

  return (
    <div className="azure-login-page">
      <img className="login-logo" src={azureLogo} alt="" />
      <div className="login-container">
        <p className="welcome">Welcome!</p>
        <p className="welcome-p">Hello! Please enter your details.</p>

        <div className="demo-credentials-box">
          <p className="demo-title">Live Demo Credentials</p>
          <div className="demo-cred-item">
            <span className="demo-label">Username:</span>
            <code className="demo-value">{DEMO_USERNAME}</code>
          </div>
          <div className="demo-cred-item">
            <span className="demo-label">Password:</span>
            <code className="demo-value">{DEMO_PASSWORD}</code>
          </div>
        </div>

        <div className="input-div">
          <p className="username">Username</p>
          <input
            className="username-input"
            type="text"
            placeholder="Enter your Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-div">
          <p className="username">Password</p>
          <input
            className="username-input"
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button className="sign-in" onClick={handleSignIn}>Sign in</button>
      </div>
    </div>
  )
}

export default LogIn;
