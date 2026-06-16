import { useState, useCallback, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import Button from '../../../shared/components/Button'
import { OTP_SECTION, VALIDATION_MESSAGES } from '../signupData'
import styles from './OTPSection.module.scss'

function OTPSection({ email, onVerify, onBack }) {
  const [otp, setOtp] = useState(Array(6).fill(''))
  const [error, setError] = useState('')
  const inputRefs = useRef([])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  const handleChange = useCallback((index, value) => {
    if (!/^\d*$/.test(value)) return
    const digit = value.slice(-1)
    setOtp((prev) => {
      const next = [...prev]
      next[index] = digit
      return next
    })
    setError('')
    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }, [])

  const handleKeyDown = useCallback((index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }, [otp])

  const handlePaste = useCallback((e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    setOtp(pasted.split('').concat(Array(6).fill('')).slice(0, 6))
    const nextFocus = Math.min(pasted.length, 5)
    inputRefs.current[nextFocus]?.focus()
  }, [])

  const handleSubmit = useCallback(() => {
    const code = otp.join('')
    if (code.length !== 6) {
      setError(VALIDATION_MESSAGES.otpInvalid)
      return
    }
    onVerify(code)
  }, [otp, onVerify])

  const code = otp.join('')

  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        <div className={styles.iconWrap}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="11" width="18" height="10" rx="2" stroke="#013B2D" strokeWidth="1.5" />
            <path d="M7 11V7C7 4.2 9.2 2 12 2C14.8 2 17 4.2 17 7V11" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="12" cy="16" r="1.5" fill="#013B2D" />
          </svg>
        </div>

        <h3 className={styles.title}>{OTP_SECTION.title}</h3>
        <p className={styles.desc}>{OTP_SECTION.description}</p>

        {email && (
          <p className={styles.email}>{email}</p>
        )}

        <div className={styles.inputRow} onPaste={handlePaste}>
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              className={`${styles.otpInput} ${digit ? styles.filled : ''} ${error ? styles.hasError : ''}`}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              aria-label={`Digit ${i + 1}`}
              autoComplete="one-time-code"
            />
          ))}
        </div>

        {error && (
          <motion.p
            className={styles.error}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            role="alert"
          >
            {error}
          </motion.p>
        )}

        <Button
          variant="primary"
          size="lg"
          className={styles.verifyBtn}
          disabled={code.length !== 6}
          onClick={handleSubmit}
        >
          {OTP_SECTION.submitLabel}
        </Button>

        <button type="button" className={styles.resendBtn} onClick={onBack}>
          {OTP_SECTION.resendLabel}
        </button>
      </motion.div>
    </motion.div>
  )
}

export default OTPSection
