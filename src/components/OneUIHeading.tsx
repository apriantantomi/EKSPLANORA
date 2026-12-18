import { motion, useReducedMotion } from 'motion/react'

interface OneUIHeadingProps {
  title: string
  subtitle?: string
  badge?: string
  badgeIcon?: string
  align?: 'left' | 'center' | 'right'
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  gradientWords?: string[]
}

export default function OneUIHeading({
  title,
  subtitle,
  badge,
  badgeIcon = '🌋',
  align = 'center',
  className = '',
  size = 'lg',
  gradientWords = [],
}: OneUIHeadingProps) {
  const shouldReduceMotion = useReducedMotion()

  const words = title.split(' ')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.07,
        delayChildren: 0.05,
      },
    },
  }

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring' as const,
        damping: 18,
        stiffness: 120,
      },
    },
  }

  const sizeClasses = {
    sm: 'text-2xl md:text-3xl font-extrabold',
    md: 'text-3xl md:text-4xl font-black',
    lg: 'text-4xl md:text-5xl lg:text-6xl font-black',
    xl: 'text-4xl md:text-6xl lg:text-7xl font-black',
  }

  const alignClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  }

  return (
    <div className={`flex flex-col ${alignClasses[align]} mb-6 ${className}`}>
      {/* Samsung One UI style pill badge */}
      {badge && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: -8 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 backdrop-blur-md border border-slate-200 dark:border-white/15 rounded-full px-5 py-2 mb-4 shadow-sm"
        >
          <span className="text-base">{badgeIcon}</span>
          <span className="text-slate-700 dark:text-blue-200 text-xs md:text-sm font-semibold tracking-wide uppercase">
            {badge}
          </span>
        </motion.div>
      )}

      {/* Word-by-word animated title */}
      <motion.h1
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className={`${sizeClasses[size]} text-navy-900 dark:text-white leading-[1.15] tracking-tight flex flex-wrap ${
          align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start'
        } gap-x-2.5 gap-y-1`}
      >
        {words.map((word, index) => {
          const isGradient = gradientWords.some(
            (gw) => word.toLowerCase().includes(gw.toLowerCase())
          )

          return (
            <motion.span
              key={`${word}-${index}`}
              variants={wordVariants}
              className={`inline-block ${
                isGradient ? 'gradient-text drop-shadow-[0_4px_12px_rgba(255,146,41,0.25)]' : ''
              }`}
            >
              {word}
            </motion.span>
          )
        })}
      </motion.h1>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.25, ease: 'easeOut' }}
          className="text-slate-600 dark:text-blue-200/90 text-base md:text-lg lg:text-xl font-normal leading-relaxed mt-3 max-w-2xl"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
