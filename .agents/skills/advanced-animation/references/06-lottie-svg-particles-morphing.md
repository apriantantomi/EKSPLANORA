# Lottie, Interactive Educational Visualizations, SVG Morphing & 2D Particles

---

## 1. Lottie Animation (`@lottiefiles/dotlottie-react` / `lottie-react`)

Official runtime: `https://docs.lottiefiles.com/en/runtimes/distributions/react`

```tsx
import { useState } from 'react'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import type { DotLottie } from '@lottiefiles/dotlottie-react'

export function InteractiveLottieDiagram({ activeStep }: { activeStep: number }) {
  const [dotLottie, setDotLottie] = useState<DotLottie | null>(null)

  const handleSegmentPlay = (startFrame: number, endFrame: number) => {
    if (!dotLottie) return
    dotLottie.setSegment(startFrame, endFrame)
    dotLottie.play()
  }

  return (
    <DotLottieReact
      src="/animations/process.lottie"
      dotLottieRefCallback={setDotLottie}
      autoplay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
      loop={false}
    />
  )
}
```

- Prefer `.lottie` (dotLottie) over huge `.json` files to cut bundle weight dramatically.
- For offline single-file bundles (no external CDN), import local JSON via `lottie-react` or inline `.lottie` assets safely.

---

## 2. Interactive Educational Animation Architecture

When building multi-stage science/learning visualizations (e.g., volcanic eruption stages, physics cycles, biological processes):
1. **Discrete State Machine**: Define stages as typed steps (`stageIndex: 0..N-1`) paired with clear Indonesian/localized titles, concise explanations, and visual telemetry (e.g., temperature, pressure).
2. **Synchronized Controls**: Provide Previous, Next, Stage Pills, and Auto-Play toggle so students control the pace.
3. **Clear Cause-and-Effect**: Highlight the *active* physical mechanism (e.g., glowing conduit rising magma + shaking vibration when pressure spikes) while keeping labels uncluttered.
4. **Animate SVG Paths & Cross-Sections**:
   - Use Motion `pathLength` (`initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}`) to trace magma conduits, arrows, or flow diagrams.
   - Layer SVG depth cleanly (`<defs>` gradients, `<clipPath>` cross-sections, animated `<g>` groups).

---

## 3. Morphing Animation (SVG Path & Clip-Path)

### Method A: Matching Vertex SVG Path Morphing (Zero Heavy Dependencies)
Interpolating `d` directly in CSS or Motion works smoothly **only when start and end paths share the exact same number and type of commands** (e.g., 4 cubic Beziers `M ... C ... C ... Z`):
```tsx
<motion.path
  animate={{ d: isErupting ? eruptingShapePath : calmShapePath }}
  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
/>
```

### Method B: Arbitrary Shape Morphing (`flubber` or GSAP `MorphSVGPlugin`)
When shapes have different point counts, normalize paths with `flubber.interpolate(pathA, pathB, { maxSegmentLength: 2 })` driven by a Motion `useMotionValue` or `GSAP MorphSVGPlugin`.

### Method C: CSS `clip-path` Polygon Morphing
GPU-accelerated shape transitions on cards or masks (use identical vertex counts on `polygon(...)`):
```css
.morph-mask {
  clip-path: polygon(0% 15%, 100% 0%, 100% 85%, 0% 100%);
  transition: clip-path 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}
.morph-mask.active {
  clip-path: polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%);
}
```

---

## 4. High-FPS Canvas 2D Particle Systems

For celebration confetti, volcanic sparks, smoke plumes, or ambient floating dust without WebGL overhead:
- Size `<canvas>` using `devicePixelRatio` clamped to `Math.min(window.devicePixelRatio, 2)`.
- Pre-allocate a fixed pool of particle objects (`MAX_PARTICLES = 80`) and recycle expired particles (`p.life <= 0`) rather than `push`/`splice` allocating garbage every frame.
- Pause the RAF loop immediately when `document.hidden` is true or `prefers-reduced-motion: reduce` is enabled, and clean up `cancelAnimationFrame` + `ResizeObserver` on unmount.
