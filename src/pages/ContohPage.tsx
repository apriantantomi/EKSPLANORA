import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageLayout from '../components/PageLayout'
import StepButtons from '../components/StepButtons'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import MateriProgress from '../components/MateriProgress'

const glossaryTerms = [
  { term: 'Magma', def: 'Batuan cair pijar di dalam perut bumi' },
  { term: 'Kantung Magma', def: 'Ruang penampung magma di bawah gunung' },
  { term: 'Lava', def: 'Magma yang sudah keluar ke permukaan bumi' },
  { term: 'Erupsi', def: 'Peristiwa letusan material dari kawah' },
  { term: 'Piroklastik', def: 'Awan gas panas & abu letusan berkecepatan tinggi' },
  { term: 'Ring of Fire', def: 'Sabuk gunung api aktif di Samudra Pasifik' },
]

export default function ContohPage() {
  const navigate = useNavigate()
  const [filterPart, setFilterPart] = useState<'all' | 'umum' | 'penjelas' | 'interpretasi'>('all')

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-6 py-6 md:py-8">
        <MateriProgress currentStep={3} />

        <OneUIHeading
          badge="Materi 3 dari 5"
          badgeIcon="📄"
          title="Contoh Teks Eksplanasi Utuh"
          subtitle="Kenali istilah kuncinya terlebih dahulu, lalu baca teksnya per bagian agar lebih mudah dipahami!"
          gradientWords={['Contoh', 'Teks']}
          align="center"
          size="lg"
        />

        {/* Mayer Pre-training Principle: Introduce key scientific terms BEFORE the main reading */}
        <OneUICard variant="highlight" className="mb-8 mt-4 !p-5 md:!p-6">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3.5">
            <h3 className="text-orange-600 dark:text-orange-400 font-extrabold text-sm md:text-base flex items-center gap-2">
              <span>🔑</span> Pra-Pelatihan: Bekal Istilah Kunci Sebelum Membaca
            </h3>
            <span className="text-[11px] font-semibold text-slate-500 dark:text-blue-300">
              Pahami 6 istilah ini dulu ya!
            </span>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {glossaryTerms.map((item, i) => (
              <div
                key={i}
                className="glass-dark border border-slate-200 dark:border-white/10 rounded-2xl p-3.5 flex flex-col justify-between"
              >
                <span className="text-navy-900 dark:text-white font-extrabold text-sm">
                  {item.term}
                </span>
                <span className="text-slate-600 dark:text-blue-300 text-xs mt-1">{item.def}</span>
              </div>
            ))}
          </div>
        </OneUICard>

        {/* Mayer Segmenting Principle: Interactive Structure Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
          {[
            { id: 'all', label: '📖 Tampilkan Utuh' },
            { id: 'umum', label: '1. Pernyataan Umum' },
            { id: 'penjelas', label: '2. Deretan Penjelas' },
            { id: 'interpretasi', label: '3. Interpretasi' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterPart(tab.id as typeof filterPart)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-colors border ${
                filterPart === tab.id
                  ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-orange-400 shadow-md'
                  : 'glass-dark border-slate-200 dark:border-white/15 text-slate-600 dark:text-blue-200 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Segmented Text Card */}
        <OneUICard
          variant="solid"
          hoverElevate={false}
          className="mb-8 !p-6 md:!p-10 border border-slate-200 dark:border-white/15"
        >
          <div className="border-b border-slate-200 dark:border-white/10 pb-5 mb-7 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-2xl shadow-lg">
                🌋
              </div>
              <div>
                <span className="text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
                  Teks Eksplanasi Sains Alam
                </span>
                <h2 className="text-navy-900 dark:text-white font-black text-xl md:text-2xl">
                  Proses Terjadinya Gunung Meletus
                </h2>
              </div>
            </div>
            <span className="glass border border-slate-200 dark:border-white/15 px-4 py-1.5 rounded-full text-xs font-semibold text-slate-700 dark:text-blue-200">
              Bahasa Indonesia VI SD
            </span>
          </div>

          <div className="space-y-8">
            {/* 1. Pernyataan Umum */}
            {(filterPart === 'all' || filterPart === 'umum') && (
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-blue-700 dark:text-blue-300 font-extrabold text-base md:text-lg uppercase tracking-wide">
                    Pernyataan Umum (Pengantar)
                  </h3>
                </div>
                <div className="pl-4 md:pl-10 border-l-4 border-blue-500/60">
                  <p className="text-slate-800 dark:text-blue-100 text-base md:text-lg leading-relaxed">
                    Gunung berapi merupakan bukaan atau rekahan pada kerak bumi yang memungkinkan batuan cair pijar (magma), abu vulkanik, dan gas bertekanan tinggi keluar ke permukaan. Indonesia terletak di jalur pertemuan lempeng aktif dunia yang dikenal sebagai{' '}
                    <strong className="text-orange-600 dark:text-orange-400">
                      Ring of Fire (Cincin Api Pasifik)
                    </strong>{' '}
                    dengan lebih dari 127 gunung berapi aktif.
                  </p>
                </div>
              </div>
            )}

            {/* 2. Deretan Penjelas */}
            {(filterPart === 'all' || filterPart === 'penjelas') && (
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-orange-500 text-white font-black text-xs flex items-center justify-center">
                    2
                  </span>
                  <h3 className="text-orange-600 dark:text-orange-400 font-extrabold text-base md:text-lg uppercase tracking-wide">
                    Deretan Penjelas (Urutan Sebab-Akibat)
                  </h3>
                </div>
                <div className="pl-4 md:pl-10 border-l-4 border-orange-500/60 space-y-4">
                  <p className="text-slate-800 dark:text-blue-100 text-base md:text-lg leading-relaxed">
                    Proses letusan bermula jauh di lapisan mantel bumi. Suhu ekstrem (700°C – 1.300°C) melelehkan batuan menjadi cairan panas bernama{' '}
                    <strong className="text-orange-600 dark:text-orange-300">magma</strong>.{' '}
                    <em>Karena</em> massa jenisnya lebih ringan, magma terdorong naik dan berkumpul di ruang bawah tanah bernama{' '}
                    <strong className="text-orange-600 dark:text-orange-300">kantung magma</strong>.
                  </p>
                  <p className="text-slate-800 dark:text-blue-100 text-base md:text-lg leading-relaxed">
                    Seiring bertambahnya pasokan magma, gas terlarut seperti uap air (H₂O) dan sulfur dioksida (SO₂) ikut memuai{' '}
                    <em>sehingga</em>{' '}
                    <strong className="text-orange-600 dark:text-orange-300">
                      tekanan di dalam kantung magma meningkat drastis
                    </strong>
                    .
                  </p>
                  <p className="text-slate-800 dark:text-blue-100 text-base md:text-lg leading-relaxed">
                    Ketika tekanan melampaui kekuatan batuan penutup di atasnya, magma menerobos pipa vulkanik menuju puncak kawah dan memicu{' '}
                    <strong className="text-orange-600 dark:text-orange-300">erupsi</strong>. Magma yang keluar ke permukaan berubah nama menjadi{' '}
                    <strong className="text-orange-600 dark:text-orange-300">lava</strong>, disertai abu vulkanik, bom vulkanik, dan awan panas piroklastik.
                  </p>
                </div>
              </div>
            )}

            {/* 3. Interpretasi */}
            {(filterPart === 'all' || filterPart === 'interpretasi') && (
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-teal-500 text-white font-black text-xs flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-teal-700 dark:text-teal-300 font-extrabold text-base md:text-lg uppercase tracking-wide">
                    Interpretasi (Kesimpulan & Dampak)
                  </h3>
                </div>
                <div className="pl-4 md:pl-10 border-l-4 border-teal-500/60">
                  <p className="text-slate-800 dark:text-blue-100 text-base md:text-lg leading-relaxed">
                    <em>Dengan demikian</em>, letusan gunung berapi adalah cara alami bumi melepaskan tekanan energi panas dari perut bumi. Walaupun berdampak bahaya saat meletus, endapan abu vulkanik kaya mineral menjadikan tanah di sekitar lereng gunung sangat subur bagi pertanian di masa depan.
                  </p>
                </div>
              </div>
            )}
          </div>
        </OneUICard>

        <StepButtons
          onPrev={() => navigate('/materi/struktur')}
          onNext={() => navigate('/materi/informasi')}
          prevLabel="Struktur Teks"
          nextLabel="Informasi Penting"
        />
      </div>
    </PageLayout>
  )
}
