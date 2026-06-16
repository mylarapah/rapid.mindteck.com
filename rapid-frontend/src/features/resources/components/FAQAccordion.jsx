import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import { FAQ_DATA } from './ResourcesData'
import styles from './FAQAccordion.module.scss'

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = useCallback((i) => {
    setOpenIndex((prev) => (prev === i ? null : i))
  }, [])

  return (
    <section className={styles.section} id="faq" aria-label="Frequently asked questions">
      <div className={styles.inner}>
        <ScrollReveal direction="up" delay={0.1}>
          <h2 className={styles.heading}>Frequently asked questions</h2>
        </ScrollReveal>

        <div className={styles.list}>
          {FAQ_DATA.map((item, i) => (
            <ScrollReveal key={i} direction="up" delay={0.1 + i * 0.05}>
              <div className={styles.accordionItem}>
                <button
                  className={`${styles.trigger} ${openIndex === i ? styles.open : ''}`}
                  onClick={() => toggle(i)}
                  aria-expanded={openIndex === i}
                  aria-controls={`faq-panel-${i}`}
                >
                  <span className={styles.question}>{item.question}</span>
                  <motion.span
                    className={styles.chevron}
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: 'easeInOut' }}
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className={styles.panel}
                    >
                      <p className={styles.answer}>{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQAccordion
