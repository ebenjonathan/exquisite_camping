'use client'

import { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import type { TentSpec } from '@/data/builder/tents'
import type { BalloonPlacement } from '@/lib/builder/config'
import { useLook } from './look'
import { archPoints, cached, catenary, pillowGeometry, roundedPath, wobble } from './geometry'
import {
  ginghamTexture, groundsheetTexture, letterBoardTexture, moneyTexture, patternTexture, popcornStripeTexture,
  rng, screenTexture, shagAlphaTexture, shagColourTexture, wovenTexture,
} from './textures'
import { fabric, fleece, mat, std } from './Furniture'

const WARM = '#FFC77A'
// Thin decorative lines (strings, wires) must not capture clicks: three.js
// picks lines within 1 m of the ray by default.
export const noPick = () => null

// ---------------------------------------------------------------- instancing helper
function Instances({ geometry, material, matrices, castShadow }: { geometry: THREE.BufferGeometry; material: THREE.Material; matrices: THREE.Matrix4[]; castShadow?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null)
  // Material is a prop (not a constructor arg) so changing colour or day/evening
  // swaps it in place. Matrices are re-applied whenever the mesh is (re)created.
  useLayoutEffect(() => {
    const m = ref.current
    if (!m) return
    matrices.forEach((mx, i) => m.setMatrixAt(i, mx))
    m.instanceMatrix.needsUpdate = true
    m.computeBoundingSphere()
  }, [matrices, geometry, material])
  return <instancedMesh ref={ref} args={[geometry, undefined, matrices.length]} material={material} castShadow={castShadow} key={`${matrices.length}-${geometry.uuid}`} />
}

const mx = (p: THREE.Vector3, s: THREE.Vector3 | number = 1, r?: THREE.Euler) => {
  const q = new THREE.Quaternion().setFromEuler(r ?? new THREE.Euler())
  return new THREE.Matrix4().compose(p, q, typeof s === 'number' ? new THREE.Vector3(s, s, s) : s)
}

// ---------------------------------------------------------------- floor textiles
export function ShagRug({ size, inside = false }: { size: [number, number]; inside?: boolean }) {
  const look = useLook()
  const [w, d] = size
  const layers = look.lowPower ? 6 : 13
  const mats = useMemo(() => {
    const colour = shagColourTexture(look.rug.hex, look.rug.tip)
    const alpha = shagAlphaTexture(inside ? 5 : 3)
    return Array.from({ length: layers }, (_, i) => {
      const t = i / (layers - 1)
      return new THREE.MeshStandardMaterial({
        map: colour,
        alphaMap: i === 0 ? null : alpha,
        alphaTest: i === 0 ? 0 : 0.18 + t * 0.62,
        color: new THREE.Color('#ffffff').multiplyScalar(0.72 + t * 0.4),
        roughness: 1,
      })
    })
  }, [look.rug, layers, inside])
  return (
    <group>
      {mats.map((m, i) => (
        <mesh key={i} rotation-x={-Math.PI / 2} position={[(i % 3) * 0.0015, i * 0.0055, ((i * 7) % 3) * 0.0012]} material={m} receiveShadow={i === 0}>
          <planeGeometry args={[w, d]} />
        </mesh>
      ))}
    </group>
  )
}

export function Groundsheet({ size }: { size: [number, number] }) {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow material={mat('groundsheet', () => new THREE.MeshStandardMaterial({ map: groundsheetTexture(), roughness: 0.75 }))}>
      <planeGeometry args={size} />
    </mesh>
  )
}

export function PicnicMat({ size }: { size: [number, number] }) {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow material={mat('picnic', () => new THREE.MeshStandardMaterial({ map: ginghamTexture(), roughness: 0.95 }))}>
      <planeGeometry args={size} />
    </mesh>
  )
}

export function FloorPillow({ patterned }: { patterned?: boolean }) {
  const look = useLook()
  const material = patterned && look.pattern !== 'solid' ? fabric('#fff', patternTexture(look.pattern, look.cushions)) : fleece(look.cushions)
  return <mesh geometry={pillowGeometry(0.52, 0.17, 0.5, 1.1)} material={material} position={[0, 0.15, 0]} rotation={[-0.62, 0, 0]} castShadow receiveShadow />
}

