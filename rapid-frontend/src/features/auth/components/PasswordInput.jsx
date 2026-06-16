import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { HiEye, HiEyeSlash } from 'react-icons/hi2'
import { validatePassword } from '../services/authValidation'
import styles from './PasswordInput.module.scss'

function PasswordInput({ value, onChange, error, onError }) {
  const [focused, setFocused] = useState(false)
  const [visible, setVisible] = useState(false)

  const handleChange = useCallback((e) => {
    onChange(e)
    if (error) onError('')
  }, [onChange, error, onError])

  const handleBlur = useCallback(() => {
    setFocused(false)
    if (value) {
      const result = validatePassword(value)
      if (!result.valid) onError(result.message)
    }
  }, [value, onError])

  const toggleVisibility = useCallback(() => {
    setVisible((prev) => !prev)
  }, [])

  return (
    <div className={styles.field}>
      <div className={styles.header}>
        <label htmlFor="password" className={styles.label}>
          Password
        </label>
      </div>
      <div className={`${styles.inputWrap} ${focused ? styles.focused : ''} ${error ? styles.hasError : ''}`}>
        <input
          id="password"
          type={visible ? 'text' : 'password'}
          className={styles.input}
          value={value}
          onChange={handleChange}
          onFocus={() => setFocused(true)}
          onBlur={handleBlur}
          placeholder="Enter your password"
          autoComplete="current-password"
          aria-required="true"
          aria-invalid={!!error}
          aria-describedby={error ? 'password-error' : undefined}
        />
        <button
          type="button"
          className={styles.toggle}
          onClick={toggleVisibility}
          aria-label={visible ? 'Hide password' : 'Show password'}
          tabIndex={-1}
        >
          {visible ? <HiEyeSlash size={20} /> : <HiEye size={20} />}
        </button>
      </div>
      <motion.div
        id="password-error"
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

export default PasswordInput
