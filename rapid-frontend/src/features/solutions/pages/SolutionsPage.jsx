import SolutionsHero from '../components/SolutionsHero'
import WhatRapidCovers from '../components/WhatRapidCovers'
import BusinessProblems from '../components/BusinessProblems'
import SolutionAreas from '../components/SolutionAreas'
import DeploymentScope from '../components/DeploymentScope'
import FunctionalBoundaries from '../components/FunctionalBoundaries'
import styles from './SolutionsPage.module.scss'

function SolutionsPage() {
  return (
    <>
      <SolutionsHero />

      <section className={styles.section} id="coverage" aria-label="Coverage">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <WhatRapidCovers />
        </div>
      </section>

      <section className={styles.section} id="business-problems" aria-label="Business problems">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <BusinessProblems />
        </div>
      </section>

      <section className={styles.section} id="solution-areas" aria-label="Solution areas">
        <div className={`${styles.inner} ${styles.innerGreen}`}>
          <SolutionAreas />
        </div>
      </section>

      <DeploymentScope />
      <FunctionalBoundaries />
    </>
  )
}

export default SolutionsPage
