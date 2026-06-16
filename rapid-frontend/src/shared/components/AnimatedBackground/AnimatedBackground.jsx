import { useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import styles from './AnimatedBackground.module.scss'

function AnimatedBackground() {
  const containerRef = useRef(null)
  const volume1Ref = useRef(null)
  const volume2Ref = useRef(null)
  const volume3Ref = useRef(null)
  const outerRingRef = useRef(null)
  const midRingRef = useRef(null)
  const innerRingRef = useRef(null)
  const coreRef = useRef(null)
  const haloRef = useRef(null)
  const accent1Ref = useRef(null)
  const accent2Ref = useRef(null)
  const squareRef = useRef(null)
  const dustRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    const slow = { duration: 1.5, ease: 'power2.out' }
    const slower = { duration: 2.2, ease: 'power2.out' }

    gsap.to(coreRef.current, { x: x * 18, y: y * 18, ...slow })
    gsap.to(haloRef.current, { x: x * 12, y: y * 12, ...slower })
    gsap.to(accent1Ref.current, { x: x * 28, y: y * 22, ...slow })
    gsap.to(accent2Ref.current, { x: x * -24, y: y * -18, ...slower })
    gsap.to(squareRef.current, { x: x * -32, y: y * -28, ...slower })
    gsap.to(volume1Ref.current, { x: x * 6, y: y * 6, duration: 3, ease: 'power2.out' })
    gsap.to(volume2Ref.current, { x: x * -4, y: y * -5, duration: 3.5, ease: 'power2.out' })
    gsap.to(volume3Ref.current, { x: x * 3, y: y * -4, duration: 4, ease: 'power2.out' })
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(outerRingRef.current, {
        rotationZ: 360,
        duration: 50,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(midRingRef.current, {
        rotationZ: -360,
        duration: 35,
        repeat: -1,
        ease: 'none',
      })
      gsap.to(midRingRef.current, {
        rotationX: 2.5,
        rotationY: 1.5,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(innerRingRef.current, {
        rotationZ: -360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      })
      gsap.to(innerRingRef.current, {
        rotationX: -3.5,
        rotationY: 2.5,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(coreRef.current, {
        rotation: 360,
        duration: 40,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(haloRef.current, {
        scale: 1.12,
        opacity: 0.7,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(accent1Ref.current, {
        x: 22, y: -16,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(accent1Ref.current, {
        scale: 1.15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(accent2Ref.current, {
        x: -20, y: 18,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(accent2Ref.current, {
        scale: 0.85,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(squareRef.current, {
        y: -18, x: 10,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to(squareRef.current, {
        rotation: 25,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(dustRef.current, {
        rotationZ: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      })
    }, containerRef)

    const container = containerRef.current
    container?.addEventListener('mousemove', handleMouseMove)

    return () => {
      ctx.revert()
      container?.removeEventListener('mousemove', handleMouseMove)
    }
  }, [handleMouseMove])

  return (
    <div ref={containerRef} className={styles.container} aria-hidden="true">
      <div ref={volume1Ref} className={styles.volume1} />
      <div ref={volume2Ref} className={styles.volume2} />
      <div ref={volume3Ref} className={styles.volume3} />

      <div ref={outerRingRef} className={styles.outerRing}>
        <svg viewBox="0 0 420 420" className={styles.ringSvg}>
          <defs>
            <linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(117,107,255,0.18)" />
              <stop offset="100%" stopColor="rgba(115,165,255,0.06)" />
            </linearGradient>
          </defs>
          <circle cx="210" cy="210" r="195" fill="none" stroke="url(#rg1)" strokeWidth="1" strokeDasharray="4 10" />
          <circle cx="210" cy="210" r="170" fill="none" stroke="rgba(117,107,255,0.05)" strokeWidth="0.5" />
        </svg>
      </div>

      <div ref={midRingRef} className={styles.midRing}>
        <svg viewBox="0 0 360 360" className={styles.ringSvg}>
          <defs>
            <linearGradient id="rg2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(115,165,255,0.14)" />
              <stop offset="100%" stopColor="rgba(117,107,255,0.05)" />
            </linearGradient>
          </defs>
          <circle cx="180" cy="180" r="155" fill="none" stroke="url(#rg2)" strokeWidth="0.8" strokeDasharray="3 7" />
          <circle cx="180" cy="180" r="130" fill="none" stroke="rgba(115,165,255,0.06)" strokeWidth="0.5" />
        </svg>
      </div>

      <div ref={innerRingRef} className={styles.innerRing}>
        <svg viewBox="0 0 280 280" className={styles.ringSvg}>
          <defs>
            <linearGradient id="rg3" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(115,165,255,0.2)" />
              <stop offset="100%" stopColor="rgba(117,107,255,0.07)" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="140" r="115" fill="none" stroke="url(#rg3)" strokeWidth="0.7" strokeDasharray="2 5" />
          <circle cx="140" cy="140" r="85" fill="none" stroke="rgba(117,107,255,0.04)" strokeWidth="0.4" />
        </svg>
      </div>

      <div ref={coreRef} className={styles.core} />
      <div ref={haloRef} className={styles.halo} />

      <div ref={accent1Ref} className={styles.accent1} />
      <div ref={accent2Ref} className={styles.accent2} />

      <div ref={squareRef} className={styles.square}>
        <svg viewBox="0 0 44 44" width="44" height="44">
          <defs>
            <linearGradient id="sqGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(117,107,255,0.12)" />
              <stop offset="100%" stopColor="rgba(115,165,255,0.05)" />
            </linearGradient>
          </defs>
          <rect x="1.5" y="1.5" width="41" height="41" rx="10" fill="url(#sqGrad)" stroke="rgba(117,107,255,0.2)" strokeWidth="1" />
        </svg>
      </div>

      <div ref={dustRef} className={styles.dustRing}>
        <div className={styles.dust1} />
        <div className={styles.dust2} />
        <div className={styles.dust3} />
        <div className={styles.dust4} />
      </div>
    </div>
  )
}

export default AnimatedBackground
