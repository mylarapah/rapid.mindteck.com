import ScrollReveal from '../../../shared/components/ScrollReveal'
import FeatureGridCard from './FeatureGridCard'
import { ROLE_BASED } from '../featuresData'
import styles from './RoleBasedWorkspace.module.scss'

const icons = [
  <svg key="exec" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2" y="3" width="20" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 21H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M12 17V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" />
  </svg>,
  <svg key="admin" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
    <path d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M16 6L18 8L22 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="route" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>,
]

function RoleBasedWorkspace() {
  return (
    <section className={styles.section} id="role-based" aria-label="Role-based workspace">
      <div className={`${styles.inner} ${styles.innerWhite}`}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.header}>
            <h2 className={styles.title}>{ROLE_BASED.title}</h2>
            <p className={styles.desc}>{ROLE_BASED.description}</p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {ROLE_BASED.cards.map((card, i) => (
            <FeatureGridCard
              key={card.title}
              icon={icons[i]}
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

export default RoleBasedWorkspace
