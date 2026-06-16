import ScrollReveal from '../../../shared/components/ScrollReveal'
import { SECURITY_NOTICE } from '../supportData'
import styles from './SecurityNotice.module.scss'

function SecurityNotice() {
  return (
    <section className={styles.section} id="security-notice" aria-label="Security notice">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.card}>
            <div className={styles.header}>
              <span className={styles.icon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 2L3 7V12C3 17.2 7.1 22.2 12 23C16.9 22.2 21 17.2 21 12V7L12 2Z" fill="#013B2D" opacity="0.08" stroke="#013B2D" strokeWidth="1.3" />
                  <path d="M12 8V13" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="12" cy="16" r="1" fill="#013B2D" />
                </svg>
              </span>
              <h2 className={styles.heading}>{SECURITY_NOTICE.heading}</h2>
            </div>
            <p className={styles.text}>{SECURITY_NOTICE.text}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default SecurityNotice
