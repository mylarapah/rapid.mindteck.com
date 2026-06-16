import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../Button'
import styles from './ContactForm.module.scss'

const initialForm = { name: '', email: '', message: '' }

function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setSubmitted(true)
    setForm(initialForm)
  }

  if (submitted) {
    return (
      <motion.div
        className={styles.success}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className={styles.successText}>
          Thank you! We&apos;ll get back to you shortly.
        </p>
      </motion.div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className={styles.input}
          value={form.name}
          onChange={handleChange}
          required
          autoComplete="name"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="email" className={styles.label}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={styles.input}
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
        />
      </div>
      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className={styles.textarea}
          rows={4}
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>
      <Button type="submit" variant="primary" size="lg">
        Send Message
      </Button>
    </form>
  )
}

export default ContactForm
