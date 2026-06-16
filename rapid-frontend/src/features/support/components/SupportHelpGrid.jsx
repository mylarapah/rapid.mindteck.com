import { motion } from 'framer-motion'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import Card from '../../../shared/components/Card'
import { SUPPORT_HELP_CARDS } from '../supportData'
import styles from './SupportHelpGrid.module.scss'

function SupportHelpGrid() {
  return (
    <section className={styles.section} id="support-help" aria-label="What support can help with">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className={styles.heading}>What support can help with</h2>
        </ScrollReveal>

        <div className={styles.grid}>
          {SUPPORT_HELP_CARDS.map((card, i) => (
            <ScrollReveal key={card.title} direction="up" delay={0.1 + i * 0.08}>
              <motion.div whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <Card className={styles.card}>
                  <h3 className={styles.cardTitle}>{card.title}</h3>
                  <ul className={styles.list}>
                    {card.items.map((item, j) => (
                      <li key={j} className={styles.item}>
                        <span className={styles.dot} />
                        <span className={styles.text}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SupportHelpGrid
