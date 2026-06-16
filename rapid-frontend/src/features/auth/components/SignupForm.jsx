import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { HiEye, HiEyeSlash } from 'react-icons/hi2'
import Button from '../../../shared/components/Button'
import { SIGNUP_FORM, VALIDATION_MESSAGES } from '../signupData'
import styles from './SignupForm.module.scss'

function SignupForm({ onSendOtp, onBackToSignIn }) {
  const [values, setValues] = useState({ fullName: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [visible, setVisible] = useState({ password: false, confirmPassword: false })
  const [focused, setFocused] = useState({})

  const setValue = useCallback((id, val) => {
    setValues((prev) => ({ ...prev, [id]: val }))
    setErrors((prev) => ({ ...prev, [id]: '' }))
  }, [])

  const toggleVisible = useCallback((field) => {
    setVisible((prev) => ({ ...prev, [field]: !prev[field] }))
  }, [])

  const handleFocus = useCallback((id) => {
    setFocused((prev) => ({ ...prev, [id]: true }))
  }, [])

  const handleBlur = useCallback((id) => {
    setFocused((prev) => ({ ...prev, [id]: false }))
    const val = values[id]
    if (!val) {
      switch (id) {
        case 'fullName':
          setErrors((prev) => ({ ...prev, fullName: VALIDATION_MESSAGES.fullNameRequired }))
          break
        case 'email':
          setErrors((prev) => ({ ...prev, email: VALIDATION_MESSAGES.emailRequired }))
          break
        case 'password':
          setErrors((prev) => ({ ...prev, password: VALIDATION_MESSAGES.passwordRequired }))
          break
        case 'confirmPassword':
          setErrors((prev) => ({ ...prev, confirmPassword: VALIDATION_MESSAGES.confirmPasswordRequired }))
          break
        default: break
      }
    } else if (id === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setErrors((prev) => ({ ...prev, email: VALIDATION_MESSAGES.emailInvalid }))
    } else if (id === 'password' && val.length < 6) {
      setErrors((prev) => ({ ...prev, password: VALIDATION_MESSAGES.passwordMinLength }))
    } else if (id === 'confirmPassword' && val !== values.password) {
      setErrors((prev) => ({ ...prev, confirmPassword: VALIDATION_MESSAGES.passwordsMismatch }))
    }
  }, [values])

  const handleSubmit = useCallback((e) => {
    e.preventDefault()
    const newErrors = {}
    if (!values.fullName) newErrors.fullName = VALIDATION_MESSAGES.fullNameRequired
    if (!values.email) newErrors.email = VALIDATION_MESSAGES.emailRequired
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) newErrors.email = VALIDATION_MESSAGES.emailInvalid
    if (!values.password) newErrors.password = VALIDATION_MESSAGES.passwordRequired
    else if (values.password.length < 6) newErrors.password = VALIDATION_MESSAGES.passwordMinLength
    if (!values.confirmPassword) newErrors.confirmPassword = VALIDATION_MESSAGES.confirmPasswordRequired
    else if (values.confirmPassword !== values.password) newErrors.confirmPassword = VALIDATION_MESSAGES.passwordsMismatch

    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      onSendOtp(values)
    }
  }, [values, onSendOtp])

  const passwordsMatch = values.password && values.confirmPassword && values.password === values.confirmPassword
  const passwordsMismatch = values.confirmPassword && values.password !== values.confirmPassword

  const renderField = (field) => {
    const isPassword = field.type === 'password'
    const isFocused = focused[field.id]
    const error = errors[field.id]

    return (
      <motion.div
        key={field.id}
        className={styles.field}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 + SIGNUP_FORM.fields.indexOf(field) * 0.06 }}
      >
        <label htmlFor={`signup-${field.id}`} className={styles.label}>
          {field.label}
        </label>
        <div className={`${styles.inputWrap} ${isFocused ? styles.focused : ''} ${error ? styles.hasError : ''} ${field.id === 'confirmPassword' && passwordsMatch ? styles.matchSuccess : ''} ${field.id === 'confirmPassword' && passwordsMismatch ? styles.matchError : ''}`}>
          <input
            id={`signup-${field.id}`}
            type={isPassword && !visible[field.id] ? 'password' : 'text'}
            className={styles.input}
            value={values[field.id]}
            onChange={(e) => setValue(field.id, e.target.value)}
            onFocus={() => handleFocus(field.id)}
            onBlur={() => handleBlur(field.id)}
            placeholder={field.placeholder}
            autoComplete={field.id === 'email' ? 'email' : field.id === 'fullName' ? 'name' : field.id === 'password' ? 'new-password' : 'off'}
            aria-required="true"
            aria-invalid={!!error}
          />
          {isPassword && (
            <button
              type="button"
              className={styles.toggle}
              onClick={() => toggleVisible(field.id)}
              aria-label={visible[field.id] ? 'Hide' : 'Show'}
              tabIndex={-1}
            >
              {visible[field.id] ? <HiEyeSlash size={18} /> : <HiEye size={18} />}
            </button>
          )}
        </div>
        {field.id === 'confirmPassword' && passwordsMatch && !error && (
          <span className={styles.matchIndicator}>Passwords match</span>
        )}
        {field.id === 'confirmPassword' && passwordsMismatch && !error && (
          <span className={styles.matchIndicatorError}>Passwords do not match</span>
        )}
        <motion.div
          className={styles.error}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: error ? 1 : 0, y: error ? 0 : -4 }}
          transition={{ duration: 0.2 }}
          role="alert"
        >
          {error || ''}
        </motion.div>
        {field.description && (
          <p className={styles.help}>{field.description}</p>
        )}
      </motion.div>
    )
  }

  return (
    <div className={styles.wrapper} role="region" aria-label="Sign up form">
      <span className={styles.formLabel}>{SIGNUP_FORM.label}</span>
      <h2 className={styles.heading}>{SIGNUP_FORM.heading}</h2>
      <p className={styles.desc}>{SIGNUP_FORM.description}</p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {SIGNUP_FORM.fields.map(renderField)}

        <motion.div
          className={styles.actionWrap}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Button variant="primary" size="lg" className={styles.submitBtn}>
            {SIGNUP_FORM.sendOtp}
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" className={styles.arrow}>
              <path d="M3 9H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M11 5L15 9L11 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Button>
        </motion.div>

        <motion.div
          className={styles.secondaryWrap}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        >
          <button type="button" className={styles.backBtn} onClick={onBackToSignIn}>
            {SIGNUP_FORM.backToSignIn}
          </button>
        </motion.div>
      </form>
    </div>
  )
}

export default SignupForm
