import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ROUTES } from '../../../config/routes'
import styles from './ForgotPasswordLink.module.scss'

function ForgotPasswordLink() {
  const navigate = useNavigate()

  const handleClick = useCallback((e) => {
    e.preventDefault()
    navigate(ROUTES.SIGN_IN + '/forgot-password')
  }, [navigate])

  return (
    <motion.a
      href="/sign-in/forgot-password"
      className={styles.link}
      onClick={handleClick}
      whileHover="hover"
      initial="rest"
      aria-label="Reset your password"
    >
      <motion.span
        className={styles.text}
        variants={{
          rest: { color: '#55615B' },
          hover: { color: '#013B2D' },
        }}
      >
        Forgotten Password?
      </motion.span>
      <motion.span
        className={styles.underline}
        variants={{
          rest: { scaleX: 0 },
          hover: { scaleX: 1 },
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
      />
    </motion.a>
  )
}

export default ForgotPasswordLink
