import { useState, useEffect, useCallback, useMemo, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import { NAV_LINKS } from '../../constants'
import { ROUTES } from '../../../config/routes'
import Button from '../Button'
import styles from './Navbar.module.scss'

const Navbar = memo(function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const active = useMemo(() => {
    if (location.pathname === ROUTES.SIGN_IN) return null
    const matched = NAV_LINKS.find((l) => l.href === location.pathname)
    return matched ? matched.label : 'Home'
  }, [location.pathname])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = useCallback((_label, href) => {
    setMobileOpen(false)
    if (href.startsWith('/')) {
      navigate(href)
    } else if (href.startsWith('#')) {
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [navigate])

  const handleLogoClick = useCallback(() => {
    if (location.pathname !== '/') {
      navigate('/')
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [location.pathname, navigate])

  const handleSignInClick = useCallback(() => {
    navigate(ROUTES.SIGN_IN)
  }, [navigate])

  const handleSignUpClick = useCallback(() => {
    navigate(ROUTES.SIGN_UP)
  }, [navigate])

  return (
    <nav
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className={styles.inner}>
        <button
          className={styles.logo}
          onClick={handleLogoClick}
          aria-label="Return to homepage"
        >
          <svg width="120" height="32" viewBox="0 0 120 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="6" fill="#013B2D" />
            <text x="16" y="21" textAnchor="middle" fill="white" fontSize="16" fontWeight="700" fontFamily="Inter,sans-serif">R</text>
            <text x="42" y="22" fill="#013B2D" fontSize="18" fontWeight="700" fontFamily="Inter,sans-serif" letterSpacing="-0.5">MINDTECK</text>
          </svg>
        </button>

        <div className={styles.desktopNav}>
          {NAV_LINKS.map((link) => (
            <NavItem
              key={link.label}
              label={link.label}
              href={link.href}
              isActive={active === link.label}
              onClick={() => handleNavClick(link.label, link.href)}
            />
          ))}
        </div>

        <div className={styles.desktopActions}>
          <Button variant="secondary" size="md" ariaLabel="Sign up for RAPID" onClick={handleSignUpClick}>
            Sign Up
          </Button>
          <Button variant="primary" size="md" ariaLabel="Sign in to RAPID" onClick={handleSignInClick}>
            Sign In
          </Button>
        </div>

        <button
          className={`${styles.hamburger} ${mobileOpen ? styles.open : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.mobileMenu}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                className={`${styles.mobileLink} ${active === link.label ? styles.active : ''}`}
                onClick={() => handleNavClick(link.label, link.href)}
              >
                {link.label}
              </button>
            ))}
            <div className={styles.mobileActions}>
              <Button variant="secondary" size="md" ariaLabel="Sign up" onClick={handleSignUpClick}>
                Sign Up
              </Button>
              <Button variant="primary" size="md" ariaLabel="Sign in" onClick={handleSignInClick}>
                Sign In
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
})

function NavItem({ label, isActive, onClick }) {
  return (
    <button
      className={`${styles.navItem} ${isActive ? styles.active : ''}`}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
    >
      <span className={styles.navLabel}>{label}</span>
    </button>
  )
}

export default Navbar
