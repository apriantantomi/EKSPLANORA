import { useState, useEffect, useId } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronDown,
} from 'lucide-react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import PageLayout from '../components/PageLayout'
import OneUIHeading from '../components/OneUIHeading'
import OneUICard from '../components/OneUICard'
import MateriProgress from '../components/MateriProgress'

const stages = [
  {
    id: 1,
    title: 'Ilustrasi Gunung Berapi',
    emoji: '🏔️',
    subtitle: 'Struktur Fisik & Kantung Magma',
    color: 'from-blue-600 to-indigo-700',
    description:
      'Gunung berapi tersusun atas puncak, kawah utama, lereng batuan piroklastik, saluran vulkanik utama (conduit), dan kantung magma (magma chamber) yang berada beberapa kilometer di bawah permukaan bumi.',
    detail:
      'Struktur kerucut terbentuk secara bertahap dari akumulasi lapisan lava padat dan endapan tefra dari letusan masa lampau. Di bawahnya, kantung magma menjadi reservoir tempat batuan cair berkumpul.',
    labels: [
      'Puncak & Kawah Gunung',
      'Saluran Pipa Vulkanik Utama',
      'Kantung Magma (Reservoir)',
      'Lapisan Batuan Kerak Bumi',
    ],
  },
  {
    id: 2,
    title: 'Diagram Proses Erupsi',
    emoji: '📊',
    subtitle: 'Sekuensial Tahapan Letusan Vulkanik',
    color: 'from-orange-500 to-amber-600',
    description:
      'Erupsi gunung berapi mengikuti urutan logis: peleburan batuan mantel → pengisian kantung magma → peningkatan akumulasi gas dan tekanan → pergerakan magma ke atas → letusan material melalui kawah.',
    detail:
      'Alur ini mencerminkan hakikat teks eksplanasi yang menjelaskan hubungan sebab-akibat (kausalitas) secara kronologis dan berkesinambungan.',
    labels: [
      '1. Pelelehan Batuan Mantel',
      '2. Akumulasi Kantung Magma',
      '3. Lonjakan Tekanan Gas',
      '4. Terobosan Saluran Pipa',
      '5. Erupsi Melalui Kawah',
    ],
  },
  {
    id: 3,
    title: 'Visual Magma',
    emoji: '🔥',
    subtitle: 'Akumulasi Batuan Cair Pijar',
    color: 'from-red-600 to-orange-600',
    description:
      'Magma merupakan batuan silikat cair bersuhu 700°C – 1.300°C yang terbentuk di lapisan mantel bumi. Karena suhunya yang luar biasa tinggi dan massa jenisnya yang lebih ringan, magma terdorong naik dan berkumpul di kantung magma.',
    detail:
      'Magma mengandung gas terlarut seperti uap air (H₂O), gas karbon (CO₂), dan sulfur dioksida (SO₂). Karakteristik kekentalan (viskositas) magma menentukan apakah letusan akan bersifat eksplosif atau lelehan.',
    labels: [
      'Suhu Ekstrem 700°C – 1.300°C',
      'Massa Jenis Ringan Bergerak Naik',
      'Gas Terlarut Memuai',
      'Kantung Magma Bertekanan',
    ],
  },
  {
    id: 4,
    title: 'Tekanan Meningkat',
    emoji: '⬆️',
    subtitle: 'Akumulasi Tekanan Gas Vulkanik',
    color: 'from-amber-500 to-orange-500',
    description:
      'Seiring terus bertambahnya volume magma dari mantel bawah, gas-gas yang terperangkap memuai dan menekan dinding kantung magma dari segala arah. Tekanan ini mengikis dan meretakkan batuan penutup di atasnya.',
    detail:
      'Peningkatan tekanan ini dicatat oleh instrumen seismometer sebagai gempa tremor vulkanik dan pembengkakan lereng gunung (deformasi) yang dideteksi oleh sensor tiltmeter PVMBG.',
    labels: [
      'Tekanan Gas Meningkat Cepat',
      'Retakan Batuan Mulai Terbentuk',
      'Gempa Vulkanik Meningkat',
      'Deformasi Lereng Gunung',
    ],
  },
  {
    id: 5,
    title: 'Magma Bergerak Menuju Permukaan',
    emoji: '🌋',
    subtitle: 'Penerobosan Saluran Pipa Vulkanik',
    color: 'from-orange-600 to-red-600',
    description:
      'Ketika tekanan gas dan magma telah melampaui kekuatan batuan penutup kerak bumi, magma menyembur menerobos celah dan pipa konduit vulkanik utama menuju puncak kawah.',
    detail:
      'Perjalanan magma ke permukaan memicu pelepasan gas sulfur pekat (bau belerang menyengat) dan meningkatkan suhu sumber mata air panas di lereng gunung api.',
    labels: [
      'Magma Melesat Naik ke Atas',
      'Saluran Pipa Pijar Menyala',
      'Bau Belerang (SO₂) Tercium',
      'Status Gunung Ditingkatkan',
    ],
  },
  {
    id: 6,
    title: 'Material Keluar Melalui Kawah',
    emoji: '💫',
    subtitle: 'Pelepasan Gas, Abu & Bom Vulkanik',
    color: 'from-red-600 to-rose-700',
    description:
      'Magma yang menyentuh udara luar di kawah berubah sebutan menjadi lava. Pada saat bersamaan, tekanan gas yang meledak melontarkan abu vulkanik halus dan bongkahan batu pijar (bom vulkanik) ke langit.',
    detail:
      'Kolom abu vulkanik dapat membubung tinggi hingga ribuan meter ke atmosfer, terbawa arah angin dan berpotensi mengganggu jalur navigasi penerbangan internasional.',
    labels: [
      'Lava Menyembur dari Kawah',
      'Kolom Abu Vulkanik Membubung',
      'Lontaran Bom Vulkanik',
      'Emisi Gas Beracun',
    ],
  },
  {
    id: 7,
    title: 'Erupsi',
    emoji: '💥',
    subtitle: 'Puncak Letusan & Aliran Piroklastik',
    color: 'from-orange-500 to-red-600',
    description:
      'Erupsi penuh merupakan pelepasan energi vulkanik paling dahsyat. Letusan dapat menghasilkan aliran awan panas (piroklastik) berkecepatan tinggi, banjir lahar hujan di sungai, serta endapan abu yang menyelimuti wilayah sekitar.',
    detail:
      'Meskipun berbahaya dalam jangka pendek, abu vulkanik kaya fosfor, kalium, dan kalsium yang dalam beberapa tahun akan terlapuk menjadi tanah andosol yang sangat subur bagi pertanian.',
    labels: [
      'Erupsi Eksplosif Dahsyat',
      'Awan Panas Piroklastik',
      'Pelepasan Energi Seismik Bumi',
      'Tanah Subur Pasca Letusan',
    ],
  },
]

