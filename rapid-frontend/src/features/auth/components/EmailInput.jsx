import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { validateEmail } from '../services/authValidation'
import styles from './EmailInput.module.scss'

function EmailInput({ value, onChange, error, onError }) {
  const [focused, setFocused] = useState(false)

  const handleChange = useCallback((e) => {
    onChange(e)
    if (error) onError('')
  }, [onChange, error, onError])

  const handleBlur = useCallback(() => {
    setFocused(false)
    if (value) {
      const result = validateEmail(value)
      if (!result.valid) onError(result.message)
    }
  }, [value, onError])

  return (
    <div className={styles.field}>
      <label htmlFor="work-email" className={styles.label}>
        Work email
      </label>
      <div className={`${styles.inputWrap} ${focused ? styles.focused : ''} ${error ? styles.hasError : ''}`}>
        <input
          id="work-email"
          type="email"
          className={styles.input}
          value={value}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          placeholder="you@company.com"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!error}
          aria-describedby={error ? 'email-error' : undefined}
        />
      </div>
      <motion.div
        id="email-error"
        className={styles.error}
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: error ? 1 : 0, y: error ? 0 : -4 }}
        transition={{ duration: 0.2 }}
        role="alert"
      >
        {error || ''}
      </motion.div>
    </div>
  )
}

export default EmailInput
