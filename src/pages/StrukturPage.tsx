import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import PageLayout from '../components/PageLayout'
import StepButtons from '../components/StepButtons'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import MateriProgress from '../components/MateriProgress'

const sections = [
  {
    num: '01',
    title: 'Pernyataan Umum',
    role: 'Bagian Pembuka',
    icon: '📌',
    color: 'from-blue-600 to-indigo-700',
    badgeBg: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
    desc: 'Memperkenalkan fenomena alam apa yang sedang dibahas secara umum.',
    detail:
      'Menjawab pertanyaan "Apa itu gunung berapi?" dan memberi gambaran awal sebelum masuk ke sebab-akibat.',
    example:
      'Gunung berapi adalah bukaan pada kerak bumi tempat keluarnya batuan cair pijar, abu, dan gas ke permukaan. Indonesia berada di Jalur Cincin Api Pasifik dengan lebih dari 127 gunung aktif.',
    keywords: ['Pengantar', 'Definisi Awal', 'Gambaran Umum'],
  },
  {
    num: '02',
    title: 'Deretan Penjelas',
    role: 'Inti Sebab-Akibat',
    icon: '🔗',
    color: 'from-orange-500 to-red-600',
    badgeBg: 'bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30',
    desc: 'Menjelaskan urutan sebab-akibat dan proses terjadinya letusan secara kronologis.',
    detail:
      'Memaparkan langkah demi langkah: pelelehan batuan mantel → pengisian kantung magma → lonjakan tekanan gas → erupsi.',
    example:
      'Suhu panas di mantel bumi melelehkan batuan menjadi magma. Tekanan gas yang memuai mendorong magma naik menerobos celah batuan hingga meletus melalui kawah.',
    keywords: ['Proses Kronologis', 'Hubungan Kausalitas', 'Tahapan Sains'],
  },
  {
    num: '03',
    title: 'Interpretasi / Kesimpulan',
    role: 'Bagian Penutup',
    icon: '🎯',
    color: 'from-teal-500 to-cyan-600',
    badgeBg: 'bg-teal-500/15 text-teal-700 dark:text-teal-300 border-teal-500/30',
    desc: 'Menyimpulkan dampak, makna, atau pelajaran penting dari fenomena gunung meletus.',
    detail:
      'Menunjukkan dua sisi dampak: ancaman bencana saat erupsi sekaligus manfaat jangka panjang abu vulkanik yang menyuburkan tanah.',
    example:
      'Meskipun letusan berbahaya dalam jangka pendek, endapan abu vulkanik kaya mineral akan menjadikan tanah di lereng gunung sangat subur bagi pertanian.',
    keywords: ['Simpulan', 'Dampak Alam', 'Refleksi'],
  },
]

export default function StrukturPage() {
  const navigate = useNavigate()
  const [activeIndex, setActiveIndex] = useState(0)
  const active = sections[activeIndex]

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-6 py-6 md:py-8">
        <MateriProgress currentStep={2} />

        <OneUIHeading
          badge="Materi 2 dari 5"
          badgeIcon="🏗️"
          title="Struktur Teks Eksplanasi"
          subtitle="Klik setiap bagian bangunan teks di sebelah kiri untuk mempelajari perannya secara bertahap."
          gradientWords={['Struktur', 'Eksplanasi']}
          align="center"
          size="lg"
        />

        {/* Mayer Segmenting + Spatial Contiguity + Multimedia: Interactive Structural Map paired directly with Focused Card */}
        <div className="grid lg:grid-cols-12 gap-6 mt-6 mb-10 items-start">
          {/* Left: Interactive 3-Tier Visual Anatomy Map */}
          <OneUICard variant="highlight" hoverElevate={false} className="lg:col-span-5 !p-5 space-y-3">
            <h3 className="text-navy-900 dark:text-white font-extrabold text-xs uppercase tracking-wider text-center mb-2">
              🧱 Pilih Bagian Struktur (3 Pilar)
            </h3>

            {sections.map((s, i) => {
              const isSelected = i === activeIndex
              return (
                <motion.button
                  key={s.num}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveIndex(i)}
                  className={`w-full text-left p-4 rounded-[20px] border-2 transition-colors flex items-center gap-3.5 ${
                    isSelected
                      ? 'border-orange-500 bg-orange-500/15 shadow-lg shadow-orange-500/15'
                      : 'glass-dark border-slate-200 dark:border-white/10 hover:border-orange-400/50'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-xl text-white flex-shrink-0 shadow-sm`}
                  >
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <span className="text-[11px] font-black text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                      Bagian {s.num} • {s.role}
                    </span>
                    <h4 className="text-navy-900 dark:text-white font-extrabold text-base leading-tight">
                      {s.title}
                    </h4>
                  </div>
                  {isSelected && (
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 flex-shrink-0" />
                  )}
                </motion.button>
              )
            })}
          </OneUICard>

          {/* Right: Segmented Detail Card synchronized with selected pillar */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.num}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <OneUICard variant="solid" hoverElevate={false} className="!p-6 md:!p-8">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${active.color} flex items-center justify-center text-3xl shadow-lg flex-shrink-0`}
                      >
                        {active.icon}
                      </div>
                      <div>
                        <span
                          className={`inline-block text-[11px] font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full border mb-1.5 ${active.badgeBg}`}
                        >
                          Bagian {active.num} • {active.role}
                        </span>
                        <h3 className="text-2xl font-black text-navy-900 dark:text-white">
                          {active.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-navy-900 dark:text-blue-100 text-base md:text-lg leading-relaxed mb-3 font-semibold">
                    {active.desc}
                  </p>
                  <p className="text-slate-600 dark:text-blue-200/85 text-sm leading-relaxed mb-5">
                    {active.detail}
                  </p>

                  {/* Keywords Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {active.keywords.map((kw, j) => (
                      <span
                        key={j}
                        className="glass border border-slate-200 dark:border-white/15 text-slate-700 dark:text-blue-200 text-xs font-semibold px-3.5 py-1 rounded-full"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>

                  {/* Example Box directly adjacent */}
                  <div className="glass-dark border border-slate-200 dark:border-white/10 rounded-2xl p-5">
                    <p className="text-orange-600 dark:text-orange-400 font-bold text-xs uppercase tracking-wider mb-2">
                      📝 Contoh Paragraf pada Topik Gunung Meletus:
                    </p>
                    <p className="text-slate-700 dark:text-blue-100 text-sm leading-relaxed italic">
                      "{active.example}"
                    </p>
                  </div>

                  {/* Quick Pillar Stepper inside card */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-200 dark:border-white/10">
                    <button
                      disabled={activeIndex === 0}
                      onClick={() => setActiveIndex((prev) => prev - 1)}
                      className="text-xs font-bold text-slate-600 dark:text-blue-300 disabled:opacity-35 hover:text-orange-500 transition-colors"
                    >
                      ← Pilar Sebelumnya
                    </button>
                    <span className="text-xs font-bold text-slate-500 dark:text-blue-400">
                      {activeIndex + 1} / 3
                    </span>
                    <button
                      disabled={activeIndex === sections.length - 1}
                      onClick={() => setActiveIndex((prev) => prev + 1)}
                      className="text-xs font-bold text-orange-600 dark:text-orange-400 disabled:opacity-35 hover:underline"
                    >
                      Pilar Berikutnya →
                    </button>
                  </div>
                </OneUICard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <StepButtons
          onPrev={() => navigate('/materi/pengertian')}
          onNext={() => navigate('/materi/contoh')}
          prevLabel="Pengertian"
          nextLabel="Contoh Teks Lengkap"
        />
      </div>
    </PageLayout>
  )
}
