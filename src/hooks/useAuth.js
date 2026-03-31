import { useCallback } from 'react'

export function useAuth(store) {
  const { session, login, signup, logout, sendOtp, verifyOtp, resetPassword } = store

  const isAuthenticated = !!session

  const handleLogin = useCallback((email, password) => {
    return login(email, password)
  }, [login])

  const handleSignup = useCallback((name, email, password) => {
    return signup(name, email, password)
  }, [signup])

  const handleLogout = useCallback(() => {
    logout()
  }, [logout])

  const handleSendOtp = useCallback((email) => {
    return sendOtp(email)
  }, [sendOtp])

  const handleVerifyOtp = useCallback((email, otp) => {
    return verifyOtp(email, otp)
  }, [verifyOtp])

  const handleResetPassword = useCallback((email, newPassword) => {
    return resetPassword(email, newPassword)
  }, [resetPassword])

  return {
    session,
    isAuthenticated,
    login: handleLogin,
    signup: handleSignup,
    logout: handleLogout,
    sendOtp: handleSendOtp,
    verifyOtp: handleVerifyOtp,
    resetPassword: handleResetPassword,
  }
}
