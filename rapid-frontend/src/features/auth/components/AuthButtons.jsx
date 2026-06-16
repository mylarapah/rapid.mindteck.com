import { useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { HiArrowRight } from 'react-icons/hi2'
import { ROUTES } from '../../../config/routes'
import styles from './AuthButtons.module.scss'

function AuthButtons({ isSubmitting, onSignIn }) {
  const navigate = useNavigate()
  const btnRef = useRef(null)

  const handleSignUp = useCallback(() => {
    navigate(ROUTES.SIGN_UP)
  }, [navigate])

  return (
    <div className={styles.wrap}>
      <motion.button
        ref={btnRef}
        className={`${styles.signInBtn} ${isSubmitting ? styles.loading : ''}`}
        onClick={onSignIn}
        disabled={isSubmitting}
        whileHover={!isSubmitting ? 'hover' : undefined}
        whileTap={!isSubmitting ? 'tap' : undefined}
        initial="rest"
        aria-label="Sign in to your account"
        type="submit"
      >
        <motion.span
          className={styles.btnContent}
          variants={{
            rest: { x: 0 },
            hover: { x: 4 },
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {isSubmitting ? (
            <>
              <span className={styles.spinner} aria-hidden="true" />
              <span>Signing in</span>
            </>
          ) : (
            <>
              <span>Sign in</span>
              <HiArrowRight size={18} className={styles.arrow} />
            </>
          )}
        </motion.span>
      </motion.button>

      <motion.button
        className={styles.signUpBtn}
        onClick={handleSignUp}
        whileHover={{ y: -1, borderColor: '#013B2D', backgroundColor: 'rgba(1,59,45,0.03)' }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        aria-label="Create a new account"
        type="button"
      >
        Sign up
      </motion.button>
    </div>
  )
}

export default AuthButtons
