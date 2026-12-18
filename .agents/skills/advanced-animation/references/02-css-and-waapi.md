# CSS Animations, View Transitions & JavaScript WAAPI / rAF

## 1. Modern CSS Keyframes & Transitions

Use native CSS for lightweight UI states, shimmer loaders, CSS-only micro-interactions, and ambient background movement.

```css
/* Smooth decelerating entrance */
@keyframes panelEnter {
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0) scale(1);
  }
}

.panel-enter {
  animation: panelEnter 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* Shimmer loading skeleton (compositor-friendly transform) */
@keyframes shimmerSlide {
  100% {
    transform: translate3d(100%, 0, 0);
  }
}

.skeleton-shimmer {
  position: relative;
  overflow: hidden;
}
.skeleton-shimmer::after {
  content: '';
  position: absolute;
  inset: 0;
  transform: translate3d(-100%, 0, 0);
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.16), transparent);
  animation: shimmerSlide 1.4s infinite;
}
```

### Entry Animations from `display: none` (`@starting-style`)
For native `<dialog>`, popovers, and CSS transitions from hidden states:
```css
dialog[open] {
  opacity: 1;
  transform: scale(1);
  transition: opacity 0.28s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), display 0.28s allow-discrete;
}

@starting-style {
  dialog[open] {
    opacity: 0;
    transform: scale(0.96);
  }
}
```

> **Conflict Rule**: Never put Tailwind `transition-all` on an element animated by Motion or GSAP. Use explicit `transition-colors` or `transition-shadow` instead so CSS does not fight JS frame updates.

---

## 2. CSS Scroll-Driven Animations & IntersectionObserver

### Progressive Enhancement with CSS `animation-timeline`
```css
@supports (animation-timeline: view()) {
  .scroll-reveal {
    animation: panelEnter linear both;
    animation-timeline: view();
    animation-range: entry 10% cover 30%;
  }
}
```

### Lightweight Vanilla JS Scroll Trigger (`IntersectionObserver`)
When not using Motion or GSAP:
```ts
const observer = new IntersectionObserver(
  (entries, obs) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        obs.unobserve(entry.target) // one-shot reveal
      }
    }
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
)
```

---

## 3. Native View Transitions API

Use `document.startViewTransition()` for silky MPA/SPA state transitions when supported, with safe fallback:
```ts
export function transitionDOM(update: () => void) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!document.startViewTransition || prefersReduced) {
    update()
    return
  }
  document.startViewTransition(() => {
    update()
  })
}
```

---

## 4. Web Animations API (WAAPI) & `requestAnimationFrame`

### WAAPI (Hardware-Accelerated Imperative JS)
Ideal for dynamic coordinates, ripple effects, or programmatic sequences without adding dependencies:
```ts
const anim = element.animate(
  [
    { transform: 'translate3d(0, 16px, 0) scale(0.96)', opacity: 0 },
    { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 },
  ],
  {
    duration: 380,
    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    fill: 'both',
  }
)
// Always handle cleanup/cancellation on unmount:
// anim.cancel()
```

### Frame-Rate Independent `requestAnimationFrame` (Delta Time)
Always scale custom physics/canvas updates by `dt` (delta time in seconds) so 60Hz, 120Hz, and 144Hz monitors run at the exact same speed:
```ts
let rafId = 0
let lastTime = performance.now()

function loop(now: number) {
  const dt = Math.min((now - lastTime) / 1000, 0.05) // cap dt to prevent huge jumps after tab switch
  lastTime = now

  updateSimulation(dt)
  renderFrame()

  rafId = requestAnimationFrame(loop)
}

rafId = requestAnimationFrame(loop)
// Cleanup: cancelAnimationFrame(rafId)
```
