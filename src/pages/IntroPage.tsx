import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Settings, ArrowRight, Volume2, Sun, Moon, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import {
  VolcanoBackground,
  VolcanoIllustration,
  StudentFemale,
  StudentMale,
} from '../components/Illustrations'
import OneUIHeading from '../components/OneUIHeading'
import ThemeToggle from '../components/ThemeToggle'
import BgmToggle from '../components/BgmToggle'
import { useAudio } from '../context/AudioContext'
import { useTheme } from '../context/ThemeContext'

export default function IntroPage() {
  const navigate = useNavigate()
  const { playBgm, isBgmPlaying, toggleBgm } = useAudio()
  const { theme, toggleTheme } = useTheme()
  const [activePopover, setActivePopover] = useState<'notif' | 'settings' | null>(null)

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-100 dark:bg-navy-950 flex flex-col justify-between selection:bg-orange-500 selection:text-white transition-colors duration-500">
      {/* Panoramic volcanic landscape background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e8effd] via-[#d5e3f8] to-[#cbdcf5] dark:from-[#060e28] dark:via-[#0a1a45] dark:to-[#132861] transition-colors duration-500" />
        <div className="absolute inset-x-0 bottom-0 h-[72%] opacity-25 dark:opacity-55 transition-opacity duration-500">
          <VolcanoBackground />
        </div>
      </div>

      {/* Samsung One UI top header pill bar */}
      <header className="relative z-30 px-6 pt-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dark border border-slate-200/80 dark:border-white/15 rounded-full px-5 py-2 flex items-center gap-2.5 shadow-lg"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-700 dark:text-blue-100 text-xs md:text-sm font-semibold tracking-wide">
              Bahasa Indonesia • Teks Eksplanasi
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5"
          >
            <BgmToggle showLabel={true} />
            <ThemeToggle showLabel={true} />
            <button
              aria-label="Notifikasi"
              onClick={() => setActivePopover((prev) => (prev === 'notif' ? null : 'notif'))}
              className={`w-11 h-11 rounded-full glass-dark border flex items-center justify-center transition-colors shadow-md active:scale-95 ${
                activePopover === 'notif'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-slate-200/80 dark:border-white/15 text-slate-600 dark:text-blue-200 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              <Bell size={18} />
            </button>
            <button
              aria-label="Pengaturan"
              onClick={() => setActivePopover((prev) => (prev === 'settings' ? null : 'settings'))}
              className={`w-11 h-11 rounded-full glass-dark border flex items-center justify-center transition-colors shadow-md active:scale-95 ${
                activePopover === 'settings'
                  ? 'border-orange-500 text-orange-500'
                  : 'border-slate-200/80 dark:border-white/15 text-slate-600 dark:text-blue-200 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              <Settings size={18} />
            </button>
          </motion.div>

          {/* Interactive One UI Popovers */}
          <AnimatePresence>
            {activePopover && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-0 top-14 w-72 md:w-80 glass-dark border border-slate-200 dark:border-white/15 rounded-[22px] p-4 shadow-2xl z-40"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-navy-900 dark:text-white font-extrabold text-sm">
                    {activePopover === 'notif' ? '🔔 Info Pembelajaran' : '⚙️ Pengaturan Cepat'}
                  </span>
                  <button
                    aria-label="Tutup"
                    onClick={() => setActivePopover(null)}
                    className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-slate-500 dark:text-blue-300"
                  >
                    <X size={15} />
                  </button>
                </div>

                {activePopover === 'notif' ? (
                  <div className="p-3 rounded-2xl bg-orange-500/10 border border-orange-500/25 text-xs">
                    <p className="font-bold text-orange-600 dark:text-orange-300 mb-0.5">
                      🌋 Siap Belajar Bersama Rani & Budi?
                    </p>
                    <p className="text-slate-600 dark:text-blue-200 leading-relaxed">
                      Kamu akan mempelajari materi teks eksplanasi, simulasi erupsi 7 tahap, lalu menguji pemahaman lewat 10 soal kuis.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2.5 text-xs">
                    <button
                      onClick={toggleTheme}
                      className="w-full flex items-center justify-between p-3 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    >
                      <span className="flex items-center gap-2 font-bold text-navy-900 dark:text-white">
                        {theme === 'dark' ? (
                          <Moon size={15} className="text-blue-400" />
                        ) : (
                          <Sun size={15} className="text-amber-500" />
                        )}
                        <span>Tampilan Mode</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-orange-500/20 text-orange-600 dark:text-orange-300 font-bold">
                        {theme === 'dark' ? 'Gelap' : 'Terang'}
                      </span>
                    </button>
                    <button
                      data-no-sfx
                      onClick={toggleBgm}
                      className="w-full flex items-center justify-between p-3 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    >
                      <span className="flex items-center gap-2 font-bold text-navy-900 dark:text-white">
                        <Volume2 size={15} className="text-orange-500" />
                        <span>Musik Latar (BGM)</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">
                        {isBgmPlaying ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main hero content — Mayer Coherence Principle: clear focal hierarchy without extraneous overlapping badges */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center px-6 py-6 gap-8 max-w-6xl mx-auto w-full">
        {/* Left student guide */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex flex-col items-center flex-shrink-0"
        >
          <StudentFemale size={190} className="drop-shadow-2xl" />
        </motion.div>

        {/* Center Hero */}
        <div className="flex-1 text-center max-w-2xl">
          <OneUIHeading
            badge="Platform Edukasi Interaktif"
            badgeIcon="🌋"
            title="Teks Eksplanasi Gunung Meletus"
            gradientWords={['Gunung', 'Meletus']}
            size="xl"
            className="mb-3"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-orange-600 dark:text-orange-400 font-bold text-xs md:text-sm tracking-widest uppercase mb-4"
          >
            Mengungkap Fakta Sains Secara Runtut & Menarik
          </motion.p>

          {/* Clean focal Volcano illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15, type: 'spring', stiffness: 180, damping: 20 }}
            className="flex justify-center my-3"
          >
            <VolcanoIllustration size={235} animated />
          </motion.div>

          {/* Conversational Personalization Principle copy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-slate-700 dark:text-blue-200/90 text-sm md:text-base leading-relaxed mb-7 max-w-md mx-auto font-medium"
          >
            Yuk, cari tahu bagaimana dan mengapa gunung berapi bisa meletus melalui cerita visual, simulasi 3D, dan kuis seru!
          </motion.p>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.45 }}
          >
            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                playBgm()
                navigate('/beranda')
              }}
              className="btn-primary group relative inline-flex items-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white font-black text-lg md:text-xl px-12 py-4 md:py-5 rounded-full shadow-[0_12px_40px_rgba(255,146,41,0.45)] border border-orange-400/40"
            >
              <span>MULAI</span>
              <ArrowRight
                size={22}
                className="group-hover:translate-x-1.5 transition-transform duration-300"
              />
            </motion.button>
          </motion.div>
        </div>

        {/* Right student guide */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex flex-col items-center flex-shrink-0"
        >
          <StudentMale size={190} className="drop-shadow-2xl" />
        </motion.div>
      </main>

      {/* Mobile students preview row */}
      <div className="lg:hidden relative z-10 flex justify-around items-end px-8 pb-4">
        <StudentFemale size={110} />
        <StudentMale size={110} />
      </div>

      <div className="relative z-10 h-1.5 bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />
    </div>
  )
}
