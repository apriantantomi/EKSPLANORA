import { useNavigate } from 'react-router-dom'
import { BookOpen, ArrowRight, Eye } from 'lucide-react'
import { motion } from 'motion/react'
import PageLayout from '../components/PageLayout'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import { VolcanoIllustration, StudentFemale, StudentMale } from '../components/Illustrations'

export default function HomePage() {
  const navigate = useNavigate()

  // Unified learning flowchart journey (reduces redundancy per Mayer Coherence Principle)
  const learningJourney = [
    {
      step: '01',
      title: 'Baca Materi',
      desc: 'Pahami pengertian, struktur teks eksplanasi, & contoh lengkap.',
      icon: '📚',
      to: '/materi',
      color: 'from-blue-600 to-indigo-700',
    },
    {
      step: '02',
      title: 'Amati Visual 3D',
      desc: 'Simulasikan 7 tahapan terjadinya erupsi dari kantung magma.',
      icon: '🎬',
      to: '/visualisasi',
      color: 'from-teal-500 to-cyan-600',
    },
    {
      step: '03',
      title: 'Cek Pemahaman',
      desc: 'Pastikan kamu sudah siap atau ulangi materi sebelum kuis.',
      icon: '🤔',
      to: '/keputusan',
      color: 'from-amber-500 to-orange-600',
    },
    {
      step: '04',
      title: 'Kuis & Hasil',
      desc: 'Jawab 10 soal interaktif dan lihat ulasan serta skormu!',
      icon: '🏆',
      to: '/kuis',
      color: 'from-orange-500 to-red-600',
    },
  ]

  return (
    <PageLayout>
      {/* ================= HERO SECTION ================= */}
      <section className="relative px-6 py-8 md:py-14 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Conversational welcome & primary CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <OneUIHeading
              badge="Selamat Datang • Beranda"
              badgeIcon="👋"
              title="Selamat Datang di Dunia Eksplanasi Gunung Meletus"
              gradientWords={['Eksplanasi', 'Gunung', 'Meletus']}
              align="left"
              size="lg"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-slate-600 dark:text-blue-200/90 text-base md:text-lg leading-relaxed mb-8 max-w-xl"
            >
              Pelajari bagaimana dan mengapa gunung dapat meletus melalui teks terstruktur, simulasi penampang 3D, serta kuis interaktif yang mudah dipahami.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/materi')}
                className="btn-primary w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 text-white font-black text-base md:text-lg px-8 py-4 rounded-full shadow-[0_10px_35px_rgba(255,146,41,0.4)] border border-orange-400/40"
              >
                <BookOpen size={20} />
                <span>Mulai Belajar</span>
                <ArrowRight size={20} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/visualisasi')}
                className="w-full sm:w-auto flex items-center justify-center gap-3 glass-dark border border-slate-300 dark:border-white/20 text-navy-900 dark:text-white font-bold text-base md:text-lg px-7 py-4 rounded-full hover:bg-black/5 dark:hover:bg-white/15 transition-colors shadow-lg"
              >
                <Eye size={20} className="text-orange-500 dark:text-orange-400" />
                <span>Lihat Visualisasi</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Clean Hero Visual Container (Multimedia Principle) */}
          <div className="lg:col-span-5 relative">
            <OneUICard
              variant="highlight"
              hoverElevate={false}
              className="relative overflow-hidden !p-6 md:!p-8 flex flex-col items-center justify-center min-h-[380px]"
            >
              <div className="relative z-10 flex items-end justify-center gap-2">
                <StudentFemale size={145} className="hidden sm:block drop-shadow-xl" />
                <VolcanoIllustration size={225} animated />
                <StudentMale size={145} className="hidden sm:block drop-shadow-xl" />
              </div>

              <p className="mt-5 text-slate-700 dark:text-blue-100 text-xs md:text-sm font-semibold text-center">
                Hai! Kami Rani & Budi, siap menemanimu menjelajahi sains gunung api.
              </p>
            </OneUICard>
          </div>
        </div>
      </section>

      {/* ================= SEGMENTED LEARNING JOURNEY (4 CLEAR STEPS) ================= */}
      <section className="px-6 py-10 max-w-7xl mx-auto w-full">
        <OneUIHeading
          badge="Alur Belajarmu"
          badgeIcon="🗺️"
          title="4 Langkah Mudah Menguasai Materi"
          subtitle="Ikuti urutan belajar berikut agar setiap konsep terserap secara runtut tanpa membingungkan"
          gradientWords={['4', 'Langkah']}
          align="center"
          size="md"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {learningJourney.map((item, i) => (
            <OneUICard
              key={i}
              delay={i * 0.08}
              onClick={() => navigate(item.to)}
              className="flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-13 h-13 p-3 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl shadow-md`}
                  >
                    {item.icon}
                  </div>
                  <span className="text-xs font-black text-orange-600 dark:text-orange-400 uppercase tracking-widest bg-orange-500/10 px-3 py-1 rounded-full">
                    Tahap {item.step}
                  </span>
                </div>
                <h3 className="text-navy-900 dark:text-white font-extrabold text-lg mb-2 group-hover:text-orange-500 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-blue-200/80 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center gap-1.5 text-xs font-bold text-orange-600 dark:text-orange-400">
                <span>Buka Tahap Ini</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </OneUICard>
          ))}
        </div>
      </section>
    </PageLayout>
  )
}
