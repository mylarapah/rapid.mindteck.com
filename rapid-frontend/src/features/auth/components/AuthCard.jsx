import { motion } from 'framer-motion'
import styles from './AuthCard.module.scss'

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
      staggerChildren: 0.08,
    },
  },
}

function AuthCard({ children }) {
  return (
    <motion.div
      className={styles.card}
      initial="hidden"
      animate="visible"
      variants={cardVariants}
      role="region"
      aria-label="Sign in form"
    >
      {children}
    </motion.div>
  )
}

export default AuthCard