export function Petals({ area, count = 40, ...rest }: { area: [number, number]; count?: number } & JSX.IntrinsicElements['group']) {
  const matrices = useMemo(() => {
    const r = rng(count * 11)
    return Array.from({ length: count }, () =>
      mx(new THREE.Vector3((r() - 0.5) * area[0], 0, (r() - 0.5) * area[1]), new THREE.Vector3(1, 1, 0.7 + r() * 0.5), new THREE.Euler(-Math.PI / 2 + (r() - 0.5) * 0.4, 0, r() * 6)))
  }, [area, count])
  const geo = cached('petal', () => new THREE.CircleGeometry(0.022, 8))
  return (
    <group {...rest}>
      <Instances geometry={geo} material={mat('petal', () => new THREE.MeshStandardMaterial({ color: '#A70F22', roughness: 0.6, side: THREE.DoubleSide }))} matrices={matrices} />
    </group>
  )
}

// ---------------------------------------------------------------- flowers
const bloomGeo = () => cached('bloom', () => wobble(new THREE.IcosahedronGeometry(1, 1), 0.18, 3))
const leafGeo = () => cached('leaf', () => { const g = new THREE.SphereGeometry(1, 8, 6); g.scale(1, 0.25, 2.2); return g })

const Vase = ({ kind, h = 0.2, r = 0.06 }: { kind: 'glass' | 'white' | 'black'; h?: number; r?: number }) => {
  const m = kind === 'glass'
    ? mat('glass', () => new THREE.MeshPhysicalMaterial({ color: '#d9e4e6', roughness: 0.08, transparent: true, opacity: 0.35, metalness: 0 }))
    : std(kind === 'white' ? '#F2F0EC' : '#1D1D1F', 0.35)
  const profile = useMemo(() => [new THREE.Vector2(0, 0), new THREE.Vector2(r * 0.8, 0), new THREE.Vector2(r, h * 0.35), new THREE.Vector2(r * 0.65, h * 0.85), new THREE.Vector2(r * 0.75, h)], [h, r])
  return (
    <mesh castShadow material={m}>
      <latheGeometry args={[profile, 20]} />
    </mesh>
  )
}

export function Bouquet({ kind, small = false }: { kind: string; small?: boolean }) {
  const look = useLook()
  const { blooms, leaves, notes } = useMemo(() => {
    const r = rng(kind.length * 31 + (small ? 5 : 0))
    const blooms: { m: THREE.Matrix4; c: string }[] = []
    const leaves: THREE.Matrix4[] = []
    const notes: THREE.Matrix4[] = []
    const roseCols = ['#B1061F', '#C2142B', '#9A0A1C']
    const gardenCols = [look.cushions, '#F7F1E8', '#F2B48A', look.cushions, '#E8D35A']
    const n = small ? 7 : kind === 'roses' ? 24 : 16
    const domeR = small ? 0.07 : 0.13
    const baseY = small ? 0.13 : 0.24
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - r() * 0.9)
      const th = r() * Math.PI * 2
      const p = new THREE.Vector3(Math.sin(phi) * Math.cos(th) * domeR, baseY + Math.cos(phi) * domeR * 0.8, Math.sin(phi) * Math.sin(th) * domeR)
      const size = kind === 'roses' ? 0.028 : 0.03 + r() * 0.02
      const col = kind === 'roses' ? roseCols[i % 3] : kind === 'mix' ? (i % 2 ? roseCols[0] : gardenCols[i % gardenCols.length]) : gardenCols[i % gardenCols.length]
      if (kind !== 'money') blooms.push({ m: mx(p, small ? size * 0.8 : size), c: col })
    }
    for (let i = 0; i < (small ? 5 : 10); i++) {
      const th = r() * Math.PI * 2
      leaves.push(mx(new THREE.Vector3(Math.cos(th) * domeR * 0.9, baseY - 0.02, Math.sin(th) * domeR * 0.9), 0.025, new THREE.Euler(r() - 0.5, th, 0.6)))
    }
    if (kind === 'money') {
      for (let i = 0; i < 14; i++) {
        const a = (i / 13 - 0.5) * 2.2
        notes.push(mx(new THREE.Vector3(Math.sin(a) * 0.08, 0.3 + Math.cos(a) * 0.08, (i % 2) * 0.02), new THREE.Vector3(0.14, 0.07, 1), new THREE.Euler(0, 0, -a)))
      }
    }
    return { blooms, leaves, notes }
  }, [kind, small, look.cushions])

  const byColour = useMemo(() => {
    const map = new Map<string, THREE.Matrix4[]>()
    for (const b of blooms) map.set(b.c, [...(map.get(b.c) ?? []), b.m])
    return Array.from(map.entries())
  }, [blooms])

  return (
    <group>
      {kind === 'money' ? (
        <>
          <mesh position={[0, 0.12, 0]} material={std('#C8A877', 0.9)} castShadow>
            <coneGeometry args={[0.12, 0.26, 16, 1, true]} />
          </mesh>
          <Instances geometry={cached('note', () => new THREE.PlaneGeometry(1, 1))} material={mat('note', () => new THREE.MeshStandardMaterial({ map: moneyTexture(), side: THREE.DoubleSide, roughness: 0.8 }))} matrices={notes} castShadow />
        </>
      ) : (
        <Vase kind={kind === 'roses' ? 'glass' : 'white'} h={small ? 0.11 : 0.2} r={small ? 0.045 : 0.06} />
      )}
      {byColour.map(([c, ms]) => (
        <Instances key={c} geometry={bloomGeo()} material={std(c, 0.7)} matrices={ms} castShadow />
      ))}
      <Instances geometry={leafGeo()} material={std('#3E6B2F', 0.7)} matrices={leaves} />
    </group>
  )
}

