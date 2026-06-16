import { motion } from 'framer-motion'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import { COVERAGE_DATA } from './ResourcesData'
import styles from './CoverageSection.module.scss'

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  }),
}

function CoverageSection() {
  return (
    <div className={styles.wrapper}>
      <ScrollReveal direction="left" delay={0.1}>
        <h3 className={styles.heading}>{COVERAGE_DATA.heading}</h3>
      </ScrollReveal>
      <ul className={styles.list}>
        {COVERAGE_DATA.items.map((item, i) => (
          <motion.li
            key={i}
            className={styles.item}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={itemVariants}
          >
            <span className={styles.bullet}>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                <circle cx="4" cy="4" r="4" fill="#013B2D" />
              </svg>
            </span>
            <span className={styles.text}>{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  )
}

export default CoverageSection
