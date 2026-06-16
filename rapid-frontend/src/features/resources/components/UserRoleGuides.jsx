import { motion } from 'framer-motion'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import Card from '../../../shared/components/Card'
import { USER_ROLE_GUIDES } from './ResourcesData'
import styles from './UserRoleGuides.module.scss'

const roleIcons = [
  <svg key="exec" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="8" r="4" stroke="#013B2D" strokeWidth="1.5" />
    <path d="M4 22C4 17.6 7.6 14 12 14C16.4 14 20 17.6 20 22" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M16 5L18 7L22 3" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="admin" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="13" width="18" height="8" rx="2" stroke="#013B2D" strokeWidth="1.5" />
    <path d="M7 13V9C7 6.2 9.2 4 12 4C14.8 4 17 6.2 17 9V13" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="17" r="1.5" fill="#013B2D" />
  </svg>,
  <svg key="general" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="#013B2D" strokeWidth="1.5" />
    <path d="M12 7V12L15 15" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
]

function UserRoleGuides() {
  return (
    <div className={styles.wrapper}>
      <ScrollReveal direction="right" delay={0.1}>
        <h3 className={styles.heading}>{USER_ROLE_GUIDES.heading}</h3>
      </ScrollReveal>

      <div className={styles.grid}>
        {USER_ROLE_GUIDES.cards.map((card, i) => (
          <ScrollReveal key={card.title} direction="up" delay={0.15 + i * 0.1}>
            <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
              <Card className={styles.card}>
                <div className={styles.cardIcon}>{roleIcons[i]}</div>
                <h4 className={styles.cardTitle}>{card.title}</h4>
                <ul className={styles.bulletList}>
                  {card.bullets.map((b, j) => (
                    <li key={j} className={styles.bullet}>
                      <span className={styles.bulletDot} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}

export default UserRoleGuides
