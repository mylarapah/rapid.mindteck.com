import { motion } from 'framer-motion'
import styles from './SecurityIllustration.module.scss'

function SecurityIllustration() {
  return (
    <motion.div
      className={styles.wrapper}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className={styles.illustration}>
        <div className={styles.topBar}>
          <div className={styles.dot} />
          <div className={styles.dot} />
          <div className={styles.dot} />
        </div>
        <div className={styles.shieldArea}>
          <svg width="56" height="64" viewBox="0 0 56 64" fill="none" aria-hidden="true">
            <path
              d="M28 0L0 12V28C0 44.8 11.2 60.4 28 64C44.8 60.4 56 44.8 56 28V12L28 0Z"
              fill="rgba(1,59,45,0.08)"
            />
            <path
              d="M28 8L8 17.6V28C8 42 17.2 54.8 28 57.6C38.8 54.8 48 42 48 28V17.6L28 8Z"
              fill="#013B2D"
              opacity="0.15"
            />
            <path
              d="M22 32L26 36L34 28"
              stroke="#013B2D"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className={styles.cardRow}>
          <div className={styles.miniCard} />
          <div className={styles.miniCard} />
          <div className={styles.miniCard} />
        </div>
        <div className={styles.bar} style={{ width: '80%' }} />
        <div className={styles.bar} style={{ width: '60%' }} />
        <div className={styles.bar} style={{ width: '70%' }} />
        <div className={styles.barGroup}>
          <div className={styles.barShort} />
          <div className={styles.barShort} />
        </div>
      </div>
    </motion.div>
  )
}

export default SecurityIllustration
