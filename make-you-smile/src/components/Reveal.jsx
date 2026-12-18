import { motion } from 'motion/react'

// Gentle fade-and-rise when something scrolls into view.
export default function Reveal({ children, delay = 0, y = 22, className = '', as = 'div', amount = 0.25 }) {
  const Tag = motion[as] || motion.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}
