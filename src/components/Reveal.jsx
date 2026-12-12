import { motion } from 'framer-motion'

// Scroll-into-view reveal. Respects reduced-motion via framer-motion's own handling
// (transforms collapse to a simple fade when the user prefers reduced motion).
export default function Reveal({ children, delay = 0, y = 18, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
