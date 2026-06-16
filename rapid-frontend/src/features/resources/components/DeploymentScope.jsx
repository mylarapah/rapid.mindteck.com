import ScrollReveal from '../../../shared/components/ScrollReveal'
import { RESOURCE_DEPLOYMENT_SCOPE } from './ResourcesData'
import styles from './DeploymentScope.module.scss'

function DeploymentScope() {
  return (
    <section className={styles.section} id="resource-deployment-scope" aria-label="Deployment scope">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.container}>
            <h2 className={styles.heading}>{RESOURCE_DEPLOYMENT_SCOPE.heading}</h2>
            <p className={styles.desc}>{RESOURCE_DEPLOYMENT_SCOPE.description}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default DeploymentScope
