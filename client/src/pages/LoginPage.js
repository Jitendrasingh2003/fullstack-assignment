import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser, verifyOTP, resendOTP } from '../services/authService';
import LoginForm from '../components/Auth/LoginForm';
import OTPForm from '../components/Auth/OTPForm';
import { toast } from 'react-toastify';
import '../styles/auth.css';

const LoginPage = () => {
  const [step, setStep] = useState('login'); // login | otp
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpError, setOtpError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (emailValue) => {
    setLoading(true);
    try {
      const data = await loginUser(emailValue);
      setEmail(emailValue);
      setStep('otp');
      toast.success('OTP sent to your email!');
      // Show OTP in console for development
      if (data.otp) {
        console.log('Your OTP:', data.otp);
        toast.info(`Dev OTP: ${data.otp}`, { autoClose: 10000 });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (otp) => {
    setLoading(true);
    setOtpError('');
    try {
      const data = await verifyOTP(email, otp);
      login(data.user, data.token);
      toast.success('Login successful!');
      navigate('/');
    } catch (error) {
      setOtpError(error.response?.data?.message || 'Please enter a valid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    try {
      const data = await resendOTP(email);
      toast.success('OTP resent!');
      if (data.otp) {
        console.log('Resent OTP:', data.otp);
        toast.info(`Dev OTP: ${data.otp}`, { autoClose: 10000 });
      }
    } catch (error) {
      toast.error('Failed to resend OTP');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-bg" style={{
          background: 'linear-gradient(135deg, #f8d7c4 0%, #d4b8d8 30%, #a8c4e0 60%, #f0e6d6 100%)'
        }} />
        <div className="auth-card">
          <div style={{
            width: '100%', height: '100%',
            background: 'linear-gradient(180deg, #FF9A2E 0%, #E8640E 100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end',
            borderRadius: '24px', position: 'relative', overflow: 'hidden'
          }}>
            <div style={{
              fontSize: '120px', position: 'absolute', top: '20%', left: '50%',
              transform: 'translateX(-50%)', opacity: 0.9
            }}>🏃</div>
            <div className="auth-card-overlay">
              <h3>Uplist your<br/>product to market</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-container">
          <h1 className="auth-title">
            Login to your Productr Account
          </h1>
          {step === 'login' ? (
            <LoginForm onSubmit={handleLogin} loading={loading} />
          ) : (
            <OTPForm
              onSubmit={handleVerifyOTP}
              onResend={handleResendOTP}
              loading={loading}
              error={otpError}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
