import { useRef, useEffect, useCallback } from 'react'
import { gsap } from 'gsap'
import styles from './FeaturesHeroImage.module.scss'

function FeaturesHeroImage() {
  const containerRef = useRef(null)
  const glowRef = useRef(null)
  const ringOuterRef = useRef(null)
  const ringInnerRef = useRef(null)
  const shieldRef = useRef(null)
  const shieldGlowRef = useRef(null)
  const shieldCheckRef = useRef(null)
  const authCardRef = useRef(null)
  const userCardRef = useRef(null)
  const nodeRef = useRef(null)
  const badgeRef = useRef(null)
  const widgetRef = useRef(null)
  const docRef = useRef(null)
  const orbitDotsRef = useRef(null)
  const particleRef = useRef(null)

  const cards = useRef([])

  useEffect(() => {
    cards.current = [
      authCardRef, userCardRef, nodeRef, badgeRef, widgetRef, docRef,
    ].filter(r => r.current)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(shieldRef.current, {
        y: -8,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(shieldGlowRef.current, {
        scale: 1.08,
        opacity: 0.6,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(shieldCheckRef.current, {
        scale: 1.05,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      const cardConfigs = [
        { ref: authCardRef, y: -10, dur: 6, delay: 0.3 },
        { ref: userCardRef, y: 8, dur: 5.5, delay: 1.2 },
        { ref: nodeRef, y: -7, dur: 7, delay: 0.8 },
        { ref: badgeRef, y: 9, dur: 5, delay: 2.1 },
        { ref: widgetRef, y: -8, dur: 6.5, delay: 1.6 },
        { ref: docRef, y: 7, dur: 5.8, delay: 0.5 },
      ]

      cardConfigs.forEach(({ ref, y, dur, delay }) => {
        if (!ref.current) return
        gsap.to(ref.current, {
          y: y,
          duration: dur,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay,
        })
      })

      gsap.to(ringOuterRef.current, {
        rotationZ: 360,
        duration: 40,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(ringInnerRef.current, {
        rotationZ: -360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(glowRef.current, {
        scale: 1.06,
        opacity: 0.8,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(orbitDotsRef.current, {
        rotationZ: 360,
        duration: 20,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(particleRef.current, {
        rotationZ: 360,
        duration: 35,
        repeat: -1,
        ease: 'none',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const handleMouseMove = useCallback((e) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    const dur = { duration: 1.2, ease: 'power2.out' }
    const durSlow = { duration: 1.8, ease: 'power2.out' }

    gsap.to(shieldRef.current, { x: x * 8, y: y * 8, ...dur })
    gsap.to(shieldGlowRef.current, { x: x * 6, y: y * 6, ...durSlow })

    const cards = [authCardRef, userCardRef, nodeRef, badgeRef, widgetRef, docRef]
    cards.forEach(ref => {
      if (!ref.current) return
      gsap.to(ref.current, {
        x: x * (14 + Math.random() * 4),
        y: y * (12 + Math.random() * 4),
        duration: 1.4 + Math.random() * 0.4,
        ease: 'power2.out',
      })
    })

    gsap.to(ringOuterRef.current, { x: x * 3, y: y * 3, ...durSlow })
    gsap.to(ringInnerRef.current, { x: x * 4, y: y * 4, ...durSlow })
  }, [])

  const handleMouseEnter = useCallback(() => {
    gsap.to(shieldRef.current, {
      y: -16,
      scale: 1.03,
      duration: 0.5,
      ease: 'power2.out',
    })
    gsap.to(shieldGlowRef.current, {
      scale: 1.15,
      opacity: 0.75,
      duration: 0.5,
      ease: 'power2.out',
    })
  }, [])

  const handleMouseLeave = useCallback(() => {
    gsap.to(shieldRef.current, {
      y: 0,
      scale: 1,
      x: 0,
      duration: 0.6,
      ease: 'power2.out',
    })
    gsap.to(shieldGlowRef.current, {
      scale: 1,
      opacity: 0.5,
      x: 0,
      duration: 0.6,
      ease: 'power2.out',
    })
    const cards = [authCardRef, userCardRef, nodeRef, badgeRef, widgetRef, docRef]
    cards.forEach(ref => {
      if (!ref.current) return
      gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: 'power2.out' })
    })
    gsap.to(ringOuterRef.current, { x: 0, y: 0, duration: 0.8, ease: 'power2.out' })
    gsap.to(ringInnerRef.current, { x: 0, y: 0, duration: 0.8, ease: 'power2.out' })
  }, [])

  return (
    <div
      ref={containerRef}
      className={styles.wrapper}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-hidden="true"
    >
      <div ref={glowRef} className={styles.glow} />

      <div ref={ringOuterRef} className={styles.ringOuter}>
        <svg viewBox="0 0 400 400" className={styles.ringSvg}>
          <defs>
            <linearGradient id="heroRingOuter" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="rgba(1,59,45,0.10)" />
              <stop offset="100%" stopColor="rgba(1,59,45,0.03)" />
            </linearGradient>
          </defs>
          <circle cx="200" cy="200" r="185" fill="none" stroke="url(#heroRingOuter)" strokeWidth="0.8" strokeDasharray="4 10" />
          <circle cx="200" cy="200" r="160" fill="none" stroke="rgba(1,59,45,0.04)" strokeWidth="0.5" />
        </svg>
      </div>

      <div ref={ringInnerRef} className={styles.ringInner}>
        <svg viewBox="0 0 280 280" className={styles.ringSvg}>
          <defs>
            <linearGradient id="heroRingInner" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(1,59,45,0.08)" />
              <stop offset="100%" stopColor="rgba(1,59,45,0.02)" />
            </linearGradient>
          </defs>
          <circle cx="140" cy="140" r="125" fill="none" stroke="url(#heroRingInner)" strokeWidth="0.6" strokeDasharray="3 8" />
          <circle cx="140" cy="140" r="95" fill="none" stroke="rgba(1,59,45,0.03)" strokeWidth="0.4" />
        </svg>
      </div>

      <div ref={orbitDotsRef} className={styles.orbitDots}>
        <div className={styles.dot} style={{ top: '18%', left: '50%' }} />
        <div className={styles.dot} style={{ top: '50%', left: '82%' }} />
        <div className={styles.dot} style={{ top: '82%', left: '50%' }} />
        <div className={styles.dot} style={{ top: '50%', left: '18%' }} />
        <div className={styles.dot} style={{ top: '30%', left: '75%' }} />
        <div className={styles.dot} style={{ top: '70%', left: '25%' }} />
      </div>

      <div ref={particleRef} className={styles.particles}>
        <div className={styles.particle} style={{ top: '15%', left: '30%', width: 4, height: 4, opacity: 0.3 }} />
        <div className={styles.particle} style={{ top: '75%', left: '70%', width: 3, height: 3, opacity: 0.25 }} />
        <div className={styles.particle} style={{ top: '25%', left: '80%', width: 5, height: 5, opacity: 0.2 }} />
        <div className={styles.particle} style={{ top: '80%', left: '20%', width: 3, height: 3, opacity: 0.3 }} />
        <div className={styles.particle} style={{ top: '40%', left: '10%', width: 4, height: 4, opacity: 0.2 }} />
        <div className={styles.particle} style={{ top: '60%', left: '90%', width: 3, height: 3, opacity: 0.25 }} />
      </div>

      <div ref={shieldGlowRef} className={styles.shieldGlow} />

      <div ref={shieldRef} className={styles.shield}>
        <svg viewBox="0 0 200 230" fill="none" className={styles.shieldSvg}>
          <defs>
            <linearGradient id="shieldBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FCFCFB" />
              <stop offset="100%" stopColor="#F5F4EF" />
            </linearGradient>
            <linearGradient id="shieldInner" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
            </linearGradient>
            <linearGradient id="shieldBorder" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#013B2D" />
              <stop offset="50%" stopColor="rgba(1,59,45,0.3)" />
              <stop offset="100%" stopColor="#013B2D" />
            </linearGradient>
          </defs>

          <path
            d="M100 8L185 42V112C185 172 148 218 100 228C52 218 15 172 15 112V42L100 8Z"
            fill="rgba(1,59,45,0.06)"
            className={styles.shadowLayer}
          />

          <path
            d="M100 4L188 40V112C188 174 150 221 100 232C50 221 12 174 12 112V40L100 4Z"
            fill="url(#shieldBorder)"
            stroke="none"
          />

          <path
            d="M100 12L180 46V112C180 170 144 214 100 224C56 214 20 170 20 112V46L100 12Z"
            fill="url(#shieldBody)"
          />

          <path
            d="M100 12L180 46V112C180 170 144 214 100 224C56 214 20 170 20 112V46L100 12Z"
            fill="url(#shieldInner)"
          />

          <path
            d="M100 12L180 46V112C180 170 144 214 100 224C56 214 20 170 20 112V46L100 12Z"
            stroke="rgba(1,59,45,0.12)"
            strokeWidth="1"
          />

          <path
            d="M40 52L100 20L160 52"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
          />

          <rect x="70" y="100" width="60" height="3" rx="1.5" fill="rgba(1,59,45,0.08)" />
          <rect x="80" y="108" width="40" height="3" rx="1.5" fill="rgba(1,59,45,0.05)" />
          <rect x="75" y="116" width="50" height="3" rx="1.5" fill="rgba(1,59,45,0.06)" />
          <rect x="85" y="124" width="30" height="3" rx="1.5" fill="rgba(1,59,45,0.04)" />

          <rect x="65" y="140" width="70" height="20" rx="4" fill="rgba(1,59,45,0.04)" stroke="rgba(1,59,45,0.06)" strokeWidth="0.5" />
          <rect x="75" y="146" width="20" height="8" rx="2" fill="#013B2D" opacity="0.08" />
          <rect x="100" y="146" width="25" height="8" rx="2" fill="rgba(1,59,45,0.05)" />
        </svg>

        <div ref={shieldCheckRef} className={styles.checkWrap}>
          <svg viewBox="0 0 32 32" width="32" height="32" fill="none" className={styles.checkIcon}>
            <circle cx="16" cy="16" r="15" fill="#013B2D" opacity="0.1" />
            <circle cx="16" cy="16" r="12" fill="#013B2D" />
            <path d="M10 16L14 20L22 12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div ref={authCardRef} className={`${styles.card} ${styles.authCard}`}>
        <div className={styles.cardIcon}>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
            <rect x="4" y="8" width="12" height="10" rx="2" stroke="#013B2D" strokeWidth="1.2" />
            <path d="M10 11V14" stroke="#013B2D" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M7 8V6C7 4.34 8.34 3 10 3C11.66 3 13 4.34 13 6V8" stroke="#013B2D" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="10" cy="13" r="0.8" fill="#013B2D" />
          </svg>
        </div>
        <span className={styles.cardLabel}>Auth</span>
      </div>

      <div ref={userCardRef} className={`${styles.card} ${styles.userCard}`}>
        <div className={styles.avatar}>
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none">
            <circle cx="10" cy="7" r="3" stroke="#013B2D" strokeWidth="1" />
            <path d="M4 17C4 13.69 6.69 11 10 11C13.31 11 16 13.69 16 17" stroke="#013B2D" strokeWidth="1" strokeLinecap="round" />
          </svg>
        </div>
        <div className={styles.userInfo}>
          <div className={styles.userName} />
          <div className={styles.userRole} />
        </div>
      </div>

      <div ref={nodeRef} className={`${styles.card} ${styles.nodeCard}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
          <circle cx="12" cy="12" r="4" stroke="#013B2D" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="1.5" fill="#013B2D" opacity="0.4" />
          <path d="M12 8V4" stroke="#013B2D" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
          <path d="M12 20V16" stroke="#013B2D" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
          <path d="M16 12H20" stroke="#013B2D" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
          <path d="M4 12H8" stroke="#013B2D" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        </svg>
      </div>

      <div ref={badgeRef} className={`${styles.card} ${styles.badgeCard}`}>
        <svg viewBox="0 0 22 26" width="16" height="18" fill="none">
          <path d="M11 2L20 6.5V13C20 18.8 16.2 23.5 11 25C5.8 23.5 2 18.8 2 13V6.5L11 2Z" stroke="#013B2D" strokeWidth="1.2" opacity="0.6" />
          <path d="M8 13L10.5 15.5L14.5 10.5" stroke="#013B2D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <div ref={widgetRef} className={`${styles.card} ${styles.widgetCard}`}>
        <div className={styles.widgetBar} style={{ height: '14px' }} />
        <div className={styles.widgetBar} style={{ height: '22px' }} />
        <div className={styles.widgetBar} style={{ height: '10px' }} />
        <div className={styles.widgetBar} style={{ height: '18px' }} />
        <div className={styles.widgetBar} style={{ height: '26px' }} />
        <div className={styles.widgetBar} style={{ height: '12px' }} />
      </div>

      <div ref={docRef} className={`${styles.card} ${styles.docCard}`}>
        <div className={styles.docLines}>
          <div className={styles.docLine} style={{ width: '70%' }} />
          <div className={styles.docLine} style={{ width: '50%' }} />
          <div className={styles.docLine} style={{ width: '60%' }} />
        </div>
      </div>
    </div>
  )
}

export default FeaturesHeroImage
