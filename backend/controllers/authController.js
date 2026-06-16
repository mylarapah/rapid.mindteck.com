const bcrypt = require('bcrypt')
const crypto = require('crypto')
const User = require('../models/User')

function generateId() {
  return 'user_' + Date.now() + '_' + crypto.randomBytes(4).toString('hex')
}

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString()
}

exports.register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body

    if (!fullName || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    const existing = User.findByEmail(email)
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists' })
    }

    const passwordHash = await bcrypt.hash(password, 12)
    const id = generateId()

    User.create({ id, fullName, email, passwordHash })

    const otp = generateOtp()
    User.updateOtp(email, otp)

    console.log(`OTP for ${email}: ${otp}`)

    res.status(201).json({
      message: 'User registered successfully. OTP sent to email.',
      userId: id,
      email,
    })
  } catch (err) {
    console.error('Registration error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
}

exports.verifyOtp = (req, res) => {
  try {
    const { email, otpCode } = req.body

    if (!email || !otpCode) {
      return res.status(400).json({ error: 'Email and OTP are required' })
    }

    const verified = User.verifyOtp(email, otpCode)

    if (!verified) {
      return res.status(401).json({ error: 'Invalid or expired OTP' })
    }

    res.json({ message: 'OTP verified successfully', verified: true })
  } catch (err) {
    console.error('OTP verification error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
}

exports.enableTotp = (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return res.status(400).json({ error: 'Email is required' })
    }

    User.enableTotp(email)

    res.json({ message: 'TOTP enabled successfully' })
  } catch (err) {
    console.error('TOTP enable error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
}

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const user = User.findByEmail(email)
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return res.status(401).json({ error: 'Invalid email or password' })
    }

    if (!user.isActive) {
      return res.status(403).json({ error: 'Account has been deactivated' })
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
        createdAt: user.createdAt,
      },
      token: 'jwt_' + Buffer.from(JSON.stringify({ email, time: Date.now() })).toString('base64'),
    })
  } catch (err) {
    console.error('Login error:', err)
    res.status(500).json({ error: 'Internal server error' })
  }
}