export function DriedFlowers() {
  const plumes = useMemo(() => {
    const r = rng(9)
    return Array.from({ length: 9 }, (_, i) => {
      const a = (i / 8 - 0.5) * 1.1
      return mx(new THREE.Vector3(Math.sin(a) * 0.12, 0.42 + Math.cos(a) * 0.1, (r() - 0.5) * 0.08), new THREE.Vector3(0.035, 0.12, 0.035), new THREE.Euler((r() - 0.5) * 0.3, 0, -a))
    })
  }, [])
  return (
    <group>
      <Vase kind="white" h={0.26} r={0.055} />
      <Instances geometry={cached('plume', () => new THREE.ConeGeometry(1, 2, 7))} material={std('#B9926A', 1)} matrices={plumes} castShadow />
    </group>
  )
}

// ---------------------------------------------------------------- letter board
export function LetterBoard() {
  const look = useLook()
  const face = useMemo(() => new THREE.MeshStandardMaterial({ map: letterBoardTexture(look.message), roughness: 0.95 }), [look.message])
  return (
    <group rotation-x={-0.18} position={[0, 0.2, 0]}>
      <mesh material={std('#B07D45', 0.6)} castShadow>
        <boxGeometry args={[0.32, 0.4, 0.025]} />
      </mesh>
      <mesh position={[0, 0, 0.0135]} material={face}>
        <planeGeometry args={[0.28, 0.36]} />
      </mesh>
      <mesh position={[0, -0.08, -0.08]} rotation-x={0.5} material={std('#B07D45', 0.6)}>
        <boxGeometry args={[0.02, 0.28, 0.015]} />
      </mesh>
    </group>
  )
}

// ---------------------------------------------------------------- lights
export function Lamp() {
  const look = useLook()
  const on = look.evening
  return (
    <group>
      <mesh position={[0, 0.045, 0]} material={std('#F1EFEA', 0.4)} castShadow>
        <cylinderGeometry args={[0.035, 0.05, 0.09, 16]} />
      </mesh>
      <mesh position={[0, 0.09, 0]} material={mat(`lamp-${on}`, () => new THREE.MeshStandardMaterial({ color: '#FAF6EE', emissive: WARM, emissiveIntensity: on ? 2.2 : 0.05, roughness: 0.5 }))}>
        <sphereGeometry args={[0.065, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      {on && !look.lowPower && <pointLight position={[0, 0.16, 0]} color={WARM} intensity={0.9} distance={2.6} decay={2} />}
    </group>
  )
}

export function Lantern({ white = false }: { white?: boolean }) {
  const look = useLook()
  const frame = std(white ? '#F2F2EF' : '#141414', 0.5, 0.3)
  return (
    <group>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x * 0.05, 0.1, z * 0.05]} material={frame}>
          <boxGeometry args={[0.01, 0.2, 0.01]} />
        </mesh>
      ))}
      <mesh position={[0, 0.005, 0]} material={frame}><boxGeometry args={[0.12, 0.01, 0.12]} /></mesh>
      <mesh position={[0, 0.22, 0]} material={frame}><coneGeometry args={[0.085, 0.06, 4, 1]} /></mesh>
      <mesh position={[0, 0.27, 0]} material={frame}><torusGeometry args={[0.025, 0.004, 6, 12]} /></mesh>
      <mesh position={[0, 0.06, 0]} material={mat(`candle-${look.evening}`, () => new THREE.MeshStandardMaterial({ color: '#FFF4DD', emissive: WARM, emissiveIntensity: look.evening ? 2.5 : 0.2 }))}>
        <cylinderGeometry args={[0.018, 0.018, 0.08, 10]} />
      </mesh>
      {look.evening && !look.lowPower && <pointLight position={[0, 0.12, 0]} color={WARM} intensity={0.4} distance={1.6} />}
    </group>
  )
}

