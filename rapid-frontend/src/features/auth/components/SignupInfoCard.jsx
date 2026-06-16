import { motion } from 'framer-motion'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import { SIGNUP_PAGE } from '../signupData'
import styles from './SignupInfoCard.module.scss'

const stepVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  }),
}

function SignupInfoCard() {
  return (
    <div className={styles.column}>
      <ScrollReveal direction="left" delay={0.1}>
        <div className={styles.card}>
          <div className={styles.badge}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="1" y="5" width="12" height="8" rx="1.5" stroke="#013B2D" strokeWidth="1.2" />
              <path d="M4 5V3.5C4 2.12 5.12 1 6.5 1H7.5C8.88 1 10 2.12 10 3.5V5" stroke="#013B2D" strokeWidth="1.2" strokeLinecap="round" />
              <circle cx="7" cy="9" r="1" fill="#013B2D" />
            </svg>
            <span className={styles.badgeText}>{SIGNUP_PAGE.badge}</span>
          </div>

          <h2 className={styles.title}>{SIGNUP_PAGE.infoTitle}</h2>
          <p className={styles.desc}>{SIGNUP_PAGE.infoDescription}</p>
        </div>
      </ScrollReveal>

      <ScrollReveal direction="left" delay={0.2}>
        <div className={styles.stepsCard}>
          <div className={styles.stepsHeader}>
            <div className={styles.stepsIcon}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="10" r="9" stroke="#013B2D" strokeWidth="1.3" />
                <path d="M10 5V10L13 13" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className={styles.stepsTitle}>{SIGNUP_PAGE.stepsTitle}</h3>
          </div>

          <ol className={styles.stepsList}>
            {SIGNUP_PAGE.steps.map((step, i) => (
              <motion.li
                key={i}
                className={styles.stepItem}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-30px' }}
                variants={stepVariants}
              >
                <span className={styles.stepNumber}>{i + 1}</span>
                <span className={styles.stepText}>{step}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </ScrollReveal>
    </div>
  )
}

export default SignupInfoCard
