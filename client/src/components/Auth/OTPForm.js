import React, { useState, useRef, useEffect } from 'react';

const OTPForm = ({ onSubmit, onResend, loading, error: externalError }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [resendTimer, setResendTimer] = useState(20);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (inputRefs.current[0]) inputRefs.current[0].focus();
  }, []);

  useEffect(() => {
    if (externalError) setError(externalError);
  }, [externalError]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;
    const newOtp = [...otp];
    pastedData.split('').forEach((char, i) => { if (i < 6) newOtp[i] = char; });
    setOtp(newOtp);
    const nextEmpty = newOtp.findIndex(v => !v);
    inputRefs.current[nextEmpty === -1 ? 5 : nextEmpty]?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter the complete 6-digit OTP');
      return;
    }
    onSubmit(otpString);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    setResendTimer(20);
    setError('');
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    onResend();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="otp-section">
        <label className="otp-label">Enter OTP</label>
        <div className="otp-inputs" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              maxLength={1}
              className={`otp-input ${error ? 'error' : ''} ${digit ? 'filled' : ''}`}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              id={`otp-input-${index}`}
            />
          ))}
        </div>
        {error && <p className="otp-error">{error}</p>}
      </div>

      <button type="submit" className="auth-btn" disabled={loading} id="otp-submit-btn">
        {loading ? 'Verifying...' : 'Enter your OTP'}
      </button>

      <p className="otp-resend">
        Didn't receive OTP ?{' '}
        {resendTimer > 0 ? (
          <span style={{ cursor: 'default', textDecoration: 'none' }}>Resend in {resendTimer}s</span>
        ) : (
          <span onClick={handleResend}>Resend</span>
        )}
      </p>
    </form>
  );
};

export default OTPForm;
