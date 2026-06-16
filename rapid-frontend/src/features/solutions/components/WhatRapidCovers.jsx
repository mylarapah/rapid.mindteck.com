import { motion } from 'framer-motion'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import { WHAT_RAPID_COVERS } from './SolutionsData'
import styles from './WhatRapidCovers.module.scss'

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

function WhatRapidCovers() {
  return (
    <div className={styles.wrapper}>
      <ScrollReveal direction="left" delay={0.1}>
        <h3 className={styles.heading}>{WHAT_RAPID_COVERS.heading}</h3>
      </ScrollReveal>
      <div className={styles.grid}>
        {WHAT_RAPID_COVERS.items.map((item, i) => (
          <motion.div
            key={i}
            className={styles.item}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={itemVariants}
          >
            <span className={styles.bullet}>
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
                <circle cx="5" cy="5" r="5" fill="#013B2D" />
              </svg>
            </span>
            <span className={styles.text}>{item}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default WhatRapidCovers
