import { motion } from 'framer-motion'
import Card from '../../../shared/components/Card'
import ScrollReveal from '../../../shared/components/ScrollReveal'
import styles from './FeatureGridCard.module.scss'

function FeatureGridCard({ icon, title, description, delay = 0 }) {
  return (
    <ScrollReveal direction="up" delay={delay}>
      <motion.div
        className={styles.wrapper}
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <Card className={styles.card}>
          <div className={styles.iconWrap}>{icon}</div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.desc}>{description}</p>
        </Card>
      </motion.div>
    </ScrollReveal>
  )
}

export default FeatureGridCard
