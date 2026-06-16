import { useRef, useEffect, memo, useCallback } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import HighlightText from '../HighlightText'
import AnimatedBackground from '../AnimatedBackground'
import Button from '../Button'
import styles from './HeroSection.module.scss'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    duration: 0.6,
    ease: [0.25, 0.1, 0.25, 1],
  },
}

function ParallaxCard({ className, children, style }) {
  const ref = useRef(null)
  const xMotion = useMotionValue(0)
  const yMotion = useMotionValue(0)
  const springX = useSpring(xMotion, { stiffness: 80, damping: 15 })
  const springY = useSpring(yMotion, { stiffness: 80, damping: 15 })

  useEffect(() => {
    const container = ref.current?.closest('[data-parallax-container]')
    if (!container) return

    const handleMouse = (e) => {
      const rect = container.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      xMotion.set(x * 8)
      yMotion.set(y * 8)
    }

    container.addEventListener('mousemove', handleMouse)
    return () => container.removeEventListener('mousemove', handleMouse)
  }, [xMotion, yMotion])

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ ...style, x: springX, y: springY }}
    >
      {children}
    </motion.div>
  )
}

function CardAuth() {
  return (
    <ParallaxCard className={`${styles.floatingCard} ${styles.cardAuth}`}>
      <div className={styles.cardInner}>
        <div className={styles.cardAvatar}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="#756BFF" strokeWidth="1.5" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#756BFF" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <div className={styles.cardText}>
          <span className={styles.cardName}>John Doe</span>
          <span className={styles.cardRole}>Admin</span>
        </div>
      </div>
    </ParallaxCard>
  )
}

function CardShield() {
  return (
    <ParallaxCard className={`${styles.floatingCard} ${styles.cardShield}`}>
      <div className={styles.cardRow}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M12 3L4 7v5c0 5.25 3.83 10.15 8 11 4.17-.85 8-5.75 8-11V7l-8-4z" stroke="#756BFF" strokeWidth="1.5" />
          <path d="M9 12l2 2 4-4" stroke="#73A5FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className={styles.cardLabel}>Enterprise Security</span>
      </div>
    </ParallaxCard>
  )
}

function CardAnalytics() {
  return (
    <ParallaxCard className={`${styles.floatingCard} ${styles.cardAnalytics}`}>
      <div className={styles.cardRow}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="13" width="4" height="7" rx="1" stroke="#756BFF" strokeWidth="1.5" />
          <rect x="10" y="9" width="4" height="11" rx="1" stroke="#756BFF" strokeWidth="1.5" />
          <rect x="16" y="5" width="4" height="15" rx="1" stroke="#756BFF" strokeWidth="1.5" />
        </svg>
        <div className={styles.cardMeta}>
          <span className={styles.cardLabel}>Revenue</span>
          <span className={styles.cardValue}>+24%</span>
        </div>
      </div>
    </ParallaxCard>
  )
}

function CardLock() {
  return (
    <ParallaxCard className={`${styles.floatingCard} ${styles.cardLock}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="11" width="18" height="10" rx="2" stroke="#756BFF" strokeWidth="1.5" />
        <path d="M7 11V7a5 5 0 0110 0v4" stroke="#756BFF" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="12" cy="16" r="1.5" fill="#756BFF" />
      </svg>
    </ParallaxCard>
  )
}

function CardSphere1() {
  return <div className={`${styles.decoSphere} ${styles.sphere1}`} />
}

function CardSphere2() {
  return <div className={`${styles.decoSphere} ${styles.sphere2}`} />
}

const floatingElements = [
  { Component: CardAuth, key: 'auth', floatY: 7, floatX: 3, dur: 4.2, delay: 0.15 },
  { Component: CardShield, key: 'shield', floatY: 6, floatX: 4, dur: 5.0, delay: 0.35 },
  { Component: CardAnalytics, key: 'analytics', floatY: 9, floatX: 5, dur: 3.8, delay: 0.25 },
  { Component: CardLock, key: 'lock', floatY: 5, floatX: 2, dur: 4.6, delay: 0.5 },
  { Component: CardSphere1, key: 'sphere1', floatY: 12, floatX: 6, dur: 6.0, delay: 0.1 },
  { Component: CardSphere2, key: 'sphere2', floatY: 10, floatX: 4, dur: 5.5, delay: 0.4 },
]

function FloatingLayer() {
  return (
    <div className={styles.floatingLayer} data-parallax-container>
      {floatingElements.map(({ Component, key, floatY, floatX, dur, delay }) => (
        <motion.div
          key={key}
          className={styles.floatWrapper}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -floatY, 0],
            x: [0, floatX, 0],
          }}
          transition={{
            y: { duration: dur, repeat: Infinity, ease: 'easeInOut', delay },
            x: { duration: dur * 1.4, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.2 },
            opacity: { duration: 0.5, delay: 0.4 + delay * 0.5 },
            scale: { duration: 0.5, delay: 0.4 + delay * 0.5 },
          }}
        >
          <Component />
        </motion.div>
      ))}
    </div>
  )
}

const HeroSection = memo(function HeroSection() {
  const navigate = useNavigate()

  const handleSignIn = useCallback(() => {
    navigate('/sign-in')
  }, [navigate])

  return (
    <motion.section
      id="hero"
      className={styles.hero}
      aria-label="Hero section"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className={styles.inner}>
        <div className={styles.content}>
          <motion.div className={styles.intro} variants={itemVariants}>
            <HighlightText>
              SECURE REVENUE INTELLIGENCE, BUILT FOR LEADERSHIP TEAMS
            </HighlightText>
          </motion.div>

          <motion.h1 className={styles.heading} variants={itemVariants}>
            RAPID
          </motion.h1>

          <motion.p className={styles.subtitle} variants={itemVariants}>
            Revenue Analytics and Performance Intelligence Dashboard
          </motion.p>

          <motion.p className={styles.description} variants={itemVariants}>
            RAPID provides a controlled environment to review revenue performance,
            compare business metrics, and access the right workspace with the right
            level of authority. RAPID is an enterprise-grade revenue intelligence
            platform designed for executive leadership, finance teams, and strategic
            business units. It centralizes operational metrics, budget planning,
            actual-versus-forecast comparisons, and executive reporting into a
            unified workspace. Through role-based access control, secure
            authentication, and interactive dashboards, RAPID empowers organizations
            to make faster, data-driven decisions while maintaining governance,
            compliance, and operational security.
          </motion.p>

          <motion.div className={styles.cta} variants={itemVariants}>
            <Button variant="primary" size="lg" onClick={handleSignIn}>
              Sign In
            </Button>
          </motion.div>
        </div>

        <motion.div
          className={styles.illustration}
          variants={{
            hidden: { opacity: 0, scale: 0.92 },
            visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
          }}
        >
          <AnimatedBackground />
          <FloatingLayer />
        </motion.div>
      </div>
    </motion.section>
  )
})

export default HeroSection
