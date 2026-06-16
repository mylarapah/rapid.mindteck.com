import { useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router-dom'
import { FEATURES_HERO } from '../featuresData'
import Button from '../../../shared/components/Button'
import FeaturesHeroImage from './FeaturesHeroImage'
import styles from './FeaturesHero.module.scss'

function FeaturesHero() {
  const navigate = useNavigate()
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const ctaRef = useRef(null)
  const illustrationRef = useRef(null)

  const handleSignIn = useCallback(() => navigate('/sign-in'), [navigate])
  const handleDownloadGuide = useCallback(() => navigate('/resources'), [navigate])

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
          ctaRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.3'
        )
        .fromTo(
          illustrationRef.current,
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.5'
        )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className={styles.hero} aria-label="Features hero">
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.container}>
            <h1 ref={titleRef} className={styles.title}>
              {FEATURES_HERO.title}
            </h1>
            <p ref={descRef} className={styles.desc}>
              {FEATURES_HERO.description}
            </p>
            <div ref={ctaRef} className={styles.cta}>
              <Button variant="primary" size="lg" onClick={handleSignIn}>
                Sign In
              </Button>
              <Button variant="secondary" size="lg" onClick={handleDownloadGuide}>
                Download Guide
              </Button>
            </div>
          </div>
          <div ref={illustrationRef} className={styles.illustration}>
            <FeaturesHeroImage />
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesHero
