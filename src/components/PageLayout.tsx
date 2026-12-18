import type { ReactNode } from 'react'
import Navbar from './Navbar'
import { motion } from 'motion/react'

interface PageLayoutProps {
  children: ReactNode
  className?: string
  showNav?: boolean
}

export default function PageLayout({ children, className = '', showNav = true }: PageLayoutProps) {
  return (
    <div className={`min-h-screen bg-slate-100 dark:bg-navy-950 text-navy-900 dark:text-white flex flex-col selection:bg-orange-500 selection:text-white transition-colors duration-300 ${className}`}>
      {showNav && <Navbar />}
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className={`flex-1 ${showNav ? 'pt-20 md:pt-24 pb-24 md:pb-12' : ''}`}
      >
        {children}
      </motion.main>
    </div>
  )
}
