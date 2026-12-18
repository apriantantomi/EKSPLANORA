import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'

const steps = [
  { id: 1, label: 'Pengertian', path: '/materi/pengertian' },
  { id: 2, label: 'Struktur', path: '/materi/struktur' },
  { id: 3, label: 'Contoh Teks', path: '/materi/contoh' },
  { id: 4, label: 'Info Penting', path: '/materi/informasi' },
  { id: 5, label: 'Visualisasi 3D', path: '/visualisasi' },
]

// Mayer Signaling & Segmenting Principle: shows exact position in the 5-part learning sequence
export default function MateriProgress({ currentStep }: { currentStep: number }) {
  const navigate = useNavigate()

  return (
    <div className="mb-6 flex items-center justify-center">
      <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 glass-dark border border-slate-200/80 dark:border-white/10 rounded-full px-3 py-2 shadow-sm">
        {steps.map((step, idx) => {
          const isCurrent = step.id === currentStep
          const isCompleted = step.id < currentStep
          return (
            <div key={step.id} className="flex items-center gap-1.5">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate(step.path)}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                  isCurrent
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25'
                    : 'text-slate-600 dark:text-blue-300 hover:text-navy-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-black ${
                    isCurrent
                      ? 'bg-white/25 text-white'
                      : isCompleted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-blue-200'
                  }`}
                >
                  {isCompleted ? <Check size={10} strokeWidth={3} /> : step.id}
                </span>
                <span className="hidden sm:inline">{step.label}</span>
              </motion.button>
              {idx < steps.length - 1 && (
                <span className="text-slate-300 dark:text-white/20 text-xs select-none hidden sm:inline">
                  ›
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
