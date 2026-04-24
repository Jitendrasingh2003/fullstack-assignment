import React, { useState } from 'react';

const LoginForm = ({ onSubmit, loading }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Please enter your email or phone number');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email');
      return;
    }
    setError('');
    onSubmit(email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label className="auth-label">Email or Phone number</label>
      <input
        type="text"
        className={`auth-input ${error ? 'error' : ''}`}
        placeholder="Enter email or phone number"
        value={email}
        onChange={(e) => { setEmail(e.target.value); setError(''); }}
        id="login-email-input"
      />
      {error && <p className="auth-error-msg">{error}</p>}
      <button type="submit" className="auth-btn" disabled={loading} id="login-submit-btn">
        {loading ? 'Sending OTP...' : 'Login'}
      </button>
    </form>
  );
};

export default LoginForm;
