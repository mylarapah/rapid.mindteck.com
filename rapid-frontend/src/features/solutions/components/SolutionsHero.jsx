import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { SOLUTIONS_HERO } from './SolutionsData'
import Button from '../../../shared/components/Button'
import styles from './SolutionsHero.module.scss'

function SolutionsHero() {
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const paraRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3 }
      )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          paraRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className={styles.hero} aria-label="Solutions hero">
      <div className={styles.inner}>
        <div className={styles.container}>
          <h1 ref={titleRef} className={styles.title}>
            {SOLUTIONS_HERO.title}
          </h1>
          <p ref={descRef} className={styles.desc}>
            {SOLUTIONS_HERO.paragraphs[0]}
          </p>
          <p ref={paraRef} className={styles.para}>
            {SOLUTIONS_HERO.paragraphs[1]}
          </p>
          <div ref={ctaRef} className={styles.cta}>
            <Button variant="primary" size="lg">
              Explore Features
            </Button>
            <Button variant="secondary" size="lg">
              View Documentation
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SolutionsHero