// High-Craft 3D Geological Cross-Section Visualization powered by Motion
function VolcanoCrossSection({ stage }: { stage: number }) {
  const uid = useId().replace(/:/g, '')
  const shouldReduceMotion = useReducedMotion()

  const isDiagram = stage === 2
  const isMagmaHeat = stage >= 3
  const isPressure = stage === 4
  const isConduitActive = stage >= 5
  const isMaterialExit = stage >= 6
  const isFullEruption = stage >= 7

  const tremorAnimate =
    !shouldReduceMotion && (isPressure || isFullEruption)
      ? { x: [-1.8, 1.8, -1.2, 1.4, 0], y: [0, -1.2, 1, -0.8, 0] }
      : { x: 0, y: 0 }

  return (
    <div className="relative w-full max-w-[440px] mx-auto aspect-[4/4.6] flex items-center justify-center">
      <svg
        viewBox="0 0 460 520"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl select-none rounded-[22px] overflow-hidden"
      >
        <defs>
          <clipPath id={`sceneClip-${uid}`}>
            <rect x="0" y="0" width="460" height="520" rx="22" />
          </clipPath>
          <clipPath id={`conduitClip-${uid}`}>
            <path d="M214,108 L246,108 Q250,210 245,320 L256,415 L204,415 L215,320 Q210,210 214,108 Z" />
          </clipPath>

          {/* Atmospheric Sky */}
          <linearGradient id={`skyCS-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#050b21" />
            <stop offset="60%" stopColor="#0e2259" />
            <stop offset="100%" stopColor="#1e4294" />
          </linearGradient>

          {/* Volcano Cone 3D Shading */}
          <linearGradient id={`coneLeft-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#466ecc" />
            <stop offset="55%" stopColor="#264596" />
            <stop offset="100%" stopColor="#152b69" />
          </linearGradient>
          <linearGradient id={`coneRight-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3880" />
            <stop offset="100%" stopColor="#0c1942" />
          </linearGradient>

          {/* Geological Earth Strata Gradients */}
          <linearGradient id={`topsoil-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#257a5c" />
            <stop offset="100%" stopColor="#154d3a" />
          </linearGradient>
          <linearGradient id={`crustUpper-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6e3f23" />
            <stop offset="100%" stopColor="#4f2b16" />
          </linearGradient>
          <linearGradient id={`crustLower-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3d2113" />
            <stop offset="100%" stopColor="#24120b" />
          </linearGradient>
          <linearGradient id={`mantleGlow-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#24120b" />
            <stop offset="65%" stopColor="#451508" />
            <stop offset="100%" stopColor="#802205" />
          </linearGradient>

          {/* Incandescent Magma & Lava */}
          <radialGradient id={`magmaChamber-${uid}`} cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#fff3b0" />
            <stop offset="35%" stopColor="#ff9229" />
            <stop offset="72%" stopColor="#ff3b00" />
            <stop offset="100%" stopColor="#991400" />
          </radialGradient>
          <linearGradient id={`magmaPipe-${uid}`} x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#ff3b00" />
            <stop offset="50%" stopColor="#ff9229" />
            <stop offset="100%" stopColor="#ffe57f" />
          </linearGradient>
          <radialGradient id={`ashPlume-${uid}`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="55%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#334155" />
          </radialGradient>
          <radialGradient id={`ashUnderglow-${uid}`} cx="50%" cy="80%" r="65%">
            <stop offset="0%" stopColor="#ff7b29" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#64748b" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#1e293b" stopOpacity="0.95" />
          </radialGradient>

          <filter id={`moltenGlow-${uid}`} x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g clipPath={`url(#sceneClip-${uid})`}>
          {/* 1. SKY & TWILIGHT ATMOSPHERE */}
          <rect x="0" y="0" width="460" height="255" fill={`url(#skyCS-${uid})`} />

          {/* Horizon warm tint on eruption stages */}
          <motion.ellipse
            cx="230"
            cy="125"
            rx="210"
            ry="110"
            fill="#ff6a1a"
            animate={{ opacity: isFullEruption ? 0.35 : isMaterialExit ? 0.22 : 0.08 }}
            transition={{ duration: 0.6 }}
          />

          {/* Stars */}
          {[
            [42, 32, 1.3],
            [95, 58, 1],
            [148, 26, 1.5],
            [310, 34, 1.4],
            [375, 52, 1.1],
            [420, 28, 1.5],
            [68, 92, 0.9],
            [396, 98, 1.2],
          ].map(([cx, cy, r], i) => (
            <motion.circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#ffffff"
              animate={shouldReduceMotion ? undefined : { opacity: [0.3, 0.95, 0.3] }}
              transition={{ duration: 2.5 + (i % 3), repeat: Infinity, delay: i * 0.25 }}
            />
          ))}

          {/* Drifting Atmospheric Clouds */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { x: [-12, 14, -12] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.2"
          >
            <path
              d="M28,118 Q52,96 82,106 Q106,90 132,108 Q150,108 156,122 Z"
              fill="#a5c4ff"
            />
            <path
              d="M320,96 Q348,76 378,86 Q405,72 430,90 Q442,92 446,104 Z"
              fill="#a5c4ff"
            />
          </motion.g>

          {/* 2. UNDERGROUND GEOLOGICAL STRATA */}
          <rect x="0" y="245" width="460" height="275" fill={`url(#mantleGlow-${uid})`} />
          {/* Sedimentary & Lithosphere Crust Layers */}
          <path
            d="M0,245 Q115,240 230,246 Q345,252 460,245 L460,318 Q345,326 230,318 Q115,310 0,320 Z"
            fill={`url(#crustUpper-${uid})`}
          />
          <path
            d="M0,320 Q115,310 230,318 Q345,326 460,318 L460,402 Q345,412 230,400 Q115,390 0,404 Z"
            fill={`url(#crustLower-${uid})`}
          />
          {/* Subtle rock strata lines & pebbles */}
          <path
            d="M0,282 Q130,275 230,284 Q340,292 460,280"
            fill="none"
            stroke="#8a5230"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <path
            d="M0,360 Q120,350 230,358 Q340,366 460,356"
            fill="none"
            stroke="#59331d"
            strokeWidth="1.5"
            opacity="0.45"
          />
          {/* Topsoil / Surface Terrain Band */}
          <path
            d="M0,244 Q60,236 120,244 L340,244 Q400,236 460,244 L460,256 Q340,252 230,256 Q120,260 0,256 Z"
            fill={`url(#topsoil-${uid})`}
          />

          {/* Surface foothill trees */}
          {[32, 58, 400, 428].map((tx, i) => (
            <g key={i} transform={`translate(${tx}, 242)`}>
              <polygon points="0,-20 -9,0 9,0" fill="#1e7558" />
              <polygon points="0,-11 -11,4 11,4" fill="#145741" />
            </g>
          ))}

          {/* 3. VOLCANO CONE (with seismic tremor on Stage 4 & 7) */}
          <motion.g
            animate={tremorAnimate}
            transition={{ duration: 0.25, repeat: isPressure || isFullEruption ? Infinity : 0 }}
          >
            {/* Outer Cone */}
            <path
              d="M66,246 Q135,204 174,132 Q192,102 200,90 L260,90 Q268,102 286,132 Q325,204 394,246 Z"
              fill={`url(#coneLeft-${uid})`}
            />
            {/* Right Shaded Flank */}
            <path
              d="M232,90 L260,90 Q268,102 286,132 Q325,204 394,246 L252,246 Q244,175 232,90 Z"
              fill={`url(#coneRight-${uid})`}
              opacity="0.72"
            />
            {/* Internal cutaway volcano rock cross-section outline */}
            <path
              d="M178,246 Q198,175 212,105 L248,105 Q262,175 282,246 Z"
              fill="#2f1c12"
              opacity="0.62"
            />
            {/* Old hardened volcanic strata inside cone */}
            <path
              d="M188,210 L214,195 M272,210 L246,195 M198,165 L214,154 M262,165 L246,154"
              stroke="#5c3926"
              strokeWidth="2"
              opacity="0.65"
            />
            {/* Crater Rim */}
            <ellipse cx="230" cy="91" rx="31" ry="8.5" fill="#172d6e" stroke="#4f74cc" strokeWidth="1.2" />
            <ellipse cx="230" cy="91" rx="23" ry="5.5" fill="#591104" />
          </motion.g>

          {/* 4. DORMANT CONDUIT SHAFT (visible as cutaway channel even before magma rises) */}
          <path
            d="M214,94 L246,94 Q250,210 245,320 L258,415 L202,415 L215,320 Q210,210 214,94 Z"
            fill="#1f100a"
            stroke="#4d2b1a"
            strokeWidth="1.5"
          />

          {/* 5. MAGMA CHAMBER (always visible from Stage 1, intensifies Stage 3+) */}
          <g>
            {/* Outer Thermal Aura */}
            <motion.ellipse
              cx="230"
              cy="438"
              rx="138"
              ry="56"
              fill="#ff4800"
              animate={{
                opacity: isMagmaHeat ? (isPressure ? [0.35, 0.65, 0.35] : 0.32) : 0.14,
                scale: isPressure && !shouldReduceMotion ? [1, 1.07, 1] : 1,
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '230px 438px' }}
              filter={`url(#moltenGlow-${uid})`}
            />

            {/* Main Magma Chamber Silhouette */}
            <motion.path
              d="M95,442 Q105,392 185,388 Q230,378 275,388 Q355,392 365,442 Q355,492 230,492 Q105,492 95,442 Z"
              fill={`url(#magmaChamber-${uid})`}
              filter={isMagmaHeat ? `url(#moltenGlow-${uid})` : undefined}
              animate={
                isPressure && !shouldReduceMotion
                  ? { scale: [1, 1.045, 1] }
                  : isMagmaHeat && !shouldReduceMotion
                  ? { scale: [1, 1.018, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: isPressure ? 1.1 : 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '230px 438px' }}
            />

            {/* Mantle feed stem at bottom */}
            <path d="M204,485 L256,485 L268,520 L192,520 Z" fill="#c92a00" />

            {/* Convective Thermal Swirls (Stage 3+) */}
            {isMagmaHeat && (
              <g opacity="0.65">
                <motion.ellipse
                  cx="230"
                  cy="436"
                  rx="82"
                  ry="24"
                  fill="none"
                  stroke="#ffe082"
                  strokeWidth="2.5"
                  strokeDasharray="18 14"
                  animate={shouldReduceMotion ? undefined : { strokeDashoffset: [0, 64] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                />
                {/* Buoyant Gas Bubbles (H2O, CO2, SO2) */}
                {!shouldReduceMotion &&
                  [155, 195, 230, 265, 302].map((bx, i) => (
                    <motion.circle
                      key={i}
                      cx={bx}
                      cy={465}
                      r={3.5 + (i % 3) * 1.5}
                      fill="#fff7cc"
                      animate={{
                        y: [0, -56],
                        opacity: [0, 0.9, 0],
                        scale: [0.6, 1.25, 0.4],
                      }}
                      transition={{
                        duration: isPressure ? 1.2 : 2.2,
                        repeat: Infinity,
                        delay: i * 0.35,
                        ease: 'easeOut',
                      }}
                    />
                  ))}
              </g>
            )}
          </g>

          {/* 6. STAGE 3 TEMPERATURE CALLOUT BADGE */}
          {stage === 3 && (
            <motion.g
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <rect
                x="156"
                y="424"
                width="148"
                height="28"
                rx="14"
                fill="rgba(6, 14, 40, 0.85)"
                stroke="#ffb347"
                strokeWidth="1.5"
              />
              <text
                x="230"
                y="442"
                textAnchor="middle"
                fill="#ffe082"
                fontSize="11.5"
                fontWeight="800"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                🔥 Suhu 700°C – 1.300°C
              </text>
            </motion.g>
          )}

          {/* 7. STAGE 4: PRESSURE SHOCKWAVES, ARROWS & CAPROCK CRACKS */}
          {isPressure && (
            <g>
              {/* Concentric pressure wave */}
              {!shouldReduceMotion && (
                <motion.ellipse
                  cx="230"
                  cy="415"
                  rx="85"
                  ry="30"
                  fill="none"
                  stroke="#ffa94d"
                  strokeWidth="2.5"
                  animate={{ scale: [0.85, 1.35], opacity: [0.9, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                  style={{ transformOrigin: '230px 415px' }}
                />
              )}

              {/* Upward Force Vector Arrows */}
              {[160, 230, 300].map((ax, idx) => (
                <motion.g
                  key={idx}
                  animate={shouldReduceMotion ? undefined : { y: [4, -10, 4], opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: idx * 0.15 }}
                >
                  <line
                    x1={ax}
                    y1="395"
                    x2={ax}
                    y2="352"
                    stroke="#ffb347"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <polygon points={`${ax},340 ${ax - 8},356 ${ax + 8},356`} fill="#ffe082" />
                </motion.g>
              ))}

              {/* Fracturing Rock Cracks above Chamber */}
              <motion.path
                d="M205,388 L192,362 L202,340 L185,318 M255,388 L268,360 L256,336 L274,314"
                fill="none"
                stroke="#ff7b29"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />

              <rect
                x="128"
                y="468"
                width="204"
                height="26"
                rx="13"
                fill="rgba(6, 14, 40, 0.9)"
                stroke="#ff9229"
                strokeWidth="1.2"
              />
              <text
                x="230"
                y="485"
                textAnchor="middle"
                fill="#ffb347"
                fontSize="11"
                fontWeight="800"
                fontFamily="'Plus Jakarta Sans', sans-serif"
              >
                ⚡ Tekanan Gas Mendesak ke Atas!
              </text>
            </g>
          )}

          {/* 8. STAGE 5+: RISING MAGMA COLUMN IN CONDUIT */}
          <AnimatePresence>
            {isConduitActive && (
              <g clipPath={`url(#conduitClip-${uid})`}>
                <motion.rect
                  x="195"
                  y="90"
                  width="70"
                  height="330"
                  fill={`url(#magmaPipe-${uid})`}
                  filter={`url(#moltenGlow-${uid})`}
                  initial={{ y: 325 }}
                  animate={{ y: 0 }}
                  exit={{ y: 325 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                />
                {/* Rising molten core vein */}
                <motion.line
                  x1="230"
                  y1="415"
                  x2="230"
                  y2="92"
                  stroke="#fff9d6"
                  strokeWidth="6"
                  strokeDasharray="16 14"
                  animate={shouldReduceMotion ? undefined : { strokeDashoffset: [30, 0] }}
                  transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                />
              </g>
            )}
          </AnimatePresence>

          {/* Crater lava glow when conduit reaches summit */}
          {isConduitActive && (
            <motion.ellipse
              cx="230"
              cy="91"
              rx="24"
              ry="6"
              fill="#ffb347"
              filter={`url(#moltenGlow-${uid})`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            />
          )}

          {/* Stage 5 Fumarole Sulfur Steam Wisps */}
          {stage === 5 && !shouldReduceMotion && (
            <g>
              {[220, 234, 226].map((sx, i) => (
                <motion.circle
                  key={i}
                  cx={sx}
                  cy={84}
                  r={10 + i * 2}
                  fill="#e2e8f0"
                  animate={{ y: [0, -45], x: [0, (i - 1) * 10], opacity: [0, 0.55, 0], scale: [0.6, 1.5] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.55 }}
                />
              ))}
            </g>
          )}

          {/* 9. STAGE 6+: LAVA OVERFLOW & VOLCANIC BOMBS */}
          {isMaterialExit && (
            <g>
              {/* Glowing Lava overflowing down flanks */}
              <motion.path
                d="M207,93 Q192,115 182,145 Q172,175 162,202 L171,206 Q182,178 190,148 Q201,118 214,95 Z"
                fill="#ff7b29"
                filter={`url(#moltenGlow-${uid})`}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 0.9 }}
              />
              <motion.path
                d="M253,93 Q268,115 278,145 Q288,175 298,202 L289,206 Q278,178 270,148 Q259,118 246,95 Z"
                fill="#ff7b29"
                filter={`url(#moltenGlow-${uid})`}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.95 }}
                transition={{ duration: 0.9 }}
              />

              {/* Parabolic Volcanic Bombs launching out */}
              {!shouldReduceMotion &&
                [
                  { tx: -70, peakY: -60, r: 4.5, d: 0 },
                  { tx: 75, peakY: -55, r: 4, d: 0.4 },
                  { tx: -45, peakY: -72, r: 3.5, d: 0.8 },
                  { tx: 52, peakY: -68, r: 5, d: 1.1 },
                ].map((bomb, i) => (
                  <motion.circle
                    key={i}
                    cx={230}
                    cy={86}
                    r={bomb.r}
                    fill="#ffe07d"
                    filter={`url(#moltenGlow-${uid})`}
                    animate={{
                      x: [0, bomb.tx * 0.5, bomb.tx],
                      y: [0, bomb.peakY, 20],
                      opacity: [1, 1, 0],
                    }}
                    transition={{ duration: 1.6, repeat: Infinity, delay: bomb.d, ease: 'easeOut' }}
                  />
                ))}
            </g>
          )}

          {/* 10. STAGE 6 & 7 ASH COLUMN & FULL ERUPTION */}
          {isMaterialExit && !isFullEruption && (
            <g>
              {[
                { cx: 230, cy: 52, r: 24, d: 0 },
                { cx: 210, cy: 40, r: 19, d: 0.4 },
                { cx: 252, cy: 42, r: 20, d: 0.8 },
              ].map((cloud, i) => (
                <motion.circle
                  key={i}
                  cx={cloud.cx}
                  cy={cloud.cy}
                  r={cloud.r}
                  fill={`url(#ashPlume-${uid})`}
                  animate={shouldReduceMotion ? undefined : { y: [0, -14, 0], scale: [0.92, 1.08, 0.92] }}
                  transition={{ duration: 2.4, repeat: Infinity, delay: cloud.d }}
                  style={{ transformOrigin: `${cloud.cx}px ${cloud.cy}px` }}
                />
              ))}
            </g>
          )}

          {isFullEruption && (
            <g>
              {/* Seismic Shockwave Ring */}
              {!shouldReduceMotion && (
                <motion.ellipse
                  cx="230"
                  cy="88"
                  rx="45"
                  ry="16"
                  fill="none"
                  stroke="#ffe082"
                  strokeWidth="2.5"
                  animate={{ scale: [0.7, 2.8], opacity: [0.85, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  style={{ transformOrigin: '230px 88px' }}
                />
              )}

              {/* Towering Ash Plume with fiery underglow */}
              <motion.g
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: '230px 88px' }}
              >
                <motion.circle
                  cx="230"
                  cy="32"
                  r="42"
                  fill={`url(#ashUnderglow-${uid})`}
                  animate={shouldReduceMotion ? undefined : { scale: [0.96, 1.06, 0.96] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  style={{ transformOrigin: '230px 32px' }}
                />
                <circle cx="188" cy="36" r="28" fill={`url(#ashPlume-${uid})`} opacity="0.92" />
                <circle cx="272" cy="36" r="28" fill={`url(#ashPlume-${uid})`} opacity="0.92" />
                <circle cx="210" cy="14" r="26" fill={`url(#ashPlume-${uid})`} opacity="0.88" />
                <circle cx="252" cy="14" r="26" fill={`url(#ashPlume-${uid})`} opacity="0.88" />
              </motion.g>

              {/* High-Velocity Lava Fountain Jets */}
              <motion.path
                d="M216,90 Q200,52 175,26 Q204,48 222,88 Z"
                fill="#ff8524"
                filter={`url(#moltenGlow-${uid})`}
                animate={shouldReduceMotion ? undefined : { scaleY: [0.9, 1.12, 0.9] }}
                transition={{ duration: 0.7, repeat: Infinity }}
                style={{ transformOrigin: '220px 90px' }}
              />
              <motion.path
                d="M225,90 L226,24 L234,24 L235,90 Z"
                fill="#fff3b0"
                filter={`url(#moltenGlow-${uid})`}
                animate={shouldReduceMotion ? undefined : { scaleY: [0.85, 1.15, 0.85] }}
                transition={{ duration: 0.55, repeat: Infinity }}
                style={{ transformOrigin: '230px 90px' }}
              />
              <motion.path
                d="M244,90 Q260,52 285,26 Q256,48 238,88 Z"
                fill="#ff8524"
                filter={`url(#moltenGlow-${uid})`}
                animate={shouldReduceMotion ? undefined : { scaleY: [0.9, 1.12, 0.9] }}
                transition={{ duration: 0.7, repeat: Infinity, delay: 0.2 }}
                style={{ transformOrigin: '240px 90px' }}
              />

              {/* Pyroclastic Cloud Surge sweeping down slopes */}
              <motion.path
                d="M172,135 Q128,175 94,218 Q135,222 176,184 Z"
                fill="#94a3b8"
                opacity="0.45"
                animate={shouldReduceMotion ? undefined : { x: [12, -8, 12], opacity: [0.35, 0.65, 0.35] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              <motion.path
                d="M288,135 Q332,175 366,218 Q325,222 284,184 Z"
                fill="#94a3b8"
                opacity="0.45"
                animate={shouldReduceMotion ? undefined : { x: [-12, 8, -12], opacity: [0.35, 0.65, 0.35] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.4 }}
              />
            </g>
          )}

          {/* 11. STAGE 1 ANATOMICAL CALLOUT LABELS (animated drawing lines) */}
          {stage === 1 && (
            <g>
              {[
                { lx: 318, ly: 88, tx: 256, ty: 91, label: 'Kawah & Puncak', pillW: 112 },
                { lx: 318, ly: 205, tx: 245, ty: 205, label: 'Pipa Konduit', pillW: 96 },
                { lx: 22, ly: 292, tx: 95, ty: 292, label: 'Kerak Bumi', pillW: 88 },
                { lx: 310, ly: 438, tx: 275, ty: 438, label: 'Kantung Magma', pillW: 118 },
              ].map((item, idx) => (
                <motion.g
                  key={idx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 * idx, duration: 0.4 }}
                >
                  <motion.line
                    x1={item.tx}
                    y1={item.ty}
                    x2={item.lx}
                    y2={item.ly}
                    stroke="#ffe082"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.15 * idx, duration: 0.5 }}
                  />
                  <circle cx={item.tx} cy={item.ty} r="4" fill="#ff9229" stroke="#fff" strokeWidth="1.5" />
                  <rect
                    x={item.lx < 200 ? item.lx - 6 : item.lx}
                    y={item.ly - 12}
                    width={item.pillW}
                    height="24"
                    rx="12"
                    fill="rgba(6, 14, 40, 0.88)"
                    stroke="#ff9229"
                    strokeOpacity="0.6"
                    strokeWidth="1"
                  />
                  <text
                    x={(item.lx < 200 ? item.lx - 6 : item.lx) + item.pillW / 2}
                    y={item.ly + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                  >
                    {item.label}
                  </text>
                </motion.g>
              ))}
            </g>
          )}

          {/* 12. STAGE 2 SEQUENTIAL CAUSAL DIAGRAM OVERLAY */}
          {isDiagram && (
            <g>
              {/* Animated glowing pathway tracing eruption causality */}
              <motion.path
                d="M230,492 L230,435 L230,360 L230,220 L230,85"
                fill="none"
                stroke="#ffe082"
                strokeWidth="3.5"
                strokeDasharray="8 6"
                animate={shouldReduceMotion ? undefined : { strokeDashoffset: [28, 0] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
              />

              {[
                { x: 230, y: 492, num: '1', label: 'Pelelehan Mantel' },
                { x: 230, y: 432, num: '2', label: 'Isi Kantung Magma' },
                { x: 230, y: 356, num: '3', label: 'Tekanan Gas Naik' },
                { x: 230, y: 222, num: '4', label: 'Terobos Pipa Konduit' },
                { x: 230, y: 84, num: '5', label: 'Erupsi dari Kawah' },
              ].map((stepNode, idx) => (
                <motion.g
                  key={idx}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.14 * idx, type: 'spring', stiffness: 260, damping: 20 }}
                  style={{ transformOrigin: `${stepNode.x}px ${stepNode.y}px` }}
                >
                  <circle
                    cx={stepNode.x}
                    cy={stepNode.y}
                    r="13"
                    fill="#ff7b1c"
                    stroke="#fff9db"
                    strokeWidth="2"
                  />
                  <text
                    x={stepNode.x}
                    y={stepNode.y + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="900"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                  >
                    {stepNode.num}
                  </text>
                  <rect
                    x={idx % 2 === 0 ? stepNode.x + 20 : stepNode.x - 146}
                    y={stepNode.y - 12}
                    width="126"
                    height="24"
                    rx="12"
                    fill="rgba(6, 14, 40, 0.9)"
                    stroke="#ff9229"
                    strokeWidth="1.2"
                  />
                  <text
                    x={(idx % 2 === 0 ? stepNode.x + 20 : stepNode.x - 146) + 63}
                    y={stepNode.y + 4}
                    textAnchor="middle"
                    fill="#fff7ed"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                  >
                    {stepNode.label}
                  </text>
                </motion.g>
              ))}
            </g>
          )}
        </g>
      </svg>
    </div>
  )
}

export default function VisualisasiPage() {
  const navigate = useNavigate()
  const [currentStage, setCurrentStage] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [showExtraDetail, setShowExtraDetail] = useState(false)
  const stage = stages[currentStage]

  // Stop speech synthesis on stage switch or unmount (Mayer Modality + Temporal Contiguity)
  useEffect(() => {
    setShowExtraDetail(false)
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }, [currentStage])

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const toggleNarration = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
    if (isSpeaking) {
      window.speechSynthesis.cancel()
      setIsSpeaking(false)
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(
      `Tahap ${currentStage + 1}: ${stage.title}. ${stage.description}`
    )
    utterance.lang = 'id-ID'
    utterance.rate = 0.96
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    setIsSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  // Auto-advance demo timer when user clicks "Putar"
  useEffect(() => {
    if (!isAutoPlaying) return
    const timer = setInterval(() => {
      setCurrentStage((prev) => {
        if (prev >= stages.length - 1) {
          setIsAutoPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 3800)
    return () => clearInterval(timer)
  }, [isAutoPlaying])

  const goNext = () => {
    setIsAutoPlaying(false)
    if (currentStage < stages.length - 1) {
      setCurrentStage((prev) => prev + 1)
    } else {
      navigate('/keputusan')
    }
  }

  const goPrev = () => {
    setIsAutoPlaying(false)
    if (currentStage > 0) {
      setCurrentStage((prev) => prev - 1)
    } else {
      navigate('/materi')
    }
  }

  return (
    <PageLayout>
      <div className="max-w-6xl mx-auto px-6 py-6 md:py-8">
        {/* Mayer Signaling: 5-step breadcrumb */}
        <MateriProgress currentStep={5} />

        {/* One UI word-by-word heading */}
        <OneUIHeading
          badge="Visualisasi Interaktif 3D"
          badgeIcon="🎬"
          title="Bagaimana Gunung Meletus?"
          subtitle="Amati animasi penampang di sebelah kiri sambil membaca penjelasan singkat di sebelah kanan."
          gradientWords={['Gunung', 'Meletus?']}
          align="center"
          size="lg"
        />

        {/* Samsung One UI Stage Indicator Pills */}
        <div className="flex items-center justify-center gap-2 mb-6 flex-wrap mt-3">
          {stages.map((s, i) => {
            const isActive = i === currentStage
            const isPassed = i < currentStage
            return (
              <motion.button
                key={i}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setIsAutoPlaying(false)
                  setCurrentStage(i)
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold transition-colors duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/35 border border-orange-400/50'
                    : isPassed
                    ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30'
                    : 'glass-dark border border-slate-200 dark:border-white/10 text-slate-600 dark:text-blue-300 hover:text-navy-900 dark:hover:text-white'
                }`}
              >
                <span>{s.emoji}</span>
                <span className="hidden sm:inline">
                  {s.title.split(' ').slice(0, 2).join(' ')}
                </span>
                <span className="sm:hidden">{i + 1}</span>
              </motion.button>
            )
          })}
        </div>

        {/* Mayer Spatial & Temporal Contiguity Grid */}
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Visual Diagram + Immediate Integrated Controls */}
          <div className="lg:col-span-6">
            <OneUICard variant="highlight" hoverElevate={false} className="!p-5 md:!p-6 flex flex-col items-center">
              <div className="w-full flex items-center justify-between gap-2 mb-3 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl md:text-3xl">{stage.emoji}</span>
                  <div>
                    <h3 className="text-navy-900 dark:text-white font-black text-base md:text-lg leading-tight">
                      {stage.title}
                    </h3>
                    <p className="text-orange-600 dark:text-orange-400 text-xs font-bold">
                      Tahap {currentStage + 1} / 7 • {stage.subtitle}
                    </p>
                  </div>
                </div>

                {/* Audio Narration (Modality) + Auto-Play (Segmenting) right beside animation */}
                <div className="flex items-center gap-2">
                  {typeof window !== 'undefined' && 'speechSynthesis' in window && (
                    <motion.button
                      whileTap={{ scale: 0.94 }}
                      onClick={toggleNarration}
                      title="Bacakan penjelasan (Narasi Suara)"
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                        isSpeaking
                          ? 'bg-emerald-500 text-white border-emerald-400 shadow-md'
                          : 'glass border-slate-300 dark:border-white/15 text-slate-700 dark:text-blue-200 hover:bg-emerald-500/10'
                      }`}
                    >
                      {isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
                      <span>{isSpeaking ? 'Henti' : 'Dengar'}</span>
                    </motion.button>
                  )}

                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    onClick={() => {
                      if (!isAutoPlaying && currentStage === stages.length - 1) {
                        setCurrentStage(0)
                      }
                      setIsAutoPlaying((prev) => !prev)
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                      isAutoPlaying
                        ? 'bg-orange-500 text-white border-orange-400 shadow-md shadow-orange-500/30'
                        : 'glass border-slate-300 dark:border-white/15 text-slate-700 dark:text-blue-200 hover:bg-orange-500/10'
                    }`}
                  >
                    {isAutoPlaying ? <Pause size={13} /> : <Play size={13} />}
                    <span>{isAutoPlaying ? 'Jeda' : 'Putar'}</span>
                  </motion.button>
                </div>
              </div>

              {/* Volcano Diagram */}
              <VolcanoCrossSection stage={currentStage + 1} />

              {/* Spatially Contiguous Controls directly under diagram */}
              <div className="w-full flex items-center justify-between gap-2 mt-4 pt-4 border-t border-slate-200/80 dark:border-white/10">
                <button
                  onClick={goPrev}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full glass border border-slate-300 dark:border-white/15 text-slate-700 dark:text-blue-200 font-bold text-xs hover:text-navy-900 dark:hover:text-white transition-colors"
                >
                  <ChevronLeft size={15} />
                  <span>{currentStage === 0 ? 'Materi' : 'Sebelumnya'}</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {stages.map((_, i) => (
                    <button
                      key={i}
                      aria-label={`Pindah ke tahap ${i + 1}`}
                      onClick={() => {
                        setIsAutoPlaying(false)
                        setCurrentStage(i)
                      }}
                      className={`transition-all duration-300 rounded-full ${
                        i === currentStage
                          ? 'w-6 h-2 bg-orange-500'
                          : 'w-2 h-2 bg-slate-300 dark:bg-white/25 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={goNext}
                  className="btn-primary flex items-center gap-1.5 px-5 py-2 rounded-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-black text-xs shadow-md"
                >
                  <span>{currentStage === stages.length - 1 ? 'Cek Paham' : 'Lanjut'}</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </OneUICard>
          </div>

          {/* Right Column: Concise, Non-Redundant Explanation Paired with Visual */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <OneUICard variant="solid" hoverElevate={false} className="!p-6 md:!p-7">
                  <div
                    className={`inline-flex items-center gap-2 bg-gradient-to-r ${stage.color} rounded-full px-4 py-1 text-white font-black text-[11px] uppercase tracking-wider shadow-sm mb-4`}
                  >
                    <span>Tahap {currentStage + 1} dari 7</span>
                  </div>

                  <h4 className="text-navy-900 dark:text-white font-black text-xl mb-3">
                    {stage.title}
                  </h4>

                  <p className="text-slate-700 dark:text-blue-100 text-base md:text-lg leading-relaxed mb-6">
                    {stage.description}
                  </p>

                  {/* Concise Signaled Key Points */}
                  <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                    <h5 className="text-orange-600 dark:text-orange-400 font-extrabold text-xs uppercase tracking-wider mb-3">
                      🔑 Poin Penting pada Gambar:
                    </h5>
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {stage.labels.map((lbl, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 glass-dark border border-slate-200 dark:border-white/10 rounded-xl px-3 py-2"
                        >
                          <CheckCircle2 size={14} className="text-orange-500 flex-shrink-0" />
                          <span className="text-slate-700 dark:text-blue-100 text-xs font-semibold">
                            {lbl}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Optional Deep Dive (Prevents Redundancy / Cognitive Overload) */}
                  <div className="mt-5 pt-3 border-t border-slate-200/70 dark:border-white/10">
                    <button
                      onClick={() => setShowExtraDetail((prev) => !prev)}
                      className="w-full flex items-center justify-between text-xs font-bold text-slate-600 dark:text-blue-300 hover:text-orange-500 transition-colors py-1"
                    >
                      <span className="flex items-center gap-1.5">
                        <Sparkles size={14} className="text-orange-500" />
                        <span>Ingin tahu fakta ilmiah lebih dalam?</span>
                      </span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${showExtraDetail ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <AnimatePresence>
                      {showExtraDetail && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-slate-600 dark:text-blue-200/90 text-sm leading-relaxed mt-2.5 overflow-hidden"
                        >
                          {stage.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </OneUICard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Progress Bar */}
        <div className="mt-8">
          <div className="flex justify-between text-xs text-slate-600 dark:text-blue-300 font-semibold mb-2">
            <span>Kemajuan Visualisasi 3D</span>
            <span>{Math.round(((currentStage + 1) / stages.length) * 100)}%</span>
          </div>
          <div className="h-2.5 bg-slate-200 dark:bg-navy-800 rounded-full overflow-hidden border border-slate-300/60 dark:border-white/5">
            <motion.div
              className="h-full bg-gradient-to-r from-orange-500 via-orange-600 to-red-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStage + 1) / stages.length) * 100}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
