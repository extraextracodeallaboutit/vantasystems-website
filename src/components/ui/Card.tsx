import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  glow?: boolean
}

export default function Card({ children, className = '', glow = false }: Props) {
  return (
    <motion.div
      className={`bg-card border border-border p-6 transition-all duration-300
        ${glow ? 'hover:border-orange/30 hover:shadow-[0_0_24px_rgba(249,115,22,0.06)]' : 'hover:border-dim'}
        ${className}`}
      whileHover={{ y: -2 }}
    >
      {children}
    </motion.div>
  )
}
