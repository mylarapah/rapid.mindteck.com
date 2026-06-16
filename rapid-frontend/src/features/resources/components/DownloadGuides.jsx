import ScrollReveal from '../../../shared/components/ScrollReveal'
import Button from '../../../shared/components/Button'
import { DOWNLOADABLE_GUIDES } from './ResourcesData'
import styles from './DownloadGuides.module.scss'

function DownloadGuides() {
  return (
    <div className={styles.wrapper}>
      <ScrollReveal direction="left" delay={0.1}>
        <h3 className={styles.heading}>{DOWNLOADABLE_GUIDES.heading}</h3>
      </ScrollReveal>

      <ul className={styles.list}>
        {DOWNLOADABLE_GUIDES.items.map((item, i) => (
          <ScrollReveal key={i} direction="up" delay={0.1 + i * 0.06}>
            <li className={styles.listItem}>
              <span className={styles.icon}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 1V10" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" />
                  <path d="M5 7L8 10L11 7" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12V14H14V12" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </span>
              <span className={styles.label}>{item}</span>
            </li>
          </ScrollReveal>
        ))}
      </ul>

      <ScrollReveal direction="up" delay={0.4}>
        <div className={styles.ctaWrap}>
          <Button variant="primary" size="lg">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" style={{ marginRight: '4px' }}>
              <path d="M9 2V12" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M5 8L9 12L13 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M2 14V16H16V14" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            Download guide pack
          </Button>
        </div>
      </ScrollReveal>
    </div>
  )
}

export default DownloadGuides
