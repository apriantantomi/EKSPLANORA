---
name: advanced-animation
description: >-
  Expert workflow and reference system for modern website animation, UI/UX motion design,
  2D/3D animation, and interactive web motion. Use when designing, implementing, refactoring,
  or debugging animations using CSS Keyframes, Web Animations API (WAAPI), Motion (Framer Motion),
  GSAP & ScrollTrigger, Three.js / React Three Fiber, Lottie, Lenis smooth scroll, SVG morphing,
  particle effects, parallax, micro-interactions, page transitions, loading states, or
  interactive educational visualizations.
---

# Advanced Animation Skill

Transform web interfaces into fluid, purposeful, 60fps interactive experiences using modern motion design principles and official animation runtimes without breaking existing layouts or visual identity.

---

## Standard Execution Workflow (Mandatory)

Follow these 8 steps strictly on every animation task:

1. **Analyze Website Structure & Design First**
   - Inspect `package.json`, framework setup (React, Vite, Next.js, Vanilla), styling system (Tailwind CSS, CSS Modules), and existing DOM/component hierarchy before writing animation code.
   - Check for already-installed animation libraries (`motion`, `gsap`, `lenis`, `three`, `@react-three/fiber`, `@lottiefiles/dotlottie-react`) to avoid redundant or conflicting packages.
2. **Identify Elements Needing Animation**
   - Map motion to clear UX intent: *Entrance/Hierarchy*, *Spatial Continuity (Page/Layout)*, *User Feedback (Hover/Tap/State)*, *Scroll Storytelling*, *Educational Cause-and-Effect*, or *Loading*.
   - Leave static reading blocks and dense body text calm so motion never competes with readability.
