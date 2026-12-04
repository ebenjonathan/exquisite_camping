'use client'

import { useMemo } from 'react'
import * as THREE from 'three'
import { RoundedBox } from '@react-three/drei'
import { useLook } from './look'
import { cached, heartGeometry, pillowGeometry } from './geometry'
import { botanicalTexture, fleeceTexture, patternTexture, quiltTexture } from './textures'
import { Petals } from './Decor'

// ---------------------------------------------------------------- materials
const matCache = new Map<string, THREE.Material>()
export const mat = (key: string, make: () => THREE.Material) => {
  let m = matCache.get(key)
  if (!m) { m = make(); matCache.set(key, m) }
  return m
}
export const std = (color: string, roughness = 0.8, metalness = 0, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  mat(`std-${color}-${roughness}-${metalness}-${JSON.stringify(extra)}`, () => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra }))
export const flock = () => std('#B8A68A', 0.97) // flocked tan of the air bed and loungers
export const blackGloss = () => std('#16171A', 0.38, 0.05) // black vinyl base of the loungers
export const blackWood = () => std('#1B1A19', 0.6)
export const fabric = (color: string, map?: THREE.Texture) =>
  mat(`fab-${color}-${map?.uuid ?? ''}`, () => new THREE.MeshStandardMaterial({ color: map ? '#ffffff' : color, map, roughness: 0.95 }))
export const fleece = (color: string) =>
  mat(`fleece-${color}`, () => new THREE.MeshStandardMaterial({ color, map: fleeceTexture('#ffffff'), roughness: 1 }))

// ---------------------------------------------------------------- cushions
export function Cushion({ patterned, heart, size = 0.45, ...rest }: { patterned?: boolean; heart?: boolean; size?: number } & JSX.IntrinsicElements['group']) {
  const look = useLook()
  const material = patterned && look.pattern !== 'solid'
    ? fabric('#fff', patternTexture(look.pattern, look.cushions))
    : fleece(look.cushions)
  return (
    <group {...rest}>
      {heart ? (
        <mesh geometry={heartGeometry(size)} material={fleece(look.cushions)} castShadow />
      ) : (
        <mesh geometry={pillowGeometry(size, 0.16, size, 1)} material={material} castShadow rotation-x={Math.PI / 2} />
      )}
    </group>
  )
}

