import ScrollReveal from '../../../shared/components/ScrollReveal'
import { BEFORE_CONTACTING } from '../supportData'
import styles from './BeforeContactingSupport.module.scss'

function BeforeContactingSupport() {
  return (
    <section className={styles.section} id="before-contacting" aria-label="Before contacting support">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.card}>
            <h2 className={styles.heading}>{BEFORE_CONTACTING.heading}</h2>
            <p className={styles.text}>{BEFORE_CONTACTING.text}</p>
            <div className={styles.example}>
              <span className={styles.exampleIcon}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 1V8L11 11" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" />
                  <circle cx="8" cy="8" r="7" stroke="#013B2D" strokeWidth="1.3" />
                </svg>
              </span>
              <span className={styles.exampleText}>{BEFORE_CONTACTING.example}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default BeforeContactingSupport
