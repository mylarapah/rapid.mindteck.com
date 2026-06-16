import { motion } from 'framer-motion'
import Card from '../../../shared/components/Card'
import styles from './ProblemCard.module.scss'

function ProblemCard({ number, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -4 }}
    >
      <Card className={styles.card}>
        <span className={styles.number}>{number}</span>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
      </Card>
    </motion.div>
  )
}

export default ProblemCard
