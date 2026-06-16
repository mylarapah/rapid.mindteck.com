import ScrollReveal from '../../../shared/components/ScrollReveal'
import { RESOURCE_SOLUTION_AREAS } from './ResourcesData'
import styles from './SolutionAreas.module.scss'

const areaIcons = [
  <svg key="leadership" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z" stroke="#013B2D" strokeWidth="1.5" />
    <path d="M3 21C4.5 18 7.5 16 12 16C16.5 16 19.5 18 21 21" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="9" r="2" fill="#013B2D" />
  </svg>,
  <svg key="finance" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="3" stroke="#013B2D" strokeWidth="1.5" />
    <path d="M12 8V16" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M8 12H16" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
  <svg key="admin" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="11" width="18" height="10" rx="2" stroke="#013B2D" strokeWidth="1.5" />
    <path d="M7 11V7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7V11" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M12 15V17" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
  </svg>,
]

function SolutionAreas() {
  return (
    <div className={styles.wrapper}>
      <ScrollReveal direction="right" delay={0.1}>
        <h3 className={styles.heading}>{RESOURCE_SOLUTION_AREAS.heading}</h3>
      </ScrollReveal>
      <div className={styles.areas}>
        {RESOURCE_SOLUTION_AREAS.areas.map((area, i) => (
          <ScrollReveal key={area.title} direction="up" delay={0.15 + i * 0.1}>
            <div className={styles.area}>
              <div className={styles.iconWrap}>{areaIcons[i]}</div>
              <div className={styles.areaContent}>
                <h4 className={styles.areaTitle}>{area.title}</h4>
                <p className={styles.areaDesc}>{area.description}</p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}

export default SolutionAreas
