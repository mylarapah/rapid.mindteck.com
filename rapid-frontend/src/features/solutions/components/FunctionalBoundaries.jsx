import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import Button from '../../../shared/components/Button'
import ScopeBoundaryCard from './ScopeBoundaryCard'
import { FOCUSED_PLATFORM, FUNCTIONAL_BOUNDARIES } from './SolutionsData'
import styles from './FunctionalBoundaries.module.scss'

function FunctionalBoundaries() {
  const navigate = useNavigate()
  const handleFeatures = useCallback(() => navigate('/features'), [navigate])

  return (
    <section className={styles.section} id="functional-boundaries" aria-label="Functional boundaries">
      <div className={`${styles.inner} ${styles.innerGreen}`}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.header}>
            <h2 className={styles.heading}>{FOCUSED_PLATFORM.heading}</h2>
            <p className={styles.desc}>{FOCUSED_PLATFORM.description}</p>
            <div className={styles.cta}>
              <Button variant="primary" size="lg" onClick={handleFeatures}>
                {FOCUSED_PLATFORM.cta}
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          <div className={styles.includedWrap}>
            <ScopeBoundaryCard
              title={FUNCTIONAL_BOUNDARIES.included.title}
              items={FUNCTIONAL_BOUNDARIES.included.items}
              variant="included"
              delay={0.15}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default FunctionalBoundaries
