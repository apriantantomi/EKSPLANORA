import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import PageLayout from '../components/PageLayout'
import StepButtons from '../components/StepButtons'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import MateriProgress from '../components/MateriProgress'

const ciri = [
  {
    title: 'Menjawab Mengapa & Bagaimana',
    desc: 'Menjelaskan proses dan alasan suatu peristiwa alam terjadi secara runtut.',
  },
  {
    title: 'Berdasarkan Fakta Ilmiah',
    desc: 'Bersifat objektif dan nyata (bukan cerita fiksi atau khayalan).',
  },
  {
    title: 'Hubungan Sebab-Akibat',
    desc: 'Memakai kata hubung seperti karena, sehingga, dan oleh sebab itu.',
  },
  {
    title: 'Urutan Kronologis',
    desc: 'Disusun bertahap dari awal mula hingga dampak akhir.',
  },
  {
    title: 'Memberi Pemahaman Baru',
    desc: 'Bertujuan menjelaskan pengetahuan kepada pembaca dengan jelas.',
  },
  {
    title: 'Memakai Istilah Sains',
    desc: 'Menggunakan kosakata ilmiah seperti magma, tekanan gas, dan erupsi.',
  },
]

export default function PengertianPage() {
  const navigate = useNavigate()

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-6 py-6 md:py-8">
        {/* Mayer Signaling: 5-step breadcrumb */}
        <MateriProgress currentStep={1} />

        <OneUIHeading
          badge="Materi 1 dari 5"
          badgeIcon="📖"
          title="Apa Itu Teks Eksplanasi?"
          subtitle="Yuk kenali arti teks eksplanasi dan bagaimana cara kerjanya dalam menjelaskan fenomena alam!"
          gradientWords={['Teks', 'Eksplanasi?']}
          align="center"
          size="lg"
        />

        {/* Mayer Multimedia & Spatial Contiguity: Text paired side-by-side with Visual Cause-Effect Diagram */}
        <div className="grid lg:grid-cols-12 gap-6 mb-10 mt-4 items-stretch">
          <OneUICard variant="highlight" className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-2xl shadow-lg flex-shrink-0">
                  📖
                </div>
                <div>
                  <span className="text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
                    Pengertian Utama
                  </span>
                  <h2 className="text-navy-900 dark:text-white font-black text-xl md:text-2xl">
                    Teks Penjelas Sebab & Akibat
                  </h2>
                </div>
              </div>

              <p className="text-slate-700 dark:text-blue-100 text-base md:text-lg leading-relaxed mb-5">
                <strong className="text-orange-600 dark:text-orange-400">Teks eksplanasi</strong> adalah teks yang menjelaskan{' '}
                <strong className="text-navy-900 dark:text-white">mengapa</strong> dan{' '}
                <strong className="text-navy-900 dark:text-white">bagaimana</strong> suatu kejadian alam atau sosial bisa terjadi secara berurutan.
              </p>

              <p className="text-slate-600 dark:text-blue-200/90 text-sm md:text-base leading-relaxed">
                Kata <em>eksplanasi</em> berasal dari bahasa Inggris{' '}
                <strong className="text-orange-600 dark:text-orange-300">"explanation"</strong> yang berarti keterangan atau penjelasan ilmiah.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/10 text-xs text-slate-600 dark:text-blue-300 font-semibold">
              💡 Ingat kata kuncinya: <span className="text-orange-600 dark:text-orange-400 font-bold">Fakta + Sebab + Proses Kronologis</span>
            </div>
          </OneUICard>

          {/* Visual Diagram beside Definition */}
          <OneUICard className="lg:col-span-5 flex flex-col justify-center">
            <h3 className="text-navy-900 dark:text-white font-extrabold text-sm uppercase tracking-wider text-center mb-4">
              Pola Kerja Teks Eksplanasi
            </h3>
            <div className="space-y-2.5">
              <div className="p-3.5 rounded-2xl bg-blue-500/15 border border-blue-500/30 text-center">
                <span className="text-xs font-black text-blue-700 dark:text-blue-300 uppercase">
                  1. MENGAPA (Sebab)
                </span>
                <p className="text-xs text-slate-700 dark:text-blue-100 mt-0.5 font-medium">
                  Gas & tekanan magma meningkat di dalam bumi
                </p>
              </div>
              <div className="flex justify-center text-orange-500">
                <ArrowDown size={18} />
              </div>
              <div className="p-3.5 rounded-2xl bg-orange-500/15 border border-orange-500/35 text-center">
                <span className="text-xs font-black text-orange-600 dark:text-orange-300 uppercase">
                  2. BAGAIMANA (Proses)
                </span>
                <p className="text-xs text-slate-700 dark:text-blue-100 mt-0.5 font-medium">
                  Magma terdorong naik menerobos pipa kawah
                </p>
              </div>
              <div className="flex justify-center text-emerald-500">
                <ArrowDown size={18} />
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-center">
                <span className="text-xs font-black text-emerald-700 dark:text-emerald-300 uppercase">
                  3. FENOMENA (Akibat)
                </span>
                <p className="text-xs text-slate-700 dark:text-blue-100 mt-0.5 font-medium">
                  Terjadi letusan (erupsi) gunung berapi
                </p>
              </div>
            </div>
          </OneUICard>
        </div>

        {/* Ciri-ciri Section with concise signaled headings */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-600 dark:text-orange-400 font-bold text-sm">
              ✓
            </span>
            <h3 className="text-navy-900 dark:text-white font-extrabold text-xl md:text-2xl">
              6 Ciri Utama Teks Eksplanasi
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ciri.map((item, i) => (
              <OneUICard
                key={i}
                delay={i * 0.06}
                className="!p-5 flex flex-col gap-2 rounded-[22px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-white font-black text-xs flex-shrink-0 shadow-sm">
                    {i + 1}
                  </div>
                  <h4 className="text-navy-900 dark:text-white font-extrabold text-sm">
                    {item.title}
                  </h4>
                </div>
                <p className="text-slate-600 dark:text-blue-200/85 text-xs md:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </OneUICard>
            ))}
          </div>
        </div>

        {/* Samsung One UI Step Navigation */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <StepButtons
            onPrev={() => navigate('/materi')}
            onNext={() => navigate('/materi/struktur')}
            prevLabel="Kembali ke Materi"
            nextLabel="Struktur Teks Eksplanasi"
          />
        </motion.div>
      </div>
    </PageLayout>
  )
}
