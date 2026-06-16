import { motion } from 'framer-motion'
import styles from './ScopeBoundaryCard.module.scss'

function ScopeBoundaryCard({ title, items, variant = 'included', delay = 0 }) {
  const isIncluded = variant === 'included'

  return (
    <motion.div
      className={`${styles.card} ${isIncluded ? styles.included : styles.excluded}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {items.map((item, i) => (
          <li key={i} className={styles.item}>
            <span className={styles.icon}>
              {isIncluded ? (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <rect width="18" height="18" rx="9" fill="#013B2D" />
                  <path d="M5 9.5L7.5 12L13 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <rect width="18" height="18" rx="9" fill="#D8A84C" />
                  <path d="M6 6L12 12M12 6L6 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              )}
            </span>
            <span className={styles.text}>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default ScopeBoundaryCard
