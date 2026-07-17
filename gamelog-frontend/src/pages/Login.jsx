import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [mode, setMode] = useState('login'); // 🌟 Toggles between 'login' and 'verify'
  const [formData, setFormData] = useState({ username: '', password: '', email: '', otp: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // -------------------------------------------------------------------
  // LOGIN LOGIC
  // -------------------------------------------------------------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Logging in...' });

    try {
      const response = await axios.post('http://localhost:8080/api/users/login', {
        username: formData.username,
        password: formData.password
      });

      localStorage.setItem('user', JSON.stringify(response.data));
      setStatus({ type: 'success', message: 'Login successful! Redirecting...' });

      setTimeout(() => {
        window.location.href = '/';
      }, 1500);

    } catch (error) {
      // 🌟 Cleanly extract the Java error string
      const errorMessage = typeof error.response?.data === 'string'
        ? error.response.data
        : 'Login failed. Please check your credentials.';

      setStatus({ type: 'error', message: errorMessage });

      // If they are locked out, automatically prompt them to switch to verify mode
      if (error.response?.status === 403) {
         setTimeout(() => setMode('verify'), 2500);
      }
    }
  };

  // -------------------------------------------------------------------
  // VERIFY OTP LOGIC (New Fallback!)
  // -------------------------------------------------------------------
  const handleVerify = async (e) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Verifying code...' });

    try {
      const response = await axios.post('http://localhost:8080/api/users/verify', {
        email: formData.email,
        otp: formData.otp
      });

      setStatus({ type: 'success', message: 'Email verified! You can now log in.' });

      // Switch back to login mode smoothly
      setTimeout(() => {
        setMode('login');
        setStatus({ type: '', message: '' });
      }, 2000);

    } catch (error) {
      const errorMessage = typeof error.response?.data === 'string'
        ? error.response.data
        : 'Invalid verification code.';
      setStatus({ type: 'error', message: errorMessage });
    }
  };

  const inputStyle = {
    width: '100%', padding: '12px', backgroundColor: '#212833', border: '1px solid #2c323d',
    borderRadius: '4px', color: 'white', fontSize: '1rem', marginBottom: '15px', outline: 'none'
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '60px' }}>

      <h1 style={{ fontWeight: 'normal', fontSize: '2.5rem', marginBottom: '30px', color: '#e0e0e0' }}>
        {mode === 'login' ? 'Welcome back' : 'Verify Account'}
      </h1>

      <div style={{ width: '100%', maxWidth: '450px' }}>

        {/* Dynamic Status Message */}
        {status.message && (
          <div style={{
            marginBottom: '15px', padding: '10px', borderRadius: '4px',
            backgroundColor: status.type === 'success' ? '#1db95422' : '#db275622',
            color: status.type === 'success' ? '#1db954' : '#db2756',
            border: `1px solid ${status.type === 'success' ? '#1db954' : '#db2756'}`,
            textAlign: 'center', lineHeight: '1.5'
          }}>
            {status.message}
          </div>
        )}

        {/* 🌟 FORM: LOGIN */}
        {mode === 'login' && (
          <form onSubmit={handleLogin}>
            <input type="text" name="username" placeholder="Username" style={inputStyle} onChange={handleChange} required />
            <input type="password" name="password" placeholder="Password" style={inputStyle} onChange={handleChange} required />

            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', color: '#888', fontSize: '0.9rem' }}>
              <input type="checkbox" id="remember" style={{ marginRight: '10px', accentColor: '#db2756' }} />
              <label htmlFor="remember">Remember me</label>
            </div>

            <button type="submit" disabled={status.type === 'loading'} style={buttonStyle(status.type)}>
              {status.type === 'loading' ? 'Authenticating...' : 'Log In'}
            </button>
          </form>
        )}

        {/* 🌟 FORM: VERIFY OTP (Fallback if they closed the register page) */}
        {mode === 'verify' && (
          <form onSubmit={handleVerify} style={{ backgroundColor: '#181b22', padding: '20px', borderRadius: '8px', border: '1px solid #2c323d' }}>
            <p style={{ color: '#ccc', textAlign: 'center', marginBottom: '15px' }}>Enter the email you registered with and the 6-digit code we sent you.</p>
            <input type="email" name="email" placeholder="Email Address" style={inputStyle} onChange={handleChange} required />
            <input type="text" name="otp" placeholder="6-Digit OTP" maxLength="6" style={{...inputStyle, textAlign: 'center', fontSize: '1.5rem', letterSpacing: '5px', fontWeight: 'bold'}} onChange={handleChange} required />

            <button type="submit" disabled={status.type === 'loading'} style={buttonStyle(status.type)}>
              {status.type === 'loading' ? 'Verifying...' : 'Verify Code'}
            </button>
          </form>
        )}

        {/* Navigation Links */}
        <div style={{ textAlign: 'center', color: '#ffffff', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '15px' }}>
          {mode === 'login' ? (
            <>
              <span>New User? <Link to="/register" style={{ color: '#ffffff' }}>Sign up here</Link></span>
              <span style={{ cursor: 'pointer', color: '#888' }} onClick={() => { setMode('verify'); setStatus({type: '', message: ''}); }}>Have a verification code? Verify here</span>
            </>
          ) : (
            <span style={{ cursor: 'pointer', color: '#888' }} onClick={() => { setMode('login'); setStatus({type: '', message: ''}); }}>← Back to Login</span>
          )}
        </div>

      </div>
    </div>
  );
}

const buttonStyle = (type) => ({
  width: '100%', padding: '12px', backgroundColor: '#db2756', color: 'white', border: 'none',
  borderRadius: '4px', fontSize: '1rem', cursor: type === 'loading' ? 'wait' : 'pointer',
  fontWeight: '500', marginBottom: '10px', opacity: type === 'loading' ? 0.7 : 1
});

export default Login;