// String lights along the front eave, inside the back wall and out to the trees.
export function FairyLights({ spec }: { spec: TentSpec }) {
  const look = useLook()
  const { width: W, depth: D, wallHeight: H } = spec
  const strings = useMemo(() => {
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
    return [
      catenary(V(-W / 2 - 0.05, H + 0.03, D / 2 + 0.22), V(W / 2 + 0.05, H + 0.03, D / 2 + 0.22), 0.16, 40),
      catenary(V(-W / 2 + 0.15, H - 0.08, -D / 2 + 0.12), V(W / 2 - 0.15, H - 0.08, -D / 2 + 0.12), 0.18, 34),
      catenary(V(-W / 2 - 0.05, H, D / 2 + 0.2), V(-W / 2 - 2.4, 1.7, D / 2 + 1.0), 0.25, 18),
      catenary(V(W / 2 + 0.05, H, D / 2 + 0.2), V(W / 2 + 2.4, 1.7, D / 2 + 1.0), 0.25, 18),
    ]
  }, [W, D, H])
  const bulbs = useMemo(() => strings.flatMap((s) => s.filter((_, i) => i % 2 === 0).map((p) => mx(p.clone().add(new THREE.Vector3(0, -0.025, 0)), 0.018))), [strings])
  const wire = useMemo(() => {
    const g = new THREE.BufferGeometry()
    const pts: number[] = []
    for (const s of strings) for (let i = 0; i < s.length - 1; i++) pts.push(s[i].x, s[i].y, s[i].z, s[i + 1].x, s[i + 1].y, s[i + 1].z)
    g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    return g
  }, [strings])
  return (
    <group>
      <lineSegments raycast={noPick} geometry={wire} material={mat('wire', () => new THREE.LineBasicMaterial({ color: '#3A3A2E' }))} />
      <Instances geometry={cached('bulb', () => new THREE.SphereGeometry(1, 8, 6))} material={mat(`bulb-${look.evening}`, () => new THREE.MeshStandardMaterial({ color: '#FFF3D6', emissive: WARM, emissiveIntensity: look.evening ? 4 : 0.6 }))} matrices={bulbs} />
      {look.evening && !look.lowPower && (
        <>
          <pointLight position={[0, H - 0.1, D / 2]} color={WARM} intensity={1.6} distance={5} />
          <pointLight position={[0, H - 0.2, -D / 4]} color={WARM} intensity={1.2} distance={4.5} />
        </>
      )}
    </group>
  )
}

// Flower garland along the front air-beam arch (ec-pink.jpg, ec-fall-setup.jpg).
export function Garland({ spec }: { spec: TentSpec }) {
  const look = useLook()
  const { width: W, depth: D, wallHeight: H, ridgeHeight: R, beamRadius: br } = spec
  const { flowers, leaves } = useMemo(() => {
    const z = D / 2 + br + 0.03
    const path = roundedPath(archPoints(W, H, R, z), 0.3)
    const r = rng(17)
    const flowers: THREE.Matrix4[] = []
    const leaves: THREE.Matrix4[] = []
    const n = 64
    for (let i = 0; i <= n; i++) {
      const t = 0.2 + (i / n) * 0.6 // eave to eave, over the ridge
      const p = path.getPointAt(t)
      p.y -= 0.02
      if (i % 2 === 0) flowers.push(mx(p.clone().add(new THREE.Vector3(0, 0, 0.03)), 0.038 + r() * 0.012))
      leaves.push(mx(p.clone().add(new THREE.Vector3((r() - 0.5) * 0.06, (r() - 0.5) * 0.06, 0.02)), 0.022, new THREE.Euler(r() * 3, r() * 3, r() * 3)))
    }
    return { flowers, leaves }
  }, [W, D, H, R, br])
  return (
    <group>
      <Instances geometry={bloomGeo()} material={std(look.garland, 0.7)} matrices={flowers} castShadow />
      <Instances geometry={leafGeo()} material={std('#3F7A34', 0.7)} matrices={leaves} />
    </group>
  )
}

