import ScrollReveal from '../../../shared/components/ScrollReveal'
import Card from '../../../shared/components/Card'
import Button from '../../../shared/components/Button'
import { TRAINING_SUPPORT } from './ResourcesData'
import styles from './TrainingSupportSection.module.scss'

function TrainingSupportSection() {
  const [left, right] = TRAINING_SUPPORT

  return (
    <section className={styles.section} id="training-support" aria-label="Training and support">
      <div className={styles.inner}>
        <div className={styles.grid}>
          <ScrollReveal direction="left" delay={0.1}>
            <Card className={styles.card}>
              <div className={styles.iconWrap}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect width="28" height="28" rx="8" fill="#013B2D" />
                  <path d="M14 8L8 12.5V20H20V12.5L14 8Z" fill="white" opacity="0.9" />
                  <rect x="12" y="15" width="4" height="5" fill="#013B2D" opacity="0.15" />
                  <path d="M14 8L20 12.5" stroke="white" strokeWidth="0.8" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>{left.title}</h3>
              <p className={styles.cardDesc}>{left.description}</p>
            </Card>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.2}>
            <Card className={styles.card}>
              <div className={styles.iconWrap}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <rect width="28" height="28" rx="8" fill="#013B2D" />
                  <path d="M8 10H20V20H8V10Z" fill="white" opacity="0.9" />
                  <path d="M10 10V8C10 6.9 10.9 6 12 6H16C17.1 6 18 6.9 18 8V10" stroke="#013B2D" strokeWidth="1" />
                  <circle cx="14" cy="15" r="2" fill="#013B2D" opacity="0.15" />
                </svg>
              </div>
              <h3 className={styles.cardTitle}>{right.title}</h3>
              <p className={styles.cardDesc}>{right.description}</p>
              <div className={styles.cardCta}>
                <Button variant="primary" size="md">
                  {right.buttons[0]}
                </Button>
                <Button variant="secondary" size="md">
                  {right.buttons[1]}
                </Button>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default TrainingSupportSection
