import { useRef } from 'react'
import { motion } from 'framer-motion'
import styles from './Button.module.scss'

function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  ariaLabel,
  className = '',
  ...props
}) {
  const btnRef = useRef(null)

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const ripple = document.createElement('span')
    ripple.className = styles.ripple
    ripple.style.left = `${x}px`
    ripple.style.top = `${y}px`
    e.currentTarget.appendChild(ripple)

    setTimeout(() => ripple.remove(), 600)

    if (href) {
      const target = document.querySelector(href)
      if (target) {
        e.preventDefault()
        target.scrollIntoView({ behavior: 'smooth' })
      }
    }

    onClick?.(e)
  }

  const Component = href ? 'a' : motion.button
  const motionProps = href
    ? { href, onClick: handleClick, ...props }
    : {
        whileHover: { y: -3, scale: 1.05 },
        whileTap: { scale: 0.95 },
        transition: { type: 'spring', stiffness: 400 },
        onClick: handleClick,
        type,
        ...props,
      }

  return (
    <Component
      ref={btnRef}
      className={`${styles.btn} ${styles[variant]} ${styles[size]} ${className}`}
      aria-label={ariaLabel || (typeof children === 'string' ? children : undefined)}
      {...motionProps}
    >
      {children}
    </Component>
  )
}

export default Button
