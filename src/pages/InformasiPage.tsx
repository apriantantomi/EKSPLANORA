import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import PageLayout from '../components/PageLayout'
import StepButtons from '../components/StepButtons'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import MateriProgress from '../components/MateriProgress'

const factGroups = [
  {
    groupId: 'internal',
    tabLabel: '🌋 Proses di Dalam Bumi (1–3)',
    items: [
      {
        emoji: '🔥',
        title: 'Magma',
        color: 'from-red-600 to-orange-600',
        borderColor: 'border-red-500/60',
        facts: [
          'Batuan cair bersuhu 700°C – 1.300°C di lapisan mantel bumi.',
          'Massa jenisnya lebih ringan sehingga cenderung terdorong naik.',
          'Mengandung gas terlarut seperti H₂O, CO₂, dan belerang (SO₂).',
        ],
      },
      {
        emoji: '🌍',
        title: 'Tekanan di Dalam Bumi',
        color: 'from-orange-500 to-amber-600',
        borderColor: 'border-orange-500/60',
        facts: [
          'Bertambahnya magma membuat gas memuai dan menekan dinding kantung.',
          'Tekanan tinggi meretakkan lapisan batuan penutup di atasnya.',
          'Makin tinggi tekanan gas, makin kuat daya ledak letusan.',
        ],
      },
      {
        emoji: '🌊',
        title: 'Pergerakan Magma',
        color: 'from-amber-500 to-yellow-600',
        borderColor: 'border-amber-500/60',
        facts: [
          'Magma naik menerobos celah rekahan & saluran pipa konduit.',
          'Desakan magma menimbulkan getaran yang disebut gempa vulkanik.',
          'Lonjakan gempa vulkanik dipantau oleh PVMBG sebagai tanda bahaya.',
        ],
      },
    ],
  },
  {
    groupId: 'surface',
    tabLabel: '💥 Fenomena di Permukaan (4–6)',
    items: [
      {
        emoji: '🕳️',
        title: 'Kawah Gunung',
        color: 'from-blue-600 to-indigo-700',
        borderColor: 'border-blue-500/60',
        facts: [
          'Lubang bukaan di puncak gunung tempat keluarnya material erupsi.',
          'Kawah sangat besar akibat runtuhan puncak disebut kaldera.',
          'Sebagian kawah membentuk danau kawah dengan kadar asam tinggi.',
        ],
      },
      {
        emoji: '💥',
        title: 'Erupsi',
        color: 'from-red-500 to-rose-700',
        borderColor: 'border-red-500/60',
        facts: [
          'Pelepasan energi dan material vulkanik dari kawah ke atmosfer.',
          'Erupsi efusif: lelehan lava pelan; eksplosif: ledakan awan panas.',
          'Level waspada Indonesia: Normal → Waspada → Siaga → Awas.',
        ],
      },
      {
        emoji: '🌋',
        title: 'Material Vulkanik',
        color: 'from-purple-600 to-indigo-700',
        borderColor: 'border-purple-500/60',
        facts: [
          'Lava: magma pijar yang sudah mengalir di permukaan tanah.',
          'Abu & bom vulkanik: butiran halus dan bongkahan batu pijar.',
          'Awan panas (piroklastik): gas & debu super panas berkecepatan tinggi.',
        ],
      },
    ],
  },
]

export default function InformasiPage() {
  const navigate = useNavigate()
  const [activeGroup, setActiveGroup] = useState<'internal' | 'surface'>('internal')
  const currentGroup = factGroups.find((g) => g.groupId === activeGroup) || factGroups[0]

  return (
    <PageLayout>
      <div className="max-w-5xl mx-auto px-6 py-6 md:py-8">
        <MateriProgress currentStep={4} />

        <OneUIHeading
          badge="Materi 4 dari 5"
          badgeIcon="💡"
          title="Informasi Penting Gunung Meletus"
          subtitle="Pilih bagian proses di bawah agar kamu bisa memahami fakta sainsnya satu per satu dengan tenang."
          gradientWords={['Informasi', 'Penting']}
          align="center"
          size="lg"
        />

        {/* Mayer Segmenting Principle: Switch between Internal Earth Processes and Surface Eruption */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-4 mb-8">
          {factGroups.map((g) => {
            const isSelected = g.groupId === activeGroup
            return (
              <button
                key={g.groupId}
                onClick={() => setActiveGroup(g.groupId as 'internal' | 'surface')}
                className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-bold transition-colors border ${
                  isSelected
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white border-orange-400 shadow-lg shadow-orange-500/25'
                    : 'glass-dark border-slate-200 dark:border-white/15 text-slate-600 dark:text-blue-200 hover:text-navy-900 dark:hover:text-white'
                }`}
              >
                {g.tabLabel}
              </button>
            )
          })}
        </div>

        {/* 3 Focused Fact Cards per Segment (Mayer Coherence: concise 3 bullets per card) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentGroup.groupId}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid md:grid-cols-3 gap-5 mb-8"
          >
            {currentGroup.items.map((fact, i) => (
              <OneUICard
                key={fact.title}
                delay={i * 0.06}
                className={`border-t-4 ${fact.borderColor} flex flex-col`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${fact.color} flex items-center justify-center text-2xl shadow-md flex-shrink-0`}
                  >
                    {fact.emoji}
                  </div>
                  <h3 className="text-navy-900 dark:text-white font-extrabold text-lg leading-snug">
                    {fact.title}
                  </h3>
                </div>

                <ul className="space-y-3">
                  {fact.facts.map((point, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-400 flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">
                        {j + 1}
                      </span>
                      <span className="text-slate-700 dark:text-blue-100 text-sm leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </OneUICard>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Concise Quick-Fact Callout */}
        <OneUICard variant="highlight" className="mb-8 !p-5 flex items-center gap-4">
          <span className="text-3xl flex-shrink-0">🇮🇩</span>
          <p className="text-slate-700 dark:text-blue-100 text-xs md:text-sm leading-relaxed">
            <strong className="text-orange-600 dark:text-orange-300">Tahukah Kamu?</strong> Indonesia memiliki lebih dari{' '}
            <strong>127 gunung berapi aktif</strong> karena terletak di pertemuan 3 lempeng tektonik besar dunia (Eurasia, Indo-Australia, dan Pasifik).
          </p>
        </OneUICard>

        <StepButtons
          onPrev={() => navigate('/materi/contoh')}
          onNext={() => navigate('/visualisasi')}
          prevLabel="Contoh Teks"
          nextLabel="Visualisasi Interaktif 3D"
        />
      </div>
    </PageLayout>
  )
}
