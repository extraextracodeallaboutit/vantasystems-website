import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div'
}

export default function MaskedText({ children, delay = 0, className, as: Tag = 'div' }: Props) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: '102%' }}
        whileInView={{ y: '0%' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
        viewport={{ once: true }}
      >
        <Tag className={className}>{children}</Tag>
      </motion.div>
    </div>
  )
}