// ---------------------------------------------------------------- beds
export function AirBed({ width, length, cushions = 0, petals, blanket }: { width: number; length: number; cushions?: number; petals?: boolean; blanket?: boolean }) {
  const look = useLook()
  const duvetMat = useMemo(() => {
    const d = look.duvet
    if (d.pattern === 'botanical') return fabric('#fff', botanicalTexture())
    return fabric('#fff', quiltTexture(d.base))
  }, [look.duvet])
  const baseH = 0.4
  const top = baseH + 0.09
  const sleeping = width > 1.2 ? 2 : 1
  const throwLen = length * 0.3

  return (
    <group>
      {/* inflatable base: flocked tan with seam bands (ec-fall-setup.jpg) */}
      <RoundedBox args={[width, baseH, length]} radius={0.07} smoothness={4} position={[0, baseH / 2, 0]} material={flock()} castShadow receiveShadow />
      {[0.12, 0.3].map((y) => (
        <mesh key={y} position={[0, y, 0]} material={std('#8F7F66', 0.95)}>
          <boxGeometry args={[width + 0.006, 0.012, length + 0.006]} />
        </mesh>
      ))}
      {/* duvet with drop over the sides and foot */}
      <RoundedBox args={[width + 0.05, 0.09, length + 0.02]} radius={0.04} smoothness={3} position={[0, baseH + 0.045, 0]} material={duvetMat} castShadow receiveShadow />
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (width / 2 + 0.028), baseH - 0.07, 0.02]} material={duvetMat} castShadow>
          <boxGeometry args={[0.018, 0.22, length - 0.02]} />
        </mesh>
      ))}
      <mesh position={[0, baseH - 0.07, length / 2 + 0.018]} material={duvetMat} castShadow>
        <boxGeometry args={[width + 0.05, 0.22, 0.018]} />
      </mesh>
      {/* throw across the lower third */}
      <RoundedBox args={[width + 0.1, 0.04, throwLen]} radius={0.015} smoothness={2} position={[0, top + 0.02, length / 2 - throwLen / 2 - 0.08]} material={fleece(look.throw)} castShadow receiveShadow />
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (width / 2 + 0.06), top - 0.12, length / 2 - throwLen / 2 - 0.08]} material={fleece(look.throw)} castShadow>
          <boxGeometry args={[0.022, 0.28, throwLen]} />
        </mesh>
      ))}
      {/* sleeping pillows propped against the back */}
      {Array.from({ length: sleeping }, (_, i) => (
        <group key={i}>
          <mesh geometry={pillowGeometry(0.62, 0.18, 0.42)} material={fleece(look.pillows)}
            position={[sleeping === 1 ? 0 : (i - 0.5) * 0.66, top + 0.17, -length / 2 + 0.16]} rotation-x={-1.15} castShadow />
          <mesh geometry={pillowGeometry(0.6, 0.17, 0.4)} material={fleece(look.pillows)}
            position={[sleeping === 1 ? 0 : (i - 0.5) * 0.62, top + 0.13, -length / 2 + 0.3]} rotation-x={-0.85} castShadow />
        </group>
      ))}
      {/* decorative cushions in front */}
      {Array.from({ length: cushions }, (_, i) => {
        const spread = cushions === 1 ? 0 : (i / (cushions - 1) - 0.5) * Math.min(width - 0.4, 0.42 * cushions)
        const heart = look.hearts && i % 2 === 0
        return (
          <Cushion key={i} patterned={!heart && (i % 2 === 0 || cushions === 1)} heart={heart} size={heart ? 0.4 : 0.44}
            position={[spread, top + 0.19, -length / 2 + 0.52]} rotation={[-0.35, 0, (i - (cushions - 1) / 2) * -0.08]} />
        )
      })}
      {blanket && (
        <RoundedBox args={[width * 0.55, 0.07, 0.3]} radius={0.03} position={[0, top + 0.08, length / 2 - 0.22]} material={fleece(look.blanket)} castShadow />
      )}
      {petals && <Petals area={[width * 0.7, length * 0.35]} position={[0, top + 0.046, 0.05]} count={34} />}
    </group>
  )
}

// ---------------------------------------------------------------- lounger
// The flocked inflatable recliner: black vinyl base shell, tan flocked seat
// and backrest, padded armrests and a head roll (ec-spring.jpg, ec-pink.jpg).
const loungerGeometries = () =>
  cached('lounger-base-v3', () => {
    const W = 0.62
    // black glossy shell: rises behind the backrest, dips under the seat, rounds at the front
    const base = new THREE.Shape()
    base.moveTo(-0.84, 0)
    base.lineTo(-0.84, 0.4)
    base.quadraticCurveTo(-0.86, 0.74, -0.72, 0.76)
    base.lineTo(-0.62, 0.64)
    base.quadraticCurveTo(-0.42, 0.36, -0.18, 0.26)
    base.lineTo(0.5, 0.24)
    base.quadraticCurveTo(0.86, 0.25, 0.85, 0.11)
    base.lineTo(0.84, 0)
    base.lineTo(-0.84, 0)
    const g = new THREE.ExtrudeGeometry(base, { depth: W, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 5, curveSegments: 18 })
    g.rotateY(-Math.PI / 2)
    g.translate(W / 2, 0, 0)
    return g
  })

const loungerSeat = () =>
  cached('lounger-seat-v3', () => {
    const W = 0.66
    // tan flocked reclined backrest, seat and raised front pad (ec-spring.jpg, ec-pink.jpg)
    const pts: [number, number][] = [
      [-0.8, 0.88], [-0.7, 0.9], [-0.55, 0.63], [-0.4, 0.45], [-0.15, 0.35], [0.25, 0.35], [0.55, 0.37], [0.78, 0.39],
      [0.78, 0.28], [0.5, 0.26], [-0.2, 0.26], [-0.45, 0.37], [-0.66, 0.52], [-0.82, 0.62], [-0.86, 0.76],
    ]
    const s = new THREE.Shape()
    s.moveTo(pts[0][0], pts[0][1])
    for (const [x, y] of pts.slice(1)) s.lineTo(x, y)
    const g = new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 6, curveSegments: 8 })
    g.rotateY(-Math.PI / 2)
    g.translate(W / 2, 0, 0)
    return g
  })

