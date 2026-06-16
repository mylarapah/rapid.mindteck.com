export function validateEmail(email) {
  if (!email || !email.trim()) {
    return { valid: false, message: 'Work email is required' }
  }

  const trimmed = email.trim()
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(trimmed)) {
    return { valid: false, message: 'Please enter a valid email address' }
  }

  const domain = trimmed.split('@')[1]
  if (domain && domain.length < 3) {
    return { valid: false, message: 'Please enter a complete email address' }
  }

  return { valid: true, message: '' }
}

export function validatePassword(password) {
  if (!password) {
    return { valid: false, message: 'Password is required' }
  }

  if (password.length < 6) {
    return { valid: false, message: 'Password must be at least 6 characters' }
  }

  return { valid: true, message: '' }
}

export function validateSignInForm({ email, password }) {
  const emailResult = validateEmail(email)
  if (!emailResult.valid) return emailResult

  const passwordResult = validatePassword(password)
  if (!passwordResult.valid) return passwordResult

  return { valid: true, message: '' }
}
