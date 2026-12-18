# GSAP, `useGSAP`, ScrollTrigger & Timelines

Official docs: `https://gsap.com/docs/v3/` and `https://gsap.com/resources/react/`

Packages: `npm install gsap @gsap/react`

---

## 1. Official React Pattern (`useGSAP` + Scope + Cleanup)

Never use raw `useEffect` without `gsap.context()` in React 18/19 Strict Mode. Always use `useGSAP()` from `@gsap/react`, which handles automatic `.revert()` cleanup on unmount:

```tsx
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export function ChoreographedSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.stage-wrapper',
          start: 'top 75%',
          end: 'bottom 30%',
          toggleActions: 'play none none reverse',
        },
      })

      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.45, ease: 'power3.out' })
        .from('.hero-title', { y: 28, opacity: 0, duration: 0.55, ease: 'power3.out' }, '-=0.25')
        .from('.stagger-card', {
          y: 24,
          opacity: 0,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power2.out',
        }, '-=0.3')
    },
    { scope: containerRef }
  )

  return <section ref={containerRef}>{/* Scoped targets */}</section>
}
```

### Event Handlers Inside React (`contextSafe`)
Wrap click/hover GSAP triggers in `contextSafe` so they stay tracked for cleanup:
```tsx
const { contextSafe } = useGSAP({ scope: containerRef })
const triggerPulse = contextSafe(() => {
  gsap.fromTo('.target', { scale: 0.95 }, { scale: 1, duration: 0.35, ease: 'back.out(1.7)' })
})
```

---

## 2. Synchronizing GSAP ScrollTrigger with Lenis

When using Lenis smooth scroll alongside GSAP `ScrollTrigger`, connect Lenis directly to `gsap.ticker` so scroll pins and scrubbed timelines never jitter:

```tsx
import { useEffect, useRef } from 'react'
import { ReactLenis } from 'lenis/react'
import type { LenisRef } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SmoothGsapProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(update)
    }
  }, [])

  return (
    <ReactLenis ref={lenisRef} root options={{ autoRaf: false }}>
      {children}
    </ReactLenis>
  )
}
```

---

## 3. Pinned Scrubbed Storytelling & Parallax

- **`scrub: true` or `scrub: 1`** links timeline progress directly to scroll position (with 1s catch-up smoothing).
- **Parallax Layers**:
  ```ts
  gsap.to('.bg-mountain', {
    yPercent: 20,
    ease: 'none', // scrub animations should use 'none' easing
    scrollTrigger: {
      trigger: '.parallax-scene',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
  ```
- **Responsive Breakpoints (`gsap.matchMedia()`)**: Disable heavy pinning on mobile viewports and automatically respect reduced motion:
  ```ts
  const mm = gsap.matchMedia()
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    // Desktop-only pinned ScrollTrigger choreography
  })
  ```

---

## 4. GSAP Flip (Layout & Grid State Transitions)

Use `gsap/Flip` when elements move between containers or reorder in a filtered grid:
1. Capture state before DOM update: `const state = Flip.getState('.item')`
2. Trigger state/DOM change.
3. Animate smoothly in `useGSAP` / `useLayoutEffect`: `Flip.from(state, { duration: 0.45, ease: 'power2.inOut', stagger: 0.04 })`.
