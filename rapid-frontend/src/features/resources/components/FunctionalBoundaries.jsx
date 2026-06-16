import ScrollReveal from '../../../shared/components/ScrollReveal'
import ScopeBoundaryCard from '../../solutions/components/ScopeBoundaryCard'
import { RESOURCE_FUNCTIONAL_BOUNDARIES } from './ResourcesData'
import styles from './FunctionalBoundaries.module.scss'

function FunctionalBoundaries() {
  return (
    <section className={styles.section} id="resource-functional-boundaries" aria-label="Functional boundaries">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className={styles.heading}>{RESOURCE_FUNCTIONAL_BOUNDARIES.heading}</h2>
        </ScrollReveal>

        <div className={styles.grid}>
          <ScopeBoundaryCard
            title={RESOURCE_FUNCTIONAL_BOUNDARIES.included.title}
            items={RESOURCE_FUNCTIONAL_BOUNDARIES.included.items}
            variant="included"
            delay={0.15}
          />
          <ScopeBoundaryCard
            title={RESOURCE_FUNCTIONAL_BOUNDARIES.excluded.title}
            items={RESOURCE_FUNCTIONAL_BOUNDARIES.excluded.items}
            variant="excluded"
            delay={0.25}
          />
        </div>
      </div>
    </section>
  )
}

export default FunctionalBoundaries