export function Lounger({ cushion, throw: hasThrow }: { cushion?: boolean; throw?: boolean }) {
  const look = useLook()
  return (
    <group>
      <mesh geometry={loungerGeometries()} material={blackGloss()} castShadow receiveShadow />
      <mesh geometry={loungerSeat()} material={flock()} castShadow receiveShadow />
      {/* armrests */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.37, 0.47, -0.16]} rotation-x={Math.PI / 2 - 0.3} material={flock()} castShadow>
          <capsuleGeometry args={[0.07, 0.46, 6, 12]} />
        </mesh>
      ))}
      {/* head roll */}
      <mesh position={[0, 0.95, -0.72]} rotation-z={Math.PI / 2} material={flock()} castShadow>
        <capsuleGeometry args={[0.09, 0.42, 6, 12]} />
      </mesh>
      {/* front bolster */}
      <mesh position={[0, 0.42, 0.7]} rotation-z={Math.PI / 2} material={flock()} castShadow>
        <capsuleGeometry args={[0.075, 0.5, 6, 12]} />
      </mesh>
      {cushion && <Cushion patterned={look.hearts} size={0.42} position={[0, 0.66, -0.46]} rotation={[-0.75, 0, 0.05]} />}
      {hasThrow && (
        <group position={[0.05, 0.46, 0.1]} rotation={[-0.06, 0.15, 0.04]}>
          <RoundedBox args={[0.62, 0.05, 0.5]} radius={0.02} material={fleece(look.blanket)} castShadow />
          <mesh position={[0.33, -0.12, 0]} material={fleece(look.blanket)} castShadow>
            <boxGeometry args={[0.03, 0.25, 0.48]} />
          </mesh>
        </group>
      )}
    </group>
  )
}

// ---------------------------------------------------------------- butterfly chair
const slingGeometry = () =>
  cached('sling', () => {
    const g = new THREE.PlaneGeometry(1, 1, 14, 20)
    const p = g.attributes.position as THREE.BufferAttribute
    const front = new THREE.Vector3(0, 0.47, 0.26)
    const low = new THREE.Vector3(0, 0.3, -0.04)
    const back = new THREE.Vector3(0, 0.96, -0.32)
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i) + 0.5 // across
      const v = p.getY(i) + 0.5 // front -> back
      const a = front.clone().multiplyScalar((1 - v) ** 2).add(low.clone().multiplyScalar(2 * v * (1 - v))).add(back.clone().multiplyScalar(v * v))
      const widthAt = 0.52 + 0.08 * v
      const sag = 0.06 * Math.sin(Math.PI * u) * (1 - Math.abs(v - 0.35))
      p.setXYZ(i, (u - 0.5) * widthAt, a.y - sag, a.z + sag * 0.3)
    }
    g.computeVertexNormals()
    return g
  })

const pole = (a: THREE.Vector3, b: THREE.Vector3, r = 0.012) => {
  const len = a.distanceTo(b)
  const mid = a.clone().add(b).multiplyScalar(0.5)
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())
  return { len, mid, q, r }
}

export function ButterflyChair({ cushion }: { cushion?: boolean }) {
  const look = useLook()
  const poles = useMemo(() => {
    const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
    const list = []
    for (const s of [-1, 1]) {
      list.push(pole(V(s * 0.29, 0, 0.27), V(s * 0.31, 0.97, -0.33)))
      list.push(pole(V(s * 0.29, 0, -0.27), V(s * 0.28, 0.48, 0.28)))
    }
    list.push(pole(V(-0.28, 0.48, 0.28), V(0.28, 0.48, 0.28)))
    list.push(pole(V(-0.29, 0.02, 0.27), V(0.29, 0.02, 0.27), 0.01))
    return list
  }, [])
  return (
    <group>
      <mesh geometry={slingGeometry()} material={mat('sling', () => new THREE.MeshStandardMaterial({ color: '#CDBB92', roughness: 0.95, side: THREE.DoubleSide }))} castShadow receiveShadow />
      {poles.map((p, i) => (
        <mesh key={i} position={p.mid} quaternion={p.q} material={std('#151515', 0.5, 0.4)} castShadow>
          <cylinderGeometry args={[p.r, p.r, p.len, 6]} />
        </mesh>
      ))}
      {cushion && <Cushion size={0.4} patterned position={[0, 0.5, -0.12]} rotation={[-0.9, 0, 0]} />}
    </group>
  )
}

