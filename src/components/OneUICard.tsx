import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

interface OneUICardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  delay?: number
  hoverElevate?: boolean
  variant?: 'glass' | 'solid' | 'highlight'
}

export default function OneUICard({
  children,
  className = '',
  onClick,
  delay = 0,
  hoverElevate = true,
  variant = 'glass',
}: OneUICardProps) {
  const shouldReduceMotion = useReducedMotion()

  const variantStyles = {
    glass: 'glass-dark border border-slate-200/80 dark:border-white/10 shadow-[0_8px_30px_rgba(15,23,42,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.25)]',
    solid: 'bg-white dark:bg-navy-900/90 border border-slate-200 dark:border-navy-700/60 shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)]',
    highlight: 'bg-gradient-to-br from-orange-500/10 via-white to-blue-100/40 dark:from-orange-500/15 dark:via-white/5 dark:to-blue-900/20 border border-orange-500/30 shadow-[0_12px_40px_rgba(255,146,41,0.12)] dark:shadow-[0_12px_40px_rgba(255,146,41,0.15)]',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.25, 0.8, 0.25, 1],
      }}
      whileHover={
        hoverElevate && !shouldReduceMotion
          ? {
              y: -5,
              scale: 1.012,
              transition: { duration: 0.25, ease: 'easeOut' },
            }
          : undefined
      }
      whileTap={
        onClick && !shouldReduceMotion
          ? { scale: 0.985, transition: { duration: 0.12 } }
          : undefined
      }
      onClick={onClick}
      className={`rounded-[26px] backdrop-blur-xl p-6 md:p-8 transition-colors ${variantStyles[variant]} ${
        onClick ? 'cursor-pointer active:brightness-95' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}
