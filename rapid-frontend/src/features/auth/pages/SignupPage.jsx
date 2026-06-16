import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ROUTES } from '../../../config/routes'
import TopNav from '../components/TopNav'
import SignupInfoCard from '../components/SignupInfoCard'
import SignupForm from '../components/SignupForm'
import OTPSection from '../components/OTPSection'
import ProgressCard from '../components/ProgressCard'
import { authService } from '../services/authService'
import styles from './SignupPage.module.scss'

const pageVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

function SignupPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState('form')
  const [userData, setUserData] = useState(null)
  const [otpEmail, setOtpEmail] = useState('')

  const handleSendOtp = useCallback(async (values) => {
    try {
      await authService.register({
        email: values.email,
        password: values.password,
        fullName: values.fullName,
      })
      setUserData(values)
      setOtpEmail(values.email)
      setStep('otp')
    } catch (err) {
      // Error handling - could show error state
    }
  }, [])

  const handleVerifyOtp = useCallback(async (code) => {
    try {
      await authService.verifyOtp({ email: otpEmail, otpCode: code })
      await authService.enableTotp({ email: otpEmail })
      setStep('progress')
    } catch {
      // Handle error
    }
  }, [otpEmail])

  const handleBackToSignIn = useCallback(() => {
    navigate(ROUTES.SIGN_IN)
  }, [navigate])

  const handleBackToForm = useCallback(() => {
    setStep('form')
  }, [])

  const handleEnrolled = useCallback(() => {
    navigate(ROUTES.HOME, { replace: true })
  }, [navigate])

  return (
    <motion.div
      className={styles.page}
      variants={pageVariants}
      initial="hidden"
      animate="visible"
    >
      <TopNav />

      <div className={styles.background} />

      <div className={styles.inner}>
        <div className={styles.grid}>
          <SignupInfoCard />

          <motion.div
            className={styles.formColumn}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className={styles.formCard}>
              <SignupForm onSendOtp={handleSendOtp} onBackToSignIn={handleBackToSignIn} />
            </div>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {step === 'otp' && (
          <OTPSection
            email={otpEmail}
            onVerify={handleVerifyOtp}
            onBack={handleBackToForm}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step === 'progress' && (
          <motion.div
            className={styles.progressOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ProgressCard onEnrolled={handleEnrolled} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default SignupPage
