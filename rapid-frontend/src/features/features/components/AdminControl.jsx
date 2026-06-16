import { motion } from 'framer-motion'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import AnimatedChecklist from './AnimatedChecklist'
import { ADMIN_CONTROL } from '../featuresData'
import styles from './AdminControl.module.scss'

function AdminControl() {
  return (
    <section className={styles.section} id="admin-control" aria-label="Admin control">
      <div className={`${styles.inner} ${styles.innerWhite}`}>
        <div className={styles.grid}>
          <ScrollReveal direction="left" delay={0.1}>
            <div className={styles.content}>
              <h2 className={styles.title}>{ADMIN_CONTROL.title}</h2>
              <p className={styles.desc}>{ADMIN_CONTROL.description}</p>
              <div className={styles.checklistWrap}>
                <AnimatedChecklist items={ADMIN_CONTROL.checklist} />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.3}>
            <motion.div
              className={styles.illustration}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className={styles.dashMock}>
                <div className={styles.dashTop}>
                  <div className={styles.dashDot} />
                  <div className={styles.dashDot} />
                  <div className={styles.dashDot} />
                </div>
                <div className={styles.dashHeader}>
                  <div className={styles.dashBadge} />
                  <div className={styles.dashBadge} />
                </div>
                <div className={styles.dashRow}>
                  <div className={styles.dashStat}>
                    <div className={styles.dashStatValue} />
                    <div className={styles.dashStatLabel} />
                  </div>
                  <div className={styles.dashStat}>
                    <div className={styles.dashStatValue} />
                    <div className={styles.dashStatLabel} />
                  </div>
                </div>
                <div className={styles.dashTable}>
                  <div className={styles.tableRow} />
                  <div className={styles.tableRow} />
                  <div className={styles.tableRow} />
                </div>
              </div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default AdminControl
