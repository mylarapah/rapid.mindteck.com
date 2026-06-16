import { memo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaLinkedin } from 'react-icons/fa'
import { FOOTER_LINKS } from '../../constants'
import styles from './Footer.module.scss'

const CONTACT = {
  address: 'Amr Tech Park, Block-1, 3rd Floor, #664, 23/24, Hosur Main Road, Bommanahalli, Bengaluru 560068',
  phone: '+91-8041548000',
  fax: '+91-8041125813',
}

const Footer = memo(function Footer() {
  const navigate = useNavigate()

  const handleLinkClick = useCallback((e, href) => {
    e.preventDefault()
    navigate(href)
  }, [navigate])

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <svg width="100" height="28" viewBox="0 0 100 28" fill="none" aria-hidden="true">
              <rect width="28" height="28" rx="5" fill="#013B2D" />
              <text x="14" y="19" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="Inter,sans-serif">R</text>
              <text x="36" y="19" fill="#013B2D" fontSize="15" fontWeight="700" fontFamily="Inter,sans-serif" letterSpacing="-0.3">MINDTECK</text>
            </svg>
            <p className={styles.tagline}>
              Revenue Analytics and Performance Intelligence Dashboard
            </p>
            <p className={styles.desc}>
              Enterprise-grade revenue intelligence platform empowering leadership teams
              with secure, data-driven decision making.
            </p>
          </div>

          <div className={styles.links}>
            <span className={styles.linkHeading}>Explore</span>
            <nav aria-label="Footer navigation">
              <ul className={styles.linkList}>
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={styles.footerLink}
                      onClick={(e) => handleLinkClick(e, link.href)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className={styles.contact}>
            <span className={styles.linkHeading}>Contact Us</span>
            <div className={styles.contactDetails}>
              <p className={styles.contactItem}>{CONTACT.address}</p>
              <p className={styles.contactItem}>Phone: {CONTACT.phone}</p>
              <p className={styles.contactItem}>Fax: {CONTACT.fax}</p>
              <a
                href="https://www.linkedin.com/company/mindteck"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkedin}
                aria-label="LinkedIn"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} Mindteck. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
})

export default Footer
