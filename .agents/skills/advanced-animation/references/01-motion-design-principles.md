# Motion Design Principles, Easing & Performance

## 1. Modern Motion Design Pillars

1. **Purposeful Hierarchy**: Motion directs attention to what changed, what matters next, and where an element came from.
2. **Spatial Continuity**: Elements enter from logical origins (modals expand from triggers or gentle scale; drawers slide from edges; tabs cross-slide consistently).
3. **Physics Over Fixed Timers**: Prefer spring physics for interactive controls (buttons, drags, toggles, drawers) so motion responds naturally to interruption.
4. **Anti-"AI Template" Discipline**:
   - Do **not** apply identical staggered `fade-up` delays to every paragraph on a page.
   - Do **not** block clicks or initial above-the-fold readability with long (> 400ms) hero reveal delays.
   - Do **not** put continuous bobbing/pulsing loops on informational cards. Reserve ambient loops strictly for background atmosphere, live telemetry, or educational cause-and-effect indicators.

---

## 2. Easing & Duration Guide

| Interaction Type | Duration | Curve / Spring |
| :--- | :--- | :--- |
| Micro-interaction (hover, active press, toggle) | `120ms – 200ms` | `cubic-bezier(0.2, 0, 0, 1)` or Spring (`stiffness: 450, damping: 30`) |
| Card entrance / UI panel reveal | `250ms – 450ms` | Out-Expo / Decelerate `cubic-bezier(0.22, 1, 0.36, 1)` |
| Element exit / dismiss | `150ms – 250ms` | Accelerate `cubic-bezier(0.4, 0, 1, 1)` (exits should be faster than entrances) |
| Shared layout / state morphing | `300ms – 450ms` | Spring (`stiffness: 320, damping: 28, mass: 0.9`) |
| Page transition | `250ms – 380ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Ambient background / particle / continuous spin | `3s – 20s` | `ease-in-out` (float) or `linear` (continuous spin/marquee) |

Avoid `ease` default or generic `bounce` on business/educational interfaces unless intentionally playful and subtle.

---

## 3. Browser Rendering Pipeline & 60fps Rules

Browsers process rendering in: **JavaScript -> Style -> Layout -> Paint -> Composite**.

- **Composite-Only (Fastest, 60/120fps target)**:
  - `transform` (`translate3d`, `scale`, `rotate`)
  - `opacity`
  - `clip-path` & `filter` (use sparingly on large blurs; avoid animating large `backdrop-filter` radii every frame on mobile)
- **Layout-Triggering (NEVER animate in loops/scroll)**:
  - `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, `padding`, `font-size`.
  - Use `transform: scaleX()` / `scaleY()`, `translate3d()`, Motion `layout` (FLIP), or GSAP `Flip` instead.
- **Paint-Triggering (Use sparingly)**:
  - `box-shadow`, `background-color`, `border-radius`. For animated glow/elevation on cards, consider animating `opacity` on a pseudo-element with the pre-rendered shadow instead of interpolating `box-shadow` directly.
- **`will-change` Discipline**:
  - Apply `will-change: transform` *only* on elements actively animating or heavy layers, never globally (`* { will-change: transform }`), which wastes GPU memory.

---

## 4. Micro-Interactions, Hover, Click & Loading Patterns

### Hover & Click (Desktop vs Mobile)
- Touch screens simulate `:hover` on tap, leaving cards stuck elevated. Wrap CSS hover effects in:
  ```css
  @media (hover: hover) and (pointer: fine) {
    .interactive-card:hover {
      transform: translateY(-4px);
    }
  }
  ```
- In React Motion, always pair `whileHover` with `whileTap={{ scale: 0.97 }}` so mobile users receive immediate tactile tap feedback.

### Loading Animations
- **Determinate vs Indeterminate**: Show real progress bars when percentage is known; use lightweight GPU-composited shimmer (`translateX` gradient overlay) for skeletons under 3s.
- Never mount blocking full-screen splash loaders on already-rendered local/static SPAs.

---

## 5. Accessibility (`prefers-reduced-motion`)

Always support OS reduced-motion settings across every layer:
- **CSS**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```
- **Motion (React)**: `<MotionConfig reducedMotion="user">` disables spatial transforms while preserving subtle opacity feedback.
- **Lenis / GSAP / Three.js**: Check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` before initializing smooth-scroll loops, continuous camera orbits, or particle emitters.
