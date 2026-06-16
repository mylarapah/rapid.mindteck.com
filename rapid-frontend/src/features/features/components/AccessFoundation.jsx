import ScrollReveal from '../../../shared/components/ScrollReveal'
import AnimatedChecklist from './AnimatedChecklist'
import SecurityIllustration from './SecurityIllustration'
import { ACCESS_CONTROL } from '../featuresData'
import styles from './AccessFoundation.module.scss'

function AccessFoundation() {
  return (
    <section className={styles.section} id="access-control" aria-label="Controlled access">
      <div className={`${styles.inner} ${styles.innerGreen}`}>
        <div className={styles.grid}>
          <ScrollReveal direction="left" delay={0.1}>
            <div className={styles.content}>
              <div className={styles.iconWrap}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect width="28" height="28" rx="8" fill="#013B2D" />
                  <path d="M14 6L8 9.6V14C8 18.4 10.4 22.4 14 23.6C17.6 22.4 20 18.4 20 14V9.6L14 6Z" fill="white" opacity="0.9" />
                  <path d="M12 14L13.5 15.5L16 12" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 className={styles.title}>{ACCESS_CONTROL.title}</h2>
              <p className={styles.desc}>{ACCESS_CONTROL.description}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.2}>
            <div className={styles.checklistWrap}>
              <AnimatedChecklist items={ACCESS_CONTROL.checklist} />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.3}>
            <div className={styles.illustrationWrap}>
              <SecurityIllustration />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default AccessFoundation
