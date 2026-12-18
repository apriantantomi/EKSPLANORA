import { useNavigate } from 'react-router-dom'
import { ChevronRight, ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import PageLayout from '../components/PageLayout'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'

const cards = [
  {
    id: 1,
    emoji: '📖',
    title: 'Pengertian Teks Eksplanasi',
    desc: 'Pelajari apa itu teks eksplanasi, asal katanya, serta 6 ciri khas utamanya.',
    color: 'from-blue-600 to-indigo-700',
    to: '/materi/pengertian',
    tag: 'Dasar Konsep',
  },
  {
    id: 2,
    emoji: '🏗️',
    title: 'Struktur Teks Eksplanasi',
    desc: 'Kenali tiga bagian utama: Pernyataan Umum, Deretan Penjelas, dan Interpretasi.',
    color: 'from-indigo-600 to-purple-700',
    to: '/materi/struktur',
    tag: 'Struktur Ilmiah',
  },
  {
    id: 3,
    emoji: '📄',
    title: 'Contoh Teks Eksplanasi',
    desc: 'Baca teks utuh "Proses Terjadinya Gunung Meletus" yang terbagi secara sistematis.',
    color: 'from-orange-500 to-red-600',
    to: '/materi/contoh',
    tag: 'Teks Lengkap',
  },
  {
    id: 4,
    emoji: '💡',
    title: 'Informasi Penting',
    desc: 'Fakta-fakta kunci seputar magma, tekanan mantel bumi, kawah, dan erupsi piroklastik.',
    color: 'from-amber-500 to-orange-600',
    to: '/materi/informasi',
    tag: 'Fakta Vulkanik',
  },
  {
    id: 5,
    emoji: '🎬',
    title: 'Visualisasi Proses Gunung Meletus',
    desc: 'Amati 7 tahapan erupsi dari dalam mantel hingga puncak kawah dengan animasi interaktif.',
    color: 'from-teal-500 to-cyan-600',
    to: '/visualisasi',
    tag: 'Interaktif 3D',
  },
]

export default function MateriPage() {
  const navigate = useNavigate()

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header with One UI word-by-word animation */}
        <OneUIHeading
          badge="Modul Pembelajaran Utama"
          badgeIcon="📚"
          title="Materi Pembelajaran Teks Eksplanasi"
          subtitle="Pilih salah satu kartu materi di bawah untuk mempelajari konsep, struktur, dan proses ilmiah gunung meletus secara bertahap."
          gradientWords={['Teks', 'Eksplanasi']}
          align="center"
          size="lg"
        />

        {/* Learning Cards Grid with One UI rounded aesthetics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {cards.map((card, i) => (
            <OneUICard
              key={card.id}
              delay={i * 0.09}
              onClick={() => navigate(card.to)}
              className="flex flex-col justify-between group hover:border-orange-500/40 relative overflow-hidden"
            >
              {/* Subtle top indicator line */}
              <div
                className={`absolute top-0 left-6 right-6 h-1 bg-gradient-to-r ${card.color} rounded-full opacity-70 group-hover:opacity-100 transition-opacity`}
              />

              <div>
                {/* One UI pill tag */}
                <div className="inline-flex items-center gap-1.5 bg-white/10 rounded-full px-3.5 py-1 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                  <span className="text-blue-200 text-xs font-semibold">{card.tag}</span>
                </div>

                {/* 3D emoji icon container */}
                <div
                  className={`w-16 h-16 rounded-[22px] bg-gradient-to-br ${card.color} flex items-center justify-center text-3xl mb-5 shadow-lg shadow-black/20 group-hover:scale-105 transition-transform duration-300`}
                >
                  {card.emoji}
                </div>

                <h3 className="text-white font-extrabold text-xl mb-2.5 leading-snug group-hover:text-orange-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-blue-200/80 text-sm leading-relaxed mb-6">{card.desc}</p>
              </div>

              {/* Action link */}
              <div className="flex items-center gap-2 text-orange-400 font-bold text-sm pt-4 border-t border-white/10 group-hover:text-orange-300">
                <span>Pelajari Materi</span>
                <ChevronRight
                  size={16}
                  className="group-hover:translate-x-1.5 transition-transform duration-200"
                />
              </div>
            </OneUICard>
          ))}
        </div>

        {/* One UI Summary Callout Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12"
        >
          <OneUICard
            variant="highlight"
            className="flex flex-col md:flex-row items-center justify-between gap-6 !p-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-2xl flex-shrink-0 shadow-lg">
                <Sparkles size={24} className="text-white" />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">
                  Sudah Selesai Membaca Semua Materi?
                </h4>
                <p className="text-blue-200 text-sm">
                  Lanjutkan ke visualisasi proses gunung meletus untuk melihat animasi 3D penampang bumi.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate('/visualisasi')}
                className="btn-primary flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold px-7 py-3.5 rounded-full shadow-lg shadow-orange-500/30 w-full md:w-auto whitespace-nowrap text-sm"
              >
                <span>Lihat Visualisasi</span>
                <ArrowRight size={16} />
              </motion.button>
            </div>
          </OneUICard>
        </motion.div>
      </div>
    </PageLayout>
  )
}
