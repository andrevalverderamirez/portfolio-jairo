import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { SectionId } from '../../types/portfolio'

interface MotionSectionProps {
  id: SectionId
  children: ReactNode
  className?: string
}

export function MotionSection({ id, children, className }: MotionSectionProps) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-80px' }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.section>
  )
}