// Balloon clusters at real attachment points on the frame, or on the floor.
export function Balloons({ spec, placements, mirrored = false }: { spec: TentSpec; placements: BalloonPlacement[]; mirrored?: boolean }) {
  const look = useLook()
  const { width: W, depth: D, wallHeight: H, ridgeHeight: R } = spec
  const { a, b, strings } = useMemo(() => {
    const a: THREE.Matrix4[] = []
    const b: THREE.Matrix4[] = []
    const strings: number[] = []
    let k = 0
    const r = rng(placements.length * 7 + 3)
    const add = (p: THREE.Vector3, size: number) => {
      ;(look.balloonB && k % 2 === 1 ? b : a).push(mx(p, new THREE.Vector3(size, size * 1.12, size)))
      k++
    }
    const cluster = (c: THREE.Vector3, n: number, size: number, hangFrom?: THREE.Vector3) => {
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + r()
        const off = new THREE.Vector3(Math.cos(ang) * size * 1.1, (i % 2 ? -1 : 1) * size * 0.5, Math.sin(ang) * size * 0.9)
        add(c.clone().add(off), size * (0.9 + r() * 0.2))
      }
      if (hangFrom) strings.push(hangFrom.x, hangFrom.y, hangFrom.z, c.x, c.y + size, c.z)
    }
    for (const p of placements) {
      if (p === 'front-corners') {
        for (const s of [-1, 1]) cluster(new THREE.Vector3(s * (W / 2 - 0.35), H - 0.2, D / 2 - 0.1), 3, 0.105)
      } else if (p === 'apex') {
        cluster(new THREE.Vector3(W * 0.2, R + 0.02, D / 2 + 0.35), 5, 0.17)
        cluster(new THREE.Vector3(-W * 0.36, H + 0.1, D / 2 + 0.25), 2, 0.15)
      } else if (p === 'ceiling') {
        for (const [x, z] of [[-W * 0.22, -D * 0.12], [W * 0.18, D * 0.12], [-W * 0.05, D * 0.35]]) {
          const yb = H + (R - H) * (1 - Math.abs(x) / (W / 2))
          cluster(new THREE.Vector3(x, yb - 0.42, z), 3, 0.11, new THREE.Vector3(x, yb - 0.05, z))
        }
      } else if (p === 'floor') {
        for (let i = 0; i < 8; i++) {
          const s = 0.13
          add(new THREE.Vector3((mirrored ? -1 : 1) * (-0.3 + r() * (W / 2 + 0.05)), s * 1.1, D / 2 - 0.25 - r() * 0.3), s)
        }
      }
    }
    return { a, b, strings }
  }, [W, D, H, R, placements, look.balloonB, mirrored])

  const geo = cached('balloon', () => new THREE.SphereGeometry(1, 22, 16))
  const latex = (c: string) => mat(`latex-${c}`, () => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.3 }))
  const stringGeo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(strings, 3))
    return g
  }, [strings])
  return (
    <group>
      <Instances geometry={geo} material={latex(look.balloonA)} matrices={a} castShadow />
      {look.balloonB && <Instances geometry={geo} material={latex(look.balloonB)} matrices={b} castShadow />}
      <lineSegments raycast={noPick} geometry={stringGeo} material={mat('bstring', () => new THREE.LineBasicMaterial({ color: '#e9e4da' }))} />
    </group>
  )
}

