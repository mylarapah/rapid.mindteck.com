import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi2'
import styles from './ExploreButton.module.scss'

function ExploreButton({ href, label = 'Explore More' }) {
  const navigate = useNavigate()

  const handleClick = useCallback(() => {
    if (!href) return
    if (href.startsWith('/')) {
      navigate(href)
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [href, navigate])

  return (
    <motion.button
      className={styles.btn}
      onClick={handleClick}
      whileHover="hover"
      initial="rest"
      aria-label={`${label} - ${href || ''}`}
    >
      <span className={styles.label}>{label}</span>
      <motion.span
        className={styles.arrow}
        variants={{
          rest: { x: 0 },
          hover: { x: 4 },
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <HiArrowRight size={16} />
      </motion.span>
    </motion.button>
  )
}

export default ExploreButton
