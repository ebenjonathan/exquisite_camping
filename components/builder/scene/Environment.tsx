'use client'

// A natural Zimbabwean woodland setting like the reference photos: dry earth
// with leaf litter and leafy msasa-style trees, one arching over the tent
// (ec-spring.jpg). Kept light: low-poly canopies, no HDR downloads.

import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { TentSpec } from '@/data/builder/tents'
import { cached } from './geometry'
import { barkTexture, groundTexture, leafClusterTexture, rng } from './textures'
import { mat } from './Furniture'

type TreeDef = { trunk: THREE.Vector3[]; radius: number; canopy: { p: THREE.Vector3; s: number }[] }

function Tree({ def, seed, hideCanopy }: { def: TreeDef; seed: number; hideCanopy?: boolean }) {
  const trunkGeo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(def.trunk), 40, def.radius, 9, false), [def])
  const bark = mat('bark', () => new THREE.MeshStandardMaterial({ map: barkTexture(), roughness: 1 }))
  // Foliage: many leaf-cluster cards scattered through each canopy volume.
  const leaves = useMemo(() => {
    const r = rng(seed * 97 + 5)
    const list: THREE.Matrix4[] = []
    for (const c of def.canopy) {
      const n = Math.round(26 * c.s * c.s)
      for (let i = 0; i < n; i++) {
        const u = r() * 2 - 1, th = r() * Math.PI * 2, rad = Math.cbrt(r())
        const sq = Math.sqrt(1 - u * u)
        const p = new THREE.Vector3(c.p.x + sq * Math.cos(th) * c.s * rad, c.p.y + u * c.s * 0.55 * rad, c.p.z + sq * Math.sin(th) * c.s * rad)
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * Math.PI, r() * Math.PI, r() * Math.PI))
        const k = 0.9 + r() * 0.7
        list.push(new THREE.Matrix4().compose(p, q, new THREE.Vector3(k, k, k)))
      }
    }
    return list
  }, [def, seed])
  const ref = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    leaves.forEach((mx, i) => m.setMatrixAt(i, mx))
    m.instanceMatrix.needsUpdate = true
    m.computeBoundingSphere()
  }, [leaves, hideCanopy])
  const leafMat = mat('leaf-card', () => new THREE.MeshStandardMaterial({ map: leafClusterTexture(), alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 }))
  return (
    <group>
      <mesh geometry={trunkGeo} material={bark} castShadow receiveShadow />
      {!hideCanopy && (
        <instancedMesh ref={ref} args={[cached('leafcard', () => new THREE.PlaneGeometry(1.1, 1.1)), undefined, leaves.length]} material={leafMat} castShadow key={leaves.length} />
      )}
    </group>
  )
}

