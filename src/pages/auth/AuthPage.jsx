import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import logoImage from '@/assets/logo.png'
import loginIllustration from '@/assets/loginImage.jpg'
import LoginView from './components/LoginView'
import ForgotPasswordView from './components/ForgotPasswordView'
import OtpVerificationView from './components/OtpVerificationView'
import ResetPasswordView from './components/ResetPasswordView'

export default function AuthPage({ store, toast }) {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // auth | forgot | otp | reset
  const [authFlow, setAuthFlow] = useState('auth')
  const [forgotEmail, setForgotEmail] = useState('')
  const [otpValue, setOtpValue] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    const result = store.login(loginEmail, loginPassword)
    if (result.success) {
      const successMessage = loginEmail.toLowerCase() === 'admin@demo.com'
        ? 'Logged in as Admin User'
        : 'Welcome back!'
      toast.success(successMessage)
      navigate('/dashboard')
    } else {
      setError(result.error)
    }
  }

  const handleDemoLogin = () => {
    setLoginEmail('admin@demo.com')
    setLoginPassword('demo123')
    setTimeout(() => {
      const result = store.login('admin@demo.com', 'demo123')
      if (result.success) {
        toast.success('Logged in as Admin User')
        navigate('/dashboard')
      }
    }, 300)
  }

  const handleForgotSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!forgotEmail.trim()) {
      setError('Please enter your email')
      return
    }

    setLoading(true)
    const result = store.sendOtp(forgotEmail.trim())
    setLoading(false)

    if (result.success) {
      setGeneratedOtp(result.otp)
      toast.success(`OTP sent! (Demo OTP: ${result.otp})`)
      setAuthFlow('otp')
    } else {
      setError(result.error)
    }
  }

  const handleOtpVerify = (e) => {
    e.preventDefault()
    setError('')
    if (!otpValue.trim()) {
      setError('Please enter the OTP')
      return
    }

    const result = store.verifyOtp(forgotEmail, otpValue.trim())
    if (result.success) {
      toast.success('OTP verified!')
      setAuthFlow('reset')
    } else {
      setError(result.error)
    }
  }

  const handleResetPassword = (e) => {
    e.preventDefault()
    setError('')
    if (!newPassword) {
      setError('Please enter a new password')
      return
    }
    if (newPassword.length < 5) {
      setError('Password must be at least 5 characters')
      return
    }
    if (newPassword !== confirmNewPassword) {
      setError('Passwords do not match')
      return
    }

    const result = store.resetPassword(forgotEmail, newPassword)
    if (result.success) {
      toast.success('Password reset successfully! Please login.')
      setAuthFlow('auth')
      setLoginEmail(forgotEmail)
      setLoginPassword('')
      setForgotEmail('')
      setOtpValue('')
      setNewPassword('')
      setConfirmNewPassword('')
    }
  }

  if (authFlow === 'forgot') {
    return (
      <ForgotPasswordView
        forgotEmail={forgotEmail}
        setForgotEmail={setForgotEmail}
        error={error}
        setError={setError}
        loading={loading}
        handleForgotSubmit={handleForgotSubmit}
        onBack={() => {
          setAuthFlow('auth')
          setError('')
        }}
      />
    )
  }

  if (authFlow === 'otp') {
    return (
      <OtpVerificationView
        forgotEmail={forgotEmail}
        otpValue={otpValue}
        setOtpValue={setOtpValue}
        error={error}
        setError={setError}
        generatedOtp={generatedOtp}
        handleOtpVerify={handleOtpVerify}
        onBack={() => {
          setAuthFlow('forgot')
          setError('')
          setOtpValue('')
        }}
      />
    )
  }

  if (authFlow === 'reset') {
    return (
      <ResetPasswordView
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        newPassword={newPassword}
        setNewPassword={setNewPassword}
        confirmNewPassword={confirmNewPassword}
        setConfirmNewPassword={setConfirmNewPassword}
        error={error}
        setError={setError}
        handleResetPassword={handleResetPassword}
      />
    )
  }

  return (
    <LoginView
      showPassword={showPassword}
      setShowPassword={setShowPassword}
      error={error}
      setError={setError}
      loginEmail={loginEmail}
      setLoginEmail={setLoginEmail}
      loginPassword={loginPassword}
      setLoginPassword={setLoginPassword}
      handleLogin={handleLogin}
      handleDemoLogin={handleDemoLogin}
      onForgotPassword={() => setAuthFlow('forgot')}
      logoImage={logoImage}
      loginIllustration={loginIllustration}
    />
  )
}
