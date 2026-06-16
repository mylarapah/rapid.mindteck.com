import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import styles from './HighlightText.module.scss'

function HighlightText({ children, className = '' }) {
  const containerRef = useRef(null)
  const highlightRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } })

      tl.fromTo(
        highlightRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 0.8 }
      )
        .to(
          highlightRef.current,
          { opacity: 0, duration: 0.6 },
          '+=1.2'
        )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <span ref={containerRef} className={`${styles.wrapper} ${className}`}>
      <span ref={highlightRef} className={styles.highlight} aria-hidden="true" />
      <span className={styles.text}>{children}</span>
    </span>
  )
}

export default HighlightText