export function Environment({ spec, evening, detail, hideCanopy }: { spec: TentSpec; evening: boolean; detail: 'full' | 'minimal'; hideCanopy?: boolean }) {
  const W = spec.width
  const D = spec.depth

  const trees = useMemo<TreeDef[]>(() => {
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
    const arch: TreeDef = {
      radius: 0.26,
      trunk: [V(W / 2 + 3.4, -0.2, -D / 2 - 2.2), V(W / 2 + 3.1, 2.2, -D / 2 - 1.9), V(W / 2 + 1.6, 4.4, -D / 2 - 1.2), V(0, 5.3, -D / 2 - 0.6), V(-W / 2 - 1.6, 5.0, -D / 2 - 0.2)],
      canopy: [
        { p: V(W / 2 + 2.6, 5.6, -D / 2 - 1.8), s: 2.4 },
        { p: V(W / 2 + 0.4, 6.2, -D / 2 - 1.3), s: 2.6 },
        { p: V(-0.8, 6.4, -D / 2 - 0.9), s: 2.8 },
        { p: V(-W / 2 - 1.6, 5.8, -D / 2 - 0.6), s: 2.3 },
        { p: V(-W / 2 - 3.0, 4.9, -D / 2 - 1.6), s: 1.8 },
        { p: V(0.6, 6.0, -D / 2 - 3.4), s: 2.6 },
      ],
    }
    const r = rng(42)
    const others: TreeDef[] = []
    const spots: [number, number][] = [[-W / 2 - 8.5, -2], [W / 2 + 7.5, -4.5], [-3.5, -D / 2 - 9], [5.5, -D / 2 - 11], [-W / 2 - 10, 6], [W / 2 + 9.5, 5.5], [0, -D / 2 - 16], [-12, -10]]
    for (const [x, z] of spots) {
      const h = 3.6 + r() * 2.6
      const lean = (r() - 0.5) * 0.8
      others.push({
        radius: 0.15 + r() * 0.1,
        trunk: [V(x, -0.2, z), V(x + lean * 0.3, h * 0.5, z), V(x + lean, h, z + lean * 0.4)],
        canopy: [
          { p: V(x + lean, h + 0.9, z), s: 1.7 + r() * 0.9 },
          { p: V(x + lean + 1.0, h + 0.4, z + 0.4), s: 1.2 + r() * 0.6 },
          { p: V(x + lean - 0.9, h + 0.5, z - 0.3), s: 1.3 + r() * 0.6 },
        ],
      })
    }
    return [arch, ...others]
  }, [W, D])

  const sky = useMemo(() => {
    const g = new THREE.SphereGeometry(80, 24, 12)
    const top = new THREE.Color(evening ? '#0A1020' : '#9EBFDA')
    const horizon = new THREE.Color(evening ? '#2B2440' : '#EDE7D8')
    const cols: number[] = []
    const p = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) {
      const t = Math.max(0, p.getY(i) / 80)
      const c = horizon.clone().lerp(top, Math.pow(t, 0.6))
      cols.push(c.r, c.g, c.b)
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3))
    return g
  }, [evening])

  return (
    <group>
      <mesh geometry={sky} material={mat(`sky-${evening}`, () => new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false }))} />
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.002, 2]} receiveShadow
        material={mat(`ground-${evening}`, () => new THREE.MeshStandardMaterial({ map: groundTexture(evening), roughness: 1, color: evening ? '#6b6155' : '#ffffff' }))}>
        <circleGeometry args={[45, 48]} />
      </mesh>
      {detail === 'full' && trees.map((t, i) => <Tree key={i} def={t} seed={i * 3 + 1} hideCanopy={hideCanopy} />)}
    </group>
  )
}

export function Lights({ spec, evening, lowPower }: { spec: TentSpec; evening: boolean; lowPower: boolean }) {
  const size = lowPower ? 1024 : 2048
  return evening ? (
    <>
      <hemisphereLight args={['#33415F', '#16120D', 0.35]} />
      <directionalLight position={[-6, 9, 6]} intensity={0.25} color="#9FB4D9" />
      {/* warm glow of the lamps inside the tent (ec-night.jpg) */}
      <pointLight position={[0, spec.ridgeHeight - 0.35, -0.1]} intensity={2.4} distance={9} decay={1.2} color="#FFB45E" />
      <pointLight position={[spec.width * 0.25, 0.9, -spec.depth / 4]} intensity={0.7} distance={3.5} decay={1.5} color="#FFC27A" />
      <pointLight position={[0, 1.2, spec.depth / 2 + 1.6]} intensity={1.6} distance={5} decay={1.8} color="#FFC77A" />
    </>
  ) : (
    <>
      <hemisphereLight args={['#EEF3F6', '#7C6A4C', 1.05]} />
      <ambientLight intensity={0.18} />
      <directionalLight
        position={[5, 11, 9]}
        intensity={2.3}
        color="#FFF0DA"
        castShadow
        shadow-mapSize={[size, size]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-camera-near={1}
        shadow-camera-far={30}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />
      {/* light bouncing through the canvas keeps the interior readable */}
      <pointLight position={[0, spec.wallHeight - 0.15, -0.2]} intensity={1.4} distance={6} decay={1.5} color="#FFEBD0" />
    </>
  )
}
