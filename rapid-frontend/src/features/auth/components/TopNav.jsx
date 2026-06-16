import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../../../shared/components/Button'
import styles from './TopNav.module.scss'

function TopNav() {
  const navigate = useNavigate()

  const handleLogo = useCallback(() => navigate('/'), [navigate])
  const handleBack = useCallback(() => navigate('/'), [navigate])
  const handleSecureAccess = useCallback(() => navigate('/sign-in'), [navigate])

  return (
    <nav className={styles.nav} aria-label="Sign up navigation">
      <div className={styles.inner}>
        <button className={styles.logo} onClick={handleLogo} aria-label="Return to homepage">
          <svg width="100" height="28" viewBox="0 0 100 28" fill="none" aria-hidden="true">
            <rect width="28" height="28" rx="5" fill="#013B2D" />
            <text x="14" y="19" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="Inter,sans-serif">R</text>
            <text x="36" y="19" fill="#013B2D" fontSize="15" fontWeight="700" fontFamily="Inter,sans-serif" letterSpacing="-0.3">MINDTECK</text>
          </svg>
        </button>

        <div className={styles.actions}>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <Button variant="secondary" size="sm" onClick={handleSecureAccess}>
              Secure access
            </Button>
          </motion.div>
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            <Button variant="primary" size="sm" onClick={handleBack}>
              Back to website
            </Button>
          </motion.div>
        </div>
      </div>
    </nav>
  )
}

export default TopNav
