import ScrollReveal from '../../../shared/components/ScrollReveal'
import { DEPLOYMENT_SCOPE } from './SolutionsData'
import styles from './DeploymentScope.module.scss'

function DeploymentScope() {
  return (
    <section className={styles.section} id="deployment-scope" aria-label="Deployment scope">
      <div className={`${styles.inner} ${styles.innerGreen}`}>
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className={styles.heading}>{DEPLOYMENT_SCOPE.heading}</h2>
          <p className={styles.desc}>{DEPLOYMENT_SCOPE.description}</p>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default DeploymentScope
