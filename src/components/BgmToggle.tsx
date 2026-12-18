import { Volume2, VolumeX, Music } from 'lucide-react'
import { motion } from 'motion/react'
import { useAudio } from '../context/AudioContext'

interface BgmToggleProps {
  className?: string
  showLabel?: boolean
}

export default function BgmToggle({ className = '', showLabel = false }: BgmToggleProps) {
  const { isBgmPlaying, toggleBgm } = useAudio()

  return (
    <motion.button
      data-no-sfx="true"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      onClick={toggleBgm}
      aria-label={isBgmPlaying ? 'Jeda Musik Latar (BGM)' : 'Putar Musik Latar (BGM)'}
      title={isBgmPlaying ? 'Musik Aktif (Klik untuk Matikan)' : 'Musik Mati (Klik untuk Nyalakan)'}
      className={`relative inline-flex items-center gap-2 p-1.5 rounded-full transition-colors duration-300 ${
        isBgmPlaying
          ? 'bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/50 text-orange-400 shadow-md shadow-orange-500/20'
          : 'bg-navy-900/60 dark:bg-navy-900/90 border border-slate-300 dark:border-white/15 text-slate-400 dark:text-blue-300/60 hover:text-slate-700 dark:hover:text-white shadow-sm'
      } ${className}`}
    >
      <div className="relative w-7 h-7 rounded-full flex items-center justify-center overflow-hidden">
        <motion.div
          key={isBgmPlaying ? 'playing' : 'paused'}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          className="flex items-center justify-center"
        >
          {isBgmPlaying ? (
            <div className="relative flex items-center justify-center">
              <Volume2 size={17} className="text-orange-400 drop-shadow-[0_0_8px_rgba(255,146,41,0.5)]" />
              {/* Subtle animated sound pulse rings */}
              <span className="absolute -inset-1 rounded-full border border-orange-500/40 animate-ping pointer-events-none opacity-40" />
            </div>
          ) : (
            <VolumeX size={17} />
          )}
        </motion.div>
      </div>

      {showLabel && (
        <span
          className={`text-xs font-bold pr-2.5 select-none transition-colors ${
            isBgmPlaying ? 'text-orange-400' : 'text-slate-500 dark:text-blue-300/70'
          }`}
        >
          {isBgmPlaying ? 'BGM: On' : 'BGM: Off'}
        </span>
      )}
    </motion.button>
  )
}
