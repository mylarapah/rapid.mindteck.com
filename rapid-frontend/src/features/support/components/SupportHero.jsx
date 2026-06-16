import { useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import { SUPPORT_HERO } from '../supportData'
import styles from './SupportHero.module.scss'

function SupportHero() {
  const titleRef = useRef(null)
  const descRef = useRef(null)
  const paraRef = useRef(null)
  const illustrationRef = useRef(null)
  const headsetRef = useRef(null)
  const chatRef = useRef(null)
  const shieldRef = useRef(null)
  const mailRef = useRef(null)
  const glowRef = useRef(null)
  const orbitRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const container = illustrationRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    const dur = { duration: 1.2, ease: 'power2.out' }
    gsap.to(headsetRef.current, { x: x * 16, y: y * 12, ...dur })
    gsap.to(chatRef.current, { x: x * -14, y: y * -10, ...dur })
    gsap.to(shieldRef.current, { x: x * 12, y: y * -14, ...dur })
    gsap.to(mailRef.current, { x: x * -10, y: y * 8, ...dur })
    gsap.to(glowRef.current, { x: x * 6, y: y * 5, ...dur })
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
          paraRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.3'
        )

      gsap.to(headsetRef.current, {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(headsetRef.current, {
        rotation: 1.2,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(chatRef.current, {
        y: 8,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(chatRef.current, {
        rotation: -0.8,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(shieldRef.current, {
        y: -7,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(shieldRef.current, {
        rotation: 0.6,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(mailRef.current, {
        y: 9,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(mailRef.current, {
        rotation: -0.5,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(glowRef.current, {
        scale: 1.08,
        opacity: 0.65,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(orbitRef.current, {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: 'none',
      })
    })

    const container = illustrationRef.current
    container?.addEventListener('mousemove', handleMouseMove)

    return () => {
      ctx.revert()
      container?.removeEventListener('mousemove', handleMouseMove)
    }
  }, [handleMouseMove])

  return (
    <section className={styles.hero} aria-label="Support hero">
      <div className={styles.inner}>
        <div className={styles.content}>
          <h1 ref={titleRef} className={styles.title}>
            {SUPPORT_HERO.title}
          </h1>
          <p ref={descRef} className={styles.desc}>
            {SUPPORT_HERO.paragraphs[0]}
          </p>
          <p ref={paraRef} className={styles.para}>
            {SUPPORT_HERO.paragraphs[1]}
          </p>
        </div>

        <div ref={illustrationRef} className={styles.illustration}>
          <div ref={glowRef} className={styles.glow} />

          <svg ref={orbitRef} className={styles.orbit} viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <circle cx="100" cy="100" r="85" stroke="#013B2D" strokeWidth="0.5" strokeDasharray="4 6" opacity="0.15" />
            <circle cx="100" cy="100" r="65" stroke="#0E8F5A" strokeWidth="0.4" strokeDasharray="3 8" opacity="0.12" />
          </svg>

          <div ref={headsetRef} className={`${styles.iconCard} ${styles.headset}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 14V12C4 7.6 7.6 4 12 4C16.4 4 20 7.6 20 12V14" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" />
              <rect x="2" y="14" width="5" height="7" rx="2" fill="#013B2D" opacity="0.1" stroke="#013B2D" strokeWidth="1" />
              <rect x="17" y="14" width="5" height="7" rx="2" fill="#013B2D" opacity="0.1" stroke="#013B2D" strokeWidth="1" />
              <path d="M9 21H15" stroke="#013B2D" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>

          <div ref={chatRef} className={`${styles.iconCard} ${styles.chat}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H8L12 23L16 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4Z" fill="#013B2D" opacity="0.08" stroke="#013B2D" strokeWidth="1.3" />
              <circle cx="8" cy="12" r="1.5" fill="#013B2D" />
              <circle cx="12" cy="12" r="1.5" fill="#013B2D" />
              <circle cx="16" cy="12" r="1.5" fill="#013B2D" />
            </svg>
          </div>

          <div ref={shieldRef} className={`${styles.iconCard} ${styles.shield}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2L3 7V12C3 17.2 7.1 22.2 12 23C16.9 22.2 21 17.2 21 12V7L12 2Z" fill="#013B2D" opacity="0.08" stroke="#013B2D" strokeWidth="1.3" />
              <path d="M9 12L11 14L15 10" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div ref={mailRef} className={`${styles.iconCard} ${styles.mail}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect x="2" y="5" width="20" height="14" rx="3" stroke="#013B2D" strokeWidth="1.3" />
              <path d="M2 7L12 13L22 7" stroke="#013B2D" strokeWidth="1.3" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SupportHero
