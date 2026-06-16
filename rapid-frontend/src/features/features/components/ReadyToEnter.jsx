import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import Button from '../../../shared/components/Button'
import { READY_TO_ENTER } from '../featuresData'
import styles from './ReadyToEnter.module.scss'

function ReadyToEnter() {
  const navigate = useNavigate()

  const handleSignIn = useCallback(() => navigate('/sign-in'), [navigate])
  const handleViewSolutions = useCallback(() => navigate('/solutions'), [navigate])

  return (
    <section className={styles.section} id="ready-to-enter" aria-label="Ready to enter">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <div className={styles.container}>
            <h2 className={styles.title}>{READY_TO_ENTER.title}</h2>
            <p className={styles.desc}>{READY_TO_ENTER.description}</p>
            <div className={styles.cta}>
              <Button variant="primary" size="lg" onClick={handleSignIn}>
                Open Sign-in Page
              </Button>
              <Button variant="secondary" size="lg" onClick={handleViewSolutions}>
                View Solutions
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default ReadyToEnter
