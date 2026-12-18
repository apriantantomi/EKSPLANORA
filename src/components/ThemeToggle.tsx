import { Sun, Moon } from 'lucide-react'
import { motion } from 'motion/react'
import { useTheme } from '../context/ThemeContext'

interface ThemeToggleProps {
  className?: string
  showLabel?: boolean
}

export default function ThemeToggle({ className = '', showLabel = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      onClick={toggleTheme}
      aria-label={`Ubah ke ${isDark ? 'Mode Terang' : 'Mode Gelap'}`}
      title={`Ubah ke ${isDark ? 'Mode Terang (Light Mode)' : 'Mode Gelap (Dark Mode)'}`}
      className={`relative inline-flex items-center gap-2 p-1.5 rounded-full transition-colors duration-300 ${
        isDark
          ? 'bg-navy-900/90 border border-white/20 text-yellow-400 hover:border-yellow-400/50 shadow-md'
          : 'bg-white/90 border border-slate-300 text-orange-500 hover:border-orange-400 shadow-md'
      } ${className}`}
    >
      <div className="relative w-7 h-7 rounded-full flex items-center justify-center overflow-hidden">
        <motion.div
          key={theme}
          initial={{ y: -18, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 18, opacity: 0, rotate: 60 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Moon size={16} className="text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.5)]" />
          ) : (
            <Sun size={17} className="text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
          )}
        </motion.div>
      </div>

      {showLabel && (
        <span
          className={`text-xs font-bold pr-2.5 select-none transition-colors ${
            isDark ? 'text-blue-200' : 'text-slate-700'
          }`}
        >
          {isDark ? 'Gelap' : 'Terang'}
        </span>
      )}
    </motion.button>
  )
}
