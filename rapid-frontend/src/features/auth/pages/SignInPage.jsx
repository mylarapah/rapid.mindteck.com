import { useState, useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuthContext } from '../../../context/AuthContext'
import AuthCard from '../components/AuthCard'
import AuthLogo from '../components/AuthLogo'
import EmailInput from '../components/EmailInput'
import PasswordInput from '../components/PasswordInput'
import ForgotPasswordLink from '../components/ForgotPasswordLink'
import AuthButtons from '../components/AuthButtons'
import { validateSignInForm } from '../services/authValidation'
import styles from './SignInPage.module.scss'

const pageVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

const headingVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const formVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.25 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] },
  },
}

function SignInPage() {
  const navigate = useNavigate()
  const { login, isAuthenticated, isLoading: authLoading, error: authError, clearError } = useAuthContext()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const formRef = useRef(null)

  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, authLoading, navigate])

  const handleEmailChange = useCallback((e) => {
    setEmail(e.target.value)
    if (emailError) setEmailError('')
    if (submitError) setSubmitError('')
    if (authError) clearError()
  }, [emailError, submitError, authError, clearError])

  const handlePasswordChange = useCallback((e) => {
    setPassword(e.target.value)
    if (passwordError) setPasswordError('')
    if (submitError) setSubmitError('')
    if (authError) clearError()
  }, [passwordError, submitError, authError, clearError])

  const handleSubmit = useCallback(async (e) => {
    if (e) e.preventDefault()

    setEmailError('')
    setPasswordError('')
    setSubmitError('')
    clearError()

    const validation = validateSignInForm({ email, password })
    if (!validation.valid) {
      if (validation.message.includes('email')) {
        setEmailError(validation.message)
      } else if (validation.message.includes('Password')) {
        setPasswordError(validation.message)
      }
      return
    }

    setIsSubmitting(true)
    try {
      await login(email, password)
      navigate('/', { replace: true })
    } catch (err) {
      setSubmitError(err.message || 'Invalid email or password. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }, [email, password, login, navigate, clearError])

  return (
    <motion.section
      className={styles.page}
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      aria-label="Sign in page"
    >
      <div className={styles.inner}>
        <AuthCard>
          <AuthLogo />

          <motion.h1
            className={styles.title}
            variants={headingVariants}
            initial="hidden"
            animate="visible"
          >
            Sign in
          </motion.h1>

          <motion.form
            ref={formRef}
            className={styles.form}
            variants={formVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            noValidate
          >
            <motion.div variants={itemVariants}>
              <EmailInput
                value={email}
                onChange={handleEmailChange}
                error={emailError}
                onError={setEmailError}
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <PasswordInput
                value={password}
                onChange={handlePasswordChange}
                error={passwordError}
                onError={setPasswordError}
              />
            </motion.div>

            <motion.div className={styles.forgotWrap} variants={itemVariants}>
              <ForgotPasswordLink />
            </motion.div>

            <motion.div variants={itemVariants}>
              <AuthButtons
                isSubmitting={isSubmitting}
                onSignIn={handleSubmit}
              />
            </motion.div>
          </motion.form>

          <motion.div
            className={styles.errorWrap}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: submitError ? 1 : 0, y: submitError ? 0 : -8 }}
            transition={{ duration: 0.25 }}
          >
            {submitError && (
              <p className={styles.submitError} role="alert">
                {submitError}
              </p>
            )}
          </motion.div>
        </AuthCard>
      </div>
    </motion.section>
  )
}

export default SignInPage
