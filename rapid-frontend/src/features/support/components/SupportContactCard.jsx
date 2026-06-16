import ScrollReveal from '../../../shared/components/ScrollReveal'
import Button from '../../../shared/components/Button'
import { SUPPORT_CONTACT } from '../supportData'
import styles from './SupportContactCard.module.scss'

function SupportContactCard() {
  return (
    <section className={styles.section} id="support-contact" aria-label="Reach support team">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.card}>
            <h2 className={styles.heading}>{SUPPORT_CONTACT.heading}</h2>
            <p className={styles.text}>{SUPPORT_CONTACT.text}</p>
            <div className={styles.cta}>
              <Button variant="primary" size="lg">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ marginRight: '4px' }}>
                  <rect x="2" y="3" width="12" height="10" rx="2" stroke="white" strokeWidth="1.2" />
                  <path d="M2 5L8 9L14 5" stroke="white" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
                {SUPPORT_CONTACT.email}
              </Button>
              <Button variant="secondary" size="lg">
                Email RAPID Support
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default SupportContactCard
