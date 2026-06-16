import { motion } from 'framer-motion'
import Card from '../Card'
import ExploreButton from '../ExploreButton'
import styles from './FeatureCard.module.scss'

function FeatureCard({ feature, index }) {
  const isLeft = index % 2 === 0

  return (
    <motion.div
      className={styles.cardOuter}
      initial={{ opacity: 0, x: isLeft ? -40 : 40, y: 40 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      <Card className={styles.card}>
        <div className={styles.cardInner}>
          <div className={styles.titleBlock}>
            <h2 className={styles.title}>{feature.title}</h2>
          </div>
          <div className={styles.contentBlock}>
            <p className={styles.description}>{feature.description}</p>
            <ExploreButton href={`/${feature.id}`} />
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

export default FeatureCard
