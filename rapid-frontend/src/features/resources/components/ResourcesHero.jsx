import { useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { RESOURCES_HERO } from './ResourcesData'
import styles from './ResourcesHero.module.scss'

function ResourcesHero() {
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const subRef = useRef(null)
  const illustrationRef = useRef(null)
  const card1Ref = useRef(null)
  const card2Ref = useRef(null)
  const card3Ref = useRef(null)
  const connectorRef = useRef(null)
  const glowRef = useRef(null)
  const particlesRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const container = illustrationRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    const dur = { duration: 1.2, ease: 'power2.out' }
    gsap.to(card1Ref.current, { x: x * 15, y: y * 12, ...dur })
    gsap.to(card2Ref.current, { x: x * -12, y: y * -10, ...dur })
    gsap.to(card3Ref.current, { x: x * 10, y: y * -14, ...dur })
    gsap.to(glowRef.current, { x: x * 8, y: y * 6, ...dur })
    gsap.to(particlesRef.current?.children, { x: x * 6, y: y * 5, ...dur })
  }, [])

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
          subRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )

      gsap.to(card1Ref.current, {
        y: -8,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(card1Ref.current, {
        rotation: 0.8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(card2Ref.current, {
        y: 10,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(card2Ref.current, {
        rotation: -0.6,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(card3Ref.current, {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(card3Ref.current, {
        rotation: 0.5,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(glowRef.current, {
        scale: 1.06,
        opacity: 0.7,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      if (particlesRef.current) {
        const dots = particlesRef.current.children
        gsap.to(dots, {
          y: -8,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.3,
        })
      }
    })

    const container = illustrationRef.current
    container?.addEventListener('mousemove', handleMouseMove)

    return () => {
      ctx.revert()
      container?.removeEventListener('mousemove', handleMouseMove)
    }
  }, [handleMouseMove])

  return (
    <section className={styles.hero} aria-label="Resources hero">
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 ref={titleRef} className={styles.title}>
            {RESOURCES_HERO.title}
          </h1>
          <p ref={descRef} className={styles.desc}>
            {RESOURCES_HERO.description}
          </p>
          <p ref={subRef} className={styles.subtext}>
            {RESOURCES_HERO.subtext}
          </p>
        </div>

        <div ref={illustrationRef} className={styles.illustration}>
          <div ref={glowRef} className={styles.glow} />

          <div ref={card1Ref} className={`${styles.floatingCard} ${styles.cardDoc}`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="2" y="1" width="16" height="18" rx="2" stroke="#013B2D" strokeWidth="1.3" />
              <path d="M6 6H14" stroke="#013B2D" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M6 9H14" stroke="#013B2D" strokeWidth="1.2" strokeLinecap="round" />
              <path d="M6 12H11" stroke="#013B2D" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <span className={styles.cardLabel}>Product Guide</span>
          </div>

          <div ref={card2Ref} className={`${styles.floatingCard} ${styles.cardLock}`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="3" y="9" width="14" height="9" rx="2" stroke="#013B2D" strokeWidth="1.3" />
              <path d="M6 9V6C6 3.8 7.8 2 10 2C12.2 2 14 3.8 14 6V9" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" />
              <circle cx="10" cy="13" r="1.5" fill="#013B2D" />
            </svg>
            <span className={styles.cardLabel}>Security Guide</span>
          </div>

          <div ref={card3Ref} className={`${styles.floatingCard} ${styles.cardDownload}`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 2V13" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" />
              <path d="M6 9L10 13L14 9" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 15V17H17V15" stroke="#013B2D" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
            <span className={styles.cardLabel}>Downloads</span>
          </div>

          <svg ref={connectorRef} className={styles.connector} viewBox="0 0 200 160" fill="none" aria-hidden="true">
            <path
              d="M20 80 C60 20, 100 10, 140 40 C160 55, 170 75, 180 100"
              stroke="#013B2D"
              strokeWidth="0.8"
              strokeDasharray="4 5"
              opacity="0.25"
            />
            <path
              d="M30 110 C70 130, 110 120, 150 90 C170 75, 180 55, 190 40"
              stroke="#0E8F5A"
              strokeWidth="0.6"
              strokeDasharray="3 6"
              opacity="0.2"
            />
          </svg>

          <div ref={particlesRef} className={styles.particles}>
            <div className={styles.particle} style={{ top: '15%', left: '10%' }} />
            <div className={styles.particle} style={{ top: '70%', left: '25%', width: '6px', height: '6px' }} />
            <div className={styles.particle} style={{ top: '25%', left: '70%', width: '5px', height: '5px' }} />
            <div className={styles.particle} style={{ top: '80%', left: '80%' }} />
            <div className={styles.particle} style={{ top: '50%', left: '55%', width: '4px', height: '4px' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ResourcesHero
