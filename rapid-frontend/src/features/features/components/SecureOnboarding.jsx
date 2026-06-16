import ScrollReveal from '../../../shared/components/ScrollReveal'
import FeatureGridCard from './FeatureGridCard'
import { ONBOARDING } from '../featuresData'
import styles from './SecureOnboarding.module.scss'

const onboardingIcons = [
  <svg key="invite" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" stroke="currentColor" strokeWidth="1.5" />
    <path d="M3 21C4.5 18 7.5 16 12 16C16.5 16 19.5 18 21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M16 6L18 8L22 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="auth" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 11V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="16" r="1.5" fill="currentColor" />
  </svg>,
  <svg key="recovery" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.5 3 16.5 4.5 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M2 22L4.5 18L8 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M12 7V12L15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
]

function SecureOnboarding() {
  return (
    <section className={styles.section} id="onboarding" aria-label="Secure onboarding">
      <div className={`${styles.inner} ${styles.innerGreen}`}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.header}>
            <h2 className={styles.title}>{ONBOARDING.title}</h2>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {ONBOARDING.cards.map((card, i) => (
            <FeatureGridCard
              key={card.title}
              icon={onboardingIcons[i]}
              title={card.title}
              description={card.description}
              delay={0.15 + i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default SecureOnboarding