// ---------------------------------------------------------------- tables
const Slat = ({ from, to, w = 0.022, d = 0.032, material }: { from: [number, number, number]; to: [number, number, number]; w?: number; d?: number; material: THREE.Material }) => {
  const p = pole(new THREE.Vector3(...from), new THREE.Vector3(...to))
  return (
    <mesh position={p.mid} quaternion={p.q} material={material} castShadow>
      <boxGeometry args={[w, p.len, d]} />
    </mesh>
  )
}

// Black X-frame folding side table / butler tray stand.
export function XTable() {
  const h = 0.62
  const m = blackWood()
  return (
    <group>
      <mesh position={[0, h - 0.012, 0]} material={m} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.024, 0.36]} />
      </mesh>
      {[[0, 0.18, 0.46, 0.012], [0, -0.18, 0.46, 0.012], [0.23, 0, 0.012, 0.36], [-0.23, 0, 0.012, 0.36]].map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, h + 0.016, z]} material={m} castShadow>
          <boxGeometry args={[w, 0.034, d]} />
        </mesh>
      ))}
      {[-0.17, 0.17].map((x) => (
        <group key={x}>
          <Slat from={[x, 0, -0.15]} to={[x, h - 0.03, 0.14]} material={m} />
          <Slat from={[x, 0, 0.15]} to={[x, h - 0.03, -0.14]} material={m} />
        </group>
      ))}
      <Slat from={[-0.17, 0.12, 0]} to={[0.17, 0.12, 0]} w={0.02} d={0.02} material={m} />
    </group>
  )
}

// Low black tray table with folding legs (the coffee table on the rug).
export function TrayTable() {
  const h = 0.3
  const m = std('#1E1C1A', 0.55)
  return (
    <group>
      <mesh position={[0, h - 0.01, 0]} material={m} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.02, 0.42]} />
      </mesh>
      {[[0, 0.205, 0.62, 0.012], [0, -0.205, 0.62, 0.012], [0.305, 0, 0.012, 0.42], [-0.305, 0, 0.012, 0.42]].map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, h + 0.025, z]} material={m} castShadow>
          <boxGeometry args={[w, 0.05, d]} />
        </mesh>
      ))}
      {[-0.25, 0.25].map((x) => (
        <group key={x}>
          <Slat from={[x * 1.08, 0, -0.17]} to={[x, h - 0.02, -0.13]} material={m} />
          <Slat from={[x * 1.08, 0, 0.17]} to={[x, h - 0.02, 0.13]} material={m} />
          <Slat from={[x * 1.07, 0.05, -0.17]} to={[x * 1.07, 0.05, 0.17]} w={0.02} d={0.02} material={m} />
        </group>
      ))}
    </group>
  )
}

// Roll-top slatted camping table on a folding X frame.
export function SlatTable() {
  const h = 0.56
  const slatM = std('#C9C49A', 0.45, 0.35)
  const frameM = std('#C7B27E', 0.35, 0.6)
  const n = 10
  return (
    <group>
      {Array.from({ length: n }, (_, i) => (
        <mesh key={i} position={[-0.35 + 0.035 + (i * 0.63) / (n - 1), h - 0.009, 0]} material={slatM} castShadow receiveShadow>
          <boxGeometry args={[0.062, 0.018, 0.5]} />
        </mesh>
      ))}
      {[-0.22, 0.22].map((z) => (
        <mesh key={z} position={[0, h - 0.03, z]} material={frameM}>
          <boxGeometry args={[0.68, 0.02, 0.02]} />
        </mesh>
      ))}
      {[-0.3, 0.3].map((x) => (
        <group key={x}>
          <Slat from={[x, 0, -0.2]} to={[x, h - 0.03, 0.2]} w={0.018} d={0.018} material={frameM} />
          <Slat from={[x, 0, 0.2]} to={[x, h - 0.03, -0.2]} w={0.018} d={0.018} material={frameM} />
        </group>
      ))}
      <Slat from={[-0.3, 0.2, 0]} to={[0.3, 0.2, 0]} w={0.016} d={0.016} material={frameM} />
    </group>
  )
}
