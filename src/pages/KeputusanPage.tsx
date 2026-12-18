import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { StudentFemale, StudentMale } from '../components/Illustrations'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'

export default function KeputusanPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-gradient-to-br dark:from-[#060e28] dark:via-[#0a1a45] dark:to-[#132861] flex items-center justify-center p-6 text-navy-900 dark:text-white selection:bg-orange-500 selection:text-white transition-colors duration-300">
        <div className="max-w-2xl w-full">
          {/* Main Decision Container in One UI rounded card */}
          <OneUICard
            variant="solid"
            className="!p-8 md:!p-12 text-center border border-white/20 shadow-2xl relative overflow-hidden"
          >
            {/* Top Badge Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 200 }}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl shadow-orange-500/35 border border-orange-400/40"
            >
              🤔
            </motion.div>

            {/* Word-by-word animated title */}
            <OneUIHeading
              badge="Keputusan Pemahaman Materi"
              badgeIcon="🎯"
              title="Apakah Kamu Sudah Memahami Materi?"
              subtitle="Teks Eksplanasi Gunung Meletus"
              gradientWords={['Memahami', 'Materi']}
              align="center"
              size="md"
            />

            <p className="text-blue-200/90 text-sm md:text-base leading-relaxed mb-6 max-w-lg mx-auto">
              Sebelum melangkah ke sesi kuis 10 soal, pastikan kamu telah menelaah seluruh rangkuman materi di bawah ini:
            </p>

            {/* Checklist summary */}
            <div className="glass-dark border border-white/10 rounded-2xl p-5 mb-8 text-left space-y-2.5">
              {[
                'Pengertian teks eksplanasi & ciri-cirinya',
                '3 Struktur: Pernyataan Umum, Deretan Penjelas, Interpretasi',
                'Teks utuh: Proses Terjadinya Gunung Meletus',
                'Fakta kunci magma, tekanan bumi, & erupsi vulkanik',
                '7 Tahapan proses erupsi pada visualisasi 3D',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
                  <span className="text-blue-100 text-xs md:text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Samsung One UI Dual Choice Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {/* Belum -> Redirect to Materi */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/materi')}
                className="flex flex-col items-center justify-center gap-3 p-6 glass-dark border-2 border-blue-500/30 hover:border-blue-400/60 rounded-[24px] text-center transition-all group shadow-lg"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-800/50 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform">
                  📚
                </div>
                <div>
                  <h4 className="text-white font-extrabold text-lg mb-1">Belum Paham</h4>
                  <p className="text-blue-300 text-xs">Ulas kembali materi teks & visual</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-blue-400 text-xs font-bold mt-1">
                  <ArrowLeft size={14} />
                  <span>Kembali ke Materi</span>
                </span>
              </motion.button>

              {/* Sudah -> Proceed to Kuis */}
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/kuis')}
                className="btn-primary flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-orange-500/20 via-orange-600/25 to-red-600/30 border-2 border-orange-500/60 hover:border-orange-400 rounded-[24px] text-center transition-all group shadow-xl shadow-orange-500/20"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform shadow-lg shadow-orange-500/35">
                  🚀
                </div>
                <div>
                  <h4 className="text-white font-extrabold text-lg mb-1">Sudah Paham!</h4>
                  <p className="text-orange-200/90 text-xs">Siap uji pemahaman di kuis</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-orange-400 text-xs font-bold mt-1">
                  <span>Mulai Kuis (10 Soal)</span>
                  <ArrowRight size={14} />
                </span>
              </motion.button>
            </div>

            {/* Mascot Student Avatars */}
            <div className="flex justify-center items-end gap-6 mt-8 pt-4 border-t border-white/10">
              <StudentFemale size={75} />
              <StudentMale size={75} />
            </div>
          </OneUICard>
        </div>
      </div>
  )
}
