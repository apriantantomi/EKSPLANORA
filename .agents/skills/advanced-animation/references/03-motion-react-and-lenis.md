# Motion for React (`motion/react`) & Lenis Smooth Scroll

Official docs:
- Motion: `https://motion.dev` (package: `motion`, React entry: `motion/react`)
- Lenis: `https://lenis.dev` (package: `lenis`, React entry: `lenis/react`)

---

## 1. Global Root Setup

Wrap the application root once with `MotionConfig` (respects OS reduced motion) and a **single** `<ReactLenis root>`:

```tsx
import { MotionConfig } from 'motion/react'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'

export function AppRoot({ children }: { children: React.ReactNode }) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const content = <MotionConfig reducedMotion="user">{children}</MotionConfig>

  if (reducedMotion) return content

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        duration: 1.2,
        smoothWheel: true,
        touchMultiplier: 1.5,
      }}
    >
      {content}
    </ReactLenis>
  )
}
```

### Lenis Rules
- **Single Root Instance**: Never mount `<ReactLenis root>` inside multiple individual pages—this causes duplicate listeners, scroll freezes, and memory leaks.
- **Route Change Scroll Reset**: Inside your router wrapper, call `lenis?.scrollTo(0, { immediate: true })` via `useLenis()` on pathname change.
- **Modal / Nested Scroll Containers**: Add `data-lenis-prevent` on scrollable overlays, code blocks, or modals so inner scrolling works natively.

---

## 2. Word-by-Word Scroll Heading Reveal

Official Motion staggered variant pattern with GPU transforms:

```tsx
import { motion } from 'motion/react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
}

const wordVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 260,
      damping: 24,
    },
  },
}

export function WordRevealHeading({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <motion.h2
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className="flex flex-wrap gap-x-2"
    >
      {words.map((word, idx) => (
        <motion.span key={`${word}-${idx}`} variants={wordVariants} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.h2>
  )
}
```

> **TypeScript Note**: Always type spring literal as `type: 'spring' as const` inside variant objects to satisfy Motion's `AnimationGeneratorType`.

---

## 3. Page Transitions & Shared Layout (`AnimatePresence` + `layoutId`)

### Route / Step Page Transitions
```tsx
import { AnimatePresence, motion } from 'motion/react'
import { useLocation } from 'react-router-dom'

export function AnimatedPage({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
```

### Shared Pill / Tab Indicator (`layoutId`)
```tsx
{tabs.map((tab) => (
  <button key={tab.id} onClick={() => setActive(tab.id)} className="relative px-4 py-2">
    {active === tab.id && (
      <motion.span
        layoutId="active-pill"
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        className="absolute inset-0 rounded-full bg-orange-500 -z-10"
      />
    )}
    {tab.label}
  </button>
))}
```

---

## 4. Scroll-Linked Parallax (`useScroll` + `useTransform`)

Bind scroll progress directly to `MotionValue` without triggering React re-renders:

```tsx
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'

export function ParallaxLayer({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <div ref={targetRef} className="overflow-hidden relative">
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  )
}
```

---

## 5. Micro-Interactions & Viewport Cards

- Combine `whileHover={{ y: -4, transition: { duration: 0.2 } }}` and `whileTap={{ scale: 0.98 }}` for tactile cards/buttons.
- Use `viewport={{ once: true, amount: 0.2 }}` so cards do not re-hide and replay annoyingly when scrolling back up.
- Pair `useSpring` with `useScroll` (`const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 })`) for smooth reading progress bars.
