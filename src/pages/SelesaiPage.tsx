import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  StudentFemale,
  StudentMale,
  TrophySVG,
  CelebrationParticles,
} from '../components/Illustrations'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import { Home, Sparkles } from 'lucide-react'

export default function SelesaiPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gradient-to-br dark:from-[#060e28] dark:via-[#0a1a45] dark:to-[#132861] flex items-center justify-center p-6 text-navy-900 dark:text-white relative overflow-hidden selection:bg-orange-500 selection:text-white transition-colors duration-300">
      <CelebrationParticles />

      <div className="max-w-2xl w-full">
        <OneUICard
          variant="solid"
          className="!p-8 md:!p-12 text-center border border-white/20 shadow-2xl relative overflow-hidden"
        >
          {/* Mascot & Trophy Hero (Mayer Coherence: clean focal centerpiece without extraneous emojis) */}
          <div className="flex items-end justify-center gap-4 md:gap-6 mb-5">
            <StudentFemale size={115} />
            <TrophySVG size={115} />
            <StudentMale size={115} />
          </div>

          {/* 5 Stars Rating Animation */}
          <div className="flex justify-center gap-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1 * i, type: 'spring', stiffness: 260 }}
                className="text-3xl text-amber-400 drop-shadow-[0_2px_10px_rgba(251,191,36,0.5)]"
              >
                ⭐
              </motion.span>
            ))}
          </div>

          {/* Word-by-word animated title */}
          <OneUIHeading
            badge="Sertifikasi Pembelajaran Selesai"
            badgeIcon="🎓"
            title="Pembelajaran Selesai!"
            subtitle="Kamu telah menyelesaikan pembelajaran Teks Eksplanasi Gunung Meletus. Terus belajar dan temukan hal menarik lainnya!"
            gradientWords={['Selesai!']}
            align="center"
            size="lg"
          />

          {/* Achievement Badges One UI Grid */}
          <div className="grid grid-cols-3 gap-3 my-8">
            {[
              { emoji: '📖', label: '5 Materi Teks', desc: 'Selesai Dibaca', color: 'from-blue-600 to-indigo-700' },
              { emoji: '🎬', label: '7 Tahap Visual', desc: 'Selesai Diamati', color: 'from-teal-600 to-cyan-700' },
              { emoji: '📝', label: '10 Soal Kuis', desc: 'Tuntas Terjawab', color: 'from-orange-500 to-red-600' },
            ].map((badge, i) => (
              <div
                key={i}
                className="glass-dark border border-white/10 rounded-2xl p-4 flex flex-col items-center justify-center text-center shadow-md"
              >
                <span className="text-3xl mb-1.5">{badge.emoji}</span>
                <span className="text-white font-extrabold text-xs">{badge.label}</span>
                <span className="text-blue-300 text-[10px] mt-0.5">{badge.desc}</span>
              </div>
            ))}
          </div>

          {/* Samsung One UI Primary CTA Pill Button */}
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/')}
              className="btn-primary w-full flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white font-black text-base md:text-lg py-4 md:py-5 rounded-full shadow-[0_12px_40px_rgba(255,146,41,0.4)] border border-orange-400/40"
            >
              <Sparkles size={20} />
              <span>Selesai — Kembali ke Halaman Utama</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/beranda')}
              className="w-full flex items-center justify-center gap-2 glass-dark border border-white/15 text-blue-200 font-bold text-sm py-3.5 rounded-full hover:text-white hover:bg-white/15 transition-all shadow-md"
            >
              <Home size={16} />
              <span>Kembali ke Beranda</span>
            </motion.button>
          </div>
        </OneUICard>
      </div>
    </div>
  )
}