// Free-standing marquee letters (ec-proposal.jpg).
const letterTexture = (ch: string) => {
  const key = `marquee-${ch}`
  return cached(key, () => {
    const g = new THREE.PlaneGeometry(1, 1)
    const canvas = document.createElement('canvas')
    canvas.width = 128; canvas.height = 192
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#F7F1E3'
    ctx.font = 'bold 170px Georgia, serif'
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    ctx.fillText(ch, 64, 104)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    g.userData.tex = tex
    return g
  })
}

export function LightLetters({ text }: { text: string }) {
  const look = useLook()
  const chars = text.split('')
  return (
    <group>
      {chars.map((ch, i) => {
        if (ch === ' ') return null
        const g = letterTexture(ch)
        const tex = g.userData.tex as THREE.Texture
        const m = mat(`ml-${ch}-${look.evening}`, () => new THREE.MeshStandardMaterial({ map: tex, alphaMap: tex, alphaTest: 0.4, emissive: WARM, emissiveMap: tex, emissiveIntensity: look.evening ? 2.2 : 0.5, side: THREE.DoubleSide }))
        const x = (i - (chars.length - 1) / 2) * 0.34
        return <mesh key={i} geometry={g} material={m} position={[x, 0.22, 0]} scale={[0.32, 0.46, 1]} castShadow />
      })}
      {look.evening && !look.lowPower && <pointLight position={[0, 0.4, -0.3]} color={WARM} intensity={1.2} distance={3} />}
    </group>
  )
}

// ---------------------------------------------------------------- baskets & trays
export function Basket({ wine, flowers }: { wine?: boolean; flowers?: boolean }) {
  const look = useLook()
  const m = mat('woven', () => new THREE.MeshStandardMaterial({ map: wovenTexture(), roughness: 0.95 }))
  const W = 0.45, H = 0.2, D = 0.32, t = 0.02
  return (
    <group>
      <mesh position={[0, t / 2, 0]} material={m} castShadow receiveShadow><boxGeometry args={[W, t, D]} /></mesh>
      {[[0, D / 2, W, t], [0, -D / 2, W, t], [W / 2, 0, t, D], [-W / 2, 0, t, D]].map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, H / 2, z]} material={m} castShadow><boxGeometry args={[w, H, d]} /></mesh>
      ))}
      <mesh position={[0, H, 0]} rotation-y={Math.PI / 2} material={m}>
        <torusGeometry args={[0.16, 0.012, 6, 20, Math.PI]} />
      </mesh>
      {wine && (
        <group position={[0, 0.1, 0]}>
          {[-0.08, 0.08].map((x) => (
            <mesh key={x} position={[x, 0.07, 0]} rotation-z={x > 0 ? -0.6 : 0.6} material={mat('wglass', () => new THREE.MeshPhysicalMaterial({ color: '#f0e6d0', transparent: true, opacity: 0.45, roughness: 0.05 }))}>
              <cylinderGeometry args={[0.035, 0.012, 0.16, 12]} />
            </mesh>
          ))}
          <mesh position={[0, 0.02, 0.06]} material={fleece('#A3122A')}><boxGeometry args={[0.3, 0.05, 0.12]} /></mesh>
        </group>
      )}
      {flowers && <BasketGarland w={W} d={D} h={H} />}
      {flowers && <group position={[0.1, 0.05, 0]}><Lantern white /></group>}
      {!wine && !flowers && <mesh position={[0, 0.08, 0]} material={fleece(look.throw)}><boxGeometry args={[0.38, 0.1, 0.26]} /></mesh>}
    </group>
  )
}

function BasketGarland({ w, d, h }: { w: number; d: number; h: number }) {
  const look = useLook()
  const { blooms, leaves } = useMemo(() => {
    const r = rng(23)
    const blooms: THREE.Matrix4[] = []
    const leaves: THREE.Matrix4[] = []
    const per = 2 * (w + d)
    for (let i = 0; i < 26; i++) {
      let t = (i / 26) * per
      let x: number
      let z: number
      if (t < w) { x = -w / 2 + t; z = d / 2 }
      else if ((t -= w) < d) { x = w / 2; z = d / 2 - t }
      else if ((t -= d) < w) { x = w / 2 - t; z = -d / 2 }
      else { t -= w; x = -w / 2; z = -d / 2 + t }
      blooms.push(mx(new THREE.Vector3(x, h + 0.01 - r() * 0.06, z), 0.03 + r() * 0.01))
      leaves.push(mx(new THREE.Vector3(x + (r() - 0.5) * 0.05, h - 0.03, z + (r() - 0.5) * 0.05), 0.02, new THREE.Euler(r() * 3, r() * 3, 0)))
    }
    return { blooms, leaves }
  }, [w, d, h])
  return (
    <group>
      <Instances geometry={bloomGeo()} material={std(look.garland, 0.7)} matrices={blooms} />
      <Instances geometry={leafGeo()} material={std('#3F7A34', 0.7)} matrices={leaves} />
    </group>
  )
}

