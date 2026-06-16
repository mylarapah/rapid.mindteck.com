import { loginUser, logoutUser, registerUser as apiRegister, forgotPassword as apiForgotPassword, verifyOtpApi, enableTotpApi } from '../../../api/authApi'
import ENV from '../../../config/environment'

const MOCK_USERS_KEY = 'rapid_mock_users'
const MOCK_OTP_KEY = 'rapid_mock_otp'
const MOCK_DELAY = 1200

function getMockUsers() {
  try {
    return JSON.parse(localStorage.getItem(MOCK_USERS_KEY)) || []
  } catch {
    return []
  }
}

function saveMockUsers(users) {
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function getMockOtp(email) {
  try {
    const store = JSON.parse(localStorage.getItem(MOCK_OTP_KEY)) || {}
    return store[email] || null
  } catch {
    return null
  }
}

function saveMockOtp(email, otp) {
  try {
    const store = JSON.parse(localStorage.getItem(MOCK_OTP_KEY)) || {}
    store[email] = otp
    localStorage.setItem(MOCK_OTP_KEY, JSON.stringify(store))
  } catch {
    // ignore
  }
}

function clearMockOtp(email) {
  try {
    const store = JSON.parse(localStorage.getItem(MOCK_OTP_KEY)) || {}
    delete store[email]
    localStorage.setItem(MOCK_OTP_KEY, JSON.stringify(store))
  } catch {
    // ignore
  }
}

function hashPassword(password) {
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  return 'hashed_' + Math.abs(hash).toString(16) + '_' + btoa(password).slice(0, 8)
}

function verifyHash(password, hash) {
  return hashPassword(password) === hash
}

export const authService = {
  async login({ email, password }) {
    if (ENV.IS_PRODUCTION) {
      const data = await loginUser({ email, password })
      return data
    }

    await delay(MOCK_DELAY)

    const users = getMockUsers()
    const found = users.find((u) => u.email === email)

    if (!found) {
      throw new Error('No account found with this email address')
    }

    if (!verifyHash(password, found.passwordHash)) {
      throw new Error('Incorrect password. Please try again.')
    }

    if (!found.isActive) {
      throw new Error('This account has been deactivated. Contact support.')
    }

    const token = 'mock_jwt_' + btoa(JSON.stringify({ email, time: Date.now() }))

    return {
      user: {
        id: found.id,
        email: found.email,
        fullName: found.fullName,
        createdAt: found.createdAt,
        lastLogin: new Date().toISOString(),
      },
      token,
    }
  },

  async logout() {
    if (ENV.IS_PRODUCTION) {
      return logoutUser()
    }
    await delay(300)
    return { success: true }
  },

  async register({ email, password, fullName }) {
    if (ENV.IS_PRODUCTION) {
      return apiRegister({ email, password, fullName })
    }

    await delay(MOCK_DELAY)

    const users = getMockUsers()

    if (users.some((u) => u.email === email)) {
      throw new Error('An account with this email already exists')
    }

    const newUser = {
      id: 'user_' + Date.now(),
      email,
      fullName,
      passwordHash: hashPassword(password),
      isActive: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLogin: null,
    }

    saveMockUsers([...users, newUser])

    const otp = String(Math.floor(100000 + Math.random() * 900000))
    saveMockOtp(email, otp)
    console.log(`[MOCK] OTP for ${email}: ${otp}`)

    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        fullName: newUser.fullName,
        createdAt: newUser.createdAt,
      },
    }
  },

  async verifyOtp({ email, otpCode }) {
    if (ENV.IS_PRODUCTION) {
      return verifyOtpApi({ email, otpCode })
    }

    await delay(600)

    const stored = getMockOtp(email)

    if (!stored) {
      throw new Error('No OTP found. Please request a new one.')
    }

    if (stored !== otpCode) {
      throw new Error('Invalid OTP. Please try again.')
    }

    clearMockOtp(email)

    return { verified: true }
  },

  async enableTotp({ email }) {
    if (ENV.IS_PRODUCTION) {
      return enableTotpApi({ email })
    }

    await delay(400)

    const users = getMockUsers()
    const idx = users.findIndex((u) => u.email === email)
    if (idx !== -1) {
      users[idx].totpEnabled = true
      saveMockUsers(users)
    }

    return { success: true }
  },

  async forgotPassword(email) {
    if (ENV.IS_PRODUCTION) {
      return apiForgotPassword(email)
    }

    await delay(800)

    const users = getMockUsers()
    const exists = users.some((u) => u.email === email)

    return {
      success: true,
      message: exists
        ? 'Password reset link sent to your email'
        : 'If an account exists, a reset link has been sent',
    }
  },
}
