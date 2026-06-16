import ScrollReveal from '../../../shared/components/ScrollReveal'
import ProblemCard from './ProblemCard'
import { BUSINESS_PROBLEMS } from './SolutionsData'
import styles from './BusinessProblems.module.scss'

function BusinessProblems() {
  return (
    <section className={styles.section} id="business-problems" aria-label="Business problems">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className={styles.heading}>{BUSINESS_PROBLEMS.heading}</h2>
        </ScrollReveal>

        <div className={styles.grid}>
          {BUSINESS_PROBLEMS.cards.map((card, i) => (
            <ProblemCard
              key={card.number}
              number={card.number}
              title={card.title}
              description={card.description}
              delay={0.1 + i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default BusinessProblems
