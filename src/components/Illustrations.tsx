import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'

// Panoramic volcanic landscape background SVG with animated atmospheric clouds, stars & lava glow
export const VolcanoBackground = () => {
  const uid = useId().replace(/:/g, '')
  const shouldReduceMotion = useReducedMotion()

  return (
    <svg
      viewBox="0 0 1440 600"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full select-none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`sky-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#050b21" />
          <stop offset="55%" stopColor="#0d1f52" />
          <stop offset="100%" stopColor="#1a3478" />
        </linearGradient>
        <radialGradient id={`horizon-${uid}`} cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#ff9229" stopOpacity="0.42" />
          <stop offset="45%" stopColor="#ff5e1a" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ff5e1a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`farMt-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#264596" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#0b183d" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`midMt-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e3a82" />
          <stop offset="100%" stopColor="#091538" />
        </linearGradient>
        <linearGradient id={`volcBody-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#355cb8" />
          <stop offset="55%" stopColor="#203c87" />
          <stop offset="100%" stopColor="#0e1e4d" />
        </linearGradient>
        <linearGradient id={`lavaRiver-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffd27d" />
          <stop offset="40%" stopColor="#ff7b29" />
          <stop offset="100%" stopColor="#d92b04" />
        </linearGradient>
        <filter id={`glowBg-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Sky */}
      <rect width="1440" height="600" fill={`url(#sky-${uid})`} />

      {/* Warm horizon / eruption atmospheric glow */}
      <ellipse cx="720" cy="300" rx="560" ry="260" fill={`url(#horizon-${uid})`} />

      {/* Twinkling stars */}
      {[...Array(36)].map((_, i) => {
        const cx = (i * 89 + 31) % 1420
        const cy = (i * 43 + 18) % 210
        const r = i % 5 === 0 ? 2 : i % 2 === 0 ? 1.4 : 0.9
        return (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            fill="#ffffff"
            animate={shouldReduceMotion ? undefined : { opacity: [0.25, 0.9, 0.25] }}
            transition={{
              duration: 2.5 + (i % 4),
              repeat: Infinity,
              delay: (i * 0.2) % 2.5,
              ease: 'easeInOut',
            }}
          />
        )
      })}

      {/* Drifting atmospheric clouds */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { x: [-20, 25, -20] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        opacity="0.16"
      >
        <path
          d="M120,165 Q165,130 220,145 Q265,115 320,145 Q365,140 385,170 Q340,185 160,182 Z"
          fill="#a5c4ff"
        />
        <path
          d="M980,140 Q1035,105 1100,122 Q1150,95 1215,125 Q1260,120 1285,152 Q1210,168 1020,160 Z"
          fill="#a5c4ff"
        />
      </motion.g>

      {/* Far mountain ridge with smooth organic bezier silhouettes */}
      <path
        d="M0,430 Q140,310 280,355 Q420,240 570,320 Q720,210 890,305 Q1060,220 1220,315 Q1340,260 1440,310 L1440,600 L0,600 Z"
        fill={`url(#farMt-${uid})`}
      />

      {/* Mid mountain range */}
      <path
        d="M0,490 Q160,390 320,445 Q470,360 610,435 Q830,365 980,430 Q1160,355 1310,415 L1440,385 L1440,600 L0,600 Z"
        fill={`url(#midMt-${uid})`}
      />

      {/* Hero Volcano Silhouette */}
      <g>
        <path
          d="M500,545 Q595,435 660,295 Q685,235 698,215 L742,215 Q755,235 780,295 Q845,435 940,545 Z"
          fill={`url(#volcBody-${uid})`}
        />
        {/* Shadowed eastern flank */}
        <path
          d="M722,215 L742,215 Q755,235 780,295 Q845,435 940,545 L755,545 Q730,410 722,215 Z"
          fill="#091538"
          opacity="0.52"
        />
        {/* Crater glow */}
        <ellipse
          cx="720"
          cy="217"
          rx="28"
          ry="9"
          fill="#ff7b29"
          filter={`url(#glowBg-${uid})`}
        />
        {/* Organic lava stream */}
        <path
          d="M718,220 Q728,270 722,315 Q716,355 728,405 Q720,408 712,380 Q704,340 712,290 Q714,250 718,220 Z"
          fill={`url(#lavaRiver-${uid})`}
          opacity="0.88"
        />
      </g>

      {/* Foreground rolling hills */}
      <path
        d="M0,530 Q360,485 720,515 Q1080,540 1440,498 L1440,600 L0,600 Z"
        fill="#07112e"
      />

      {/* Stylized multi-tiered pine silhouettes */}
      {[75, 130, 195, 1215, 1285, 1355].map((x, i) => {
        const scale = 0.8 + (i % 3) * 0.22
        return (
          <g key={i} transform={`translate(${x}, ${515 - (i % 2) * 8}) scale(${scale})`}>
            <polygon points="0,-38 -16,0 16,0" fill="#142961" />
            <polygon points="0,-24 -20,14 20,14" fill="#102252" />
            <polygon points="0,-8 -24,28 24,28" fill="#0b183d" />
          </g>
        )
      })}
    </svg>
  )
}

// Semi-3D Sculpted Stratovolcano with animated molten crater, flowing lava & rising plumes
export const VolcanoIllustration = ({
  size = 300,
  animated = true,
}: {
  size?: number
  animated?: boolean
}) => {
  const uid = useId().replace(/:/g, '')
  const shouldReduceMotion = useReducedMotion()
  const activeAnim = animated && !shouldReduceMotion

  return (
    <motion.svg
      viewBox="0 0 320 340"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className="select-none overflow-visible"
      animate={activeAnim ? { y: [-5, 5, -5] } : undefined}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        {/* 3D Pedestal shadow & terrain */}
        <radialGradient id={`pedestal-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1e3c88" />
          <stop offset="68%" stopColor="#102459" />
          <stop offset="100%" stopColor="#071230" />
        </radialGradient>
        <radialGradient id={`pedestalGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff7b29" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ff7b29" stopOpacity="0" />
        </radialGradient>

        {/* Sculpted cone lighting (sunlit left-front, shaded deep indigo right, warm crater rim top) */}
        <linearGradient id={`coneMain-${uid}`} x1="15%" y1="10%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#4670cc" />
          <stop offset="45%" stopColor="#26479c" />
          <stop offset="100%" stopColor="#0d1e4f" />
        </linearGradient>
        <linearGradient id={`coneShadow-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#162d6e" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#060f2b" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`ridgeHighlight-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ff9f54" stopOpacity="0.55" />
          <stop offset="35%" stopColor="#7298eb" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#2b4da3" stopOpacity="0" />
        </linearGradient>

        {/* Molten lava & crater gradients */}
        <linearGradient id={`lavaRiver-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="25%" stopColor="#ff9229" />
          <stop offset="70%" stopColor="#ff4500" />
          <stop offset="100%" stopColor="#a61c00" />
        </linearGradient>
        <radialGradient id={`craterCore-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff9d6" />
          <stop offset="35%" stopColor="#ffb347" />
          <stop offset="75%" stopColor="#ff4800" />
          <stop offset="100%" stopColor="#8c1500" />
        </radialGradient>
        <radialGradient id={`ashSmoke-${uid}`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#94a3b8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#475569" stopOpacity="0" />
        </radialGradient>

        <filter id={`volcGlow-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id={`softSmoke-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
      </defs>

      {/* Atmospheric glow behind volcano summit */}
      <motion.ellipse
        cx="160"
        cy="108"
        rx="80"
        ry="52"
        fill={`url(#pedestalGlow-${uid})`}
        animate={activeAnim ? { scale: [0.95, 1.12, 0.95], opacity: [0.6, 0.95, 0.6] } : undefined}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '160px 108px' }}
      />

      {/* Rising volumetric smoke plumes behind crater rim */}
      <g filter={`url(#softSmoke-${uid})`}>
        {[
          { cx: 152, startY: 88, r: 18, delay: 0, driftX: -14 },
          { cx: 168, startY: 85, r: 22, delay: 0.9, driftX: 12 },
          { cx: 158, startY: 82, r: 25, delay: 1.8, driftX: -6 },
          { cx: 163, startY: 86, r: 16, delay: 2.7, driftX: 16 },
        ].map((puff, i) => (
          <motion.circle
            key={i}
            cx={puff.cx}
            cy={puff.startY}
            r={puff.r}
            fill={`url(#ashSmoke-${uid})`}
            initial={{ opacity: 0, y: 0, scale: 0.6 }}
            animate={
              activeAnim
                ? {
                    y: [0, -72],
                    x: [0, puff.driftX],
                    scale: [0.65, 1.55],
                    opacity: [0, 0.72, 0],
                  }
                : { opacity: 0.45, y: -25 - i * 12 }
            }
            transition={{
              duration: 3.8,
              repeat: Infinity,
              delay: puff.delay,
              ease: 'easeOut',
            }}
            style={{ transformOrigin: `${puff.cx}px ${puff.startY}px` }}
          />
        ))}
      </g>

      {/* 3D Isometric Terrain Base / Pedestal */}
      <ellipse cx="160" cy="296" rx="132" ry="30" fill="#04091a" opacity="0.55" />
      <path
        d="M32,278 A128,26 0 0,0 288,278 L288,288 A128,26 0 0,1 32,288 Z"
        fill="#081336"
      />
      <ellipse cx="160" cy="278" rx="128" ry="26" fill={`url(#pedestal-${uid})`} />
      <ellipse
        cx="160"
        cy="278"
        rx="124"
        ry="23"
        fill="none"
        stroke="#4f74cc"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Main 3D Sculpted Stratovolcano Cone (curved concave flanks!) */}
      <path
        d="M42,278 Q92,235 116,158 Q128,118 134,102 L186,102 Q192,118 204,158 Q228,235 278,278 Q210,295 160,295 Q110,295 42,278 Z"
        fill={`url(#coneMain-${uid})`}
      />

      {/* Right-side volumetric shadow facet */}
      <path
        d="M162,102 L186,102 Q192,118 204,158 Q228,235 278,278 Q218,294 166,295 Q176,225 168,162 Z"
        fill={`url(#coneShadow-${uid})`}
      />

      {/* Sculpted ridge facets for depth */}
      <path
        d="M136,104 Q124,168 88,242 L116,262 Q138,195 148,112 Z"
        fill={`url(#ridgeHighlight-${uid})`}
      />
      <path
        d="M182,105 Q196,170 232,245 L210,260 Q188,195 174,112 Z"
        fill="#0b173d"
        opacity="0.45"
      />

      {/* 3D Crater Bowl & Rim */}
      <ellipse cx="160" cy="103" rx="28" ry="10" fill="#183073" />
      <ellipse
        cx="160"
        cy="101"
        rx="27"
        ry="9"
        fill="none"
        stroke="#ff9e4a"
        strokeOpacity="0.65"
        strokeWidth="1.8"
      />
      <motion.ellipse
        cx="160"
        cy="102"
        rx="21"
        ry="6.5"
        fill={`url(#craterCore-${uid})`}
        filter={`url(#volcGlow-${uid})`}
        animate={activeAnim ? { ry: [6.2, 7.6, 6.2], opacity: [0.9, 1, 0.9] } : undefined}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Organic Lava Rivers winding down volcano gullies */}
      <motion.path
        d="M153,107 C150,132 136,148 139,175 C142,202 126,225 129,256 C131,264 139,264 141,255 C143,228 156,204 152,174 C149,148 161,130 160,108 Z"
        fill={`url(#lavaRiver-${uid})`}
        filter={`url(#volcGlow-${uid})`}
        animate={activeAnim ? { opacity: [0.85, 1, 0.85] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Bright incandescent inner lava vein */}
      <motion.path
        d="M156,108 C153,132 142,150 145,175 C147,198 134,225 135,252"
        fill="none"
        stroke="#fff3b0"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="14 10"
        animate={activeAnim ? { strokeDashoffset: [24, 0] } : undefined}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
      />

      {/* Secondary lava tongue right */}
      <motion.path
        d="M170,106 C176,128 189,142 186,168 C184,186 192,200 197,216 C199,221 191,224 188,217 C181,200 175,184 177,166 C178,144 168,128 164,108 Z"
        fill={`url(#lavaRiver-${uid})`}
        opacity="0.9"
        animate={activeAnim ? { opacity: [0.75, 1, 0.75] } : undefined}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />

      {/* Lava pool glow at base of main stream */}
      <motion.ellipse
        cx="135"
        cy="262"
        rx="14"
        ry="5"
        fill="#ff6a1a"
        filter={`url(#volcGlow-${uid})`}
        animate={activeAnim ? { rx: [12, 16, 12], opacity: [0.65, 0.95, 0.65] } : undefined}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Sculpted 3D Rocks & Foothill Pine Clusters */}
      <g>
        <path d="M72,268 L84,254 L99,264 L92,275 L74,274 Z" fill="#173073" />
        <path d="M84,254 L99,264 L92,275 L82,270 Z" fill="#0b1840" />

        <path d="M225,264 L238,248 L254,262 L245,274 L228,272 Z" fill="#1e3c8a" />
        <path d="M238,248 L254,262 L245,274 L236,268 Z" fill="#0b1840" />

        {/* Stylized small emerald trees at base */}
        {[58, 256].map((tx, idx) => (
          <g key={idx} transform={`translate(${tx}, 266)`}>
            <polygon points="0,-20 -10,0 10,0" fill="#1e7558" />
            <polygon points="0,-10 -12,8 12,8" fill="#155943" />
          </g>
        ))}
      </g>

      {/* Glowing Rising Ember Sparks */}
      {activeAnim &&
        [
          { x: 146, y: 92, dx: -16, dy: -46, r: 2.8, delay: 0 },
          { x: 162, y: 90, dx: 12, dy: -58, r: 3.2, delay: 0.45 },
          { x: 155, y: 94, dx: -6, dy: -52, r: 2.2, delay: 0.9 },
          { x: 169, y: 92, dx: 20, dy: -42, r: 2.5, delay: 1.3 },
          { x: 158, y: 88, dx: 4, dy: -66, r: 2, delay: 1.7 },
        ].map((spark, i) => (
          <motion.circle
            key={i}
            cx={spark.x}
            cy={spark.y}
            r={spark.r}
            fill="#ffe07d"
            filter={`url(#volcGlow-${uid})`}
            animate={{
              x: [0, spark.dx],
              y: [0, spark.dy],
              opacity: [0, 1, 0],
              scale: [0.6, 1.2, 0.3],
            }}
            transition={{
              duration: 1.9,
              repeat: Infinity,
              delay: spark.delay,
              ease: 'easeOut',
            }}
          />
        ))}
    </motion.svg>
  )
}

// Legacy CrossSectionSVG alias kept clean in case any component imports it
export const CrossSectionSVG = ({ stage = 1 }: { stage: number }) => (
  <VolcanoIllustration size={260} animated={stage >= 3} />
)

// Expressive 3D-shaded Female Student Mascot ("Rani")
export const StudentFemale = ({
  size = 150,
  className = '',
}: {
  size?: number
  className?: string
}) => {
  const uid = useId().replace(/:/g, '')
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.svg
      viewBox="0 0 180 230"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className={`select-none overflow-visible ${className}`}
      animate={shouldReduceMotion ? undefined : { y: [-3, 3, -3] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <radialGradient id={`skinF-${uid}`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffe5cc" />
          <stop offset="65%" stopColor="#f8c39b" />
          <stop offset="100%" stopColor="#e29d6d" />
        </radialGradient>
        <linearGradient id={`hairF-${uid}`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#5c361e" />
          <stop offset="55%" stopColor="#3b2010" />
          <stop offset="100%" stopColor="#241106" />
        </linearGradient>
        <linearGradient id={`vestF-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffa742" />
          <stop offset="55%" stopColor="#ff7b1c" />
          <stop offset="100%" stopColor="#d9530b" />
        </linearGradient>
        <linearGradient id={`skirtF-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#294da8" />
          <stop offset="100%" stopColor="#122761" />
        </linearGradient>
        <linearGradient id={`bookF-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4f83ff" />
          <stop offset="100%" stopColor="#234ab0" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="90" cy="218" rx="46" ry="8" fill="#040b1f" opacity="0.35" />

      {/* Back Hair & High Ponytail */}
      <path d="M52,70 Q42,108 50,132 L130,132 Q138,108 128,70 Z" fill="#291408" />
      <motion.path
        d="M122,42 Q154,38 158,72 Q160,104 142,118 Q134,92 126,64 Z"
        fill={`url(#hairF-${uid})`}
        animate={shouldReduceMotion ? undefined : { rotate: [-2, 3, -2] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '122px 52px' }}
      />
      {/* Cute orange hair scrunchie */}
      <circle cx="122" cy="48" r="7" fill="#ff7b1c" stroke="#ffd27d" strokeWidth="1.5" />

      {/* Legs & Shoes */}
      <rect x="68" y="176" width="14" height="30" rx="7" fill={`url(#skinF-${uid})`} />
      <rect x="98" y="176" width="14" height="30" rx="7" fill={`url(#skinF-${uid})`} />
      {/* White socks */}
      <rect x="68" y="192" width="14" height="12" rx="3" fill="#f8fafc" />
      <rect x="98" y="192" width="14" height="12" rx="3" fill="#f8fafc" />
      {/* Sneakers */}
      <path d="M58,210 Q58,200 72,200 L84,200 Q88,200 88,210 L88,214 L58,214 Z" fill="#173073" />
      <rect x="57" y="211" width="32" height="4" rx="2" fill="#f8fafc" />
      <path d="M94,210 Q94,200 106,200 L120,200 Q124,200 124,210 L124,214 L94,214 Z" fill="#173073" />
      <rect x="93" y="211" width="32" height="4" rx="2" fill="#f8fafc" />

      {/* Pleated Navy School Skirt */}
      <path d="M60,152 L120,152 L134,186 Q90,192 46,186 Z" fill={`url(#skirtF-${uid})`} />
      <path d="M75,152 L68,187 M90,152 L90,188 M105,152 L112,187" stroke="#0d1b47" strokeWidth="2.5" opacity="0.55" />

      {/* Left Waving Arm */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { rotate: [-6, 8, -6] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '58px 118px' }}
      >
        <path d="M58,118 Q34,104 28,84" fill="none" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />
        <circle cx="26" cy="80" r="8.5" fill={`url(#skinF-${uid})`} />
      </motion.g>

      {/* Torso (Crisp white blouse + sculpted orange school vest) */}
      <rect x="58" y="110" width="64" height="46" rx="18" fill={`url(#vestF-${uid})`} />
      {/* White shirt collar & V-neck */}
      <path d="M76,108 L90,129 L104,108 Z" fill="#ffffff" />
      <path d="M74,109 L84,123 L90,115 Z" fill="#e2e8f0" />
      <path d="M106,109 L96,123 L90,115 Z" fill="#e2e8f0" />
      {/* School ribbon tie */}
      <polygon points="85,118 95,118 90,127" fill="#1e3c88" />
      {/* Golden star badge */}
      <circle cx="106" cy="128" r="5" fill="#ffd27d" />

      {/* Right Arm holding science book */}
      <path d="M120,118 Q138,132 132,148" fill="none" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />
      {/* Science Book with volcano emblem */}
      <g transform="translate(110, 126) rotate(-10)">
        <rect x="0" y="0" width="34" height="42" rx="5" fill={`url(#bookF-${uid})`} stroke="#93c5fd" strokeWidth="1.5" />
        <rect x="3" y="4" width="5" height="34" rx="2" fill="#1e3a8a" opacity="0.6" />
        <polygon points="20,14 13,28 27,28" fill="#ff9229" />
        <circle cx="20" cy="13" r="2.5" fill="#fde68a" />
      </g>
      <circle cx="131" cy="150" r="8.5" fill={`url(#skinF-${uid})`} />

      {/* Neck */}
      <rect x="82" y="96" width="16" height="18" rx="7" fill={`url(#skinF-${uid})`} />
      <path d="M82,100 Q90,106 98,100 L98,96 L82,96 Z" fill="#d99162" opacity="0.45" />

      {/* Ears */}
      <circle cx="53" cy="74" r="7.5" fill={`url(#skinF-${uid})`} />
      <circle cx="127" cy="74" r="7.5" fill={`url(#skinF-${uid})`} />

      {/* Head */}
      <rect x="53" y="34" width="74" height="68" rx="34" fill={`url(#skinF-${uid})`} />

      {/* Rosy Cheeks */}
      <ellipse cx="67" cy="79" rx="6.5" ry="3.5" fill="#ff857a" opacity="0.4" />
      <ellipse cx="113" cy="79" rx="6.5" ry="3.5" fill="#ff857a" opacity="0.4" />

      {/* Expressive Eyes with natural blink */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, times: [0, 0.9, 0.94, 0.98, 1] }}
        style={{ transformOrigin: '90px 69px' }}
      >
        <ellipse cx="75" cy="69" rx="6" ry="7" fill="#1e120a" />
        <circle cx="77" cy="66.5" r="2.3" fill="#ffffff" />
        <circle cx="73" cy="71.5" r="1.1" fill="#ffffff" opacity="0.7" />

        <ellipse cx="105" cy="69" rx="6" ry="7" fill="#1e120a" />
        <circle cx="107" cy="66.5" r="2.3" fill="#ffffff" />
        <circle cx="103" cy="71.5" r="1.1" fill="#ffffff" opacity="0.7" />
      </motion.g>

      {/* Eyebrows, Cute Nose & Happy Smile */}
      <path d="M67,58 Q75,54 82,58" stroke="#3b2010" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M98,58 Q105,54 113,58" stroke="#3b2010" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M89,74 Q91,76 89,77" stroke="#c97d50" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M81,84 Q90,93 99,84" stroke="#b85435" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* Front Hair Bangs & Glossy Highlight */}
      <path
        d="M50,66 Q50,28 90,26 Q130,28 130,66 Q124,48 106,46 Q94,54 86,44 Q66,46 50,66 Z"
        fill={`url(#hairF-${uid})`}
      />
      <path
        d="M66,38 Q90,31 112,38"
        fill="none"
        stroke="#8f5b3a"
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.55"
      />
    </motion.svg>
  )
}

// Expressive 3D-shaded Male Student Mascot ("Budi")
export const StudentMale = ({
  size = 150,
  className = '',
}: {
  size?: number
  className?: string
}) => {
  const uid = useId().replace(/:/g, '')
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.svg
      viewBox="0 0 180 230"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className={`select-none overflow-visible ${className}`}
      animate={shouldReduceMotion ? undefined : { y: [3, -3, 3] }}
      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <radialGradient id={`skinM-${uid}`} cx="42%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffe1c4" />
          <stop offset="65%" stopColor="#f5bc92" />
          <stop offset="100%" stopColor="#db9565" />
        </radialGradient>
        <linearGradient id={`hairM-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2e2438" />
          <stop offset="60%" stopColor="#1b1424" />
          <stop offset="100%" stopColor="#0f0a17" />
        </linearGradient>
        <linearGradient id={`jacketM-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4c7bf0" />
          <stop offset="60%" stopColor="#2952b8" />
          <stop offset="100%" stopColor="#16327d" />
        </linearGradient>
        <linearGradient id={`pantsM-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1c3575" />
          <stop offset="100%" stopColor="#0c1942" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="90" cy="218" rx="46" ry="8" fill="#040b1f" opacity="0.35" />

      {/* Pants & Sneakers */}
      <rect x="64" y="154" width="21" height="52" rx="8" fill={`url(#pantsM-${uid})`} />
      <rect x="95" y="154" width="21" height="52" rx="8" fill={`url(#pantsM-${uid})`} />
      <path d="M56,210 Q56,199 70,199 L84,199 Q88,199 88,210 L88,214 L56,214 Z" fill="#ff7b1c" />
      <rect x="55" y="211" width="34" height="4" rx="2" fill="#ffffff" />
      <path d="M93,210 Q93,199 107,199 L122,199 Q126,199 126,210 L126,214 L93,214 Z" fill="#ff7b1c" />
      <rect x="92" y="211" width="35" height="4" rx="2" fill="#ffffff" />

      {/* Left Arm holding Science Magnifier / Tablet */}
      <path d="M56,118 Q36,132 45,148" fill="none" stroke={`url(#jacketM-${uid})`} strokeWidth="16" strokeLinecap="round" />
      <circle cx="46" cy="150" r="8.5" fill={`url(#skinM-${uid})`} />
      {/* Magnifying glass */}
      <g transform="translate(26, 128) rotate(-25)">
        <rect x="11" y="22" width="5" height="16" rx="2.5" fill="#ff7b1c" />
        <circle cx="13.5" cy="13" r="11" fill="#bae6fd" fillOpacity="0.45" stroke="#ff9229" strokeWidth="3.5" />
        <path d="M8,9 Q12,6 16,9" stroke="#ffffff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>

      {/* Torso (Blue school jacket over crisp white shirt + orange tie) */}
      <rect x="54" y="108" width="72" height="52" rx="18" fill={`url(#jacketM-${uid})`} />
      <path d="M75,107 L90,136 L105,107 Z" fill="#ffffff" />
      {/* Orange Tie */}
      <polygon points="86,112 94,112 95,128 90,135 85,128" fill="#ff7b1c" />
      {/* Science club pin */}
      <circle cx="109" cy="128" r="5" fill="#ffd27d" />

      {/* Right Arm Raised Thumbs Up / Friendly Wave */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { rotate: [5, -6, 5] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '124px 118px' }}
      >
        <path d="M124,118 Q144,106 149,86" fill="none" stroke={`url(#jacketM-${uid})`} strokeWidth="16" strokeLinecap="round" />
        <circle cx="150" cy="82" r="8.5" fill={`url(#skinM-${uid})`} />
      </motion.g>

      {/* Neck */}
      <rect x="82" y="94" width="16" height="18" rx="7" fill={`url(#skinM-${uid})`} />
      <path d="M82,98 Q90,104 98,98 L98,94 L82,94 Z" fill="#c98050" opacity="0.4" />

      {/* Ears */}
      <circle cx="52" cy="72" r="7.5" fill={`url(#skinM-${uid})`} />
      <circle cx="128" cy="72" r="7.5" fill={`url(#skinM-${uid})`} />

      {/* Head */}
      <rect x="53" y="34" width="74" height="66" rx="33" fill={`url(#skinM-${uid})`} />

      {/* Soft Cheek Blush */}
      <ellipse cx="67" cy="77" rx="6" ry="3.2" fill="#ff857a" opacity="0.35" />
      <ellipse cx="113" cy="77" rx="6" ry="3.2" fill="#ff857a" opacity="0.35" />

      {/* Eyes with blink */}
      <motion.g
        animate={shouldReduceMotion ? undefined : { scaleY: [1, 1, 0.08, 1, 1] }}
        transition={{ duration: 5, repeat: Infinity, times: [0, 0.88, 0.92, 0.96, 1], delay: 1.2 }}
        style={{ transformOrigin: '90px 67px' }}
      >
        <ellipse cx="75" cy="67" rx="5.8" ry="6.8" fill="#17101f" />
        <circle cx="77" cy="64.5" r="2.2" fill="#ffffff" />
        <circle cx="73" cy="69.5" r="1" fill="#ffffff" opacity="0.7" />

        <ellipse cx="105" cy="67" rx="5.8" ry="6.8" fill="#17101f" />
        <circle cx="107" cy="64.5" r="2.2" fill="#ffffff" />
        <circle cx="103" cy="69.5" r="1" fill="#ffffff" opacity="0.7" />
      </motion.g>

      {/* Eyebrows, Nose, Confident Smile */}
      <path d="M67,56 Q75,52 82,56" stroke="#1b1424" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M98,56 Q105,52 113,56" stroke="#1b1424" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M89,72 Q91,74 89,75" stroke="#c4784d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M80,82 Q90,91 100,82" stroke="#b85435" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* Stylish Layered Hair */}
      <path
        d="M50,64 Q49,26 90,22 Q132,25 130,64 Q122,47 104,43 Q92,50 82,42 Q64,45 50,64 Z"
        fill={`url(#hairM-${uid})`}
      />
      <path d="M74,24 Q88,12 104,22 Q94,25 84,26 Z" fill={`url(#hairM-${uid})`} />
      <path
        d="M66,34 Q90,27 110,33"
        fill="none"
        stroke="#625478"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.5"
      />
    </motion.svg>
  )
}

// Premium 3D Brushed-Gold Trophy with animated sparkles
export const TrophySVG = ({ size = 100 }: { size?: number }) => {
  const uid = useId().replace(/:/g, '')
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.svg
      viewBox="0 0 120 130"
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className="select-none overflow-visible"
      animate={shouldReduceMotion ? undefined : { y: [-3, 3, -3] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient id={`goldBody-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="30%" stopColor="#ffc83b" />
          <stop offset="70%" stopColor="#f58a07" />
          <stop offset="100%" stopColor="#b85600" />
        </linearGradient>
        <linearGradient id={`goldRim-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffe57f" />
          <stop offset="50%" stopColor="#fff9db" />
          <stop offset="100%" stopColor="#ff9e1b" />
        </linearGradient>
        <linearGradient id={`baseDark-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#1e3c88" />
          <stop offset="100%" stopColor="#0a163d" />
        </linearGradient>
      </defs>

      {/* Pedestal Shadow */}
      <ellipse cx="60" cy="122" rx="34" ry="5" fill="#000000" opacity="0.3" />

      {/* Handles */}
      <path
        d="M28,32 C10,34 10,64 32,68"
        fill="none"
        stroke={`url(#goldBody-${uid})`}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M92,32 C110,34 110,64 88,68"
        fill="none"
        stroke={`url(#goldBody-${uid})`}
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Stem & Pedestal */}
      <rect x="53" y="76" width="14" height="20" rx="4" fill={`url(#goldBody-${uid})`} />
      <ellipse cx="60" cy="96" rx="18" ry="5" fill={`url(#goldRim-${uid})`} />
      <rect x="34" y="99" width="52" height="20" rx="6" fill={`url(#baseDark-${uid})`} stroke="#4f74cc" strokeWidth="1" />
      <rect x="44" y="105" width="32" height="8" rx="3" fill={`url(#goldBody-${uid})`} />

      {/* Cup */}
      <path
        d="M26,24 L94,24 L89,58 Q84,82 60,82 Q36,82 31,58 Z"
        fill={`url(#goldBody-${uid})`}
      />
      {/* Specular Highlight */}
      <path
        d="M34,30 L42,30 L44,60 Q45,70 50,74 Q37,68 35,54 Z"
        fill="#fffbe6"
        opacity="0.45"
      />
      {/* Top Rim */}
      <ellipse cx="60" cy="24" rx="35" ry="6" fill={`url(#goldRim-${uid})`} />

      {/* Star Emblem */}
      <polygon
        points="60,38 63.5,46 72,46.5 65.5,52 67.5,60.5 60,55.5 52.5,60.5 54.5,52 48,46.5 56.5,46"
        fill="#fff9db"
        opacity="0.92"
      />

      {/* Animated Sparkles */}
      {!shouldReduceMotion &&
        [
          { x: 20, y: 18, s: 1, d: 0 },
          { x: 102, y: 22, s: 0.85, d: 0.7 },
          { x: 96, y: 80, s: 0.7, d: 1.3 },
        ].map((sp, i) => (
          <motion.path
            key={i}
            d={`M${sp.x},${sp.y - 7 * sp.s} L${sp.x + 2 * sp.s},${sp.y - 2 * sp.s} L${sp.x + 7 * sp.s},${sp.y} L${sp.x + 2 * sp.s},${sp.y + 2 * sp.s} L${sp.x},${sp.y + 7 * sp.s} L${sp.x - 2 * sp.s},${sp.y + 2 * sp.s} L${sp.x - 7 * sp.s},${sp.y} L${sp.x - 2 * sp.s},${sp.y - 2 * sp.s} Z`}
            fill="#ffe57f"
            animate={{ scale: [0.4, 1.15, 0.4], opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 2, repeat: Infinity, delay: sp.d, ease: 'easeInOut' }}
            style={{ transformOrigin: `${sp.x}px ${sp.y}px` }}
          />
        ))}
    </motion.svg>
  )
}

// GPU-accelerated multi-shape Celebration Particles (stars, confetti ribbons & sparks)
export const CelebrationParticles = () => {
  const shouldReduceMotion = useReducedMotion()
  if (shouldReduceMotion) return null

  const palette = ['#ff9229', '#ffd166', '#4f83ff', '#34d399', '#ff5e5b', '#f472b6']

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(22)].map((_, i) => {
        const left = `${(i * 17 + 4) % 96}%`
        const startTop = `${(i * 13 + 5) % 45}%`
        const color = palette[i % palette.length]
        const isRibbon = i % 3 === 0
        const isDiamond = i % 3 === 1

        return (
          <motion.div
            key={i}
            className="absolute"
            style={{ left, top: startTop }}
            initial={{ opacity: 0, y: 0, rotate: 0 }}
            animate={{
              y: [0, -35 - (i % 4) * 12, 15],
              x: [0, (i % 2 === 0 ? 1 : -1) * (14 + (i % 3) * 8), 0],
              rotate: [0, i % 2 === 0 ? 220 : -220],
              opacity: [0, 0.85, 0],
            }}
            transition={{
              duration: 3.2 + (i % 3) * 0.9,
              repeat: Infinity,
              delay: (i * 0.18) % 2.4,
              ease: 'easeInOut',
            }}
          >
            {isRibbon ? (
              <div
                className="w-2 h-4 rounded-sm"
                style={{ backgroundColor: color }}
              />
            ) : isDiamond ? (
              <div
                className="w-2.5 h-2.5 rotate-45 rounded-[2px]"
                style={{ backgroundColor: color }}
              />
            ) : (
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: color }}
              />
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
