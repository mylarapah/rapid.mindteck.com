import ScrollReveal from '../../../shared/components/ScrollReveal'
import { REVENUE_FOUNDATION } from '../featuresData'
import styles from './RevenueFoundation.module.scss'

function RevenueFoundation() {
  return (
    <section className={styles.section} id="revenue-foundation" aria-label="Revenue foundation">
      <div className={`${styles.inner} ${styles.innerGreen}`}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.container}>
            <h2 className={styles.title}>{REVENUE_FOUNDATION.title}</h2>
            <p className={styles.desc}>{REVENUE_FOUNDATION.description}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default RevenueFoundation
