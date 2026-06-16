import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import styles from './Card.module.scss'

const Card = forwardRef(({ children, className = '', ...props }, ref) => (
  <motion.div
    ref={ref}
    className={`${styles.card} ${className}`}
    whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(1,59,45,0.08)' }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    {...props}
  >
    {children}
  </motion.div>
))

Card.displayName = 'Card'

export default Card
