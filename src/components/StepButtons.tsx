import { ChevronRight, ChevronLeft } from 'lucide-react'
import { motion } from 'motion/react'

interface StepButtonsProps {
  onPrev?: () => void
  onNext?: () => void
  prevLabel?: string
  nextLabel?: string
  disablePrev?: boolean
  disableNext?: boolean
  centerContent?: React.ReactNode
}

export default function StepButtons({
  onPrev,
  onNext,
  prevLabel = 'Sebelumnya',
  nextLabel = 'Selanjutnya',
  disablePrev,
  disableNext,
  centerContent,
}: StepButtonsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
      <motion.button
        whileHover={!disablePrev ? { scale: 1.03, x: -2 } : undefined}
        whileTap={!disablePrev ? { scale: 0.97 } : undefined}
        onClick={onPrev}
        disabled={disablePrev}
        className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full glass-dark border border-slate-300 dark:border-white/15 text-slate-700 dark:text-blue-200 font-bold text-sm hover:text-navy-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/15 transition-all shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft size={18} />
        <span>{prevLabel}</span>
      </motion.button>

      {centerContent && (
        <div className="flex-1 flex justify-center py-2 sm:py-0">{centerContent}</div>
      )}

      <motion.button
        whileHover={!disableNext ? { scale: 1.03, x: 2 } : undefined}
        whileTap={!disableNext ? { scale: 0.97 } : undefined}
        onClick={onNext}
        disabled={disableNext}
        className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white font-black text-sm shadow-[0_8px_25px_rgba(255,146,41,0.35)] border border-orange-400/40 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span>{nextLabel}</span>
        <ChevronRight size={18} />
      </motion.button>
    </div>
  )
}
