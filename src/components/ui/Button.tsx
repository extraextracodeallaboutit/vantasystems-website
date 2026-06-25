import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  variant?: 'primary' | 'ghost' | 'outline'
  onClick?: () => void
  href?: string
  className?: string
}

export default function Button({ children, variant = 'outline', onClick, href, className = '' }: Props) {
  const base = 'inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.2em] uppercase transition-all duration-200 px-5 py-3 cursor-pointer'

  const variants = {
    primary: 'bg-orange text-black border border-orange hover:bg-orange-600 hover:border-orange-600',
    ghost:   'bg-transparent text-chalk border border-border hover:border-muted hover:bg-dim',
    outline: 'bg-transparent text-orange border border-orange/50 hover:border-orange hover:bg-orange/5',
  }

  const cls = `${base} ${variants[variant]} ${className}`

  const inner = (
    <motion.span
      className={cls}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      {children}
    </motion.span>
  )

  if (href) return <a href={href}>{inner}</a>
  return inner
}
