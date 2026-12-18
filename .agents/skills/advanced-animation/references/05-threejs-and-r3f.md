# Three.js & React Three Fiber (R3F)

Official docs: `https://threejs.org/docs/` and `https://r3f.docs.pmnd.rs/`

Packages: `npm install three @types/three @react-three/fiber @react-three/drei`

---

## 1. Core R3F Scene Architecture

Keep `<Canvas>` declarative, clamp pixel ratio (`dpr={[1, 2]}`), configure tone mapping, and put animation inside child components via `useFrame`:

```tsx
import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, Float, Html } from '@react-three/drei'
import * as THREE from 'three'

function VolcanoCoreMesh({ pressureLevel }: { pressureLevel: number }) {
  const magmaRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (!magmaRef.current) return
    const pulse = 1 + Math.sin(state.clock.elapsedTime * (1.5 + pressureLevel * 3)) * 0.06
    magmaRef.current.scale.setScalar(pulse)
    magmaRef.current.rotation.y += delta * 0.4
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={magmaRef}>
        <icosahedronGeometry args={[1.1, 2]} />
        <meshStandardMaterial
          color="#ff5a1f"
          emissive="#ff3b00"
          emissiveIntensity={0.6 + pressureLevel}
          roughness={0.35}
        />
      </mesh>
    </Float>
  )
}

export function Interactive3DScene({ pressureLevel = 0.5 }: { pressureLevel?: number }) {
  return (
    <div className="w-full h-[420px] rounded-3xl overflow-hidden">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 1.5, 5], fov: 45 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} />
        <VolcanoCoreMesh pressureLevel={pressureLevel} />
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.9} />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  )
}
```

---

## 2. 60fps Three.js Performance Rules

1. **Never allocate inside `useFrame`**: Do NOT call `new THREE.Vector3()`, `new THREE.Color()`, or `setState` inside `useFrame`. Reuse `useMemo` vectors/objects outside the loop.
2. **Use `InstancedMesh` for Repeated 3D Objects**: Rocks, debris, trees, or stylized particles should use `<instancedMesh>` (`1 draw call`) rather than hundreds of `<mesh>` JSX nodes.
3. **Clamp `dpr`**: Always set `dpr={[1, 2]}` on `<Canvas>` to avoid 3x/4x GPU overload on high-DPI mobile screens.
4. **Demand Rendering (`frameloop="demand"`)**: For static 3D product viewers that only update on drag/state change, set `frameloop="demand"` to preserve battery.
5. **Explicit Disposal in Vanilla Three.js**: When writing raw `new THREE.WebGLRenderer()`, always call `geometry.dispose()`, `material.dispose()`, `texture.dispose()`, and `renderer.dispose()` on unmount, plus `ResizeObserver` instead of heavy window resize loops.

---

## 3. 3D Particle Systems (`THREE.Points` + `BufferAttribute`)

For volcanic ash, embers, stars, or atmospheric dust:
- Pre-allocate `Float32Array(count * 3)` positions and velocities once in `useMemo`.
- Update positions inside `useFrame` using `delta`, then set `pointsRef.current.geometry.attributes.position.needsUpdate = true`.
- Cap mobile particle counts (`isMobile ? 250 : 900`) for steady 60fps.
- Use `THREE.AdditiveBlending` with `depthWrite={false}` and `transparent` for glowing embers/sparks.

---

## 4. Fallback & Accessibility

- Always provide a clean WebGL error boundary or CSS/SVG fallback if WebGL context creation fails.
- Pause continuous `useFrame` rotations when `prefers-reduced-motion: reduce` is enabled (check `matchMedia` and exit `useFrame` early or freeze `delta = 0`).
