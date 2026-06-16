import { useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import styles from './AuthLogo.module.scss'

const floatingVariants = {
  initial: { y: 0 },
  animate: {
    y: [0, -4, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

function AuthLogo() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 15 })
  const springY = useSpring(y, { stiffness: 150, damping: 15 })
  const containerRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const diffX = (e.clientX - centerX) / 20
      const diffY = (e.clientY - centerY) / 20
      x.set(diffX)
      y.set(diffY)
    }

    const handleMouseLeave = () => {
      x.set(0)
      y.set(0)
    }

    container.addEventListener('mousemove', handleMouseMove, { passive: true })
    container.addEventListener('mouseleave', handleMouseLeave, { passive: true })

    return () => {
      container.removeEventListener('mousemove', handleMouseMove)
      container.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [x, y])

  return (
    <motion.div
      ref={containerRef}
      className={styles.logoWrap}
      variants={floatingVariants}
      initial="initial"
      animate="animate"
      style={{
        x: springX,
        y: springY,
      }}
      aria-label="Mindteck logo"
    >
      <svg width="100" height="28" viewBox="0 0 100 28" fill="none" aria-hidden="true">
        <rect width="28" height="28" rx="5" fill="#013B2D" />
        <text
          x="14"
          y="19"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
        >
          R
        </text>
        <text
          x="36"
          y="19"
          fill="#013B2D"
          fontSize="15"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
          letterSpacing="-0.3"
        >
          MINDTECK
        </text>
      </svg>
    </motion.div>
  )
}

export default AuthLogo