3. **Select the Right Technology**
   - Consult the [Technology Decision Matrix](#technology-decision-matrix) below.
   - Never install or combine two competing libraries for the exact same role (for example, do not mix GSAP and Motion to animate the same component's scroll/entrance).
4. **Implement Directly in the Project**
   - Author clean, modular components/hooks following the official documentation patterns in `./references/`.
   - Wrap app roots properly (single `Lenis` instance, `MotionConfig reducedMotion="user"`, `useGSAP` scoping, Three.js disposal).
5. **Verify All Animations Work**
   - Run typecheck/build (`npm run build` or framework equivalent) and verify live triggers, scroll thresholds, interactive controls, and page transitions.
6. **Audit Responsiveness & Performance**
   - Enforce GPU-composited properties (`transform`, `opacity`, `clip-path`, `filter`) for 60fps+.
   - Verify mobile touch behavior (no stuck `:hover` states; use `@media (hover: hover)` and `whileTap`), tablet/desktop breakpoints, and `prefers-reduced-motion` fallbacks.
7. **Fix Bugs & Animation Conflicts**
   - Eliminate CSS `transition-all` conflicts on elements driven by Motion/GSAP.
   - Sync `Lenis` with `gsap.ticker` when combined with `ScrollTrigger`.
   - Ensure Strict Mode / unmount cleanup (`useGSAP`, `lenis.destroy()`, R3F disposal, RAF cancellation).
8. **Preserve Primary Design**
   - Do **not** alter core brand colors, typography, layout structure, or visual design unless explicitly instructed by the user.

---

## Technology Decision Matrix

Choose the lightest tool that delivers the required fidelity cleanly:

| Use Case | Primary Technology | Reference Guide |
| :--- | :--- | :--- |
| Simple state changes, CSS hover/focus, keyframes, skeletons, View Transitions | **CSS Animations / Keyframes & WAAPI** | [02-css-and-waapi.md](./references/02-css-and-waapi.md) |
| React UI entrances, word-by-word reveals, `AnimatePresence` page transitions, `layoutId`, micro-interactions, React parallax | **Motion (`motion/react`)** | [03-motion-react-and-lenis.md](./references/03-motion-react-and-lenis.md) |
| Natural smooth wheel/touch scrolling across long pages | **Lenis (`lenis/react`)** | [03-motion-react-and-lenis.md](./references/03-motion-react-and-lenis.md) |
| Complex multi-stage timelines, pinned scroll choreography, scrubbed narratives, `Flip` layout states | **GSAP & ScrollTrigger (`gsap`, `@gsap/react`)** | [04-gsap-and-scrolltrigger.md](./references/04-gsap-and-scrolltrigger.md) |
| Real-time 3D scenes, cross-sections, interactive cameras, WebGL shaders, 3D particles | **Three.js & React Three Fiber (`@react-three/fiber`, `@react-three/drei`)** | [05-threejs-and-r3f.md](./references/05-threejs-and-r3f.md) |
| Designer-authored vector animations, mascots, icons, interactive educational diagrams, SVG morphing & Canvas 2D particles | **Lottie (`@lottiefiles/dotlottie-react`), SVG & Canvas 2D** | [06-lottie-svg-particles-morphing.md](./references/06-lottie-svg-particles-morphing.md) |

---

## Core Motion Design Standards

Read [01-motion-design-principles.md](./references/01-motion-design-principles.md) before designing custom choreography. Always enforce:

- **Organic Easing**: Use custom deceleration curves (`cubic-bezier(0.22, 1, 0.36, 1)`) or physically tuned springs (`stiffness: 280-380, damping: 24-32`). Reserve `linear` strictly for continuous loops (spinners, marquees) or scroll-scrubbed timelines.
- **Restraint Over Noise**: Avoid generic "AI template" motion (identical bounce-in everywhere, jittery floating badges on every card, excessive 1s+ entrance delays blocking interaction).
- **Zero Layout Thrashing**: Animate `transform` (`translate3d`, `scale`, `rotate`), `opacity`, `clip-path`, and `filter`. Never animate `top`, `left`, `width`, `height`, or `margin` in loops or scroll handlers.
- **Touch & Reduced Motion**: Guard desktop hover elevation with `@media (hover: hover)` or responsive checks; honor `prefers-reduced-motion` across CSS, Motion, Lenis, GSAP, Lottie, and Three.js.

---

## Reference Index

Load only the reference files relevant to the current task:

- **Principles, Easing, Timing, Accessibility & Performance Checklist**: [01-motion-design-principles.md](./references/01-motion-design-principles.md)
- **CSS Keyframes, Transitions, View Transitions, Scroll-Driven CSS & WAAPI / `rAF`**: [02-css-and-waapi.md](./references/02-css-and-waapi.md)
- **Motion for React (`motion/react`) & Lenis Smooth Scroll (`lenis/react`)**: [03-motion-react-and-lenis.md](./references/03-motion-react-and-lenis.md)
- **GSAP, `useGSAP`, ScrollTrigger, Timelines, Parallax & Flip**: [04-gsap-and-scrolltrigger.md](./references/04-gsap-and-scrolltrigger.md)
- **Three.js & React Three Fiber (`Canvas`, `useFrame`, Drei, Lighting, Particles, Disposal)**: [05-threejs-and-r3f.md](./references/05-threejs-and-r3f.md)
- **Lottie, Interactive Educational Simulations, SVG Morphing & 2D Particle Systems**: [06-lottie-svg-particles-morphing.md](./references/06-lottie-svg-particles-morphing.md)

---

## Verification Checklist Before Completing Any Task

- [ ] Build/TypeScript passes cleanly with zero errors.
- [ ] Single smooth-scroll instance (`ReactLenis root`) if Lenis is used; no scroll locking bugs across route changes.
- [ ] No CSS `transition-all` fighting JS-driven `transform`/`opacity`.
- [ ] Every `useEffect` / `useGSAP` / `requestAnimationFrame` / Three.js resource cleans up on unmount.
- [ ] Verified on desktop width and mobile touch viewport width; `prefers-reduced-motion: reduce` disables disruptive motion cleanly.