export function RoundTray() {
  const m = mat('woven-r', () => new THREE.MeshStandardMaterial({ map: wovenTexture(), roughness: 0.95 }))
  return (
    <group>
      <mesh position={[0, 0.008, 0]} material={m} castShadow receiveShadow><cylinderGeometry args={[0.17, 0.17, 0.016, 28]} /></mesh>
      <mesh position={[0, 0.016, 0]} rotation-x={Math.PI / 2} material={m}><torusGeometry args={[0.17, 0.012, 6, 28]} /></mesh>
    </group>
  )
}

// ---------------------------------------------------------------- entertainment & food
export function Projector({ screen, screenRot }: { screen: [number, number, number]; screenRot: number }) {
  const look = useLook()
  const local = useMemo(() => new THREE.Vector3(...screen), [screen])
  const screenMat = mat(`screen-${look.evening}`, () => new THREE.MeshStandardMaterial({ map: screenTexture(), emissive: '#ffffff', emissiveMap: screenTexture(), emissiveIntensity: look.evening ? 1.1 : 0.05, color: look.evening ? '#ffffff' : '#f4f4f4' }))
  return (
    <group>
      {/* projector on a small tripod */}
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.12, 0.25, Math.sin(a) * 0.12]} rotation={[Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45]} material={std('#222', 0.5, 0.5)}>
          <cylinderGeometry args={[0.008, 0.008, 0.55, 6]} />
        </mesh>
      ))}
      <group position={[0, 0.52, 0]} rotation-y={Math.atan2(local.x, local.z)}>
        <mesh material={std('#E8E8E6', 0.4)} castShadow><boxGeometry args={[0.24, 0.08, 0.18]} /></mesh>
        <mesh position={[0, 0, 0.095]} rotation-x={Math.PI / 2} material={std('#151515', 0.2)}><cylinderGeometry args={[0.03, 0.03, 0.02, 16]} /></mesh>
      </group>
      {/* screen on two poles (world position passed from layout) */}
      <group position={[local.x - 0, 0, local.z]} rotation-y={screenRot}>
        {[-0.98, 0.98].map((x) => (
          <mesh key={x} position={[x, 0.95, 0]} material={std('#1a1a1a', 0.5, 0.4)} castShadow><cylinderGeometry args={[0.02, 0.02, 1.9, 8]} /></mesh>
        ))}
        <mesh position={[0, 1.2, 0]} material={screenMat} castShadow><planeGeometry args={[1.9, 1.07]} /></mesh>
        <mesh position={[0, 1.2, -0.01]} material={std('#1a1a1a', 0.8)}><planeGeometry args={[1.96, 1.13]} /></mesh>
      </group>
    </group>
  )
}

