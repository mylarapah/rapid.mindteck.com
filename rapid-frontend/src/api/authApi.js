import axiosClient from './axiosClient'

export async function loginUser({ email, password }) {
  return axiosClient.post('/auth/login', { email, password })
}

export async function logoutUser() {
  return axiosClient.post('/auth/logout')
}

export async function registerUser({ email, password, fullName }) {
  return axiosClient.post('/auth/register', { email, password, fullName })
}

export async function forgotPassword(email) {
  return axiosClient.post('/auth/forgot-password', { email })
}

export async function verifyOtpApi({ email, otpCode }) {
  return axiosClient.post('/auth/verify-otp', { email, otpCode })
}

export async function enableTotpApi({ email }) {
  return axiosClient.post('/auth/enable-totp', { email })
}
