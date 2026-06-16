import { motion } from 'framer-motion'
import styles from './AnimatedChecklist.module.scss'

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
}

function AnimatedChecklist({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((item, i) => (
        <motion.li
          key={i}
          className={styles.item}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={itemVariants}
        >
          <span className={styles.check}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <rect width="18" height="18" rx="9" fill="#013B2D" />
              <path d="M5 9.5L7.5 12L13 6.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={styles.text}>{item}</span>
        </motion.li>
      ))}
    </ul>
  )
}

export default AnimatedChecklist