export function SmallItem({ model }: { model: string }) {
  switch (model) {
    case 'speaker':
      return <mesh position={[0, 0.075, 0]} material={std('#2B2D31', 0.6)} castShadow><cylinderGeometry args={[0.04, 0.04, 0.15, 16]} /></mesh>
    case 'boardGame':
      return (
        <group>
          <mesh position={[0, 0.02, 0]} material={std('#C3222D', 0.6)} castShadow><boxGeometry args={[0.22, 0.04, 0.16]} /></mesh>
          <mesh position={[0, 0.041, 0]} rotation-x={-Math.PI / 2} material={std('#F2D24B', 0.6)}><planeGeometry args={[0.1, 0.06]} /></mesh>
        </group>
      )
    case 'popcorn':
      return (
        <group>
          {[-0.05, 0.05].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <mesh position={[0, 0.07, 0]} material={mat('popbox', () => new THREE.MeshStandardMaterial({ map: popcornStripeTexture(), roughness: 0.7 }))} castShadow><cylinderGeometry args={[0.045, 0.032, 0.14, 4, 1, true]} /></mesh>
              <mesh position={[0, 0.15, 0]} material={std('#F7E7B8', 0.9)}><dodecahedronGeometry args={[0.04, 0]} /></mesh>
            </group>
          ))}
        </group>
      )
    case 'cupcakes':
      return (
        <group>
          {[[-0.04, -0.04], [0.04, -0.04], [-0.04, 0.04], [0.04, 0.04]].map(([x, z]) => (
            <group key={`${x}${z}`} position={[x, 0, z]}>
              <mesh position={[0, 0.02, 0]} material={std('#C98A4B', 0.8)}><cylinderGeometry args={[0.025, 0.018, 0.04, 10]} /></mesh>
              <mesh position={[0, 0.05, 0]} material={std('#F6C9D6', 0.6)}><coneGeometry args={[0.028, 0.04, 10]} /></mesh>
            </group>
          ))}
        </group>
      )
    case 'snacks':
      return (
        <group>
          <mesh position={[0, 0.03, 0]} rotation-x={Math.PI} material={std('#F0EDE6', 0.4)} castShadow><sphereGeometry args={[0.07, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
          <mesh position={[0, 0.04, 0]} material={std('#D9A441', 0.9)}><cylinderGeometry args={[0.06, 0.06, 0.02, 14]} /></mesh>
        </group>
      )
    case 'marshmallows':
      return (
        <group>
          <mesh position={[0, 0.06, 0]} material={mat('jar', () => new THREE.MeshPhysicalMaterial({ color: '#eef3f3', transparent: true, opacity: 0.3, roughness: 0.05 }))}><cylinderGeometry args={[0.045, 0.045, 0.12, 16]} /></mesh>
          <mesh position={[0, 0.05, 0]} material={std('#FBE9EF', 0.9)}><cylinderGeometry args={[0.038, 0.038, 0.09, 12]} /></mesh>
        </group>
      )
    case 'vase':
      return <Bouquet kind="garden" small />
    default:
      return null
  }
}

// ---------------------------------------------------------------- safety zone
export function GasCooker() {
  return (
    <group>
      {/* steel stand keeps the cooker off the ground */}
      {[[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.22, z]} material={std('#8A8D90', 0.4, 0.8)}><cylinderGeometry args={[0.012, 0.012, 0.44, 6]} /></mesh>
      ))}
      <mesh position={[0, 0.45, 0]} material={std('#9A9DA0', 0.35, 0.8)} castShadow><boxGeometry args={[0.46, 0.02, 0.36]} /></mesh>
      <mesh position={[0, 0.51, 0]} material={std('#1B1B1D', 0.5, 0.3)} castShadow><boxGeometry args={[0.34, 0.1, 0.28]} /></mesh>
      <mesh position={[0, 0.565, 0]} rotation-x={Math.PI / 2} material={std('#333', 0.4, 0.7)}><torusGeometry args={[0.07, 0.008, 6, 20]} /></mesh>
      <mesh position={[0.15, 0.51, 0]} rotation-z={Math.PI / 2} material={std('#C8382E', 0.4, 0.3)}><cylinderGeometry args={[0.03, 0.03, 0.12, 12]} /></mesh>
    </group>
  )
}

export function Braai() {
  return (
    <group>
      {[0, 2.1, 4.2].map((a) => (
        <mesh key={a} position={[Math.cos(a) * 0.16, 0.25, Math.sin(a) * 0.16]} rotation={[Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2]} material={std('#1C1C1C', 0.5, 0.5)}><cylinderGeometry args={[0.012, 0.012, 0.52, 6]} /></mesh>
      ))}
      <mesh position={[0, 0.58, 0]} rotation-x={Math.PI} material={std('#1C1C1C', 0.45, 0.6)} castShadow><sphereGeometry args={[0.24, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh position={[0, 0.585, 0]} rotation-x={-Math.PI / 2} material={std('#6D6D6D', 0.4, 0.9)}><circleGeometry args={[0.23, 20]} /></mesh>
    </group>
  )
}

export function SafetyRing({ r }: { r: number }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0.01, 0]} material={mat('safety', () => new THREE.MeshBasicMaterial({ color: '#C4562D', transparent: true, opacity: 0.55 }))}>
      <ringGeometry args={[r - 0.035, r, 48]} />
    </mesh>
  )
}
