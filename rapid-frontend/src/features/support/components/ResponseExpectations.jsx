import ScrollReveal from '../../../shared/components/ScrollReveal'
import { RESPONSE_EXPECTATIONS } from '../supportData'
import styles from './ResponseExpectations.module.scss'

function ResponseExpectations() {
  return (
    <section className={styles.section} id="response-expectations" aria-label="Response expectations">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.card}>
            <h2 className={styles.heading}>{RESPONSE_EXPECTATIONS.heading}</h2>
            <ul className={styles.list}>
              {RESPONSE_EXPECTATIONS.items.map((item, i) => (
                <li key={i} className={styles.item}>
                  <span className={styles.bullet}>
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                      <circle cx="4" cy="4" r="4" fill="#013B2D" />
                    </svg>
                  </span>
                  <span className={styles.text}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default ResponseExpectations
